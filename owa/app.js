(()=>{var{isFinite:rn,isInteger:Ur,isNaN:Pr,isSafeInteger:wr,parseFloat:Xr,parseInt:Hr,MAX_VALUE:kr,MIN_VALUE:zr,NEGATIVE_INFINITY:Wr,POSITIVE_INFINITY:Yr,MAX_SAFE_INTEGER:Kr,MIN_SAFE_INTEGER:qr,EPSILON:Zr}=Number,{abs:Le,acos:cn,acosh:jr,asin:Jr,asinh:Qr,atan:$r,atanh:ec,atan2:tc,ceil:sn,cbrt:nc,expm1:oc,clz32:rc,cos:te,cosh:cc,exp:sc,floor:Ot,fround:ac,hypot:ic,imul:_c,log:xc,log1p:pc,log2:lc,log10:Ec,max:Se,min:k,random:an,round:_n,sign:xn,sin:I,sinh:mc,sqrt:et,tan:uc,tanh:dc,trunc:Lc,E:Tc,LN10:Ac,LN2:Rc,LOG10E:fc,LOG2E:Ic,PI:Z,SQRT1_2:Gc,SQRT2:bc}=Math;var Ce=Z*2,Sc=Z/2,Nc=Z/4,vc=Z/6,v=Z/180,Oc=180/Z;var ie=(e,t,n)=>k(Se(e,t),n);var Mt=e=>e-Ce*Ot((e+Z)/Ce);var pn=(e,t)=>e+t,ln=(e,t)=>e-t,En=(e,t)=>e*t,mn=(e,t)=>e/t;var un=(e,t,n,r)=>e/255+t/65025+n/16581375+r/40948250625;var j=e=>{},J=e=>{},dn=e=>{},Ln=()=>{},gt=e=>{};var Tn=(e,t)=>{};var An=(e,t)=>e,Rn=(e,t,n)=>{},fn=(e,t,n)=>{},tt=e=>{},In=e=>{},Gn=e=>{},bn=(e,t,n)=>{};var yt=null,ht=null,Sn=(e,t)=>{yt=e,ht=t},ne=1,Te=2,oe=3,Ae=4,Ct=5,De=6,nt=7,Fe=8,Ve=10,Be=11,C=[],z={},Nn={w:ne,W:ne,z:ne,Z:ne,ArrowUp:ne,s:Te,S:Te,ArrowDown:Te,a:oe,A:oe,q:oe,Q:oe,ArrowLeft:oe,d:Ae,D:Ae,ArrowRight:Ae,Shift:Ct,e:De,E:De," ":De,f:nt,F:nt,Escape:Fe,M:Fe,m:Fe};!1;var vn=(e,t)=>{if((e.key===" "||e.key==="ArrowUp"||e.key==="ArrowDown"||e.key==="ArrowLeft"||e.key==="ArrowRight")&&e.preventDefault(),w){C.length=0,t&&!e.repeat&&(e.key===" "||e.key==="Enter")&&(e.preventDefault(),yt&&yt());return}if(!e.keyCode||e.metaKey||!document.activeElement)C.length=0;else{t&&ht&&ht();let n=Nn[e.key]|0;t&&z[n]&&z[n](e.repeat),C[n]=t}};window.addEventListener("keydown",e=>vn(e,!0));window.addEventListener("keyup",e=>vn(e,!1));window.addEventListener("blur",()=>{C.length=0});var L=(e,t,n)=>({x:e,y:t,z:n}),xe=(e=0)=>({x:e,y:e,z:e}),D=xe(),Dt=xe(),Hc=xe(),kc=xe(),zc=xe(0),Wc=xe(1),Yc=L(1,0,0),On=L(0,1,0),Kc=L(0,0,1);var F=(e,t,n,r)=>(e.x=t,e.y=n,e.z=r,e);var Mn=(e,{x:t,y:n,z:r},s,a)=>F(e,a(t,s.x),a(n,s.y),a(r,s.z));var gn=(e,{x:t,y:n,z:r},s,a)=>F(e,a(t,s),a(n,s),a(r,s));var yn=({x:e,y:t,z:n},r)=>e*r.x+t*r.y+n*r.z;var rr=({x:e,y:t,z:n})=>e**2+t**2+n**2,Ft=e=>et(rr(e)),cr=({x:e,y:t,z:n},r)=>(r.x-e)**2+(r.y-t)**2+(r.z-n)**2,hn=(e,t)=>et(cr(e,t));var ot=(e,t,n=e)=>Mn(e,t,n,pn);var sr=(e,t,n)=>Mn(e,t,n,ln);var rt=(e,t,n=e)=>gn(e,n,t,En);var ar=(e,t,n)=>gn(e,t,n,mn);var pe=(e,t=e)=>ar(e,t,Ft(t));var Cn=(e,t,n)=>pe(sr(e,n,t));var Dn=(e,{x:t,y:n,z:r},{x:s,y:a,z:x})=>F(e,n*x-r*a,r*s-t*x,t*a-n*s);var Ue=(e,t)=>({x:e,y:t}),Fn=(e=0)=>Ue(e,e),jc=Fn(0),Jc=Fn(1),Qc=Ue(1,0),$c=Ue(0,1);var Pe=(e,t,n)=>(e.x=t,e.y=n,e);var{isArray:ts,from:ns,of:os}=Array,Vn=(e,...t)=>e.set(t);var{assign:cs,getOwnPropertyDescriptor:ss,getOwnPropertyDescriptors:as,getOwnPropertyNames:is,getOwnPropertySymbols:_s,is:xs,preventExtensions:ps,seal:ls,create:Es,defineProperties:ms,defineProperty:us,freeze:ds,getPrototypeOf:Ls,setPrototypeOf:Ts,isExtensible:As,isFrozen:Rs,isSealed:fs,keys:Is,entries:Gs,fromEntries:bs,values:ct}=Object,{defineProperty:Ss,deleteProperty:Ns,apply:vs,construct:Os,get:Ms,getOwnPropertyDescriptor:gs,getPrototypeOf:ys,has:hs,isExtensible:Cs,ownKeys:Ds,preventExtensions:Fs,set:Vs,setPrototypeOf:Bs}=Reflect;var wn=.033,U=0,W=wn,Bn=0,Un=0,Pn=0,Xn=(e,t,n=!1)=>{let r=e/1e3,s=r-Bn;return Bn=r,t?(W=0,r-Un>=(n?.45:.2)?(Un=r,!0):!1):n&&r-Pn<.09?!1:(Pn=r,W=k(s,wn),U+=W,W>0)};var st={_text:"",_timeout:-1},Re=st,le=[],Hn=()=>{le.length=0,Re=st,Vt.innerHTML=""},X=(e,t=-1)=>{let n=e||t>0?{_text:e,_timeout:t}:st;le[0]?t<0?le[0]=n:le.splice(1,0,n):(le.unshift(n),t>0&&le.unshift(st))},kn=()=>{Re&&Re._timeout>0&&(Re._timeout-=W),Re._timeout<0&&le[0]&&(Re=le.pop(),Vt.innerHTML=Re._text)};var _={_state:0,_phase:0,_frequency:0};var R={_key:!1,_antennaKey:!1,_flashlight:!1,_floppy:!1},p={_key:{_location:L(-45.5,2,7.4),_visible:!0,_lookAtDistance:2,_onInteract(){this._visible=!1,R._key=!0,X("You picked up a key",3)},_onLookAt:()=>"A key, how convenient! [press E or Space to collect]"},_flashlight:{_location:L(-42,3,11.2),_visible:!0,_active:!1,_lookAtDistance:1.5,_onInteract(){this._visible=!1,R._flashlight=!0,X("You picked up the flashlight. [Press F to activate/deactivate]",3)},_onLookAt:()=>"Pick up the flashlight [press E or Space]"},_antennaInitialLookat:{_location:L(-40.5,4.5,11),_visible:!0,_lookAtDistance:2.8,_onInteract(){},_onLookAt:()=>"That looks like a big antenna, maybe I can call for help if I can make it there\u2026"},_antennaDoor:{_location:L(8.5,14,2),_visible:!0,_lookAtDistance:2.5,_checked:!1,_onInteract(){R._antennaKey&&(this._visible=!1,O(i._antennaDoor)),this._checked=!0},_onLookAt(){return this._checked?"A locked door\u2026 The symbol on it looks familiar":"A door"}},_antennaKey:{_location:L(0,1e3,0),_visible:!0,_lookAtDistance:2.5,_onInteract(){R._antennaKey=!0,this._visible=!1,p._monumentButton._visible=!0,O(i._monumentDescend,-1)},_onLookAt:()=>"A key"},_antennaOilrigLever:{_location:L(5.7,14.2,-1.9),_visible:!0,_lookAtDistance:1.5,_onInteract(){P.z<=0&&(this._visible=!1,O(i._oilrigRamp),p._oilrigBridge._visible=!1)},_onLookAt:()=>P.z<=0?"A lever [press E or Space]":""},_antennaConsole:{_location:L(4.8,14.4,3.7),_visible:!0,_lookAtDistance:1.5,_onInteract(){_._state===4&&(_._state=5),i._antennaRotation._running&&R._floppy&&_._state===0&&(_._state=2,O(i._afterFloppyInsert),F(l,5.844,14.742,4),Pe(S,-90*v,17*v))},_onLookAt:()=>_._state===4?"A submarine? That's my way out! [Press E or Space to continue]":_._state!==0?"":i._antennaRotation._running?R._floppy?"Insert the floppy disk":"Damn, I need to find this floppy disk":"There is no electricity, there must be a generator somewhere on this damn island"},_monumentButton:{_location:L(47.5,4,30.5),_visible:!0,_lookAtDistance:1.5,_onInteract(){R._antennaKey&&X("I already got the key",2),O(i._monumentDescend),this._visible=!1},_onLookAt(){return"A button [press E or Space]"}},_oilrigBridge:{_location:L(11.8,2,-34.3),_visible:!0,_lookAtDistance:5,_onInteract(){},_onLookAt:()=>"This bridge looks broken"},_oilRigLever2:{_location:L(26.6,5.5,-55.6),_lookAtDistance:2.5,_visible:!0,_onInteract(){O(i._oilrigRamp2),this._visible=!1},_onLookAt(){return"A Lever"}},_oilrigWheel:{_location:L(26,13.5,-52.9),_visible:!0,_lookAtDistance:2,_onInteract(){O(i._oilrigWheel),this._visible=!1},_onLookAt:()=>"A big wheel, I suppose it will feed fuel to the generator\u2026"},_prisonDoor:{_location:L(-43,3.4,15),_lookAtDistance:2.2,_visible:!0,_checked:!1,_onInteract(){R._key&&(this._visible=!1,O(i._prisonDoor),p._antennaInitialLookat._visible=!1),this._checked=!0},_onLookAt(){return R._key?"Open the door with the key [press E or Space]":this._checked?"A locked door, I need a key":"A door [press E or Space to open]"}},_floppyDisk:{_location:L(12.2,22.3,38.7),_lookAtDistance:2,_visible:!0,_onInteract(){this._visible=!1,R._floppy=!0},_onLookAt:()=>"A floppy disk"},_bottomLiftButton:{_location:L(9.3,2,36.1),_lookAtDistance:2,_visible:!0,_onInteract(){i._antennaRotation._running&&(i._elevatorHeight._value===i._elevatorHeight._initial&&O(i._elevatorHeight),i._elevatorHeight._value===i._elevatorHeight._max&&O(i._elevatorHeight,-1))},_onLookAt(){return i._antennaRotation._running?i._elevatorHeight._value===i._elevatorHeight._initial?"Activate":i._elevatorHeight._value===i._elevatorHeight._max?"Call elevator":"":"Elevator is out of order"}},_topLiftButton:{_location:L(9.3,22.5,36.1),_lookAtDistance:2,_visible:!0,_onInteract:()=>p._bottomLiftButton._onInteract(),_onLookAt(){return i._elevatorHeight._value===i._elevatorHeight._max?"Activate":i._elevatorHeight._value===i._elevatorHeight._initial?"Call elevator":""}},_submarine:{_location:L(-46.5,2,-28.5),_lookAtDistance:5,_visible:!1,_onLookAt:()=>"A submarine! My way out. [press E or Space to Escape!]",_gameEnded:!1,_onInteract(){this._gameEnded=!0,O(i._submarine,-1),localStorage["OS13kTrophy,\u{1F3DD},Island Not Found"]="Found a way out!",F(l,-42,12,-47),Pe(S,-12.7*v,33.7*v),X("",3),X("<h1>The End</h1><h2>you found your way out</h2><h3>Game by Salvatore Previti & Ben Clark</h3>Thank you for playing!",1e4)}}},ir=ct(p),_r=()=>{for(let e of ir)if(e._visible){let t=e._location;if(hn(t,l)<=e._lookAtDistance&&yn(P,Cn(D,l,t))>.9)return e}},Wn=()=>{let e=_r();X(e&&e._onLookAt()||""),e&&C[De]&&e._onInteract()};z[nt]=e=>!e&&(p._flashlight._active=R._flashlight&&!p._flashlight._active);var i={_prisonDoor:{_value:0,_speed:1.1,_initial:0,_max:1,_running:0},_antennaDoor:{_value:0,_speed:.2,_initial:0,_max:1,_running:0},_monumentDescend:{_value:0,_speed:.3,_initial:0,_max:1,_running:0,_onComplete(){p._antennaKey._location=L(46.4,4.6,29.4)},_rumble:()=>!0},_oilrigRamp:{_value:0,_speed:1.2,_initial:0,_max:19,_running:0,_rumble:e=>e<.5||e>18.8},_oilrigWheel:{_value:0,_speed:3,_initial:0,_max:10,_running:0,_onComplete(){O(i._antennaRotation)}},_antennaRotation:{_value:0,_speed:.5,_initial:0,_max:1e9,_running:0},_elevatorHeight:{_value:1,_initial:-19.2,_max:1,_speed:4,_running:0,_rumble:e=>e<-19||e>.8},_afterFloppyInsert:{_value:0,_initial:0,_max:1,_speed:1,_running:0,_onComplete(){_._state=3}},_submarine:{_value:-10,_initial:-10,_max:4,_speed:1,_running:0},_oilrigRamp2:{_value:0,_initial:0,_max:1,_speed:1,_running:0}},xr=ct(i),at=!1;function Yn(){at=!1;for(let e of xr)e._running&&(e._rumble&&(at=e._rumble(e._value)),e._value+=e._speed*W*e._running,(e._value>e._max||e._value<e._initial)&&(e._value=e._running>0?e._max:e._initial,e._onComplete&&e._onComplete(),e._running=0))}function O(e,t=1){e._value=t>0?e._initial:e._max,e._running=t}var pr=2.1,lr=5.5,jn=.001,Er=jn,l=L(103,44,9),Xt=0,S=Ue(-102*v,23*v),P=xe(),Ht=new Float32Array(9),Kn=e=>ot(D,rt(pe(F(Dt,P.x,0,P.z)),e)),qn=e=>ot(D,rt(pe(Dn(Dt,P,On)),e));var Jn=()=>{let{x:e,y:t}=S;at&&(e+=I(U*100)*.005,t+=I(U*200)*.005);let n=I(e),r=te(e),s=I(t),a=te(t);pe(F(P,n*a,-s,r*a)),Vn(Ht,r,0,-n,n*s,a,r*s,n*a,-s,r*a)},Zn=0,Qn=()=>{let e=(C[Ct]?lr:pr)*W;_._state!==2&&_._state!==3&&_._state!==4&&!p._submarine._gameEnded&&(F(D,0,0,0),C[ne]&&Kn(1),C[Te]&&Kn(-1),C[oe]&&qn(-1),C[Ae]&&qn(1),(D.x||D.z)&&(Zn+=W,Xt=zt?I(Zn*10)*.03:0,ot(l,rt(pe(D),e))),!1),Jn(),Gn(S),In(P)};Jn();tt(l);var kt=!1,Pt=0,wt=0;window.addEventListener("pointerdown",e=>{e.target===Y&&!w&&document.pointerLockElement!==Y&&(kt=!0,Pt=e.clientX,wt=e.clientY)});window.addEventListener("pointerup",()=>{kt=!1});window.addEventListener("pointermove",e=>{if(!(w||p._submarine._gameEnded)){if(document.pointerLockElement===Y)S.x=Mt(S.x-e.movementX*jn),S.y=ie(S.y+e.movementY*it*Er,-87*v,87*v);else if(kt){let t=e.clientX-Pt,n=e.clientY-wt;Pt=e.clientX,wt=e.clientY,S.x=Mt(S.x-t*.004),S.y=ie(S.y+n*it*.004,-87*v,87*v)}}});var Ee={_songData:[{i:[0,0,140,0,0,0,140,0,0,255,158,158,158,0,0,0,51,2,1,2,58,239,0,32,88,1,157,2],p:[1,1,1,1,1,1,1,1,1,1,1,1,1,,,,1,1,,,1,1,1,1],c:[{n:[146],f:[]}]},{i:[0,91,128,0,0,95,128,12,0,0,12,0,72,0,0,0,0,0,0,2,255,0,0,32,83,3,130,4],p:[,,,,1,2,1,2,3,4,3,4,3,4,3,2,4,3,4,3,4,3,4,3,2],c:[{n:[127,,,,,,,,,,,,,,,,135],f:[]},{n:[127,,,,,,,,,,,,,,,,128],f:[]},{n:[127,,,,,,,,135,,,,,,,,127,,,,,,,,140],f:[]},{n:[127,,,,,,,,135,,,,,,,,127,,,,,,,,128],f:[]}]},{i:[0,84,108,1,0,88,116,0,1,0,4,6,35,0,0,0,0,0,0,2,14,0,0,32,0,0,0,0],p:[,,,,,,,1,2,2,2,2,2,,,1,2,2,2,1,2,2,2],c:[{n:[,,,,,,,,,,,,,,,,144,,,,144,,,,144,,144,,144,144,144,144],f:[]},{n:[144,,,,144,,,,144,,,,144,,,,144,,,,144,,,,144,,,,144],f:[]}]},{i:[1,0,128,0,1,0,128,0,0,255,158,100,158,0,0,3,67,4,1,3,57,254,85,171,88,1,157,2],p:[,,,,,,,,,1,,1,,,,,1],c:[{n:[134],f:[]}]}],_rowLen:6615,_patternLen:32,_endPattern:24,_numChannels:4};var to=e=>I(e*6.283184),mr=e=>e%1<.5?1:-1,$n=e=>{let t=e%1*4;return t<2?t-1:3-t},eo=e=>.003959503758*2**((e-128)/12),Wt=[to,mr,$n,$n],Yt,_t,Ne,xt,no=()=>{Yt=Ee._endPattern,_t=0,Ne=Ee._rowLen*Ee._patternLen*(Yt+1)*2,xt=new Int32Array(Ne)},ur=function(e,t,n){let r=Wt[e.i[0]],s=e.i[1],a=e.i[3],x=Wt[e.i[4]],u=e.i[5],N=e.i[8],E=e.i[9],d=e.i[10]*e.i[10]*4,G=e.i[11]*e.i[11]*4,b=e.i[12]*e.i[12]*4,m=1/b,y=e.i[13],se=n*2**(2-e.i[14]),ae=new Int32Array(d+G+b),$=0,ee=0,A,h,f,B,be,Qe,$e;for(A=0,h=0;A<d+G+b;A++,h++)h>=0&&(y=y>>8|(y&255)<<4,h-=se,Qe=eo(t+(y&15)+e.i[2]-128),$e=eo(t+(y&15)+e.i[6]-128)*(1+8e-4*e.i[7])),f=1,A<d?f=A/d:A>=d+G&&(f-=(A-d-G)*m),B=Qe,a&&(B*=f*f),$+=B,be=r($)*s,B=$e,N&&(B*=f*f),ee+=B,be+=x(ee)*u,E&&(be+=(2*an()-1)*E),ae[A]=80*be*f|0;return ae},oo=function(){let e,t,n,r,s,a,x,u,N,E,d,G,b=new Int32Array(Ne),m=Ee._songData[_t],y=Ee._rowLen,se=Ee._patternLen,ae=0,$=0,ee,A,h=!1,f=[];for(n=0;n<=Yt;++n)for(x=m.p[n],r=0;r<se;++r){let B=x?m.c[x-1].f[r]:0;B&&(m.i[B-1]=m.c[x-1].f[r+se]||0,B<16&&(f=[]));let be=Wt[m.i[15]],Qe=m.i[16]/512,$e=2**(m.i[17]-9)/y,zo=m.i[18],tn=m.i[19],Wo=m.i[20]*43.23529*3.141592/44100,Yo=1-m.i[21]/255,Nt=m.i[22]*1e-5,Ko=m.i[23]/32,qo=m.i[24]/512,Zo=6.283184*2**(m.i[25]-9)/y,nn=m.i[26]/255,vt=m.i[27]*y&-2;for(d=(n*se+r)*y,s=0;s<4;++s)if(a=x?m.c[x-1].n[r+s*se]:0,a){f[a]||(f[a]=ur(m,a,y));let on=f[a];for(t=0,e=d*2;t<on.length;t++,e+=2)b[e]+=on[t]}for(t=0;t<y;t++)u=(d+t)*2,E=b[u],E||h?(G=Wo,zo&&(G*=be($e*u)*Qe+.5),G=1.5*I(G),ae+=G*$,ee=Yo*(E-$)-ae,$+=G*ee,E=tn===3?$:tn===1?ee:ae,Nt&&(E*=Nt,E=E<1?E>-1?to(E*.25):-1:1,E/=Nt),E*=Ko,h=E*E>1e-5,N=I(Zo*u)*qo+.5,A=E*(1-N),E*=N):A=0,u>=vt&&(A+=b[u-vt+1]*nn,E+=b[u-vt]*nn),b[u]=A|0,b[u+1]=E|0,xt[u]+=A|0,xt[u+1]+=E|0}return _t++,_t/Ee._numChannels},ro=function(){let t=44+Ne*2-8,n=t-36,r=new Uint8Array(44+Ne*2);r.set([82,73,70,70,t&255,t>>8&255,t>>16&255,t>>24&255,87,65,86,69,102,109,116,32,16,0,0,0,1,0,2,0,68,172,0,0,16,177,2,0,4,0,16,0,100,97,116,97,n&255,n>>8&255,n>>16&255,n>>24&255]);for(let s=0,a=44;s<Ne;++s){let x=xt[s];x=x<-32767?-32767:x>32767?32767:x,r[a++]=x&255,r[a++]=x>>8&255}return r};var ve=new Audio,co=()=>{for(no();oo()<1;);let e=ro();ve.loop=!0,ve.src=URL.createObjectURL(new Blob([e],{type:"audio/wav"})),ve.volume=.5},so=()=>{try{let e=ve.play();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}},ao=()=>ve.pause(),Kt=e=>ve.volume=e;var me=new Set,lo=0,fe=0,io=0,ce=null,Oe=!1,_o=!1,xo=new Set,dr=()=>document.getElementById("HUD"),Lr=()=>document.getElementById("TOAST"),qt=null,Eo=e=>{let t=Lr();t&&(t.textContent=e,t.classList.add("show"),qt!==null&&clearTimeout(qt),qt=window.setTimeout(()=>{t.classList.remove("show")},2400))},H=(e,t,n,r=!1)=>{xo.has(e)||(xo.add(e),lo+=t,r||Eo(`+${t} \xB7 ${n}`))},pt=()=>{Oe=!0},Ie=()=>lo+me.size*25,mo=()=>{let e=dr();if(!e)return;let t=(R._key?1:0)+(R._flashlight?1:0)+(R._antennaKey?1:0)+(R._floppy?1:0),n=Ie();e.textContent=`SCORE ${n}  \xB7  ITEMS ${t}/4  \xB7  AREAS ${me.size}`},po=e=>{let t=Ie();if(!Oe||t<=0)return;let n=(s,a)=>{fe=Math.max(fe,s),io=Date.now(),window.OWA?.score?.(s,a?{unit:"pts",checkpoint:!0}:{unit:"pts"})};if(!e){ce!==null&&(clearTimeout(ce),ce=null),n(t,!1);return}if(t<=fe)return;let r=Date.now()-io;r>=1800?(ce!==null&&(clearTimeout(ce),ce=null),n(t,!0)):ce===null&&(ce=window.setTimeout(()=>{ce=null;let s=Ie();Oe&&s>fe&&n(s,!0)},1800-r))},uo=e=>{R._key&&H("key",100,"Prison Key Found",e),R._flashlight&&H("flashlight",100,"Flashlight Found",e),p._prisonDoor._visible||H("prisonDoor",150,"Escaped the Cell",e),(!p._monumentButton._visible||i._monumentDescend._value>0)&&H("monument",150,"Monument Activated",e),R._antennaKey&&H("antennaKey",200,"Antenna Key Found",e),p._antennaDoor._visible||H("antennaDoor",200,"Tower Unlocked",e),p._antennaOilrigLever._visible||H("oilrig1",200,"Oil Rig Bridge Lowered",e),p._oilRigLever2._visible||H("oilrig2",200,"Rig Ramp Deployed",e),p._oilrigWheel._visible||H("wheel",300,"Generator Powered",e),R._floppy&&H("floppy",300,"Floppy Disk Recovered",e),(_._state===4||_._state===5)&&H("minigame",500,"Signal Tuned",e),p._submarine._gameEnded&&H("escape",1500,"Island Escaped!",e)},Lo=()=>{uo(!0);let e=Math.floor(l.x/8),t=Math.floor(l.z/8);me.add(`${e},${t}`),fe=Math.max(fe,Ie()),mo()},To=e=>{if(!e)return;let t=Math.floor(l.x/8),n=Math.floor(l.z/8),r=`${t},${n}`,s=me.size;me.add(r),me.size>s&&Oe&&me.size>1&&Eo("+25 \xB7 New Area Explored");let a=Ie();uo(!1),mo(),p._submarine._gameEnded&&!_o?(_o=!0,Oe=!0,po(!1)):Oe&&(Ie()>fe||me.size>s||Ie()>a)&&po(!0)};var Go=document.body,Y=document.getElementById("C"),Vt=document.getElementById("T"),Ao=960,w,He,ke,it=1,zt=!0,Ro=document.getElementById("N"),bo=document.getElementById("R"),Xe=document.getElementById("Q"),fo=document.getElementById("Y"),Et=document.getElementById("V"),Io=document.getElementById("H"),mt=document.getElementById("S"),dt=document.getElementById("L"),lt=!1,ue=!1,Tr=e=>{if(!e)return!0;try{let t=e.getExtension("WEBGL_debug_renderer_info"),n=String((t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):"")||e.getParameter(e.RENDERER)||"");return/swiftshader|llvmpipe|software|mesa|basic render/i.test(n)}catch{return!1}},ze=()=>{let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight),n=ue?Xe.checked?420:280:Xe.checked?Ao:Math.round(Ao/2),r=k(1,n/e),s=Math.max(200,Math.round(e*r)),a=Math.max(120,Math.round(t*r));He=s,ke=a,Y.width=s,Y.height=a},Lt=()=>{if(ao(),w=!0,Go.className="N",lt=!1,document.pointerLockElement&&document.exitPointerLock)try{document.exitPointerLock()}catch{}};document.onpointerlockchange=()=>{document.pointerLockElement===Y?lt=!0:lt&&(lt=!1,!!1&&!w&&Lt())};var So=e=>{if((!e||!e.button)&&!w&&Y.requestPointerLock)try{let t=Y.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}},ut=!1,Me=(e=!0)=>{pt(),ut||(mt&&(mt.className="secondary-btn"),e&&X("Where am I? How did I get here?",3),bo.innerText="Resume Game",F(l,-44,4,11),Pe(S,70*v,0*v),ut=!0),so(),w=!1,Go.className="",So()};ze();window.addEventListener("resize",ze);bo.onclick=()=>Me();Ro.addEventListener("click",e=>{e.target===Ro&&Me()});z[Fe]=Lt;Sn(()=>Me(),pt);Y.addEventListener("mousedown",e=>{pt(),So(e)});Xe.onchange=ze;fo.onchange=()=>it=fo.checked?-1:1;Io.onchange=()=>zt=Io.checked;Et.oninput=()=>Kt(Et.value/100);Et.onchange=()=>Kt(Et.value/100);var o=Y.getContext("webgl2",{alpha:!1,desynchronized:!0,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1,stencil:!1}),No=()=>{ue||(ue=!0,Xe.checked=!1,document.documentElement.classList.add("sw-gl"),ze())};ue=Tr(o);ue&&(Xe.checked=!1,document.documentElement.classList.add("sw-gl"),ze());var ge=o.createFramebuffer();var de=(e=10497,t=9729,n=t)=>{o.texParameteri(3553,10242,e),o.texParameteri(3553,10243,e),o.texParameteri(3553,10241,t),o.texParameteri(3553,10240,n)};var vo=`#version 300 es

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
`;var Oo=`#version 300 es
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
}`;var Ge=e=>{j(`${Ge.name} ${e}`);let t=o.createProgram();Tn(`compile-shader-${name}`,"app.js");let n=(A,h)=>{let f=o.createShader(A);return o.shaderSource(f,h),o.compileShader(f),Rn(o,f,{title:A===35633?"vertex shader":"fragment shader",context:`compile-shader-${e}`,file:"app.js"}),o.attachShader(t,f),f},r=n(35633,vo),s=n(35632,Oo.replace(`main_${e}`,"main"));o.linkProgram(t),fn(o,t,{title:"shader program",context:`compile-shader-${name}`,file:"app.js"}),o.useProgram(t);let a=o.getUniformLocation(t,"tN"),x=o.getUniformLocation(t,"tH"),u=o.getUniformLocation(t,"tP"),N=o.getUniformLocation(t,"tS"),E=o.getUniformLocation(t,"iR"),d=o.getUniformLocation(t,"iM"),G=o.getUniformLocation(t,"iS"),b=o.getUniformLocation(t,"iP"),m=o.getUniformLocation(t,"iD"),y=o.getUniformLocation(t,"iF"),se=o.getUniformLocation(t,"iA"),ae=o.getUniformLocation(t,"iB"),$=o.getUniformLocation(t,"iX");[a,x,u,N].map((A,h)=>o.uniform1i(A,h));let ee=(A,h,f)=>{o.viewport(0,0,A,h),o.useProgram(t),o.uniform2f(E,A,h);let B=I(U*2+3)*.2;pe(F(D,.4+te(U*.02)*.1,.44+I(U*.02)*.1-.05,-.38)),o.uniform4f(G,D.x,D.y,D.z,B),o.uniform3f(b,l.x,l.y+(f?0:Xt),l.z),o.uniform4f(m,P.x,P.y,P.z,U),o.uniformMatrix3fv(d,!1,Ht),o.uniform1i(y,(p._flashlight._active&&1)|(p._key._visible&&2)|(p._flashlight._visible&&4)|(p._antennaKey._visible&&8)|(p._floppyDisk._visible&&16)),o.uniform4f(se,i._prisonDoor._value,i._antennaDoor._value,i._monumentDescend._value,i._oilrigRamp._value),o.uniform4f(ae,i._oilrigWheel._value,i._antennaRotation._value,i._elevatorHeight._value,k(0,i._submarine._value)+B),o.uniform4f($,6-i._oilrigRamp2._value*6,He/Math.max(1,ke),0,0)};return!1,J(`${Ge.name} ${e}`),ee},Ye,Ke,qe,go=()=>{dn(()=>{Ye&&o.deleteProgram(Ye._program),Ke&&o.deleteProgram(Ke._program),qe&&o.deleteProgram(qe._program)}),Ye=Ge("m"),Ke=Ge("c"),qe=Ge("p")};var Tt=4096,yo=o.createTexture(),At=()=>{j(At),o.activeTexture(33985),o.bindTexture(3553,yo),o.texImage2D(3553,0,6408,Tt,Tt,0,6408,5121,null),o.bindFramebuffer(36160,ge),o.framebufferTexture2D(36160,36064,3553,yo,0),Ge("h")(Tt,Tt),o.drawArrays(4,0,3),o.generateMipmap(3553),de(33071,9987,9729),o.bindFramebuffer(36160,null),J(At)};var V=512,Or=o.createTexture(),Rt=()=>{j(Rt),o.activeTexture(33984),o.bindTexture(3553,Or);let e=new Uint8Array(V*V*4),t=345,n=737,r=1082,s=254265;for(let a=0;a<V;++a){let x=a*(V*4),u=((a-1)%V+V)%V*(V*4);for(let N=0;N<V;++N){let E=n<<9,d=t*5;d=(d<<7|d>>>25)*9,r^=t,s^=n,n^=r,t^=s,r^=E,s=s<<11|s>>>21,d&=255;let G=N*4,b=((N-1)%V+V)%V*4;e[G+x]=d,e[b+x+1]=d,e[G+u+2]=d,e[b+u+3]=d}}o.texImage2D(3553,0,6408,V,V,0,6408,5121,e),o.hint(33170,4354),o.generateMipmap(3553),de(10497,9987,9729),J(Rt)};var Jt=100,K=128,ho=o.createTexture(),Do=o.createFramebuffer(),he=new Uint8Array(K*K*4);bn(he,K,K);var Qt=(e,t)=>{let n=t*K*4+e*4;return un(he[n],he[n+1],he[n+2],he[n+3])},Co=e=>-(Z*(e-64)/64)-Z/2,Fo=()=>{o.activeTexture(33989),o.bindTexture(3553,ho),o.texImage2D(3553,0,6408,K,K,0,6408,5121,null),o.bindFramebuffer(36160,Do),o.framebufferTexture2D(36160,36064,3553,ho,0)},Vo=()=>{Ke(K,K,!0),o.bindFramebuffer(36160,Do),o.drawArrays(4,0,3),o.readPixels(0,0,K,K,6408,5121,he),o.bindFramebuffer(36160,null);let e=0;for(let a=0;a<128;a++){let x=-99;for(let u=0;u<32;u++)x=Se(Qt(a,u),x);e+=x}let t=e/128-.2,n=0,r=0;for(let a=32;a<96;++a)for(let x=0;x<64;++x){let u=x+64,N=Qt(x,a),E=Qt(u,a),d=Co(x),G=Co(u),b=te(d)*N+te(G)*E,m=I(d)*N+I(G)*E;Le(b)>Le(n)&&(n=b),Le(m)>Le(r)&&(r=m)}l.x+=n,l.y=Se(l.y+t,.9),l.z+=r;let s=Ft(l);s>=Jt&&(l.x*=Jt/s,l.z*=Jt/s)};var q=512,yr=[o.createTexture(),o.createTexture(),o.createTexture(),o.createTexture()],Bo=-1,$t=e=>{let t=yr[e];return Bo!==e&&(Bo=e,o.activeTexture(33987),o.bindTexture(3553,t)),t},en=document.createElement("canvas");en.width=512;en.height=512;var c=en.getContext("2d"),ft=e=>{$t(e);let t=c.getImageData(0,0,q,q);o.texImage2D(3553,0,6408,q,q,0,6408,5121,t),de(33071)},Uo=(e,t)=>{c.beginPath();for(let n=-5;n<q+5;n++){let r=(I(n*.05)+I(n*e/3e3+t*Ce/360))*25+100;n<-4?c.moveTo(n,r):c.lineTo(n,r)}c.stroke()},Gt=()=>{c.fillStyle="#000015",c.fillRect(0,0,q,q),c.strokeStyle="#f00",Uo(70,300),c.globalCompositeOperation="lighter",c.strokeStyle="#0ff",Uo(_._frequency,_._phase),c.globalCompositeOperation="source-over",c.fillStyle="#ff0",c.fillText("Satellite Frequency Alignment",10,20),c.fillText("Frequency",7,260),c.fillText("Phase",280,380),c.strokeStyle="#0a0",c.strokeRect(130,170,370,180),c.beginPath(),c.arc(135+_._phase,175+_._frequency,8,0,Ce),c.fill(),_._state>=4&&(c.fillStyle="#000015",c.fillRect(0,160,q,q),c.strokeRect(20,180,472,120),c.fillStyle="#ff0",c.fillText("\u{1F6F0}\uFE0F Satellite Frequency Found",80,230),c.fillText("Autonomous Submarine Activated",75,260)),ft(3)},bt=(e,t)=>{_._state===3&&(_._frequency=ie(_._frequency+e,0,170),_._phase=ie(_._phase+t,0,360),_._frequency===70&&_._phase===300&&(_._state=4,p._submarine._visible=!0,O(i._submarine)),Gt())};z[ne]=()=>bt(-5,0);z[Te]=()=>bt(5,0);z[oe]=()=>bt(0,-5);z[Ae]=()=>bt(0,5);var It=()=>{j(It),c.lineWidth=5,c.scale(1,1.3),c.fillStyle="#000015",c.fillRect(0,0,q,q),c.font="17px monospace",c.fillStyle="#aee",c.fillText("Memory Core: 132020K",10,100),c.fillText("Launching xx142-b2.exe",10,124),c.fillText("Antenna self test",10,146),c.fillText("Activating radio",10,170),c.fillStyle="#8f8",c.fillText("OK",245,100),c.fillText("OK",245,124),c.fillText("OK",245,146),c.fillStyle="#f66",c.fillText("FAIL",245,170),c.fillText("Insert floppy disk and press E to continue",42,280),c.font="20px monospace",c.fillText("\u{1F4BE} ERROR 404 - data disk not found",48,250),c.fillStyle="#4f8aff",c.fillText("\u2B23 JS13K Modular Bios v.13",10,30),ft(0),c.strokeStyle="#f00",c.strokeRect(20,220,472,80),ft(1),c.strokeStyle="#bb0",c.fillStyle="#000",c.fillRect(20,220,472,80),c.strokeRect(20,220,472,80),c.fillStyle="#bb0",c.fillText("Loading data disk...",150,265),ft(2),Gt(),J(It)};var Je=256,Po=o.createTexture(),St=()=>{j(St),o.activeTexture(33986),o.bindTexture(3553,Po),o.texImage2D(3553,0,6408,Je,Je,0,6408,5121,null),de(33071,9728),o.bindFramebuffer(36160,ge),o.framebufferTexture2D(36160,36064,3553,Po,0),o.bindFramebuffer(36160,null),J(St)};var wo=[p,R,i,_,l,S];function Xo(e,t){for(let n in t)typeof t[n]=="object"?Xo(e[n],t[n]):e[n]=t[n]}var Ho="ISLAND_NOT_FOUND",Dr=()=>{ut&&(localStorage.setItem(Ho,JSON.stringify(wo)),X("Saved",2),Me(!1),dt.className="secondary-btn")},ko=()=>localStorage.getItem(Ho),Fr=()=>{let e=ko();e&&(Hn(),Me(!1),Xo(wo,JSON.parse(e)),Lo(),X("Game loaded",2),Gt())};mt.onclick=Dr;dt.onclick=Fr;dt.className=ko()?"secondary-btn":"secondary-btn X";setTimeout(()=>{Rt(),At(),It(),St(),Fo(),go(),co(),Lt(),window.OWA?.ready?.();let e=0,t=An(n=>{if(requestAnimationFrame(t),Ln(),!Xn(n,w,ue)){gt(U);return}let r=performance.now();Qn(),w||(p._submarine._gameEnded||Vo(),Yn(),Wn(),kn(),To(!0)),tt(l),qe(Je,Je),o.bindFramebuffer(36160,ge),o.drawArrays(4,0,3),o.bindFramebuffer(36160,null),$t(k(_._state||U&1,3)),Ye(He,ke),o.drawArrays(4,0,3),!ue&&performance.now()-r>160?++e>=2&&No():e=0,gt(U)},{rethrow:!1,file:"app.js"});requestAnimationFrame(t)},99);})();
