import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
let esbuild
try {
  esbuild = require('esbuild')
} catch {
  esbuild = require('/Users/maratarguinbaev/Dev/open-web-arcade/node_modules/esbuild')
}

const root = process.cwd()
const outDir = path.join(root, 'owa')
fs.rmSync(outDir, { recursive: true, force: true })
fs.mkdirSync(outDir, { recursive: true })

const shaderPlugin = {
  name: 'import-shader-as-code',
  setup(build) {
    build.onLoad({ filter: /\.(vert|frag)$/ }, async (args) => {
      const source = fs.readFileSync(args.path, 'utf8')
      return {
        contents: `export const code = ${JSON.stringify(source)};`,
        loader: 'js'
      }
    })
  }
}

await esbuild.build({
  entryPoints: [path.join(root, 'src/main.ts')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  outfile: path.join(outDir, 'app.js'),
  plugins: [shaderPlugin],
  define: {
    'import.meta.hot': 'undefined',
    'import.meta.url': '"app.js"'
  }
})

// Write standalone HTML pointing to bundled app.js and app.css
const srcHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
const outHtml = srcHtml
  .replace('</head>', '    <link rel="stylesheet" href="app.css" />\n  </head>')
  .replace('<script type="module" src="./src/main.ts"></script>', '<script src="app.js"></script>')

fs.writeFileSync(path.join(outDir, 'index.html'), outHtml)
fs.copyFileSync(path.join(root, 'LICENSE'), path.join(outDir, 'LICENSE'))
console.log('Built Island Not Found OWA bundle into owa/')
