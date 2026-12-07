(()=>{var{isFinite:Cn,isInteger:gc,isNaN:Mc,isSafeInteger:hc,parseFloat:yc,parseInt:Cc,MAX_VALUE:Dc,MIN_VALUE:Fc,NEGATIVE_INFINITY:Vc,POSITIVE_INFINITY:Bc,MAX_SAFE_INTEGER:Uc,MIN_SAFE_INTEGER:Pc,EPSILON:wc}=Number,{abs:be,acos:Dn,acosh:Xc,asin:kc,asinh:Hc,atan:zc,atanh:Wc,atan2:Yc,ceil:Fn,cbrt:Kc,expm1:qc,clz32:Zc,cos:ae,cosh:jc,exp:Qc,floor:jt,fround:Jc,hypot:$c,imul:es,log:ts,log1p:ns,log2:os,log10:rs,max:De,min:Q,random:Vn,round:Bn,sign:Un,sin:S,sinh:cs,sqrt:Lt,tan:ss,tanh:as,trunc:is,E:_s,LN10:xs,LN2:ps,LOG10E:ls,LOG2E:Es,PI:oe,SQRT1_2:us,SQRT2:ms}=Math;var qe=oe*2,ds=oe/2,Ts=oe/4,Ls=oe/6,D=oe/180,fs=180/oe;var le=(e,t,n)=>Q(De(e,t),n);var Qt=e=>e-qe*jt((e+oe)/qe);var Pn=(e,t)=>e+t,wn=(e,t)=>e-t,Xn=(e,t)=>e*t,kn=(e,t)=>e/t;var Hn=(e,t,n,r)=>e/255+t/65025+n/16581375+r/40948250625;var re=e=>{},ce=e=>{},zn=e=>{},Wn=()=>{},Jt=e=>{};var Yn=(e,t)=>{};var Kn=(e,t)=>e,qn=(e,t,n)=>{},Zn=(e,t,n)=>{},ft=e=>{},jn=e=>{},Qn=e=>{},Jn=(e,t,n)=>{};var $t=null,en=null,$n=(e,t)=>{$t=e,en=t},ie=1,Se=2,_e=3,Ne=4,$e=5,Ze=6,At=7,je=8,Qe=10,Je=11,y=[],J={},eo={w:ie,W:ie,z:ie,Z:ie,ArrowUp:ie,s:Se,S:Se,ArrowDown:Se,a:_e,A:_e,q:_e,Q:_e,ArrowLeft:_e,d:Ne,D:Ne,ArrowRight:Ne,Shift:$e,e:Ze,E:Ze," ":Ze,f:At,F:At,Escape:je,M:je,m:je};!1;var to=(e,t)=>{if((e.key===" "||e.key==="ArrowUp"||e.key==="ArrowDown"||e.key==="ArrowLeft"||e.key==="ArrowRight")&&e.preventDefault(),W){y.length=0,t&&!e.repeat&&(e.key===" "||e.key==="Enter")&&(e.preventDefault(),$t&&$t());return}if(!e.keyCode||e.metaKey||!document.activeElement)y.length=0;else{t&&en&&en();let n=eo[e.key]|0;t&&J[n]&&J[n](e.repeat),y[n]=t}};window.addEventListener("keydown",e=>to(e,!0));window.addEventListener("keyup",e=>to(e,!1));window.addEventListener("blur",()=>{y.length=0});var A=(e,t,n)=>({x:e,y:t,z:n}),ue=(e=0)=>({x:e,y:e,z:e}),P=ue(),tn=ue(),Cs=ue(),Ds=ue(),Fs=ue(0),Vs=ue(1),Bs=A(1,0,0),no=A(0,1,0),Us=A(0,0,1);var w=(e,t,n,r)=>(e.x=t,e.y=n,e.z=r,e);var oo=(e,{x:t,y:n,z:r},c,s)=>w(e,s(t,c.x),s(n,c.y),s(r,c.z));var ro=(e,{x:t,y:n,z:r},c,s)=>w(e,s(t,c),s(n,c),s(r,c));var co=({x:e,y:t,z:n},r)=>e*r.x+t*r.y+n*r.z;var Yr=({x:e,y:t,z:n})=>e**2+t**2+n**2,nn=e=>Lt(Yr(e)),Kr=({x:e,y:t,z:n},r)=>(r.x-e)**2+(r.y-t)**2+(r.z-n)**2,so=(e,t)=>Lt(Kr(e,t));var Rt=(e,t,n=e)=>oo(e,t,n,Pn);var qr=(e,t,n)=>oo(e,t,n,wn);var It=(e,t,n=e)=>ro(e,n,t,Xn);var Zr=(e,t,n)=>ro(e,t,n,kn);var me=(e,t=e)=>Zr(e,t,nn(t));var ao=(e,t,n)=>me(qr(e,n,t));var io=(e,{x:t,y:n,z:r},{x:c,y:s,z:x})=>w(e,n*x-r*s,r*c-t*x,t*s-n*c);var et=(e,t)=>({x:e,y:t}),_o=(e=0)=>et(e,e),Xs=_o(0),ks=_o(1),Hs=et(1,0),zs=et(0,1);var tt=(e,t,n)=>(e.x=t,e.y=n,e);var{isArray:Ys,from:Ks,of:qs}=Array,xo=(e,...t)=>e.set(t);var{assign:js,getOwnPropertyDescriptor:Qs,getOwnPropertyDescriptors:Js,getOwnPropertyNames:$s,getOwnPropertySymbols:ea,is:ta,preventExtensions:na,seal:oa,create:ra,defineProperties:ca,defineProperty:sa,freeze:aa,getPrototypeOf:ia,setPrototypeOf:_a,isExtensible:xa,isFrozen:pa,isSealed:la,keys:Ea,entries:ua,fromEntries:ma,values:Gt}=Object,{defineProperty:da,deleteProperty:Ta,apply:La,construct:fa,get:Aa,getOwnPropertyDescriptor:Ra,getPrototypeOf:Ia,has:Ga,isExtensible:ba,ownKeys:Sa,preventExtensions:Na,set:va,setPrototypeOf:Oa}=Reflect;var uo=.033,X=0,$=uo,po=0,lo=0,Eo=0,mo=(e,t,n=!1)=>{let r=e/1e3,c=r-po;return po=r,t?($=0,r-lo>=(n?.45:.2)?(lo=r,!0):!1):n&&r-Eo<.09?!1:(Eo=r,$=Q(c,uo),X+=$,$>0)};var bt={_text:"",_timeout:-1},ve=bt,de=[],To=()=>{de.length=0,ve=bt,on.innerHTML=""},Y=(e,t=-1)=>{let n=e||t>0?{_text:e,_timeout:t}:bt;de[0]?t<0?de[0]=n:de.splice(1,0,n):(de.unshift(n),t>0&&de.unshift(bt))},Lo=()=>{ve&&ve._timeout>0&&(ve._timeout-=$),ve._timeout<0&&de[0]&&(ve=de.pop(),on.innerHTML=ve._text)};var m={_state:0,_phase:0,_frequency:0};var O=null,v=null,Fe=null,Oe=null,Ve=null,Te=null,Be=null,Pe=null,ge=null,Le=!0,nt=.5,ot=!1,fo=!1,St=0,rn=0,cn=0,an=!1,sn=0,Nt=()=>{if(!O){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;O=new e,v=O.createGain(),v.gain.value=Le?nt*.65:0,v.connect(O.destination);let t=O.sampleRate,n=t*3;Pe=O.createBuffer(1,n,t),ge=O.createBuffer(1,n,t);let r=Pe.getChannelData(0),c=ge.getChannelData(0),s=0;for(let x=0;x<n;x++){let _=Math.random()*2-1;r[x]=_,s=(s+.02*_)/1.02,c[x]=Math.max(-1,Math.min(1,s*3.2))}}return O.state==="suspended"&&O.resume().catch(()=>{}),O},jr=()=>{if(fo)return;let e=Nt();if(!e||!v||!ge||!Pe)return;fo=!0;let t=e.createBufferSource();t.buffer=ge,t.loop=!0,Oe=e.createBiquadFilter(),Oe.type="lowpass",Oe.frequency.value=340,Fe=e.createGain(),Fe.gain.value=0,t.connect(Oe),Oe.connect(Fe),Fe.connect(v),t.start();let n=e.createBufferSource();n.buffer=Pe,n.loop=!0,Te=e.createBiquadFilter(),Te.type="bandpass",Te.frequency.value=540,Te.Q.value=2.6,Ve=e.createGain(),Ve.gain.value=0,n.connect(Te),Te.connect(Ve),Ve.connect(v),n.start();let r=e.createBufferSource();r.buffer=ge,r.loop=!0;let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=115,Be=e.createGain(),Be.gain.value=0,r.connect(c),c.connect(Be),Be.connect(v),r.start()},F=(e,t,n,r,c,s=0)=>{if(!Le)return;let x=Nt();if(!x||!v)return;let _=x.currentTime+s,E=x.createOscillator(),p=x.createGain();E.type=r,E.frequency.setValueAtTime(Math.max(30,e),_),t!==e&&E.frequency.exponentialRampToValueAtTime(Math.max(30,t),_+n),p.gain.setValueAtTime(c,_),p.gain.exponentialRampToValueAtTime(.001,_+n),E.connect(p),p.connect(v),E.start(_),E.stop(_+n+.02)},Ue=(e,t,n,r,c,s=!1,x=0)=>{if(!Le)return;let _=Nt();if(!_||!v||!Pe||!ge)return;let E=_.currentTime+x,p=_.createBufferSource();p.buffer=s?ge:Pe;let d=_.createBiquadFilter();d.type=n,d.frequency.setValueAtTime(t,E),d.Q.setValueAtTime(r,E);let f=_.createGain();f.gain.setValueAtTime(c,E),f.gain.exponentialRampToValueAtTime(.001,E+e),p.connect(d),d.connect(f),f.connect(v);let I=Math.random()*2.2;p.start(E,I,e+.02)},Ao=()=>{ot=!0,jr();let e=Nt();e&&v&&v.gain.setTargetAtTime(Le?nt*.65:0,e.currentTime,.12)},Ro=()=>{ot=!1,O&&v&&v.gain.setTargetAtTime(0,O.currentTime,.12)},Io=e=>{nt=Math.max(0,Math.min(1,e)),O&&v&&ot&&v.gain.setTargetAtTime(Le?nt*.65:0,O.currentTime,.08)},Go=e=>{Le=e,O&&v&&ot&&v.gain.setTargetAtTime(Le?nt*.65:0,O.currentTime,.08)},bo=(e,t,n,r,c,s)=>{if(!ot||!Le||!O||!Fe||!Oe||!Ve||!Te||!Be)return;let x=e<-37&&e>-52&&n>5&&n<17&&t<7,E=n<-25||e>5&&e<14&&n>32&&n<41,p=Math.hypot(e,n),d=Math.max(.25,Math.min(1,(p-12)/48)),f=Math.max(0,Math.min(1,(t-3)/18)),I=.55+.45*Math.sin(r*.72)*Math.cos(r*.27),T=x?.32:1,N=.16*d*I*T,H=x?190:250+I*310,q=.6+.4*Math.sin(r*.41+1.3),Z=(.025+f*.085)*q*T,j=420+f*360+q*140,L=O.currentTime;if(Fe.gain.setTargetAtTime(N,L,.18),Oe.frequency.setTargetAtTime(H,L,.18),Ve.gain.setTargetAtTime(Z,L,.22),Te.frequency.setTargetAtTime(j,L,.22),Be.gain.setTargetAtTime(c?.34:0,L,.1),!an){rn=e,cn=n,an=!0;return}let h=e-rn,G=n-cn;rn=e,cn=n;let g=Math.hypot(h,G);if(g>.002&&g<2&&(St+=g,St>=(s?1.75:1.45))){St=0,sn=1-sn;let z=sn?1.06:.94;E?(F(195*z,110*z,.07,"triangle",.075),Ue(.045,1650*z,"bandpass",3,.06)):x?(F(135*z,75*z,.055,"triangle",.065),Ue(.04,950*z,"bandpass",2,.05)):(Ue(.065,1180*z,"bandpass",1.4,.07),Ue(.05,320*z,"lowpass",.9,.06,!0))}},vt=()=>{an=!1,St=0},So=e=>{F(e?980:720,e?1320:540,.032,"square",.09),Ue(.02,2400,"highpass",1,.07)},rt=()=>{F(587.33,587.33,.08,"triangle",.13,0),F(880,920,.16,"sine",.14,.055)},Me=()=>{Ue(.16,420,"bandpass",1.8,.14,!0),F(160,88,.18,"sawtooth",.09)},_n=()=>{F(150,120,.06,"square",.07,0),F(130,100,.07,"square",.06,.07)},No=()=>{F(440,440,.12,"sine",.09,0),F(554.37,554.37,.14,"sine",.09,.08),F(659.25,659.25,.24,"triangle",.11,.16)},vo=()=>{F(261.63,261.63,.22,"sine",.13,0),F(329.63,329.63,.22,"sine",.13,.12),F(392,392,.26,"sine",.14,.24),F(523.25,523.25,.65,"triangle",.16,.36)};var b={_key:!1,_antennaKey:!1,_flashlight:!1,_floppy:!1},u={_key:{_location:A(-45.5,2,7.4),_visible:!0,_lookAtDistance:2,_onInteract(){this._visible=!1,b._key=!0,rt(),Y("You picked up a key",3)},_onLookAt:()=>"A key, how convenient! [press E or Space to collect]"},_flashlight:{_location:A(-42,3,11.2),_visible:!0,_active:!1,_lookAtDistance:1.5,_onInteract(){this._visible=!1,b._flashlight=!0,rt(),Y("You picked up the flashlight. [Press F to activate/deactivate]",3)},_onLookAt:()=>"Pick up the flashlight [press E or Space]"},_antennaInitialLookat:{_location:A(-40.5,4.5,11),_visible:!0,_lookAtDistance:2.8,_onInteract(){},_onLookAt:()=>"That looks like a big antenna, maybe I can call for help if I can make it there\u2026"},_antennaDoor:{_location:A(8.5,14,2),_visible:!0,_lookAtDistance:2.5,_checked:!1,_onInteract(){b._antennaKey?(this._visible=!1,Me(),V(i._antennaDoor)):_n(),this._checked=!0},_onLookAt(){return this._checked?"A locked door\u2026 The symbol on it looks familiar":"A door"}},_antennaKey:{_location:A(0,1e3,0),_visible:!0,_lookAtDistance:2.5,_onInteract(){b._antennaKey=!0,this._visible=!1,rt(),u._monumentButton._visible=!0,V(i._monumentDescend,-1)},_onLookAt:()=>"A key"},_antennaOilrigLever:{_location:A(5.7,14.2,-1.9),_visible:!0,_lookAtDistance:1.5,_onInteract(){C.z<=0&&(this._visible=!1,Me(),V(i._oilrigRamp),u._oilrigBridge._visible=!1)},_onLookAt:()=>C.z<=0?"A lever [press E or Space]":""},_antennaConsole:{_location:A(4.8,14.4,3.7),_visible:!0,_lookAtDistance:1.5,_onInteract(){m._state===4&&(m._state=5),i._antennaRotation._running&&b._floppy&&m._state===0&&(m._state=2,V(i._afterFloppyInsert),w(l,5.844,14.742,4),tt(M,-90*D,17*D))},_onLookAt:()=>m._state===4?"A submarine? That's my way out! [Press E or Space to continue]":m._state!==0?"":i._antennaRotation._running?b._floppy?"Insert the floppy disk":"Damn, I need to find this floppy disk":"There is no electricity, there must be a generator somewhere on this damn island"},_monumentButton:{_location:A(47.5,4,30.5),_visible:!0,_lookAtDistance:1.5,_onInteract(){b._antennaKey&&Y("I already got the key",2),Me(),V(i._monumentDescend),this._visible=!1},_onLookAt(){return"A button [press E or Space]"}},_oilrigBridge:{_location:A(11.8,2,-34.3),_visible:!0,_lookAtDistance:5,_onInteract(){},_onLookAt:()=>"This bridge looks broken"},_oilRigLever2:{_location:A(26.6,5.5,-55.6),_lookAtDistance:2.5,_visible:!0,_onInteract(){Me(),V(i._oilrigRamp2),this._visible=!1},_onLookAt(){return"A Lever"}},_oilrigWheel:{_location:A(26,13.5,-52.9),_visible:!0,_lookAtDistance:2,_onInteract(){Me(),V(i._oilrigWheel),this._visible=!1},_onLookAt:()=>"A big wheel, I suppose it will feed fuel to the generator\u2026"},_prisonDoor:{_location:A(-43,3.4,15),_lookAtDistance:2.2,_visible:!0,_checked:!1,_onInteract(){b._key?(this._visible=!1,Me(),V(i._prisonDoor),u._antennaInitialLookat._visible=!1):_n(),this._checked=!0},_onLookAt(){return b._key?"Open the door with the key [press E or Space]":this._checked?"A locked door, I need a key":"A door [press E or Space to open]"}},_floppyDisk:{_location:A(12.2,22.3,38.7),_lookAtDistance:2,_visible:!0,_onInteract(){this._visible=!1,b._floppy=!0,rt()},_onLookAt:()=>"A floppy disk"},_bottomLiftButton:{_location:A(9.3,2,36.1),_lookAtDistance:2,_visible:!0,_onInteract(){i._antennaRotation._running&&(i._elevatorHeight._value===i._elevatorHeight._initial&&V(i._elevatorHeight),i._elevatorHeight._value===i._elevatorHeight._max&&V(i._elevatorHeight,-1))},_onLookAt(){return i._antennaRotation._running?i._elevatorHeight._value===i._elevatorHeight._initial?"Activate":i._elevatorHeight._value===i._elevatorHeight._max?"Call elevator":"":"Elevator is out of order"}},_topLiftButton:{_location:A(9.3,22.5,36.1),_lookAtDistance:2,_visible:!0,_onInteract:()=>u._bottomLiftButton._onInteract(),_onLookAt(){return i._elevatorHeight._value===i._elevatorHeight._max?"Activate":i._elevatorHeight._value===i._elevatorHeight._initial?"Call elevator":""}},_submarine:{_location:A(-46.5,2,-28.5),_lookAtDistance:5,_visible:!1,_onLookAt:()=>"A submarine! My way out. [press E or Space to Escape!]",_gameEnded:!1,_onInteract(){this._gameEnded=!0,vo(),V(i._submarine,-1),localStorage["OS13kTrophy,\u{1F3DD},Island Not Found"]="Found a way out!",w(l,-42,12,-47),tt(M,-12.7*D,33.7*D),Y("",3),Y("<h1>The End</h1><h2>you found your way out</h2><h3>Game by Salvatore Previti & Ben Clark</h3>Thank you for playing!",1e4)}}},Qr=Gt(u),Jr=()=>{for(let e of Qr)if(e._visible){let t=e._location;if(so(t,l)<=e._lookAtDistance&&co(C,ao(P,l,t))>.9)return e}},go=()=>{let e=Jr(),t=document.getElementById("X"),n=e&&e._onLookAt()||"";t&&t.classList.toggle("active",!!(e&&n)),Y(n),e&&y[Ze]&&e._onInteract()};J[At]=e=>{!e&&b._flashlight&&(u._flashlight._active=!u._flashlight._active,document.body.classList.toggle("flashlight-on",u._flashlight._active),So(u._flashlight._active))};var i={_prisonDoor:{_value:0,_speed:1.1,_initial:0,_max:1,_running:0},_antennaDoor:{_value:0,_speed:.2,_initial:0,_max:1,_running:0},_monumentDescend:{_value:0,_speed:.3,_initial:0,_max:1,_running:0,_onComplete(){u._antennaKey._location=A(46.4,4.6,29.4)},_rumble:()=>!0},_oilrigRamp:{_value:0,_speed:1.2,_initial:0,_max:19,_running:0,_rumble:e=>e<.5||e>18.8},_oilrigWheel:{_value:0,_speed:3,_initial:0,_max:10,_running:0,_onComplete(){V(i._antennaRotation)}},_antennaRotation:{_value:0,_speed:.5,_initial:0,_max:1e9,_running:0},_elevatorHeight:{_value:1,_initial:-19.2,_max:1,_speed:4,_running:0,_rumble:e=>e<-19||e>.8},_afterFloppyInsert:{_value:0,_initial:0,_max:1,_speed:1,_running:0,_onComplete(){m._state=3}},_submarine:{_value:-10,_initial:-10,_max:4,_speed:1,_running:0},_oilrigRamp2:{_value:0,_initial:0,_max:1,_speed:1,_running:0}},$r=Gt(i),we=!1,Ot=!1;function Mo(){we=!1,Ot=!1;for(let e of $r)e._running&&(Ot=!0,e._rumble&&(we=e._rumble(e._value)),e._value+=e._speed*$*e._running,(e._value>e._max||e._value<e._initial)&&(e._value=e._running>0?e._max:e._initial,e._onComplete&&e._onComplete(),e._running=0))}function V(e,t=1){e._value=t>0?e._initial:e._max,e._running=t}var ec=2.1,tc=5.5,Do=.001,nc=Do,l=A(103,44,9),un=0,M=et(-102*D,23*D),C=ue(),mn=new Float32Array(9),ho=e=>Rt(P,It(me(w(tn,C.x,0,C.z)),e)),yo=e=>Rt(P,It(me(io(tn,C,no)),e));var Fo=()=>{let{x:e,y:t}=M;we&&(e+=S(X*100)*.005,t+=S(X*200)*.005);let n=S(e),r=ae(e),c=S(t),s=ae(t);me(w(C,n*s,-c,r*s)),xo(mn,r,0,-n,n*c,s,r*c,n*s,-c,r*s)},Co=0,Vo=()=>{let e=(y[$e]?tc:ec)*$;m._state!==2&&m._state!==3&&m._state!==4&&!u._submarine._gameEnded&&(w(P,0,0,0),y[ie]&&ho(1),y[Se]&&ho(-1),y[_e]&&yo(-1),y[Ne]&&yo(1),(P.x||P.z)&&(Co+=$,un=Tn?S(Co*10)*.03:0,Rt(l,It(me(P),e))),!1),Fo(),Qn(M),jn(C)};Fo();ft(l);var dn=!1,ln=0,En=0;window.addEventListener("pointerdown",e=>{e.target===ee&&!W&&document.pointerLockElement!==ee&&(dn=!0,ln=e.clientX,En=e.clientY)});window.addEventListener("pointerup",()=>{dn=!1});window.addEventListener("pointermove",e=>{if(!(W||u._submarine._gameEnded)){if(document.pointerLockElement===ee)M.x=Qt(M.x-e.movementX*Do),M.y=le(M.y+e.movementY*gt*nc,-87*D,87*D);else if(dn){let t=e.clientX-ln,n=e.clientY-En;ln=e.clientX,En=e.clientY,M.x=Qt(M.x-t*.004),M.y=le(M.y+n*gt*.004,-87*D,87*D)}}});var fe={_songData:[{i:[0,0,140,0,0,0,140,0,0,255,158,158,158,0,0,0,51,2,1,2,58,239,0,32,88,1,157,2],p:[1,1,1,1,1,1,1,1,1,1,1,1,1,,,,1,1,,,1,1,1,1],c:[{n:[146],f:[]}]},{i:[0,91,128,0,0,95,128,12,0,0,12,0,72,0,0,0,0,0,0,2,255,0,0,32,83,3,130,4],p:[,,,,1,2,1,2,3,4,3,4,3,4,3,2,4,3,4,3,4,3,4,3,2],c:[{n:[127,,,,,,,,,,,,,,,,135],f:[]},{n:[127,,,,,,,,,,,,,,,,128],f:[]},{n:[127,,,,,,,,135,,,,,,,,127,,,,,,,,140],f:[]},{n:[127,,,,,,,,135,,,,,,,,127,,,,,,,,128],f:[]}]},{i:[0,84,108,1,0,88,116,0,1,0,4,6,35,0,0,0,0,0,0,2,14,0,0,32,0,0,0,0],p:[,,,,,,,1,2,2,2,2,2,,,1,2,2,2,1,2,2,2],c:[{n:[,,,,,,,,,,,,,,,,144,,,,144,,,,144,,144,,144,144,144,144],f:[]},{n:[144,,,,144,,,,144,,,,144,,,,144,,,,144,,,,144,,,,144],f:[]}]},{i:[1,0,128,0,1,0,128,0,0,255,158,100,158,0,0,3,67,4,1,3,57,254,85,171,88,1,157,2],p:[,,,,,,,,,1,,1,,,,,1],c:[{n:[134],f:[]}]}],_rowLen:6615,_patternLen:32,_endPattern:24,_numChannels:4};var Po=e=>S(e*6.283184),oc=e=>e%1<.5?1:-1,Bo=e=>{let t=e%1*4;return t<2?t-1:3-t},Uo=e=>.003959503758*2**((e-128)/12),Ln=[Po,oc,Bo,Bo],fn,Mt,Xe,ht,wo=()=>{fn=fe._endPattern,Mt=0,Xe=fe._rowLen*fe._patternLen*(fn+1)*2,ht=new Int32Array(Xe)},rc=function(e,t,n){let r=Ln[e.i[0]],c=e.i[1],s=e.i[3],x=Ln[e.i[4]],_=e.i[5],E=e.i[8],p=e.i[9],d=e.i[10]*e.i[10]*4,f=e.i[11]*e.i[11]*4,I=e.i[12]*e.i[12]*4,T=1/I,N=e.i[13],H=n*2**(2-e.i[14]),q=new Int32Array(d+f+I),Z=0,j=0,L,h,G,g,Ge,z,Tt;for(L=0,h=0;L<d+f+I;L++,h++)h>=0&&(N=N>>8|(N&255)<<4,h-=H,z=Uo(t+(N&15)+e.i[2]-128),Tt=Uo(t+(N&15)+e.i[6]-128)*(1+8e-4*e.i[7])),G=1,L<d?G=L/d:L>=d+f&&(G-=(L-d-f)*T),g=z,s&&(g*=G*G),Z+=g,Ge=r(Z)*c,g=Tt,E&&(g*=G*G),j+=g,Ge+=x(j)*_,p&&(Ge+=(2*Vn()-1)*p),q[L]=80*Ge*G|0;return q},Xo=function(){let e,t,n,r,c,s,x,_,E,p,d,f,I=new Int32Array(Xe),T=fe._songData[Mt],N=fe._rowLen,H=fe._patternLen,q=0,Z=0,j,L,h=!1,G=[];for(n=0;n<=fn;++n)for(x=T.p[n],r=0;r<H;++r){let g=x?T.c[x-1].f[r]:0;g&&(T.i[g-1]=T.c[x-1].f[r+H]||0,g<16&&(G=[]));let Ge=Ln[T.i[15]],z=T.i[16]/512,Tt=2**(T.i[17]-9)/N,yr=T.i[18],Mn=T.i[19],Cr=T.i[20]*43.23529*3.141592/44100,Dr=1-T.i[21]/255,qt=T.i[22]*1e-5,Fr=T.i[23]/32,Vr=T.i[24]/512,Br=6.283184*2**(T.i[25]-9)/N,hn=T.i[26]/255,Zt=T.i[27]*N&-2;for(d=(n*H+r)*N,c=0;c<4;++c)if(s=x?T.c[x-1].n[r+c*H]:0,s){G[s]||(G[s]=rc(T,s,N));let yn=G[s];for(t=0,e=d*2;t<yn.length;t++,e+=2)I[e]+=yn[t]}for(t=0;t<N;t++)_=(d+t)*2,p=I[_],p||h?(f=Cr,yr&&(f*=Ge(Tt*_)*z+.5),f=1.5*S(f),q+=f*Z,j=Dr*(p-Z)-q,Z+=f*j,p=Mn===3?Z:Mn===1?j:q,qt&&(p*=qt,p=p<1?p>-1?Po(p*.25):-1:1,p/=qt),p*=Fr,h=p*p>1e-5,E=S(Br*_)*Vr+.5,L=p*(1-E),p*=E):L=0,_>=Zt&&(L+=I[_-Zt+1]*hn,p+=I[_-Zt]*hn),I[_]=L|0,I[_+1]=p|0,ht[_]+=L|0,ht[_+1]+=p|0}return Mt++,Mt/fe._numChannels},ko=function(){let t=44+Xe*2-8,n=t-36,r=new Uint8Array(44+Xe*2);r.set([82,73,70,70,t&255,t>>8&255,t>>16&255,t>>24&255,87,65,86,69,102,109,116,32,16,0,0,0,1,0,2,0,68,172,0,0,16,177,2,0,4,0,16,0,100,97,116,97,n&255,n>>8&255,n>>16&255,n>>24&255]);for(let c=0,s=44;c<Xe;++c){let x=ht[c];x=x<-32767?-32767:x>32767?32767:x,r[s++]=x&255,r[s++]=x>>8&255}return r};var ke=new Audio,Ho=()=>{for(wo();Xo()<1;);let e=ko();ke.loop=!0,ke.src=URL.createObjectURL(new Blob([e],{type:"audio/wav"})),ke.volume=.5},zo=()=>{try{let e=ke.play();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}},Wo=()=>ke.pause(),Yo=e=>ke.volume=e;var Ae=new Set,Qo=0,he=0,Ko=0,pe=null,He=!1,qo=!1,Zo=new Set,cc=()=>document.getElementById("SCORE_TXT"),sc=()=>document.getElementById("COMPASS"),ac=()=>document.getElementById("TOAST"),An=null,ic=["N","NE","E","SE","S","SW","W","NW"],Jo=e=>{let t=ac();t&&(t.textContent=e,t.classList.add("show"),An!==null&&clearTimeout(An),An=window.setTimeout(()=>{t.classList.remove("show")},2400))},K=(e,t,n,r=!1)=>{Zo.has(e)||(Zo.add(e),Qo+=t,r||(Jo(`+${t} \xB7 ${n}`),No()))},Ct=()=>{He=!0},ye=()=>Qo+Ae.size*25,yt=(e,t)=>{let n=document.getElementById(e);n&&n.classList.toggle("owned",t)},$o=()=>{let e=cc();if(e){let n=ye();e.textContent=`SCORE ${n} \xB7 AREAS ${Ae.size}`}let t=sc();if(t){let n=(Math.atan2(C.x,C.z)*180/Math.PI+360)%360;t.textContent=ic[Math.round(n/45)%8]}yt("INV_KEY",b._key),yt("INV_LIGHT",b._flashlight),yt("INV_AKEY",b._antennaKey),yt("INV_DISK",b._floppy)},jo=e=>{let t=ye();if(!He||t<=0)return;let n=(c,s)=>{he=Math.max(he,c),Ko=Date.now(),window.OWA?.score?.(c,s?{unit:"pts",checkpoint:!0}:{unit:"pts"})};if(!e){pe!==null&&(clearTimeout(pe),pe=null),n(t,!1);return}if(t<=he)return;let r=Date.now()-Ko;r>=1800?(pe!==null&&(clearTimeout(pe),pe=null),n(t,!0)):pe===null&&(pe=window.setTimeout(()=>{pe=null;let c=ye();He&&c>he&&n(c,!0)},1800-r))},er=e=>{b._key&&K("key",100,"Prison Key Found",e),b._flashlight&&K("flashlight",100,"Flashlight Found",e),u._prisonDoor._visible||K("prisonDoor",150,"Escaped the Cell",e),(!u._monumentButton._visible||i._monumentDescend._value>0)&&K("monument",150,"Monument Activated",e),b._antennaKey&&K("antennaKey",200,"Antenna Key Found",e),u._antennaDoor._visible||K("antennaDoor",200,"Tower Unlocked",e),u._antennaOilrigLever._visible||K("oilrig1",200,"Oil Rig Bridge Lowered",e),u._oilRigLever2._visible||K("oilrig2",200,"Rig Ramp Deployed",e),u._oilrigWheel._visible||K("wheel",300,"Generator Powered",e),b._floppy&&K("floppy",300,"Floppy Disk Recovered",e),(m._state===4||m._state===5)&&K("minigame",500,"Signal Tuned",e),u._submarine._gameEnded&&K("escape",1500,"Island Escaped!",e)},tr=()=>{er(!0);let e=Math.floor(l.x/8),t=Math.floor(l.z/8);Ae.add(`${e},${t}`),he=Math.max(he,ye()),$o()},nr=e=>{if(!e)return;let t=Math.floor(l.x/8),n=Math.floor(l.z/8),r=`${t},${n}`,c=Ae.size;Ae.add(r),Ae.size>c&&He&&Ae.size>1&&Jo("+25 \xB7 New Area Explored");let s=ye();er(!1),$o(),u._submarine._gameEnded&&!qo?(qo=!0,He=!0,jo(!1)):He&&(ye()>he||Ae.size>c||ye()>s)&&jo(!0)};var In=document.body,ee=document.getElementById("C"),on=document.getElementById("T"),or=1080,W,at,it,gt=1,Tn=!0,rr=document.getElementById("N"),ar=document.getElementById("R"),st=document.getElementById("Q"),cr=document.getElementById("Y"),Gn=document.getElementById("V"),sr=document.getElementById("H"),Rn=document.getElementById("A"),Ft=document.getElementById("S"),Bt=document.getElementById("L"),Dt=!1,Re=!1,_c=e=>{if(!e)return!0;try{let t=e.getExtension("WEBGL_debug_renderer_info"),n=String((t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):"")||e.getParameter(e.RENDERER)||"");return/swiftshader|llvmpipe|software|mesa|basic render/i.test(n)}catch{return!1}},_t=()=>{let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),n=Re?st.checked?420:280:st.checked?or:Math.round(or/2),r=Q(1,n/e),c=Math.max(200,Math.round(e*r)),s=Math.max(120,Math.round(t*r));at=c,it=s,ee.width=c,ee.height=s},Ut=()=>{if(Wo(),Ro(),W=!0,In.classList.remove("L"),In.classList.add("N"),Dt=!1,document.pointerLockElement&&document.exitPointerLock)try{document.exitPointerLock()}catch{}};document.onpointerlockchange=()=>{document.pointerLockElement===ee?Dt=!0:Dt&&(Dt=!1,!!1&&!W&&Ut())};var ir=e=>{if((!e||!e.button)&&!W&&ee.requestPointerLock)try{let t=ee.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}},Vt=!1,ze=(e=!0)=>{Ct(),Vt||(Ft&&(Ft.className="secondary-btn"),e&&Y("Where am I? How did I get here?",3),ar.innerText="Resume Game",w(l,-44,4,11),tt(M,70*D,0*D),vt(),Vt=!0),zo(),Ao(),W=!1,In.classList.remove("L","N"),ir()};_t();window.addEventListener("resize",_t);ar.onclick=()=>ze();rr.addEventListener("click",e=>{e.target===rr&&ze()});J[je]=Ut;$n(()=>ze(),Ct);ee.addEventListener("mousedown",e=>{Ct(),ir(e)});st.onchange=_t;cr.onchange=()=>gt=cr.checked?-1:1;sr.onchange=()=>Tn=sr.checked;Rn&&(Rn.onchange=()=>Go(Rn.checked));var _r=()=>{let e=Number(Gn.value)/100;Yo(e),Io(e)};Gn.oninput=_r;Gn.onchange=_r;var o=ee.getContext("webgl2",{alpha:!1,desynchronized:!0,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,stencil:!1}),xr=()=>{Re||(Re=!0,st.checked=!1,document.documentElement.classList.add("sw-gl"),_t())};Re=_c(o);Re&&(st.checked=!1,document.documentElement.classList.add("sw-gl"),_t());var We=o.createFramebuffer();var Ie=(e=10497,t=9729,n=t)=>{o.texParameteri(3553,10242,e),o.texParameteri(3553,10243,e),o.texParameteri(3553,10241,t),o.texParameteri(3553,10240,n)};var pr=`#version 300 es

#define iResolution iR
uniform vec2 iResolution;

// Screen position, in pixels. Bottom left is (0, 0), top right is (iResolution.x-1, iResolution.y-1).
#define fragCoord FC
out vec2 fragCoord;

void main() {
  vec2 t = vec2(float((gl_VertexID & 1) << 2), float((gl_VertexID & 2) << 1));
  gl_Position = vec4(t - 1., 0., 1.);
  fragCoord = t * iResolution * .5;
}
`;var lr=`#version 300 es
precision highp float;

#define MATERIAL_SKY 0
#define MATERIAL_TERRAIN 1
#define MATERIAL_BUILDINGS 2
#define MATERIAL_SCREEN 3

// Sub materials of MATERIAL_BUILDINGS
#define SUBMATERIAL_WOOD -1
#define SUBMATERIAL_CONCRETE 0  // 0 and below have concrete texture.
#define SUBMATERIAL_METAL 1  //>0 is smooth and has specular
#define SUBMATERIAL_BRIGHT_RED 2
#define SUBMATERIAL_DARK_RED 3
#define SUBMATERIAL_BLACK_PURPLE 4
#define SUBMATERIAL_YELLOW 5

const float PI = 3.14159265359;

// Size in pixels of the noise texture
const float NOISE_TEXTURE_SIZE = 512.;

const float COLLISION_TEXTURE_SIZE = 128.;

const float PRERENDERED_TEXTURE_SIZE = 256.;

const int NOISE_TEXTURE_BITMASK = 0x1ff;

// Aspect ratio is fixed to 1.5 by design
const float SCREEN_ASPECT_RATIO = 1.5;

// The field of view, in radians
const float FIELD_OF_VIEW = radians(45.0);

// Projection matrix
const float PROJECTION_LEN = 1. / tan(.5 * FIELD_OF_VIEW);

in vec2 FC;

uniform vec2 iR;
uniform vec3 iP;
uniform vec4 iD;
uniform vec4 iA;
uniform vec4 iB;
uniform vec4 iC;
uniform vec4 iS;
uniform vec4 iX;
uniform mat3 iM;
uniform lowp int iF;

///// I/O /////

// Screen position, in pixels. Bottom left is (0, 0), top right is (iResolution.x-1, iResolution.y-1).
#define fragCoord FC

// Output color
#define oColor oC
out vec4 oColor;

///// Core uniforms /////

// Screen resolution in pixels.
#define iResolution iR

// Camera position
#define iCameraPos iP

// Camera directiom
#define iCameraDir iD.xyz

// Time in seconds
#define iTime iD.w

// Sunlight direction
#define iSunDirection iS.xyz

// Current level of water
#define iWaterLevel iS.w

// Camera rotation matrix
#define iCameraMat3 iM

///// Game object uniforms /////

// Flashlight on
#define iFlashlightOn ((iF & 0x01) != 0)

// Prison Key
#define iGOKeyVisible ((iF & 0x02) != 0)

// Flashlight
#define iGOFlashlightVisible ((iF & 0x04) != 0)

// Antenna key
#define iGOAntennaKeyVisible ((iF & 0x08) != 0)

// Floppy Disk
#define iGOFloppyDiskVisible ((iF & 0x10) != 0)

///// Animation uniforms /////

// Prison Door 0 - closed, 1 - open
#define iAnimPrisonDoor iA.x

// Antenna Door 0-1
#define iAnimAntennaDoor iA.y

// Monument Descend
#define iAnimMonumentDescend iA.z

// Oil Rig Ramp (and lever in antenna room for 0-1 of it)
#define iAnimOilrigRamp iA.w

// the wheel on the rig
#define iAnimOilrigWheel iB.x

// antenna rotation
#define iAnimAntennaRotation iB.y

// elevator height
#define iAnimElevatorHeight iB.z

// submarine position
#define iSubmarineHeight iB.w

// the inner ramp
#define iAnimOilrigInnerRamp iX.x

///// Textures /////

// Noise texture
#define iNoise tN
uniform highp sampler2D iNoise;

// Heightmap texture
#define iHeightmap tH
uniform highp sampler2D iHeightmap;

// Prerendered texture
#define iPrerendered tP
uniform highp sampler2D iPrerendered;

// Screens texture
#define iScreens tS
uniform highp sampler2D iScreens;

//=== STATE ===

// Keep the current epsilon global
float epsilon;

//=== COLORS ===

const vec3 COLOR_SKY = vec3(.4, .8, 1);
const vec3 COLOR_SUN = vec3(1.065, .95, .85);

const vec3 TERRAIN_SIZE = vec3(120., 19., 78.);
const float TERRAIN_OFFSET = 3.;
const float UNDERGROUND_LEVEL = -TERRAIN_OFFSET + 0.0005;

// maximums
const int MAX_ITERATIONS = 100;
const float MIN_DIST = 0.15;
const float MAX_DIST = 150.;
const float HORIZON_DIST = 500.;

float clamp01(float v) {
  return clamp(v, 0., 1.);
}

vec2 clamp01(vec2 v) {
  return clamp(v, 0., 1.);
}

// polynomial smooth min (k = 0.1);
float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.) / k;
  return min(a, b) - h * h * k / 4.;
}

vec4 packFloat(float v) {
  vec4 enc = clamp01(v) * (vec4(1., 255., 65025., 160581375.) * .999998);
  enc = fract(enc);
  enc -= enc.yzww * vec4(1. / 255., 1. / 255., 1. / 255., 0.);
  return enc;
}

float unpackFloat(vec4 rgba) {
  return dot(rgba, vec4(1.0, 1. / 255., 1. / 65025., 1. / 160581375.));
}

/**
 Returns 3D value noise (in .x)  and its derivatives (in .yz).
 Based on https://www.iquilezles.org/www/articles/gradientnoise/gradientnoise.htm by Iq
*/
vec3 noiseDxy(vec2 x) {
  vec4 T = texelFetch(iNoise, ivec2(floor(x)) & NOISE_TEXTURE_BITMASK, 0);
  float xba = T.y - T.x, xca = T.z - T.x;
  float abcd = T.w - xba - T.z;
  vec2 ffract = fract(x), fsquared = ffract * ffract;
  vec2 u = fsquared * (3. - 2. * ffract);
  return vec3((T.x + xba * u.x + xca * u.y + abcd * u.x * u.y),
      (30. * fsquared * (ffract * (ffract - 2.) + 1.)) * (vec2(xba, xca) + abcd * u.yx));
}

int subMaterial = SUBMATERIAL_CONCRETE;
float subMaterialDistance = MAX_DIST;

// Updates the subMaterialDistance and subMaterial if the distance is lower
void updateSubMaterial(int sm, float dist) {
  if (dist < epsilon && dist != subMaterialDistance) {
    subMaterial = sm;
    subMaterialDistance = dist;
  }
}

//=== PRIMITIVES ===
float sphere(vec3 p, float s) {
  return length(p) - s;
}

float cuboid(vec3 p, vec3 s) {
  vec3 d = abs(p) - s;
  return min(max(d.x, max(d.y, d.z)), 0.0) + length(max(d, 0.0));
}

float cube(vec3 p, float s) {
  vec3 d = abs(p) - s;
  return min(max(d.x, max(d.y, d.z)), 0.0) + length(max(d, 0.0));
}

float cylinder(vec3 p, float r, float l) {
  float d = length(p.xy) - r;
  return max(d, abs(p.z) - l);
}

float torus(vec3 p, vec2 t) {
  return length(vec2(length(p.xz) - t.x, p.y)) - t.y;
}

//=== OPERATIONS ===
// hg_sdf: http://mercury.sexy/hg_sdf/
// splits world up with limits
float pModInterval(float value, float size, float start, float stop) {
  float halfsize = size * .5;
  float c = floor((value + halfsize) / size);
  float p = mod(value + halfsize, size) - halfsize;
  return c > stop ? p + size * (c - stop) : c < start ? p + size * (c - start) : p;
}

// Repeat around the origin a number of times
vec2 pModPolar2(vec2 xy, float repetitions) {
  float halfAngle = PI / repetitions;
  float a = mod(atan(xy.y, xy.x) + halfAngle, halfAngle * 2.) - halfAngle;
  return vec2(cos(a), sin(a)) * length(xy);
}

// Repeat around the origin a number of times, also adding a rotation
vec2 pModPolar2Rot(vec2 xy, float repetitions, float additionalRotation) {
  float halfAngle = PI / repetitions;
  float a = mod(atan(xy.y, xy.x) + halfAngle + additionalRotation, halfAngle * 2.) - halfAngle;
  return vec2(cos(a), sin(a)) * length(xy);
}

float opOnion(float sdf, float thickness) {
  return abs(sdf) - thickness;
}

#define ELONGATE(p, h) (p - clamp(p, -h, h))

// Rotation by a dynamic angle
mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, s, -s, c);
}

vec3 invZ(vec3 p) {
  return vec3(p.xy, -p.z);
}

// === GEOMETRY ===
float gameObjectFlashlight(vec3 p) {
  float bounds = length(p) - .3;
  if (bounds > .3)
    return bounds;
  p.xz *= rot(-1.2);
  p.yz *= rot(-.2);
  return min(cylinder(p, .025, .1), max(sphere(p - vec3(0, 0, .12), .05), p.z - .12));
}

float gameObjectKey(vec3 p) {
  float bounds = length(p) - .3;
  if (bounds > .3)
    return bounds;
  float r = cylinder(p, .01, .06);  // shaft
  r = min(r, cylinder(p.yzx + vec3(0, .1, 0), .04, .005));  // handle
  r = min(r, cuboid(p - vec3(0, -.01, .04), vec3(.002, .02, .02)));

  return r;
}

float gameObjectFloppy(vec3 p) {
  float clip = cuboid(p - vec3(.03, 0, 0), vec3(.03, .006, .03));
  updateSubMaterial(SUBMATERIAL_METAL, clip);
  return min(cuboid(p, vec3(.06, .005, .06)), clip);
}

// s is number of segments (*2 + 1, so 5 = 11 segments)
float bridge(vec3 p, float s, float bend) {
  float bounds = length(p) - s * .6;
  if (bounds > 4.) {
    return bounds;
  }

  p.y += cos(p.z * bend / s);
  p.x = abs(p.x);
  float boards = cuboid(p - vec3(.2, 0, 0), vec3(.1, .03, s * .55));
  float ropes = cylinder(p - vec3(.5, 1., 0), .02, s * .55);
  p.z = pModInterval(p.z, .55, -s, s);
  ropes = min(ropes, cylinder(p.xzy - vec3(.5, 0, .5), .02, .5));
  updateSubMaterial(SUBMATERIAL_METAL, ropes);
  boards = min(boards, cuboid(p, vec3(.5, .05, .2)));
  updateSubMaterial(SUBMATERIAL_WOOD, boards);
  return min(boards, ropes);
}

float antennaConsole(vec3 p) {
  float bounds = length(p) - 2.;
  if (bounds > 1.)
    return bounds;
  vec3 q = p;
  q.xy *= rot(-.25);
  float r = cuboid(q + vec3(.2, .25, 0), vec3(.25, .5, .5)) - 0.01;
  q -= vec3(-.13, .25, 0);
  q.z = pModInterval(q.z, .04, -10., 10.);
  q.x = pModInterval(q.x, .04, -3., 3.);
  float keys = cube(q, .01) - .005;
  updateSubMaterial(SUBMATERIAL_METAL, keys);
  r = min(min(r, keys), cuboid(p - vec3(-.45, .2, 0), vec3(.2, .8, .5)) - 0.01);
  return r;
}

float antennaCable(vec3 p) {
  p.zy *= rot(.06);
  p.y += cos(p.z / 20.) * 3.;
  return cylinder(p, 0.01, 27.5);
}

float antennaDoor(vec3 p) {
  float bounds = length(p) - 3.;
  if (bounds > .5)
    return bounds;
  p.xz -= vec2(1., -.05);
  p.zx *= rot(iAnimAntennaDoor * -2.5);  // Door opening animation
  p.xz += vec2(1., -.05);
  float door = cylinder(p, .99, .05);  // the door itself
  vec3 rp = vec3(pModPolar2(p.xy, 8.), p.z);
  return max(door,
      -min(cuboid(rp - vec3(.5, 0, .1), vec3(.02, .1, .1)),  // The monument-style impression
          cylinder(rp - vec3(0, 0, .1), .02, .1)  // key-hole in the center
          ));
}

/* leverState goes from 0-1 - 0 is up, 1 is down */
float lever(vec3 p, float leverState) {
  float bounds = length(p) - 1.;
  if (bounds > 1.)
    return bounds;
  float r = cuboid(p, vec3(.2, .5, .05));
  r = max(r, -cuboid(p, vec3(.03, .2, 1)));
  p.yz *= rot(-PI / 2. * leverState + PI / 4.);
  p.z += .2;
  r = min(r, cylinder(p, .02, .2));
  p.z += .2;
  r = min(r, cylinder(p, .03, .05));
  return r;
}

// rotation.x controls elevation/altitude, rotation.y controls azimuth
float antenna(vec3 p) {
  const float size = 9.;
  float bounds = length(p) - size * 2.;
  if (bounds > 5.)
    return bounds;
  p.y -= size;

  vec3 q = p;
  q.xz *= rot(iAnimAntennaRotation);
  q.xy *= rot(0.5);
  q.y -= size;
  float dishSphere = sphere(q, size);
  float dish = max(opOnion(dishSphere, .01),
      q.y + size / 2.  // cut the sphere part-way up
  );
  dish = min(dish, cylinder(q.xzy + vec3(0, 0, size * .5), .1, size * .5));
  dish = min(dish, sphere(q, .3));
  p.y += size * .75;
  float structure = cuboid(p, size / vec3(4., 2.5, 2.));
  structure = min(structure,
      min(max(opOnion(cylinder(p.xzy - vec3(size / 4., 0, 0), size / 2. - .1, size / 2.5 - .1), .1),
              -min(cylinder(p.zyx - vec3(0, 1.8, 0), 1., 100.),  // hole for the door
                  cylinder(p - vec3(4.5, 2.3, 0), .4, 100.)  // hole for the windows
                  )),
          cylinder(p.xzy - vec3(size / 4., 0, -2.2), size / 2. - .1, size / 3. - .1)  // Floor of the internal room
          ));
  float console = antennaConsole(p - vec3(3, 1.5, 2));
  float door = antennaDoor(p.zyx - vec3(0, 1.8, 6.5));
  float oilrigLever = lever(invZ(p - vec3(3.7, 2, -4)), clamp(iAnimOilrigRamp, 0., 1.));

  p.y -= size * .25;
  structure = max(min(structure, cylinder(p.xzy, size * .05, size * .53)), -dishSphere);
  p -= vec3(7, -2.85, 0);
  p.xy *= rot(-.5);
  structure = min(structure, cuboid(p, vec3(1, 1, .8)) - .01);
  float metalThings = min(dish, door);
  updateSubMaterial(SUBMATERIAL_BRIGHT_RED, oilrigLever);
  updateSubMaterial(SUBMATERIAL_DARK_RED, console);
  updateSubMaterial(SUBMATERIAL_YELLOW, metalThings);

  return min(min(console, structure), min(metalThings, oilrigLever));
}

float monument(vec3 p) {
  float bounds = length(p.xz) - 2.;
  if (bounds > 3.) {
    return bounds;
  }

  float r = cylinder(p.xzy, .2, .5);  // the button mount

  float ph = p.y + iAnimMonumentDescend * 4.;
  if (iGOAntennaKeyVisible) {
    float key = gameObjectKey(vec3(p.x, ph, p.z) + vec3(1.05, -5.05, 1.05));
    if (key < r) {
      updateSubMaterial(SUBMATERIAL_BRIGHT_RED, key);
      r = key;
    }
  }

  float m = cuboid(vec3(pModPolar2(p.xz, 8.), ph).xzy - vec3(1.5, 0, 0), vec3(.1, 5, .2));  // the actual monument
  if (m < r) {
    updateSubMaterial(SUBMATERIAL_BLACK_PURPLE, m);
    r = m;
  }

  float b = cylinder(p.xzy + vec3(0, 0, clamp(iAnimMonumentDescend, 0., .02)), .05, .53);  // the button
  if (b < r) {
    updateSubMaterial(SUBMATERIAL_METAL, b);
    r = b;
  }

  return r;
}

float prison(vec3 ip) {
  vec3 p = ip.zyx - vec3(11, 1.25, -44);

  float bounds = length(p) - 8.;
  if (bounds > 5.)
    return bounds;
  p.y -= 2.;
  float cornerBox = cuboid(p - vec3(-2.7, -1, -1.3), vec3(0.35, .5, .5));
  float structure = max(opOnion(cuboid(p, vec3(4, 1.6, 2)), 0.23),  // The main box
      -min(  // Cut holes for:
          cylinder(p - vec3(0, .5, 0), .8, 100.),  // the windows
          cuboid(p - vec3(4, -.37, 1), vec3(2, 1, .53))  // the door
          ));

  // The door itself & animation
  vec3 q = p - vec3(4, -.77, .5);
  q.xz *= rot(-iAnimPrisonDoor * PI / 2.);
  float door = cuboid(q - vec3(0, .4, .5), vec3(.05, .99, .52));

  // The bars on the windows:
  p.x = pModInterval(p.x, .3, -10., 10.);  // repeat along x
  p.z = abs(p.z);  // mirror on z axis
  float bars = cylinder(p.xzy - vec3(0, 2, .5), .01, 1.);  // draw a single bar
  float woodThings = min(cornerBox, door);
  updateSubMaterial(SUBMATERIAL_METAL, bars);
  updateSubMaterial(SUBMATERIAL_WOOD, woodThings);

  float nearest = min(bars, min(structure, woodThings));

  float gameObjects = MAX_DIST;

  if (iGOFlashlightVisible) {
    gameObjects = gameObjectFlashlight(ip - vec3(-42, 3, 11.2));
  }

  if (iGOKeyVisible) {
    gameObjects = min(gameObjects, gameObjectKey(ip.yzx - vec3(2., 7.4, -45.5)));
  }

  if (gameObjects < nearest) {
    updateSubMaterial(SUBMATERIAL_BRIGHT_RED, gameObjects);
    return gameObjects;
  }
  return nearest;
}

float submarine(vec3 p) {
  // clang-format off
  float bounds = length(p)-9.;
  if (bounds > 1.) {
    return bounds;
  }
  p.xz *= rot(-PI/4.);
  float dock = cuboid(p-vec3(-1.5,1,5), vec3(1,.2,3));
  p.y -= iSubmarineHeight;
  vec3 q = p.xzy - vec3(-2.,0,2.);
  float sub = smin(
    sphere(ELONGATE(p, vec3(6,0,0)), 1.7), //main body
    min(
      cylinder(ELONGATE(q, vec3(.5,0,0)), .4, .5), //the top/periscope thingy
      min(
        cuboid(p-vec3(7.5,0,0), vec3(0.3,2,.05)) - .05,
        cuboid(p-vec3(7.5,0,0), vec3(0.3,.05,2)) - .05
      )
    ),
    0.3
  );
  updateSubMaterial(SUBMATERIAL_DARK_RED, sub);
  return min(dock, sub);
  // clang-format on
}

float oilrig(vec3 p) {
  float bounds = length(p) - 13.;
  if (bounds > 3.) {
    return bounds;
  }

  vec3 absp = abs(p);  // mirror
  vec3 q = vec3(absp.x, abs(p.y - 4.58), absp.z);  // mirror in x & z and y with a translation
  float yellow = lever(invZ(p.xzy - vec3(1.9, -1.5, .2)) * .5, min(1., (6. - iAnimOilrigInnerRamp) * .2)) / .5;
  float platforms =
      max(cuboid(vec3(p.x, abs(p.y - 3.5) - 3.5, p.z), vec3(6, .2, 6)) - .05,  // platforms (mirrored around y=3.5)
          max(-cube(p - vec3(2, 7, 2), 1.5),  // hole in upper platform
              -cube(p - vec3(5.7, 0, 4), .52))  // hole in lower platform for the bridge
      );

  vec3 u = p - vec3(5, 7.6, -2);
  u.xy *= rot(.3);  // rotate the console towards player

  vec3 e = vec3(p.xy, abs(p.z + 2.));  // mirror around z=2
  yellow = min(yellow,
      min(min(cylinder(e.xzy - vec3(-6, 1.1, 8.7), 1., 1.75),  // tank
              cylinder(e.xzy - vec3(-6.5, 1.1, 0), .2, 8.)),  // pipe from tanks to sea
          cylinder(vec3(p.z, abs(p.y - 7.6), p.x) - vec3(-3, .2, 0), .1, 5.)));  // pipes from console to tank

  float metal =
      min(min(min(cylinder(vec3(absp.xz, p.y) - vec3(5, 5, 0), .5, 8.3),  // main platform cylinders
                  cylinder(q.zyx - vec3(5.3, 3.5, 0), .05, 5.3)),  // guard rails
              max(cylinder(q - vec3(5.3, 3.5, 0), .05, 5.3),  // guard rails
                  -cube(p - vec3(5, .7, 4), .8)  // cut a hole in the guard rails where the bridge will connect
                  )),
          cuboid(u, vec3(.5, .6, 1.5)) - 0.05  // console
      );

  updateSubMaterial(SUBMATERIAL_METAL, metal);

  vec3 r = p - vec3(2, 3.59, -.1);
  r.zy *= rot(-PI / 4.);
  r.y -= iAnimOilrigInnerRamp;
  yellow = min(yellow, cuboid(r, vec3(1, 5.1, .02)) - .05);  // ramp from lower platform to upper
  updateSubMaterial(SUBMATERIAL_YELLOW, yellow);
  float result = min(min(platforms, yellow), metal);

  vec3 t = u - vec3(0, .8, 0);
  if (length(t) - 1. < 2.) {  // Wheel
    float wheel =
        min(min(torus(t, vec2(.5, .02)), cylinder(t.xzy + vec3(0, 0, .5), .02, .5)),  // center-column of spokes
            cylinder(vec3(pModPolar2Rot(t.xz, 5., iAnimOilrigWheel), t.y).zyx - vec3(0, 0, .25), .01, .25));  // spokes
    if (wheel < result) {
      updateSubMaterial(SUBMATERIAL_BRIGHT_RED, wheel);
      result = wheel;
    }
  }
  return result;
}

float oilrigBridge(vec3 p) {
  vec3 q = p.zyx - vec3(4, -1, 17);
  q.zy *= rot(-.19);
  q.z -= 19. - iAnimOilrigRamp;  // 0: sticking out of sand slightly, 19 - connected with the oil rig
  return min(bridge(q, 21., 0.), cylinder(q.xzy + vec3(0, 10.5, 6), 0.15, 5.));
}

float guardTower(vec3 ip) {
  vec3 p = ip - vec3(8.7, 9.3, 37);

  // clang-format off
  float bounds = length(p.xz) - 5.;
  if (bounds > 4.) {
    return bounds;
  }

  vec3 q = vec3(pModPolar2(p.xz, 6.), p.y).xzy;
  vec3 z = vec3(q.x, pModInterval(p.y, 1.5, -3., 7.), q.z);

  float structure = max(
      max(
        min(
          cylinder(p.xzy,1.1,12.),  //outer cylinder
          max(
            opOnion(cylinder(p.xzy-vec3(0,0,14.),4.,2.), .2),  //top part
            -cuboid(q-vec3(4.,14,0),vec3(1., 1., 2.))  //cut out the windows
          )
        ),
        -min(
          cylinder(p.xzy,1.,13.),  //cut hole down center (not using opOnion, because want to cut out the end too)
          cuboid(z-vec3(1.,0,0),vec3(.2, .3, .13)) //cut out the slits
        )
      ),
      -cuboid(p+vec3(0,7,1), vec3(.8,1.2,.8))  //cut doorway out
  );

  vec3 l = vec3(p.x, p.y - iAnimElevatorHeight, p.z);

  float elevator = cylinder(l.xzy,1.,11.);  //elevator

  l.y = pModInterval(l.y, 1.5, -7., 7.);

  elevator = max(
    elevator,
    -torus(l,vec2(1.,.01))
  );

  vec3 k = vec3(p.x - .8, pModInterval(p.y-12.7, 20.5, -1., 0.), p.z +.9);

  float elevatorButton = sphere(k-vec3(0, .5, 0), .06);
  float buttonPost = min(
    cylinder(k.xzy, .05, .5),
    min(
      cuboid(k-vec3(0, .5, 0), vec3(.05,.1,.1)),
      elevatorButton
    )
  );
  updateSubMaterial(SUBMATERIAL_BRIGHT_RED, elevatorButton);
  updateSubMaterial(SUBMATERIAL_METAL, buttonPost);
  updateSubMaterial(SUBMATERIAL_YELLOW, elevator);

  float nearest = min(
    min(structure, min(buttonPost, elevator)),
    cuboid(p+vec3(0,10.3,3), vec3(1.1,2.,3.)) //the platform to the bottom lift section
  );

  if (iGOFloppyDiskVisible) {
    float floppyNearest = gameObjectFloppy(ip - vec3(12.15, 22.31, 38.65));
    if (floppyNearest < nearest) {
      updateSubMaterial(SUBMATERIAL_BRIGHT_RED, floppyNearest);
      return floppyNearest;
    }
  }

  return nearest;
  // clang-format on
}

vec2 screenCoords;
float screen(vec3 p, vec3 screenPosition, vec2 size) {
  p -= screenPosition;
  float bounds = length(p) - 2.;
  if (bounds > .5)
    return bounds;
  p.xz *= rot(PI / 2.);
  screenCoords = (size - p.xy) / (size * 2.);
  float screen = cuboid(p, vec3(size.xy, 0.01));
  return screen;
}

float terrain(vec3 p) {
  vec3 d = abs(vec3(p.x, p.y + TERRAIN_OFFSET, p.z)) - vec3(TERRAIN_SIZE.x * .5, 0., TERRAIN_SIZE.z * .5);
  if (d.x < 0. && d.z < 0.) {
    d.y -= unpackFloat(textureLod(iHeightmap, p.xz / TERRAIN_SIZE.xz + .5, 0.)) * TERRAIN_SIZE.y;
  }
  return min(d.y, 0.0) + length(max(d, 0.0));
}

float nonTerrain(vec3 p) {
  float b = bridge(p - vec3(45, 1.7, 22.4), 10., 2.);
  float a = antenna(p - vec3(2, 10, 2));
  float m = monument(p - vec3(47.5, 3.5, 30.5));
  float pr = prison(p);
  vec3 oilrigCoords = p - vec3(26, 5, -58);
  oilrigCoords.xz *= rot(PI / 2. + 0.4);
  float o = oilrig(oilrigCoords);
  float ob = oilrigBridge(oilrigCoords);
  float aoc = antennaCable(oilrigCoords.zyx - vec3(-2, 9.7, 32.5));
  float guardTower = guardTower(p);
  float submarine = submarine(p - vec3(-46, -.5, -30));
  float structures = min(min(min(b, a), min(m, pr)), min(o, min(ob, min(guardTower, submarine))));

  if (aoc < structures) {
    updateSubMaterial(SUBMATERIAL_METAL, aoc);
    return aoc;
  }

  updateSubMaterial(SUBMATERIAL_CONCRETE, structures);
  return structures;
}

int material = MATERIAL_SKY;

float distanceToNearestSurface(vec3 p) {
  float t = terrain(p);
  if (t <= epsilon) {
    material = MATERIAL_TERRAIN;
    return t;
  }
  float n = nonTerrain(p);
  float s = screen(p, vec3(4.76, 14.42, 4), vec2(.45, .29));
  float sn = min(s, n);
  if (t < sn) {
    material = MATERIAL_TERRAIN;
    return t;
  }
  material = s <= n ? MATERIAL_SCREEN : MATERIAL_BUILDINGS;
  return sn;
}

vec3 computeNonTerrainNormal(vec3 p) {
  const vec2 S = vec2(0.001, 0);
  return normalize(vec3(nonTerrain(p + S.xyy), nonTerrain(p + S.yxy), nonTerrain(p + S.yyx)) - nonTerrain(p));
}

vec3 computeTerrainNormal(vec3 p, float dist) {
  vec2 S = vec2(mix(0.03, 0.001, min(dist / TERRAIN_SIZE.x, 1.)), 0);
  return normalize(vec3(terrain(p + S.xyy), terrain(p + S.yxy), terrain(p + S.yyx)) - terrain(p));
}

float rayTraceGround(vec3 p, vec3 dir) {
  float t = (-TERRAIN_OFFSET - p.y) / dir.y;
  return t >= 0. && t < HORIZON_DIST ? t : HORIZON_DIST;
}

float rayMarch(vec3 p, vec3 dir, float min_epsilon, float dist) {
  float result = HORIZON_DIST;
  float prevNear = min_epsilon;

  for (int i = 0;; i++) {
    vec3 hit = p + dir * dist;

    epsilon = min_epsilon * max(dist, 1.);

    if (hit.y <= UNDERGROUND_LEVEL || dist >= MAX_DIST) {
      float t = (-TERRAIN_OFFSET - p.y) / dir.y;
      if (t >= 0. && t < HORIZON_DIST) {
        material = MATERIAL_TERRAIN;
        return t;
      }
      break;  // Nothingness...
    }

    if (hit.y > 45.) {
      break;  // Too high
    }

    float nearest = distanceToNearestSurface(hit);

    if (nearest < 0.) {
      dist -= prevNear;
      nearest = prevNear / 2.;
    }

    dist += nearest;

    if (nearest <= epsilon || i >= MAX_ITERATIONS) {
      return dist;
    }

    prevNear = nearest;
  }

  material = MATERIAL_SKY;
  return HORIZON_DIST;
}

#define SHADOW_ITERATIONS 50
float getShadow(vec3 p, float camDistance, vec3 n, float res) {
  float dist = clamp(camDistance * 0.005, 0.01, .1);  // start further out from the surface if the camera is far away

  p = p + n * dist;  // Jump out of the surface by the normal * that dist

  float maxHitY = iWaterLevel - epsilon * 2.;

  for (float i = 1.; i < float(SHADOW_ITERATIONS); i++) {
    vec3 hit = p + iSunDirection * dist;

    if (dist >= 80. || hit.y > 45. || hit.y < maxHitY || length(p) >= MAX_DIST) {
      break;  // Nothing to render so far
    }

    float nearest = nonTerrain(hit);

    float shadowEpsilon = max(epsilon, 0.01 * min(1., dist) + i * (.01 / float(SHADOW_ITERATIONS)));
    if (nearest <= shadowEpsilon) {
      return 0.;  // Hit or inside something.
    }

    res = min(res, 85. * nearest / dist);
    if (res < 0.078) {
      return 0.;  // Dark enough already.
    }

    dist += nearest + epsilon;
  }
  return res;
}

float rayTraceWater(vec3 p, vec3 dir) {
  float t = (iWaterLevel - p.y) / dir.y;
  return min(t >= 0. ? t : HORIZON_DIST, HORIZON_DIST);
}

// Inspired from https://www.shadertoy.com/view/Xl2XRW
vec3 waterFBM(vec2 p) {
  vec3 f = vec3(0);
  float tot = 0.;
  float a = 1.;

  float flow = 0.;
  float distToCameraRatio = (1. - length(iCameraPos.xz - p) / HORIZON_DIST);
  float octaves = 5. * distToCameraRatio * distToCameraRatio;
  for (float i = 0.; i < octaves; ++i) {
    p += iTime * .5;
    flow *= -.75;
    vec3 v = noiseDxy(p + sin(p.yx * .5 + iTime * .5) * .5);
    f += v * a;
    p += v.yz * .43;
    p *= 2.;
    tot += a;
    a *= .75;
  }
  return f / tot;
}

vec3 applyFog(vec3 rgb, float dist, vec3 rayDir) {
  float dRatio = min(dist / HORIZON_DIST, 1.);

  float fogAmount = clamp01(pow(dRatio, 3.5) + 1.0 - exp(-dist * 0.005));
  float sunAmount = max(dot(rayDir, iSunDirection), 0.0);
  vec3 fogColor = mix(COLOR_SKY, COLOR_SUN, pow(sunAmount, 10.0));
  return mix(rgb, fogColor, fogAmount);
}

vec3 intersectWithWorld(vec3 p, vec3 dir) {
  vec4 packed = texelFetch(iPrerendered, ivec2(fragCoord * PRERENDERED_TEXTURE_SIZE / iResolution), 0);
  float unpacked = uintBitsToFloat(
      (uint(packed.x * 255.) << 24 | uint(packed.y * 255.) << 16 | uint(packed.z * 255.) << 8 | uint(packed.w * 255.)));

  float dist = rayMarch(p, dir, 0.001, unpacked);
  float wdist = rayTraceWater(p, dir);

  vec3 color;
  vec3 normal = vec3(0, 1, 0);
  float mdist = dist;

  if (material == MATERIAL_SCREEN) {
    return iAnimAntennaRotation > 0. ? texture(iScreens, screenCoords).xyz : vec3(0);
  }

  vec3 hit = p + dir * dist;

  bool isWater = wdist < HORIZON_DIST && wdist < dist;
  vec3 waterColor;
  float waterOpacity = 0.;
  if (isWater) {
    waterOpacity = mix(0.2, 1., clamp01((dist - wdist) / TERRAIN_OFFSET));

    vec3 waterhit = p + dir * wdist;
    vec3 waterXYD = mix(vec3(0),
        waterFBM(waterhit.xz * (.7 - iWaterLevel * .02)) * (1. - length(waterhit) / (.9 * HORIZON_DIST)), waterOpacity);

    normal = normalize(vec3(waterXYD.y, 1., waterXYD.x));

    wdist -= abs(waterXYD.z) * waterOpacity * .6;
    mdist = wdist;

    waterColor = mix(vec3(.25, .52, .73), vec3(.15, .62, .83), clamp01(abs(waterXYD.z) - waterOpacity));
  }

  int mat = material;
  int submat = subMaterial;
  if (material == MATERIAL_SKY) {
    color = COLOR_SKY;
  } else {
    vec3 hitNormal;

    if (hit.y <= UNDERGROUND_LEVEL) {
      hitNormal = vec3(0, 1, 0);
      color = vec3(1, 1, 1);
    } else {
      color = vec3(.8);

      switch (mat) {
        case MATERIAL_TERRAIN:
          hitNormal = computeTerrainNormal(hit, dist);

          color = mix(vec3(.93, .8, .64),
                      mix(vec3(.69 + texture(iNoise, hit.xz * 0.0001).x, .67, .65), vec3(.38, .52, .23),
                          dot(hitNormal, vec3(0, 1, 0))),
                      clamp01(hit.y * .5 - 1.)) +
              texture(iNoise, hit.xz * 0.15).x * 0.1 + texture(iNoise, hit.xz * 0.01).y * 0.1;
          ;
          break;
        case MATERIAL_BUILDINGS:
          hitNormal = computeNonTerrainNormal(hit);

          switch (submat) {
            case SUBMATERIAL_METAL: color = vec3(1); break;  // extra bright
            case SUBMATERIAL_BRIGHT_RED: color = vec3(1, 0, 0); break;
            case SUBMATERIAL_DARK_RED: color = vec3(.5, 0, 0); break;
            case SUBMATERIAL_BLACK_PURPLE: color = vec3(.2, .1, .2); break;
            case SUBMATERIAL_YELLOW: color = vec3(1, .95, .8); break;
            case SUBMATERIAL_WOOD: color = .8 * vec3(.8, .6, .4); break;
            default:
              vec4 concrete = (texture(iNoise, hit.xy * .35) * hitNormal.z +
                  texture(iNoise, hit.yz * .35) * hitNormal.x + texture(iNoise, hit.xz * .35) * hitNormal.y - 0.5);
              color += 0.125 * (concrete.x - concrete.y + concrete.z - concrete.w);
              break;
          }
      }

      normal = normalize(mix(hitNormal, normal, waterOpacity));
    }
  }

  float specular = isWater || (mat == MATERIAL_BUILDINGS && submat > SUBMATERIAL_CONCRETE)
      ? pow(clamp01(dot(iSunDirection, reflect(dir, normal))), 50.)
      : 0.;

  float lambert1 = clamp01(dot(iSunDirection, normal));
  float lambert2 = clamp01(dot(iSunDirection * vec3(-1, 1, -1), normal));

  float lightIntensity = lambert1 + lambert2 * .15;
  if (mat == MATERIAL_TERRAIN) {
    lightIntensity = pow(lightIntensity * mix(.9, 1.02, lambert1 * lambert1), 1. + lambert1 * .6);
  }

  lightIntensity = mix(lightIntensity, lambert1, waterOpacity);

  float shadow = 1.;
  if (material != MATERIAL_SKY) {
    shadow = getShadow(p + dir * mdist, mdist, normal, 1.);
  }

  // Flashlight
  if (iFlashlightOn && dist < 20.) {
    float flashLightShadow = pow(clamp(dot(iCameraDir, dir), 0., 1.), 32.) * smoothstep(10., 0., dist);
    lightIntensity += flashLightShadow * max(dot(normal, -dir), 0.) * (1. - lightIntensity);
    shadow += flashLightShadow * (1. - shadow);
  }

  color = mix(color, waterColor, waterOpacity);
  color = (color * (COLOR_SUN * lightIntensity) + specular) * mix(0.38 + (1. - lightIntensity) * .2, 1., shadow);

  return applyFog(color, mdist, dir);
}

/**********************************************************************/
/* collision shader
/**********************************************************************/

void main_c() {
  vec3 ray = vec3(0, 0, 1);
  ray.xz *= rot(fragCoord.x * (2. * PI / COLLISION_TEXTURE_SIZE) + PI);
  oColor = packFloat(.2 -
      distanceToNearestSurface(
          vec3(iCameraPos.x, iCameraPos.y + (fragCoord.y / (COLLISION_TEXTURE_SIZE * .5) - 1.) - .8, iCameraPos.z) +
          normalize(ray) * MIN_DIST));
}

/**********************************************************************/
/* prerender shader
/**********************************************************************/

void main_p() {
  vec2 screen = fragCoord / (PRERENDERED_TEXTURE_SIZE * .5) - 1. + .5 / PRERENDERED_TEXTURE_SIZE;
  float aspect = iX.y > 0.1 ? iX.y : SCREEN_ASPECT_RATIO;

  vec3 ray = normalize(iCameraMat3 * vec3(screen.x * -aspect, screen.y, PROJECTION_LEN));

  float dist = rayMarch(iCameraPos, ray, 1.2 / PRERENDERED_TEXTURE_SIZE, MIN_DIST);

  uint packed = floatBitsToUint(dist >= MAX_DIST ? MAX_DIST : dist - epsilon);
  oColor = vec4(float((packed >> 24) & 0xffu) / 255., float((packed >> 16) & 0xffu) / 255.,
      float((packed >> 8) & 0xffu) / 255., float(packed & 0xffu) / 255.);
}

/**********************************************************************/
/* main shader
/**********************************************************************/

// Main shader
void main_m() {
  vec2 screen = fragCoord / (iResolution * .5) - 1.;
  float aspect = iX.y > 0.1 ? iX.y : SCREEN_ASPECT_RATIO;

  vec3 ray = normalize(iCameraMat3 * vec3(screen.x * -aspect, screen.y, PROJECTION_LEN));

  oColor = vec4(intersectWithWorld(iCameraPos, ray), 1);
}

/**********************************************************************/
/* heightmap shader
/**********************************************************************/

float heightmapCircle(vec2 coord, float centerX, float centerY, float radius, float smoothness) {
  vec2 dist = coord - vec2(centerX, centerY);
  return clamp01(1. - smoothstep(radius - (radius * smoothness), radius, dot(dist, dist) * 4.));
}

void main_h() {
  vec2 coord = fragCoord / (iResolution * 0.5) - 1., size = vec2(1.3, 1.), derivative = vec2(0.);
  float heightA = 0., heightB = 1., persistence = 1., normalization = 0., octave = 1.;
  for (; octave < 11.;) {
    vec3 noisedxy = noiseDxy(21.1 + (coord * size) * rot(octave++ * 2.4));
    derivative += noisedxy.yz;
    heightA += persistence * (1. - noisedxy.x) / (1. + dot(derivative, derivative));
    heightB += persistence * (.5 - noisedxy.x);
    normalization += persistence;
    persistence *= 0.5;
    size *= 1.8;
  }
  heightA /= normalization;
  heightB *= .5;
  float tmask = (length((coord * (1.2 - heightB + heightA))) *
            clamp01(heightB + .55 - .5 * heightA * coord.x * (1. - coord.y * .5))),
        circles = heightmapCircle(coord, -.45, -.52, 1., 2.3) + heightmapCircle(coord, -.6, -.1, 1., 3.3) +
      heightmapCircle(coord, .6, -.7, 1., 5.) + heightmapCircle(coord, .84, .84, heightA, heightB * 5.);
  tmask = clamp01(1. - smin(tmask, 1. - mix(0., heightA * 2., circles), .05 + heightB * .5));
  vec2 distHV = 1. - abs(coord) + heightA * .04;
  tmask = smin(tmask, smin(distHV.x, distHV.y, 0.3) * 2., .1);
  oColor = packFloat(smin(heightA, tmask, 0.01) * 1.33 - .045);
}`;var Ce=e=>{re(`${Ce.name} ${e}`);let t=o.createProgram();Yn(`compile-shader-${name}`,"app.js");let n=(L,h)=>{let G=o.createShader(L);return o.shaderSource(G,h),o.compileShader(G),qn(o,G,{title:L===35633?"vertex shader":"fragment shader",context:`compile-shader-${e}`,file:"app.js"}),o.attachShader(t,G),G},r=n(35633,pr),c=n(35632,lr.replace(`main_${e}`,"main"));o.linkProgram(t),Zn(o,t,{title:"shader program",context:`compile-shader-${name}`,file:"app.js"}),o.useProgram(t);let s=o.getUniformLocation(t,"tN"),x=o.getUniformLocation(t,"tH"),_=o.getUniformLocation(t,"tP"),E=o.getUniformLocation(t,"tS"),p=o.getUniformLocation(t,"iR"),d=o.getUniformLocation(t,"iM"),f=o.getUniformLocation(t,"iS"),I=o.getUniformLocation(t,"iP"),T=o.getUniformLocation(t,"iD"),N=o.getUniformLocation(t,"iF"),H=o.getUniformLocation(t,"iA"),q=o.getUniformLocation(t,"iB"),Z=o.getUniformLocation(t,"iX");[s,x,_,E].map((L,h)=>o.uniform1i(L,h));let j=(L,h,G)=>{o.viewport(0,0,L,h),o.useProgram(t),o.uniform2f(p,L,h);let g=S(X*2+3)*.2;me(w(P,.4+ae(X*.02)*.1,.44+S(X*.02)*.1-.05,-.38)),o.uniform4f(f,P.x,P.y,P.z,g),o.uniform3f(I,l.x,l.y+(G?0:un),l.z),o.uniform4f(T,C.x,C.y,C.z,X),o.uniformMatrix3fv(d,!1,mn),o.uniform1i(N,(u._flashlight._active&&1)|(u._key._visible&&2)|(u._flashlight._visible&&4)|(u._antennaKey._visible&&8)|(u._floppyDisk._visible&&16)),o.uniform4f(H,i._prisonDoor._value,i._antennaDoor._value,i._monumentDescend._value,i._oilrigRamp._value),o.uniform4f(q,i._oilrigWheel._value,i._antennaRotation._value,i._elevatorHeight._value,Q(0,i._submarine._value)+g),o.uniform4f(Z,6-i._oilrigRamp2._value*6,at/Math.max(1,it),0,0)};return!1,ce(`${Ce.name} ${e}`),j},pt,lt,Et,ur=()=>{zn(()=>{pt&&o.deleteProgram(pt._program),lt&&o.deleteProgram(lt._program),Et&&o.deleteProgram(Et._program)}),pt=Ce("m"),lt=Ce("c"),Et=Ce("p")};var Pt=4096,mr=o.createTexture(),wt=()=>{re(wt),o.activeTexture(33985),o.bindTexture(3553,mr),o.texImage2D(3553,0,6408,Pt,Pt,0,6408,5121,null),o.bindFramebuffer(36160,We),o.framebufferTexture2D(36160,36064,3553,mr,0),Ce("h")(Pt,Pt),o.drawArrays(4,0,3),o.generateMipmap(3553),Ie(33071,9987,9729),o.bindFramebuffer(36160,null),ce(wt)};var k=512,fc=o.createTexture(),Xt=()=>{re(Xt),o.activeTexture(33984),o.bindTexture(3553,fc);let e=new Uint8Array(k*k*4),t=345,n=737,r=1082,c=254265;for(let s=0;s<k;++s){let x=s*(k*4),_=((s-1)%k+k)%k*(k*4);for(let E=0;E<k;++E){let p=n<<9,d=t*5;d=(d<<7|d>>>25)*9,r^=t,c^=n,n^=r,t^=c,r^=p,c=c<<11|c>>>21,d&=255;let f=E*4,I=((E-1)%k+k)%k*4;e[f+x]=d,e[I+x+1]=d,e[f+_+2]=d,e[I+_+3]=d}}o.texImage2D(3553,0,6408,k,k,0,6408,5121,e),o.hint(33170,4354),o.generateMipmap(3553),Ie(10497,9987,9729),ce(Xt)};var Nn=100,te=128,dr=o.createTexture(),Rr=o.createFramebuffer(),Ke=new Uint8Array(te*te*4);Jn(Ke,te,te);var vn=(e,t)=>{let n=t*te*4+e*4;return Hn(Ke[n],Ke[n+1],Ke[n+2],Ke[n+3])},Tr=e=>-(oe*(e-64)/64)-oe/2,Ir=()=>{o.activeTexture(33989),o.bindTexture(3553,dr),o.texImage2D(3553,0,6408,te,te,0,6408,5121,null),o.bindFramebuffer(36160,Rr),o.framebufferTexture2D(36160,36064,3553,dr,0)},kt=6,Lr=NaN,fr=NaN,Ar=NaN,Gr=()=>{kt=6},br=(e=!1)=>{let t=Math.abs(l.x-Lr)>5e-4||Math.abs(l.y-fr)>5e-4||Math.abs(l.z-Ar)>5e-4;if(!e&&!t&&kt<=0)return;kt>0&&kt--,lt(te,te,!0),o.bindFramebuffer(36160,Rr),o.drawArrays(4,0,3),o.readPixels(0,0,te,te,6408,5121,Ke),o.bindFramebuffer(36160,null);let n=0;for(let _=0;_<128;_++){let E=-99;for(let p=0;p<32;p++)E=De(vn(_,p),E);n+=E}let r=n/128-.2,c=0,s=0;for(let _=32;_<96;++_)for(let E=0;E<64;++E){let p=E+64,d=vn(E,_),f=vn(p,_),I=Tr(E),T=Tr(p),N=ae(I)*d+ae(T)*f,H=S(I)*d+S(T)*f;be(N)>be(c)&&(c=N),be(H)>be(s)&&(s=H)}l.x+=c,l.y=De(l.y+r,.9),l.z+=s;let x=nn(l);x>=Nn&&(l.x*=Nn/x,l.z*=Nn/x),Lr=l.x,fr=l.y,Ar=l.z};var ne=512,Ic=[o.createTexture(),o.createTexture(),o.createTexture(),o.createTexture()],Sr=-1,On=e=>{let t=Ic[e];return Sr!==e&&(Sr=e,o.activeTexture(33987),o.bindTexture(3553,t)),t},gn=document.createElement("canvas");gn.width=512;gn.height=512;var a=gn.getContext("2d"),Ht=e=>{On(e);let t=a.getImageData(0,0,ne,ne);o.texImage2D(3553,0,6408,ne,ne,0,6408,5121,t),Ie(33071)},Nr=(e,t)=>{a.beginPath();for(let n=-5;n<ne+5;n++){let r=(S(n*.05)+S(n*e/3e3+t*qe/360))*25+100;n<-4?a.moveTo(n,r):a.lineTo(n,r)}a.stroke()},Wt=()=>{a.fillStyle="#000015",a.fillRect(0,0,ne,ne),a.strokeStyle="#f00",Nr(70,300),a.globalCompositeOperation="lighter",a.strokeStyle="#0ff",Nr(m._frequency,m._phase),a.globalCompositeOperation="source-over",a.fillStyle="#ff0",a.fillText("Satellite Frequency Alignment",10,20),a.fillText("Frequency",7,260),a.fillText("Phase",280,380),a.strokeStyle="#0a0",a.strokeRect(130,170,370,180),a.beginPath(),a.arc(135+m._phase,175+m._frequency,8,0,qe),a.fill(),m._state>=4&&(a.fillStyle="#000015",a.fillRect(0,160,ne,ne),a.strokeRect(20,180,472,120),a.fillStyle="#ff0",a.fillText("\u{1F6F0}\uFE0F Satellite Frequency Found",80,230),a.fillText("Autonomous Submarine Activated",75,260)),Ht(3)},Yt=(e,t)=>{m._state===3&&(m._frequency=le(m._frequency+e,0,170),m._phase=le(m._phase+t,0,360),m._frequency===70&&m._phase===300&&(m._state=4,u._submarine._visible=!0,V(i._submarine)),Wt())};J[ie]=()=>Yt(-5,0);J[Se]=()=>Yt(5,0);J[_e]=()=>Yt(0,-5);J[Ne]=()=>Yt(0,5);var zt=()=>{re(zt),a.lineWidth=5,a.scale(1,1.3),a.fillStyle="#000015",a.fillRect(0,0,ne,ne),a.font="17px monospace",a.fillStyle="#aee",a.fillText("Memory Core: 132020K",10,100),a.fillText("Launching xx142-b2.exe",10,124),a.fillText("Antenna self test",10,146),a.fillText("Activating radio",10,170),a.fillStyle="#8f8",a.fillText("OK",245,100),a.fillText("OK",245,124),a.fillText("OK",245,146),a.fillStyle="#f66",a.fillText("FAIL",245,170),a.fillText("Insert floppy disk and press E to continue",42,280),a.font="20px monospace",a.fillText("\u{1F4BE} ERROR 404 - data disk not found",48,250),a.fillStyle="#4f8aff",a.fillText("\u2B23 JS13K Modular Bios v.13",10,30),Ht(0),a.strokeStyle="#f00",a.strokeRect(20,220,472,80),Ht(1),a.strokeStyle="#bb0",a.fillStyle="#000",a.fillRect(20,220,472,80),a.strokeRect(20,220,472,80),a.fillStyle="#bb0",a.fillText("Loading data disk...",150,265),Ht(2),Wt(),ce(zt)};var dt=256,vr=o.createTexture(),Kt=()=>{re(Kt),o.activeTexture(33986),o.bindTexture(3553,vr),o.texImage2D(3553,0,6408,dt,dt,0,6408,5121,null),Ie(33071,9728),o.bindFramebuffer(36160,We),o.framebufferTexture2D(36160,36064,3553,vr,0),o.bindFramebuffer(36160,null),ce(Kt)};var Or=[u,b,i,m,l,M];function gr(e,t){for(let n in t)typeof t[n]=="object"?gr(e[n],t[n]):e[n]=t[n]}var Mr="ISLAND_NOT_FOUND",Sc=()=>{Vt&&(localStorage.setItem(Mr,JSON.stringify(Or)),Y("Saved",2),ze(!1),Bt.className="secondary-btn")},hr=()=>localStorage.getItem(Mr),Nc=()=>{let e=hr();e&&(To(),ze(!1),gr(Or,JSON.parse(e)),vt(),Gr(),document.body.classList.toggle("flashlight-on",!!u._flashlight._active),tr(),Y("Game loaded",2),Wt())};Ft.onclick=Sc;Bt.onclick=Nc;Bt.className=hr()?"secondary-btn":"secondary-btn X";setTimeout(()=>{Xt(),wt(),zt(),Kt(),Ir(),ur(),Ho(),Ut(),window.OWA?.ready?.();let e=0,t=Kn(n=>{if(requestAnimationFrame(t),Wn(),!mo(n,W,Re)){Jt(X);return}let r=performance.now();Vo(),W||(Mo(),u._submarine._gameEnded||br(Ot),go(),Lo(),nr(!0),bo(l.x,l.y,l.z,X,we,!!y[$e])),ft(l),Et(dt,dt),o.bindFramebuffer(36160,We),o.drawArrays(4,0,3),o.bindFramebuffer(36160,null),On(Q(m._state||X&1,3)),pt(at,it),o.drawArrays(4,0,3),!Re&&performance.now()-r>160?++e>=2&&xr():e=0,Jt(X)},{rethrow:!1,file:"app.js"});requestAnimationFrame(t)},99);})();
