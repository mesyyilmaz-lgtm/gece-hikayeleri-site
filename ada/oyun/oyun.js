var L_=Object.defineProperty;var N_=(i,e,t)=>e in i?L_(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Cn=(i,e,t)=>N_(i,typeof e!="symbol"?e+"":e,t);var Ai=!1,D_=matchMedia("(pointer: coarse)").matches,Mn=()=>Ai?innerHeight:innerWidth,hn=()=>Ai?innerWidth:innerHeight;function bt(i){return Ai?{x:i.clientY,y:innerWidth-i.clientX}:{x:i.clientX,y:i.clientY}}function Ia(i){let e=i.getBoundingClientRect();return Ai?{left:e.top,top:innerWidth-e.right,width:e.height,height:e.width}:{left:e.left,top:e.top,width:e.width,height:e.height}}function ll(){let i=Ai;Ai=D_&&innerHeight>innerWidth,document.body.classList.toggle("donuk",Ai),document.body.style.width=Ai?innerHeight+"px":"",document.body.style.height=Ai?innerWidth+"px":"";let e=document.documentElement.style;return e.setProperty("--eh",hn()/100+"px"),e.setProperty("--ew",Mn()/100+"px"),document.body.classList.toggle("alcak",hn()<=430),i!==Ai}ll();addEventListener("pointerdown",function i(){removeEventListener("pointerdown",i,!0);let e=document.documentElement;!matchMedia("(pointer: coarse)").matches||!e.requestFullscreen||document.fullscreenElement||e.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>0)).catch(()=>0)},!0);var um=0,Hh=1,hm=2;var us=1,dm=2,la=3,Di=0,Tn=1,Pn=2,hs=0,ca=1,Gh=2,Vh=3,Wh=4,fm=5;var ds=100,pm=101,mm=102,gm=103,_m=104,ym=200,xm=201,vm=202,Mm=203,Xh=204,Yh=205,bm=206,Sm=207,Em=208,Tm=209,Am=210,wm=211,Rm=212,Cm=213,km=214,zl=0,Bl=1,Hl=2,Xs=3,Gl=4,Vl=5,Wl=6,Xl=7,uc=0,Im=1,Pm=2,Ui=0,qh=1,Kh=2,$h=3,Zh=4,Jh=5,jh=6,Qh=7,Rh="attached",Lm="detached",ed=300,fs=301,ua=302,hc=303,dc=304,Pr=1e3,ti=1001,Ys=1002,Ot=1003,fc=1004;var ps=1005;var Yt=1006,ha=1007;var ai=1008;var Ln=1009,td=1010,nd=1011,da=1012,pc=1013,Mi=1014,Xn=1015,bi=1016,mc=1017,gc=1018,ms=1020,id=35902,rd=35899,sd=1021,ad=1022,oi=1023,ir=1026,gr=1027,_c=1028,yc=1029,Fr=1030,xc=1031;var vc=1033,xo=33776,vo=33777,Mo=33778,bo=33779,Mc=35840,bc=35841,Sc=35842,Ec=35843,Tc=36196,Ac=37492,wc=37496,Rc=37488,Cc=37489,So=37490,kc=37491,Ic=37808,Pc=37809,Lc=37810,Nc=37811,Dc=37812,Uc=37813,Oc=37814,Fc=37815,zc=37816,Bc=37817,Hc=37818,Gc=37819,Vc=37820,Wc=37821,Xc=36492,Yc=36494,qc=36495,Kc=36283,$c=36284,Eo=36285,Zc=36286;var is=2300,rs=2301,Ol=2302,Ch=2303,kh=2400,Ih=2401,Ph=2402,Nm=2500;var od=0,To=1,fa=2,Dm=3200;var Ao=0,Um=1,_r="",It="srgb",on="srgb-linear",Ya="linear",ft="srgb";var Fl=7680;var Om=519,Fm=512,zm=513,Bm=514,ld=515,Hm=516,Gm=517,cd=518,ud=519,hd=35044;var dd="300 es",ni=2e3,qs=2001;function U_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function O_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vm(){let i=Ks("canvas");return i.style.display="block",i}var vp={},$s=null;function qa(...i){let e="THREE."+i.shift();$s?$s("log",e,...i):console.log(e,...i)}function Wm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Re(...i){i=Wm(i);let e="THREE."+i.shift();if($s)$s("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=Wm(i);let e="THREE."+i.shift();if($s)$s("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ns(...i){let e=i.join(" ");e in vp||(vp[e]=!0,Re(...i))}function Xm(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ym={[zl]:zl,[Hl]:Wl,[Gl]:Gl,[Xs]:Vl,[Bl]:Bl,[Wl]:Hl,[Xl]:Xl,[Vl]:Xs},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mp=1234567,Wa=Math.PI/180,ss=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function fd(i,e){return(i%e+e)%e}function F_(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function z_(i,e,t){return i!==e?(t-i)/(e-i):0}function Xa(i,e,t){return(1-t)*i+t*e}function B_(i,e,t,n){return Xa(i,e,1-Math.exp(-t*n))}function H_(i,e=1){return e-Math.abs(fd(i,e*2)-e)}function G_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function V_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function W_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function X_(i,e){return i+Math.random()*(e-i)}function Y_(i){return i*(.5-Math.random())}function q_(i){i!==void 0&&(Mp=i);let e=Mp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function K_(i){return i*Wa}function $_(i){return i*ss}function Z_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function J_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function j_(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),_=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*_,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*_,o*c);break;case"ZYZ":i.set(l*_,l*f,o*u,o*c);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(i,e){if(e.constructor===Float32Array)return i;let t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gd(i,e){if(e.constructor===Float32Array)return i;let t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var jc={DEG2RAD:Wa,RAD2DEG:ss,generateUUID:Oi,clamp:Qe,euclideanModulo:fd,mapLinear:F_,inverseLerp:z_,lerp:Xa,damp:B_,pingpong:H_,smoothstep:G_,smootherstep:V_,randInt:W_,randFloat:X_,randFloatSpread:Y_,seededRandom:q_,degToRad:K_,radToDeg:$_,isPowerOfTwo:Z_,ceilPowerOfTwo:J_,floorPowerOfTwo:pd,setQuaternionFromProperEuler:j_,normalize:gd,denormalize:md},Md=class Md{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Md.prototype.isVector2=!0;var Le=Md,Sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[a+0],f=s[a+1],_=s[a+2],y=s[a+3];if(h!==y||l!==d||c!==f||u!==_){let m=l*d+c*f+u*_+h*y;m<0&&(d=-d,f=-f,_=-_,y=-y,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),A=Math.sin(v);g=Math.sin(g*v)/A,o=Math.sin(o*v)/A,l=l*g+d*o,c=c*g+f*o,u=u*g+_*o,h=h*g+y*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+_*o,h=h*g+y*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],d=s[a+1],f=s[a+2],_=s[a+3];return e[t]=o*_+u*h+l*f-c*d,e[t+1]=l*_+u*d+c*h-o*f,e[t+2]=c*_+u*f+o*d-l*h,e[t+3]=u*_-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),d=l(n/2),f=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bd=class bd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ih.copy(this).projectOnVector(e),this.sub(ih)}reflect(e){return this.sub(ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bd.prototype.isVector3=!0;var U=bd,ih=new U,bp=new Sn,Sd=class Sd{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],y=r[0],m=r[3],g=r[6],v=r[1],A=r[4],b=r[7],T=r[2],M=r[5],p=r[8];return s[0]=a*y+o*v+l*T,s[3]=a*m+o*A+l*M,s[6]=a*g+o*b+l*p,s[1]=c*y+u*v+h*T,s[4]=c*m+u*A+h*M,s[7]=c*g+u*b+h*p,s[2]=d*y+f*v+_*T,s[5]=d*m+f*A+_*M,s[8]=d*g+f*b+_*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,f=c*s-a*l,_=t*h+n*d+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=h*y,e[1]=(r*c-u*n)*y,e[2]=(o*n-r*a)*y,e[3]=d*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rh.makeScale(e,t)),this}rotate(e){return ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rh.makeRotation(-e)),this}translate(e,t){return ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sd.prototype.isMatrix3=!0;var He=Sd,rh=new He,Sp=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ep=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Q_(){let i={enabled:!0,workingColorSpace:on,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ft&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=Ws(r.r),r.g=Ws(r.g),r.b=Ws(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===_r?Ya:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[on]:{primaries:e,whitePoint:n,transfer:Ya,toXYZ:Sp,fromXYZ:Ep,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Sp,fromXYZ:Ep,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}var qe=Q_();function nr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,Yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=Ks("canvas")),As.width=e.width,As.height=e.height;let r=As.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=nr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(nr(t[n]/255)*255):t[n]=nr(t[n]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ey=0,Zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(sh(r[a].image)):s.push(sh(r[a]))}else s=sh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var ty=0,ah=new U,Qt=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,r=ti,s=Yt,a=ai,o=oi,l=Ln,c=i.DEFAULT_ANISOTROPY,u=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=Oi(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pr:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Ys:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pr:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Ys:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=ed;Qt.DEFAULT_ANISOTROPY=1;var Ed=class Ed{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(f+1)/2,T=(g+1)/2,M=(u+d)/4,p=(h+y)/4,x=(_+m)/4;return A>b&&A>T?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=M/n,s=p/n):b>T?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=M/r,s=x/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=p/s,r=x/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-_)*(m-_)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(h-y)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ed.prototype.isVector4=!0;var gt=Ed,ql=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Qt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ka=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kl=class extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var cc=class cc{constructor(e,t,n,r,s,a,o,l,c,u,h,d,f,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,d,f,_,y,m)}set(e,t,n,r,s,a,o,l,c,u,h,d,f,_,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=_,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ws.setFromMatrixColumn(e,0).length(),s=1/ws.setFromMatrixColumn(e,1).length(),a=1/ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,f=a*h,_=o*u,y=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,_=c*u,y=c*h;t[0]=d+y*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-_,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,_=c*u,y=c*h;t[0]=d-y*o,t[4]=-a*h,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,_=o*u,y=o*h;t[0]=l*u,t[4]=_*c-f,t[8]=d*c+y,t[1]=l*h,t[5]=y*c+d,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,_=o*l,y=o*c;t[0]=l*u,t[4]=y-d*h,t[8]=_*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+_,t[10]=d-y*h}else if(e.order==="XZY"){let d=a*l,f=a*c,_=o*l,y=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+y,t[5]=a*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=o*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ny,e,iy)}lookAt(e,t,n){let r=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Ar.crossVectors(n,Fn),Ar.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Ar.crossVectors(n,Fn)),Ar.normalize(),cl.crossVectors(Fn,Ar),r[0]=Ar.x,r[4]=cl.x,r[8]=Fn.x,r[1]=Ar.y,r[5]=cl.y,r[9]=Fn.y,r[2]=Ar.z,r[6]=cl.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],y=n[6],m=n[10],g=n[14],v=n[3],A=n[7],b=n[11],T=n[15],M=r[0],p=r[4],x=r[8],C=r[12],w=r[1],L=r[5],O=r[9],N=r[13],k=r[2],I=r[6],z=r[10],B=r[14],ee=r[3],W=r[7],q=r[11],j=r[15];return s[0]=a*M+o*w+l*k+c*ee,s[4]=a*p+o*L+l*I+c*W,s[8]=a*x+o*O+l*z+c*q,s[12]=a*C+o*N+l*B+c*j,s[1]=u*M+h*w+d*k+f*ee,s[5]=u*p+h*L+d*I+f*W,s[9]=u*x+h*O+d*z+f*q,s[13]=u*C+h*N+d*B+f*j,s[2]=_*M+y*w+m*k+g*ee,s[6]=_*p+y*L+m*I+g*W,s[10]=_*x+y*O+m*z+g*q,s[14]=_*C+y*N+m*B+g*j,s[3]=v*M+A*w+b*k+T*ee,s[7]=v*p+A*L+b*I+T*W,s[11]=v*x+A*O+b*z+T*q,s[15]=v*C+A*N+b*B+T*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],y=e[7],m=e[11],g=e[15],v=l*f-c*d,A=o*f-c*h,b=o*d-l*h,T=a*f-c*u,M=a*d-l*u,p=a*h-o*u;return t*(y*v-m*A+g*b)-n*(_*v-m*T+g*M)+r*(_*A-y*T+g*p)-s*(_*b-y*M+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],y=e[13],m=e[14],g=e[15],v=t*o-n*a,A=t*l-r*a,b=t*c-s*a,T=n*l-r*o,M=n*c-s*o,p=r*c-s*l,x=u*y-h*_,C=u*m-d*_,w=u*g-f*_,L=h*m-d*y,O=h*g-f*y,N=d*g-f*m,k=v*N-A*O+b*L+T*w-M*C+p*x;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/k;return e[0]=(o*N-l*O+c*L)*I,e[1]=(r*O-n*N-s*L)*I,e[2]=(y*p-m*M+g*T)*I,e[3]=(d*M-h*p-f*T)*I,e[4]=(l*w-a*N-c*C)*I,e[5]=(t*N-r*w+s*C)*I,e[6]=(m*b-_*p-g*A)*I,e[7]=(u*p-d*b+f*A)*I,e[8]=(a*O-o*w+c*x)*I,e[9]=(n*w-t*O-s*x)*I,e[10]=(_*M-y*b+g*v)*I,e[11]=(h*b-u*M-f*v)*I,e[12]=(o*C-a*L-l*x)*I,e[13]=(t*L-n*C+r*x)*I,e[14]=(y*A-_*T-m*v)*I,e[15]=(u*T-h*A+d*v)*I,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,f=s*u,_=s*h,y=a*u,m=a*h,g=o*h,v=l*c,A=l*u,b=l*h,T=n.x,M=n.y,p=n.z;return r[0]=(1-(y+g))*T,r[1]=(f+b)*T,r[2]=(_-A)*T,r[3]=0,r[4]=(f-b)*M,r[5]=(1-(d+g))*M,r[6]=(m+v)*M,r[7]=0,r[8]=(_+A)*p,r[9]=(m-v)*p,r[10]=(1-(d+y))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ws.set(r[0],r[1],r[2]).length(),o=ws.set(r[4],r[5],r[6]).length(),l=ws.set(r[8],r[9],r[10]).length();s<0&&(a=-a),_i.copy(this);let c=1/a,u=1/o,h=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,t.setFromRotationMatrix(_i),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=ni,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),_,y;if(l)_=s/(a-s),y=a*s/(a-s);else if(o===ni)_=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===qs)_=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ni,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),_,y;if(l)_=1/(a-s),y=a/(a-s);else if(o===ni)_=-2/(a-s),y=-(a+s)/(a-s);else if(o===qs)_=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};cc.prototype.isMatrix4=!0;var Oe=cc,ws=new U,_i=new Oe,ny=new U(0,0,0),iy=new U(1,1,1),Ar=new U,cl=new U,Fn=new U,Tp=new Oe,Ap=new Sn,ii=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ap.setFromEuler(this),this.setFromQuaternion(Ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ry=0,wp=new U,Rs=new Sn,$i=new Oe,ul=new U,Pa=new U,sy=new U,ay=new Sn,Rp=new U(1,0,0),Cp=new U(0,1,0),kp=new U(0,0,1),Ip={type:"added"},oy={type:"removed"},Cs={type:"childadded",child:null},oh={type:"childremoved",child:null},St=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new ii,n=new Sn,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Oe},normalMatrix:{value:new He}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Rp,e)}rotateY(e){return this.rotateOnAxis(Cp,e)}rotateZ(e){return this.rotateOnAxis(kp,e)}translateOnAxis(e,t){return wp.copy(e).applyQuaternion(this.quaternion),this.position.add(wp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rp,e)}translateY(e){return this.translateOnAxis(Cp,e)}translateZ(e){return this.translateOnAxis(kp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ul.copy(e):ul.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Pa,ul,this.up):$i.lookAt(ul,Pa,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),Rs.setFromRotationMatrix($i),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ip),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oy),oh.child=e,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ip),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,e,sy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,ay,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};St.DEFAULT_UP=new U(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Be=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},ly={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ly)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},hl={h:0,s:0,l:0};function lh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=qe.workingColorSpace){if(e=fd(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=lh(a,s,e+1/3),this.g=lh(a,s,e),this.b=lh(a,s,e-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(e,t=It){function n(s){s!==void 0&&parseFloat(s)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=qm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return qe.workingToColorSpace(fn.copy(this),e),Math.round(Qe(fn.r*255,0,255))*65536+Math.round(Qe(fn.g*255,0,255))*256+Math.round(Qe(fn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(fn.copy(this),t);let n=fn.r,r=fn.g,s=fn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=It){qe.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,r=fn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(hl);let n=Xa(wr.h,hl.h,t),r=Xa(wr.s,hl.s,t),s=Xa(wr.l,hl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new be;be.NAMES=qm;var $a=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Za=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new U,Zi=new U,ch=new U,Ji=new U,ks=new U,Is=new U,Pp=new U,uh=new U,hh=new U,dh=new U,fh=new gt,ph=new gt,mh=new gt,tr=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){yi.subVectors(r,t),Zi.subVectors(n,t),ch.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(Zi),l=yi.dot(ch),c=Zi.dot(Zi),u=Zi.dot(ch),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,_=(a*u-o*l)*d;return s.set(1-f-_,_,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return fh.setScalar(0),ph.setScalar(0),mh.setScalar(0),fh.fromBufferAttribute(e,t),ph.fromBufferAttribute(e,n),mh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fh,s.x),a.addScaledVector(ph,s.y),a.addScaledVector(mh,s.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),Zi.subVectors(e,t),yi.cross(Zi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),yi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ks.subVectors(r,n),Is.subVectors(s,n),uh.subVectors(e,n);let l=ks.dot(uh),c=Is.dot(uh);if(l<=0&&c<=0)return t.copy(n);hh.subVectors(e,r);let u=ks.dot(hh),h=Is.dot(hh);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ks,a);dh.subVectors(e,s);let f=ks.dot(dh),_=Is.dot(dh);if(_>=0&&f<=_)return t.copy(s);let y=f*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Is,o);let m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return Pp.subVectors(s,r),o=(h-u)/(h-u+(f-_)),t.copy(r).addScaledVector(Pp,o);let g=1/(m+y+d);return a=y*g,o=d*g,t.copy(n).addScaledVector(ks,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vt=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(s,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dl.copy(n.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(La),fl.subVectors(this.max,La),Ps.subVectors(e.a,La),Ls.subVectors(e.b,La),Ns.subVectors(e.c,La),Rr.subVectors(Ls,Ps),Cr.subVectors(Ns,Ls),jr.subVectors(Ps,Ns);let t=[0,-Rr.z,Rr.y,0,-Cr.z,Cr.y,0,-jr.z,jr.y,Rr.z,0,-Rr.x,Cr.z,0,-Cr.x,jr.z,0,-jr.x,-Rr.y,Rr.x,0,-Cr.y,Cr.x,0,-jr.y,jr.x,0];return!gh(t,Ps,Ls,Ns,fl)||(t=[1,0,0,0,1,0,0,0,1],!gh(t,Ps,Ls,Ns,fl))?!1:(pl.crossVectors(Rr,Cr),t=[pl.x,pl.y,pl.z],gh(t,Ps,Ls,Ns,fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new U,new U,new U,new U,new U,new U,new U,new U],xi=new U,dl=new Vt,Ps=new U,Ls=new U,Ns=new U,Rr=new U,Cr=new U,jr=new U,La=new U,fl=new U,pl=new U,Qr=new U;function gh(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Qr.fromArray(i,s);let o=r.x*Math.abs(Qr.x)+r.y*Math.abs(Qr.y)+r.z*Math.abs(Qr.z),l=e.dot(Qr),c=t.dot(Qr),u=n.dot(Qr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Gt=new U,ml=new Le,cy=0,Pt=class extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hd,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?Jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ml.fromBufferAttribute(this,t),ml.applyMatrix3(e),this.setXY(t,ml.x,ml.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):md(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gd(e,this.array)}};var Ja=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ja=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},uy=new Vt,Na=new U,_h=new U,kn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):uy.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);let t=Na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Na,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_h.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(_h)),this.expandByPoint(Na.copy(e.center).sub(_h))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hy=0,ei=new Oe,yh=new St,Ds=new U,zn=new Vt,Da=new Vt,jt=new U,_t=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(U_(e)?ja:Ja)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return yh.lookAt(e),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(zn.min,Da.min),zn.expandByPoint(jt),jt.addVectors(zn.max,Da.max),zn.expandByPoint(jt)):(zn.expandByPoint(Da.min),zn.expandByPoint(Da.max))}zn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)jt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(jt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)jt.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(e,c),jt.add(Ds)),r=Math.max(r,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new U,l[C]=new U;let u=new U,h=new U,d=new U,f=new Le,_=new Le,y=new Le,m=new U,g=new U;function v(C,w,L){c[C]=c[w]=c[L]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,L),f.fromBufferAttribute(s,C),_.fromBufferAttribute(s,w),y.fromBufferAttribute(s,L),h.sub(u),d.sub(u),_.sub(f),y.sub(f);let O=1/(_.x*y.y-y.x*_.y);isFinite(O)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(d,-_.y).multiplyScalar(O),g.copy(d).multiplyScalar(_.x).addScaledVector(h,-y.x).multiplyScalar(O),o[C].add(m),o[w].add(m),o[L].add(m),l[C].add(g),l[w].add(g),l[L].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let C=0,w=A.length;C<w;++C){let L=A[C],O=L.start,N=L.count;for(let k=O,I=O+N;k<I;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let b=new U,T=new U,M=new U,p=new U;function x(C){M.fromBufferAttribute(r,C),p.copy(M);let w=o[C];b.copy(w),b.sub(M.multiplyScalar(M.dot(w))).normalize(),T.crossVectors(p,w);let O=T.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,O)}for(let C=0,w=n.count;C<w;++C)c[C]&&x(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let g=0;g<u;g++)d[_++]=c[f++]}return new Pt(d,u,h)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hd,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new U,ki=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?Jc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){qa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):md(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gd(e,this.data.array)}},xh=new U,dy=new U,fy=new He,Bn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xh.subVectors(n,t).cross(dy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fy.getNormalMatrix(e),r=this.coplanarPoint(xh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},py=0,pn=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=ca,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=Yh,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fl,this.stencilZFail=Fl,this.stencilZPass=Fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},as=class extends pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Us,Ua=new U,Os=new U,Fs=new U,zs=new Le,Oa=new Le,Km=new Oe,gl=new U,Fa=new U,_l=new U,Np=new Le,vh=new Le,Dp=new Le,Qs=class extends St{constructor(e=new as){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rr(t,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new ki(n,3,0,!1)),Us.setAttribute("uv",new ki(n,2,3,!1))}this.geometry=Us,this.material=e,this.center=new Le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),Km.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Fs.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;yl(gl.set(-.5,-.5,0),Fs,a,Os,r,s),yl(Fa.set(.5,-.5,0),Fs,a,Os,r,s),yl(_l.set(.5,.5,0),Fs,a,Os,r,s),Np.set(0,0),vh.set(1,0),Dp.set(1,1);let o=e.ray.intersectTriangle(gl,Fa,_l,!1,Ua);if(o===null&&(yl(Fa.set(-.5,.5,0),Fs,a,Os,r,s),vh.set(0,1),o=e.ray.intersectTriangle(gl,_l,Fa,!1,Ua),o===null))return;let l=e.ray.origin.distanceTo(Ua);l<e.near||l>e.far||t.push({distance:l,point:Ua.clone(),uv:tr.getInterpolation(Ua,gl,Fa,_l,Np,vh,Dp,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function yl(i,e,t,n,r,s){zs.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Oa.x=s*zs.x-r*zs.y,Oa.y=r*zs.x+s*zs.y):Oa.copy(zs),i.copy(e),i.x+=Oa.x,i.y+=Oa.y,i.applyMatrix4(Km)}var Qi=new U,Mh=new U,xl=new U,vl=new U,Lr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Mh.copy(e).add(t).multiplyScalar(.5),xl.copy(t).sub(e).normalize(),vl.copy(this.origin).sub(Mh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(xl),o=vl.dot(this.direction),l=-vl.dot(xl),c=vl.lengthSq(),u=Math.abs(1-a*a),h,d,f,_;if(u>0)if(h=a*l-o,d=a*o-l,_=s*u,h>=0)if(d>=-_)if(d<=_){let y=1/u;h*=y,d*=y,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Mh).addScaledVector(xl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),r=Qi.dot(Qi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,_=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,A=n.z-a.z,b=Math.abs(l),T=Math.abs(c),M=Math.abs(u),p,x,C,w,L,O,N,k,I,z,B,ee;if(b>=T&&b>=M?(C=l,O=h,I=_,ee=g,l>=0?(p=c,x=u,w=d,L=f,N=y,k=m,z=v,B=A):(p=u,x=c,w=f,L=d,N=m,k=y,z=A,B=v)):T>=M?(C=c,O=d,I=y,ee=v,c>=0?(p=u,x=l,w=f,L=h,N=m,k=_,z=A,B=g):(p=l,x=u,w=h,L=f,N=_,k=m,z=g,B=A)):(C=u,O=f,I=m,ee=A,u>=0?(p=l,x=c,w=h,L=d,N=_,k=y,z=g,B=v):(p=c,x=l,w=d,L=h,N=y,k=_,z=v,B=g)),C===0)return null;let W=p/C,q=x/C,j=1/C,ge=w-W*O,Ue=L-q*O,K=N-W*I,le=k-q*I,Me=z-W*ee,Ne=B-q*ee,xe=Me*le-Ne*K,We=ge*Ne-Ue*Me,Bt=K*Ue-le*ge;if(r){if(xe<0||We<0||Bt<0)return null}else if((xe<0||We<0||Bt<0)&&(xe>0||We>0||Bt>0))return null;let Fe=xe+We+Bt;if(Fe===0)return null;let pt=j*(xe*O+We*I+Bt*ee);return(Fe>0?pt<0:pt>0)?null:this.at(pt/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Up=new Oe,es=new Lr,Ml=new kn,Op=new U,bl=new U,Sl=new U,El=new U,bh=new U,Tl=new U,Fp=new U,Al=new U,ke=class extends St{constructor(e=new _t,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Tl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(bh.fromBufferAttribute(h,e),a?Tl.addScaledVector(bh,u):Tl.addScaledVector(bh.sub(t),u))}t.add(Tl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(s),es.copy(e.ray).recast(e.near),!(Ml.containsPoint(es.origin)===!1&&(es.intersectSphere(Ml,Op)===null||es.origin.distanceToSquared(Op)>(e.far-e.near)**2))&&(Up.copy(s).invert(),es.copy(e.ray).applyMatrix4(Up),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){let m=d[_],g=a[m.materialIndex],v=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,T=A;b<T;b+=3){let M=o.getX(b),p=o.getX(b+1),x=o.getX(b+2);r=wl(this,g,e,n,c,u,h,M,p,x),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let _=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=_,g=y;m<g;m+=3){let v=o.getX(m),A=o.getX(m+1),b=o.getX(m+2);r=wl(this,a,e,n,c,u,h,v,A,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){let m=d[_],g=a[m.materialIndex],v=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=v,T=A;b<T;b+=3){let M=b,p=b+1,x=b+2;r=wl(this,g,e,n,c,u,h,M,p,x),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let _=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=_,g=y;m<g;m+=3){let v=m,A=m+1,b=m+2;r=wl(this,a,e,n,c,u,h,v,A,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function my(i,e,t,n,r,s,a,o){let l;if(e.side===Tn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Di,o),l===null)return null;Al.copy(o),Al.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Al);return c<t.near||c>t.far?null:{distance:c,point:Al.clone(),object:i}}function wl(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,bl),i.getVertexPosition(l,Sl),i.getVertexPosition(c,El);let u=my(i,e,t,n,bl,Sl,El,Fp);if(u){let h=new U;tr.getBarycoord(Fp,bl,Sl,El,h),r&&(u.uv=tr.getInterpolatedAttribute(r,o,l,c,h,new Le)),s&&(u.uv1=tr.getInterpolatedAttribute(s,o,l,c,h,new Le)),a&&(u.normal=tr.getInterpolatedAttribute(a,o,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};tr.getNormal(bl,Sl,El,d.normal),u.face=d,u.barycoord=h}return u}var za=new gt,zp=new gt,Bp=new gt,gy=new gt,Hp=new Oe,Rl=new U,Sh=new kn,Gp=new Oe,Eh=new Lr,Qa=class extends ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rh,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rl),this.boundingBox.expandByPoint(Rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rl),this.boundingSphere.expandByPoint(Rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sh.copy(this.boundingSphere),Sh.applyMatrix4(r),e.ray.intersectsSphere(Sh)!==!1&&(Gp.copy(r).invert(),Eh.copy(e.ray).applyMatrix4(Gp),!(this.boundingBox!==null&&Eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Eh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;zp.fromBufferAttribute(r.attributes.skinIndex,e),Bp.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(za.copy(t),t.set(0,0,0,0)):(za.set(t.x,t.y,t.z,1),t.set(0,0,0)),za.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Bp.getComponent(s);if(a!==0){let o=zp.getComponent(s);Hp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(gy.copy(za).applyMatrix4(Hp),a)}}return t.isVector4&&(t.w=za.w),t.applyMatrix4(this.bindMatrixInverse)}},ea=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},ta=class extends Qt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Ot,u=Ot,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vp=new Oe,_y=new Oe,eo=class i{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:_y;Vp.multiplyMatrices(o,t[s]),Vp.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ta(t,e,e,oi,Xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(Re("Skeleton: No bone found with UUID:",s),a=new ea),this.bones.push(a),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},sr=class extends Pt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bs=new Oe,Wp=new Oe,Cl=[],Xp=new Vt,yy=new Oe,Ba=new ke,Ha=new kn,Nr=class extends ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,yy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),Xp.copy(e.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Xp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),Ha.copy(e.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(n),e.ray.intersectsSphere(Ha)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Bs),Wp.multiplyMatrices(n,Bs),Ba.matrixWorld=Wp,Ba.raycast(e,Cl);for(let a=0,o=Cl.length;a<o;a++){let l=Cl[a];l.instanceId=s,l.object=this,t.push(l)}Cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(r*this.count),r,this.count,_c,Xn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ts=new kn,xy=new Le(.5,.5),kl=new U,Dr=class{constructor(e=new Bn,t=new Bn,n=new Bn,r=new Bn,s=new Bn,a=new Bn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],_=s[8],y=s[9],m=s[10],g=s[11],v=s[12],A=s[13],b=s[14],T=s[15];if(r[0].setComponents(c-a,f-u,g-_,T-v).normalize(),r[1].setComponents(c+a,f+u,g+_,T+v).normalize(),r[2].setComponents(c+o,f+h,g+y,T+A).normalize(),r[3].setComponents(c-o,f-h,g-y,T-A).normalize(),n)r[4].setComponents(l,d,m,b).normalize(),r[5].setComponents(c-l,f-d,g-m,T-b).normalize();else if(r[4].setComponents(c-l,f-d,g-m,T-b).normalize(),t===ni)r[5].setComponents(c+l,f+d,g+m,T+b).normalize();else if(t===qs)r[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=xy.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(kl.x=r.normal.x>0?e.max.x:e.min.x,kl.y=r.normal.y>0?e.max.y:e.min.y,kl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(kl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yp=new Oe,$l=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Yp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Dr),n[r].setFromProjectionMatrix(Yp,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Dr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ar=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zl=new U,Jl=new U,qp=new Oe,Ga=new Lr,Il=new kn,Th=new U,Kp=new U,or=class extends St{constructor(e=new _t,t=new ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Zl.fromBufferAttribute(t,r-1),Jl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Zl.distanceTo(Jl);e.setAttribute("lineDistance",new rt(n,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(r),Il.radius+=s,e.ray.intersectsSphere(Il)===!1)return;qp.copy(r).invert(),Ga.copy(e.ray).applyMatrix4(qp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let y=f,m=_-1;y<m;y+=c){let g=u.getX(y),v=u.getX(y+1),A=Pl(this,e,Ga,l,g,v,y);A&&t.push(A)}if(this.isLineLoop){let y=u.getX(_-1),m=u.getX(f),g=Pl(this,e,Ga,l,y,m,_-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let y=f,m=_-1;y<m;y+=c){let g=Pl(this,e,Ga,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Pl(this,e,Ga,l,_-1,f,_-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Pl(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Zl.fromBufferAttribute(o,r),Jl.fromBufferAttribute(o,s),t.distanceSqToSegment(Zl,Jl,Th,Kp)>n)return;Th.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Th);if(!(c<e.near||c>e.far))return{distance:c,point:Kp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var $p=new U,Zp=new U,na=class extends or{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)$p.fromBufferAttribute(t,r),Zp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+$p.distanceTo(Zp);e.setAttribute("lineDistance",new rt(n,1))}else Re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},to=class extends or{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ia=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jp=new Oe,Lh=new Lr,Ll=new kn,Nl=new U,no=class extends St{constructor(e=new _t,t=new ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(r),Ll.radius+=s,e.ray.intersectsSphere(Ll)===!1)return;Jp.copy(r).invert(),Lh.copy(e.ray).applyMatrix4(Jp);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=d,y=f;_<y;_++){let m=c.getX(_);Nl.fromBufferAttribute(h,m),jp(Nl,m,l,r,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let _=d,y=f;_<y;_++)Nl.fromBufferAttribute(h,_),jp(Nl,_,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function jp(i,e,t,n,r,s,a){let o=Lh.distanceSqToPoint(i);if(o<t){let l=new U;Lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var io=class extends Qt{constructor(e=[],t=fs,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var lr=class extends Qt{constructor(e,t,n=Mi,r,s,a,o=Ot,l=Ot,c,u=ir,h=1){if(u!==ir&&u!==gr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ro=class extends lr{constructor(e,t=Mi,n=fs,r,s,a=Ot,o=Ot,l,c=ir){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},so=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vi=class i extends _t{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,r,a,2),_("x","z","y",1,-1,e,n,-t,r,a,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function _(y,m,g,v,A,b,T,M,p,x,C){let w=b/p,L=T/x,O=b/2,N=T/2,k=M/2,I=p+1,z=x+1,B=0,ee=0,W=new U;for(let q=0;q<z;q++){let j=q*L-N;for(let ge=0;ge<I;ge++){let Ue=ge*w-O;W[y]=Ue*v,W[m]=j*A,W[g]=k,c.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[g]=M>0?1:-1,u.push(W.x,W.y,W.z),h.push(ge/p),h.push(1-q/x),B+=1}}for(let q=0;q<x;q++)for(let j=0;j<p;j++){let ge=d+j+I*q,Ue=d+j+I*(q+1),K=d+(j+1)+I*(q+1),le=d+(j+1)+I*q;l.push(ge,Ue,le),l.push(Ue,K,le),ee+=6}o.addGroup(f,ee,C),f+=ee,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ao=class i extends _t{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,_=n*2+s,y=r+1,m=new U,g=new U;for(let v=0;v<=_;v++){let A=0,b=0,T=0,M=0;if(v<=n){let C=v/n,w=C*Math.PI/2;b=-u-e*Math.cos(w),T=e*Math.sin(w),M=-e*Math.cos(w),A=C*h}else if(v<=n+s){let C=(v-n)/s;b=-u+C*t,T=e,M=0,A=h+C*d}else{let C=(v-n-s)/n,w=C*Math.PI/2;b=u+e*Math.sin(w),T=e*Math.cos(w),M=e*Math.sin(w),A=h+d+C*h}let p=Math.max(0,Math.min(1,A/f)),x=0;v===0?x=.5/r:v===_&&(x=-.5/r);for(let C=0;C<=r;C++){let w=C/r,L=w*Math.PI*2,O=Math.sin(L),N=Math.cos(L);g.x=-T*N,g.y=b,g.z=T*O,o.push(g.x,g.y,g.z),m.set(-T*N,M,T*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(w+x,p)}if(v>0){let C=(v-1)*y;for(let w=0;w<r;w++){let L=C+w,O=C+w+1,N=v*y+w,k=v*y+w+1;a.push(L,O,N),a.push(O,k,N)}}}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Gn=class i extends _t{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],_=0,y=[],m=n/2,g=0;v(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function v(){let b=new U,T=new U,M=0,p=(t-e)/n;for(let x=0;x<=s;x++){let C=[],w=x/s,L=w*(t-e)+e;for(let O=0;O<=r;O++){let N=O/r,k=N*l+o,I=Math.sin(k),z=Math.cos(k);T.x=L*I,T.y=-w*n+m,T.z=L*z,h.push(T.x,T.y,T.z),b.set(I,p,z).normalize(),d.push(b.x,b.y,b.z),f.push(N,1-w),C.push(_++)}y.push(C)}for(let x=0;x<r;x++)for(let C=0;C<s;C++){let w=y[C][x],L=y[C+1][x],O=y[C+1][x+1],N=y[C][x+1];(e>0||C!==0)&&(u.push(w,L,N),M+=3),(t>0||C!==s-1)&&(u.push(L,O,N),M+=3)}c.addGroup(g,M,0),g+=M}function A(b){let T=_,M=new Le,p=new U,x=0,C=b===!0?e:t,w=b===!0?1:-1;for(let O=1;O<=r;O++)h.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),_++;let L=_;for(let O=0;O<=r;O++){let k=O/r*l+o,I=Math.cos(k),z=Math.sin(k);p.x=C*z,p.y=m*w,p.z=C*I,h.push(p.x,p.y,p.z),d.push(0,w,0),M.x=I*.5+.5,M.y=z*.5*w+.5,f.push(M.x,M.y),_++}for(let O=0;O<r;O++){let N=T+O,k=L+O;b===!0?u.push(k,k+1,N):u.push(k+1,k,N),x+=3}c.addGroup(g,x,b===!0?1:2),g+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cr=class i extends Gn{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ra=class i extends _t{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let A=new U,b=new U,T=new U;for(let M=0;M<t.length;M+=3)f(t[M+0],A),f(t[M+1],b),f(t[M+2],T),l(A,b,T,v)}function l(v,A,b,T){let M=T+1,p=[];for(let x=0;x<=M;x++){p[x]=[];let C=v.clone().lerp(b,x/M),w=A.clone().lerp(b,x/M),L=M-x;for(let O=0;O<=L;O++)O===0&&x===M?p[x][O]=C:p[x][O]=C.clone().lerp(w,O/L)}for(let x=0;x<M;x++)for(let C=0;C<2*(M-x)-1;C++){let w=Math.floor(C/2);C%2===0?(d(p[x][w+1]),d(p[x+1][w]),d(p[x][w])):(d(p[x][w+1]),d(p[x+1][w+1]),d(p[x+1][w]))}}function c(v){let A=new U;for(let b=0;b<s.length;b+=3)A.x=s[b+0],A.y=s[b+1],A.z=s[b+2],A.normalize().multiplyScalar(v),s[b+0]=A.x,s[b+1]=A.y,s[b+2]=A.z}function u(){let v=new U;for(let A=0;A<s.length;A+=3){v.x=s[A+0],v.y=s[A+1],v.z=s[A+2];let b=m(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(b,1-T)}_(),h()}function h(){for(let v=0;v<a.length;v+=6){let A=a[v+0],b=a[v+2],T=a[v+4],M=Math.max(A,b,T),p=Math.min(A,b,T);M>.9&&p<.1&&(A<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,A){let b=v*3;A.x=e[b+0],A.y=e[b+1],A.z=e[b+2]}function _(){let v=new U,A=new U,b=new U,T=new U,M=new Le,p=new Le,x=new Le;for(let C=0,w=0;C<s.length;C+=9,w+=6){v.set(s[C+0],s[C+1],s[C+2]),A.set(s[C+3],s[C+4],s[C+5]),b.set(s[C+6],s[C+7],s[C+8]),M.set(a[w+0],a[w+1]),p.set(a[w+2],a[w+3]),x.set(a[w+4],a[w+5]),T.copy(v).add(A).add(b).divideScalar(3);let L=m(T);y(M,w+0,v,L),y(p,w+2,A,L),y(x,w+4,b,L)}}function y(v,A,b,T){T<0&&v.x===1&&(a[A]=v.x-1),b.x===0&&b.z===0&&(a[A]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},sa=class i extends ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ii=class i extends ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ur=class i extends ra{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Pi=class i extends _t{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,f=[],_=[],y=[],m=[];for(let g=0;g<u;g++){let v=g*d-a;for(let A=0;A<c;A++){let b=A*h-s;_.push(b,-v,0),y.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let A=v+c*g,b=v+c*(g+1),T=v+1+c*(g+1),M=v+1+c*g;f.push(A,b,M),f.push(b,T,M)}this.setIndex(f),this.setAttribute("position",new rt(_,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},oo=class i extends _t{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/r,f=new U,_=new Le;for(let y=0;y<=r;y++){for(let m=0;m<=n;m++){let g=s+m/n*a;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}h+=d}for(let y=0;y<r;y++){let m=y*(n+1);for(let g=0;g<n;g++){let v=g+m,A=v,b=v+n+1,T=v+n+2,M=v+1;o.push(A,b,M),o.push(b,T,M)}}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ri=class i extends _t{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new U,d=new U,f=[],_=[],y=[],m=[];for(let g=0;g<=n;g++){let v=[],A=g/n,b=a+A*o,T=e*Math.cos(b),M=Math.sqrt(e*e-T*T),p=0;g===0&&a===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let x=0;x<=t;x++){let C=x/t,w=r+C*s;h.x=-M*Math.cos(w),h.y=T,h.z=M*Math.sin(w),_.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),m.push(C+p,1-A),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let A=u[g][v+1],b=u[g][v],T=u[g+1][v],M=u[g+1][v+1];(g!==0||a>0)&&f.push(A,b,M),(g!==n-1||l<Math.PI)&&f.push(b,T,M)}this.setIndex(f),this.setAttribute("position",new rt(_,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Qp(r))r.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Qp(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=gs(i[t]);for(let r in n)e[r]=n[r]}return e}function Qp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _d(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var $m={clone:gs,merge:mn},My=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,by=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=My,this.fragmentShader=by,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=vy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new be().setHex(r.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(r.value);break;case"v3":this.uniforms[n].value=new U().fromArray(r.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new He().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jl=class extends Li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},os=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},En=class extends os{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Vn=class extends pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=uc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ql=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ec=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ir(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Sy(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function em(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function Ey(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Ni=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends Ni{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ih:s=e,o=2*t-n;break;case Ph:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:a=e,l=2*n-t;break;case Ph:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(r-t),y=_*_,m=y*_,g=-d*m+2*d*y-d*_,v=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*_+1,A=(-1-f)*m+(1.5+f)*y+.5*_,b=f*m-f*y;for(let T=0;T!==o;++T)s[T]=g*a[u+T]+v*a[c+T]+A*a[l+T]+b*a[h+T];return s}},nc=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[c+d]*h+a[l+d]*u;return s}},ic=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rc=class extends Ni{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let _=(n-t)/(r-t),y=1-_;for(let m=0;m!==o;++m)s[m]=a[c+m]*y+a[l+m]*_;return s}let d=o*2,f=e-1;for(let _=0;_!==o;++_){let y=a[c+_],m=a[l+_],g=f*d+_*2,v=h[g],A=h[g+1],b=e*d+_*2,T=u[b],M=u[b+1],p=Ay(n,t,v,T,r);s[_]=Zm(p,y,A,M,m)}return s}};function Zm(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Ty(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Ay(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Zm(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Ty(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var In=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ir(t,this.TimeBufferType),this.values=Ir(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ir(e.times,Array),values:Ir(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Va(e.settings)&&(n.settings={inTangents:Ir(e.settings.inTangents,Array),outTangents:Ir(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case is:t=this.InterpolantFactoryMethodDiscrete;break;case rs:t=this.InterpolantFactoryMethodLinear;break;case Ol:t=this.InterpolantFactoryMethodSmooth;break;case Ch:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return is;case this.InterpolantFactoryMethodLinear:return rs;case this.InterpolantFactoryMethodSmooth:return Ol;case this.InterpolantFactoryMethodBezier:return Ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Va(this.settings)&&(tm(this.settings.inTangents,e),tm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Va(this.settings)&&(nm(this.settings.inTangents,e),nm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&O_(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ol,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let _=0;_!==n;++_){let y=t[h+_];if(y!==t[d+_]||y!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Va(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function tm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function nm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=rs;var ur=class extends In{constructor(e,t,n){super(e,t,n)}};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=is;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends In{constructor(e,t,n,r){super(e,t,n,r)}};lo.prototype.ValueTypeName="color";var hr=class extends In{constructor(e,t,n,r){super(e,t,n,r)}};hr.prototype.ValueTypeName="number";var sc=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Sn.slerpFlat(s,0,a,c-o,a,c,l);return s}},dr=class extends In{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends In{constructor(e,t,n){super(e,t,n)}};fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=is;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends In{constructor(e,t,n,r){super(e,t,n,r)}};Or.prototype.ValueTypeName="vector";var co=class{constructor(e="",t=-1,n=[],r=Nm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Ry(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(In.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=Sy(l);l=em(l,1,u),c=em(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new hr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let h=u[1],d=r[h];d||(r[h]=d=[]),d.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function wy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hr;case"vector":case"vector2":case"vector3":case"vector4":return Or;case"color":return lo;case"quaternion":return dr;case"bool":case"boolean":return ur;case"string":return fr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ry(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wy(i.type);if(i.times===void 0){let n=[],r=[];Ey(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Va(i.settings)&&(t.settings={inTangents:Ir(i.settings.inTangents,Float32Array),outTangents:Ir(i.settings.outTangents,Float32Array)}),t}var Ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(im(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!im(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function im(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ac=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],_=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jm=new ac,si=class{constructor(e){this.manager=e!==void 0?e:Jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};si.DEFAULT_MATERIAL_NAME="__DEFAULT";var er={},Nh=class extends Error{constructor(e,t){super(e),this.response=t}},pr=class extends si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ri.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(er[e]!==void 0){er[e].push({onLoad:t,onProgress:n,onError:r});return}er[e]=[],er[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Re("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=er[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,_=f!==0,y=0,m=new ReadableStream({start(g){v();function v(){h.read().then(({done:A,value:b})=>{if(A)g.close();else{y+=b.byteLength;let T=new ProgressEvent("progress",{lengthComputable:_,loaded:y,total:f});for(let M=0,p=u.length;M<p;M++){let x=u[M];x.onProgress&&x.onProgress(T)}g.enqueue(b),v()}},A=>{g.error(A)})}}});return new Response(m)}else throw new Nh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(_=>f.decode(_))}}}).then(c=>{Ri.add(`file:${e}`,c);let u=er[e];delete er[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=er[e];if(u===void 0)throw this.manager.itemError(e),c;delete er[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Hs=new WeakMap,oc=class extends si{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ri.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=Hs.get(a);h===void 0&&(h=[],Hs.set(a,h)),h.push({onLoad:t,onError:r})}return a}let o=Ks("img");function l(){u(),t&&t(this);let h=Hs.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Hs.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),Ri.remove(`image:${e}`);let d=Hs.get(this)||[];for(let f=0;f<d.length;f++){let _=d[f];_.onError&&_.onError(h)}Hs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ri.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var uo=class extends si{constructor(e){super(e)}load(e,t,n,r){let s=new Qt,a=new oc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ls=class extends St{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ho=class extends ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ah=new Oe,rm=new U,sm=new U,aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rm.setFromMatrixPosition(e.matrixWorld),t.position.copy(rm),sm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ah,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dl=new U,Ul=new Sn,wi=new U,fo=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dl,Ul,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Ul,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Dl,Ul,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Ul,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},kr=new U,am=new Le,om=new Le,an=class extends fo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,am,om),t.subVectors(om,am)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dh=class extends aa{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ss*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},po=class extends ls{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Uh=class extends aa{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},mo=class extends ls{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},mr=class extends fo{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oh=class extends aa{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Wn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var wh=new WeakMap,go=class extends si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Re("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Re("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ri.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{wh.has(a)===!0?(r&&r(wh.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ri.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),wh.set(l,c),Ri.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ri.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gs=-90,Vs=1,oa=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new an(Gs,Vs,e,t);r.layers=this.layers,this.add(r);let s=new an(Gs,Vs,e,t);s.layers=this.layers,this.add(s);let a=new an(Gs,Vs,e,t);a.layers=this.layers,this.add(a);let o=new an(Gs,Vs,e,t);o.layers=this.layers,this.add(o);let l=new an(Gs,Vs,e,t);l.layers=this.layers,this.add(l);let c=new an(Gs,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},lc=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var yd="\\[\\]\\.:\\/",Cy=new RegExp("["+yd+"]","g"),xd="[^"+yd+"]",ky="[^"+yd.replace("\\.","")+"]",Iy=/((?:WC+[\/:])*)/.source.replace("WC",xd),Py=/(WCOD+)?/.source.replace("WCOD",ky),Ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),Ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),Dy=new RegExp("^"+Iy+Py+Ly+Ny+"$"),Uy=["material","materials","bones","map"],Fh=class{constructor(e,t,n){let r=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cy,"")}static parseTrackName(e){let t=Dy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Uy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Fh;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $E=new Float32Array(1);var lm=new Oe,_o=class{constructor(e,t,n=0,r=1/0){this.ray=new Lr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lm),this}intersectObject(e,t=!0,n=[]){return zh(e,this,n,t),n.sort(cm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)zh(e[r],this,n,t);return n.sort(cm),n}};function cm(i,e){return i.distance-e.distance}function zh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)zh(s[a],e,t,!0)}}var Td=class Td{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Td.prototype.isMatrix2=!0;var Bh=Td;var yo=class extends na{constructor(e=10,t=10,n=4473924,r=8947848){n=new be(n),r=new be(r);let s=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,_=-o;d<=t;d++,_+=a){l.push(-o,0,_,o,0,_),l.push(_,0,-o,_,0,o);let y=d===s?n:r;y.toArray(c,f),f+=3,y.toArray(c,f),f+=3,y.toArray(c,f),f+=3,y.toArray(c,f),f+=3}let u=new _t;u.setAttribute("position",new rt(l,3)),u.setAttribute("color",new rt(c,3));let h=new ar({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function vd(i,e,t,n){let r=Oy(n);switch(t){case sd:return i*e;case _c:return i*e/r.components*r.byteLength;case yc:return i*e/r.components*r.byteLength;case Fr:return i*e*2/r.components*r.byteLength;case xc:return i*e*2/r.components*r.byteLength;case ad:return i*e*3/r.components*r.byteLength;case oi:return i*e*4/r.components*r.byteLength;case vc:return i*e*4/r.components*r.byteLength;case xo:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bc:case Ec:return Math.max(i,16)*Math.max(e,8)/4;case Mc:case Sc:return Math.max(i,8)*Math.max(e,8)/2;case Tc:case Ac:case Rc:case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wc:case So:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xc:case Yc:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kc:case $c:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Eo:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Oy(i){switch(i){case Ln:case td:return{byteLength:1,components:1};case da:case nd:case bi:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Mi:case pc:case Xn:return{byteLength:4,components:1};case id:case rd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function x0(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function zy(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){let _=h[d],y=h[f];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){let y=h[f];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var By=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Gy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ky=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$y=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ex=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,cx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ux=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_x=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ax=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Ix=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ux=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ox=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$x=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ev=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Av=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Nv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Yv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Kv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,eM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,aM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,oM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,uM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,pM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_M=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:By,alphahash_pars_fragment:Hy,alphamap_fragment:Gy,alphamap_pars_fragment:Vy,alphatest_fragment:Wy,alphatest_pars_fragment:Xy,aomap_fragment:Yy,aomap_pars_fragment:qy,batching_pars_vertex:Ky,batching_vertex:$y,begin_vertex:Zy,beginnormal_vertex:Jy,bsdfs:jy,iridescence_fragment:Qy,bumpmap_pars_fragment:ex,clipping_planes_fragment:tx,clipping_planes_pars_fragment:nx,clipping_planes_pars_vertex:ix,clipping_planes_vertex:rx,color_fragment:sx,color_pars_fragment:ax,color_pars_vertex:ox,color_vertex:lx,common:cx,defaultnormal_vertex:ux,displacementmap_pars_vertex:hx,displacementmap_vertex:dx,emissivemap_fragment:fx,emissivemap_pars_fragment:px,colorspace_fragment:mx,colorspace_pars_fragment:gx,envmap_fragment:_x,envmap_common_pars_fragment:yx,envmap_pars_fragment:xx,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Ix,envmap_vertex:Mx,fog_vertex:bx,fog_pars_vertex:Sx,fog_fragment:Ex,fog_pars_fragment:Tx,gradientmap_pars_fragment:Ax,lightmap_pars_fragment:wx,lights_lambert_fragment:Rx,lights_lambert_pars_fragment:Cx,lights_pars_begin:kx,lights_toon_fragment:Px,lights_toon_pars_fragment:Lx,lights_phong_fragment:Nx,lights_phong_pars_fragment:Dx,lights_physical_fragment:Ux,lights_physical_pars_fragment:Ox,lights_fragment_begin:Fx,lights_fragment_maps:zx,lights_fragment_end:Bx,lightprobes_pars_fragment:Hx,logdepthbuf_fragment:Gx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Wx,logdepthbuf_vertex:Xx,map_fragment:Yx,map_pars_fragment:qx,map_particle_fragment:Kx,map_particle_pars_fragment:$x,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:Jx,morphinstance_vertex:jx,morphcolor_vertex:Qx,morphnormal_vertex:ev,morphtarget_pars_vertex:tv,morphtarget_vertex:nv,normal_fragment_begin:iv,normal_fragment_maps:rv,normal_pars_fragment:sv,normal_pars_vertex:av,normal_vertex:ov,normalmap_pars_fragment:lv,clearcoat_normal_fragment_begin:cv,clearcoat_normal_fragment_maps:uv,clearcoat_pars_fragment:hv,iridescence_pars_fragment:dv,opaque_fragment:fv,packing:pv,premultiplied_alpha_fragment:mv,project_vertex:gv,dithering_fragment:_v,dithering_pars_fragment:yv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:vv,shadowmap_pars_fragment:Mv,shadowmap_pars_vertex:bv,shadowmap_vertex:Sv,shadowmask_pars_fragment:Ev,skinbase_vertex:Tv,skinning_pars_vertex:Av,skinning_vertex:wv,skinnormal_vertex:Rv,specularmap_fragment:Cv,specularmap_pars_fragment:kv,tonemapping_fragment:Iv,tonemapping_pars_fragment:Pv,transmission_fragment:Lv,transmission_pars_fragment:Nv,uv_pars_fragment:Dv,uv_pars_vertex:Uv,uv_vertex:Ov,worldpos_vertex:Fv,background_vert:zv,background_frag:Bv,backgroundCube_vert:Hv,backgroundCube_frag:Gv,cube_vert:Vv,cube_frag:Wv,depth_vert:Xv,depth_frag:Yv,distance_vert:qv,distance_frag:Kv,equirect_vert:$v,equirect_frag:Zv,linedashed_vert:Jv,linedashed_frag:jv,meshbasic_vert:Qv,meshbasic_frag:eM,meshlambert_vert:tM,meshlambert_frag:nM,meshmatcap_vert:iM,meshmatcap_frag:rM,meshnormal_vert:sM,meshnormal_frag:aM,meshphong_vert:oM,meshphong_frag:lM,meshphysical_vert:cM,meshphysical_frag:uM,meshtoon_vert:hM,meshtoon_frag:dM,points_vert:fM,points_frag:pM,shadow_vert:mM,shadow_frag:gM,sprite_vert:_M,sprite_frag:yM},ye={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},zi={basic:{uniforms:mn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:mn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:mn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:mn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:mn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new be(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:mn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:mn([ye.points,ye.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:mn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:mn([ye.common,ye.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:mn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:mn([ye.sprite,ye.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:mn([ye.common,ye.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:mn([ye.lights,ye.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};zi.physical={uniforms:mn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Qc={r:0,b:0,g:0},xM=new Oe,v0=new He;v0.set(-1,0,0,0,1,0,0,0,1);function vM(i,e,t,n,r,s){let a=new be(0),o=r===!0?0:1,l,c,u=null,h=0,d=null;function f(v){let A=v.isScene===!0?v.background:null;if(A&&A.isTexture){let b=v.backgroundBlurriness>0;A=e.get(A,b)}return A}function _(v){let A=!1,b=f(v);b===null?m(a,o):b&&b.isColor&&(m(b,1),A=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,A){let b=f(A);b&&b.isCubeTexture?(c===void 0&&(c=new ke(new vi(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:gs(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,M,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xM.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(v0),c.material.toneMapped=qe.getTransfer(b.colorSpace)!==ft,(u!==b||h!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ke(new Pi(2,2),new Li({name:"BackgroundMaterial",uniforms:gs(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=qe.getTransfer(b.colorSpace)!==ft,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,A){v.getRGB(Qc,_d(i)),t.buffers.color.setClear(Qc.r,Qc.g,Qc.b,A,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,A=1){a.set(v),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:_,addToRenderList:y,dispose:g}}function MM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(L,O,N,k,I){let z=!1,B=h(L,k,N,O);s!==B&&(s=B,c(s.object)),z=f(L,k,N,I),z&&_(L,k,N,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(L,O,N,k),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,O,N,k){let I=k.wireframe===!0,z=n[O.id];z===void 0&&(z={},n[O.id]=z);let B=L.isInstancedMesh===!0?L.id:0,ee=z[B];ee===void 0&&(ee={},z[B]=ee);let W=ee[N.id];W===void 0&&(W={},ee[N.id]=W);let q=W[I];return q===void 0&&(q=d(l()),W[I]=q),q}function d(L){let O=[],N=[],k=[];for(let I=0;I<t;I++)O[I]=0,N[I]=0,k[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:k,object:L,attributes:{},index:null}}function f(L,O,N,k){let I=s.attributes,z=O.attributes,B=0,ee=N.getAttributes();for(let W in ee)if(ee[W].location>=0){let j=I[W],ge=z[W];if(ge===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor)),j===void 0||j.attribute!==ge||ge&&j.data!==ge.data)return!0;B++}return s.attributesNum!==B||s.index!==k}function _(L,O,N,k){let I={},z=O.attributes,B=0,ee=N.getAttributes();for(let W in ee)if(ee[W].location>=0){let j=z[W];j===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(j=L.instanceColor));let ge={};ge.attribute=j,j&&j.data&&(ge.data=j.data),I[W]=ge,B++}s.attributes=I,s.attributesNum=B,s.index=k}function y(){let L=s.newAttributes;for(let O=0,N=L.length;O<N;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){let N=s.newAttributes,k=s.enabledAttributes,I=s.attributeDivisors;N[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),I[L]!==O&&(i.vertexAttribDivisor(L,O),I[L]=O)}function v(){let L=s.newAttributes,O=s.enabledAttributes;for(let N=0,k=O.length;N<k;N++)O[N]!==L[N]&&(i.disableVertexAttribArray(N),O[N]=0)}function A(L,O,N,k,I,z,B){B===!0?i.vertexAttribIPointer(L,O,N,I,z):i.vertexAttribPointer(L,O,N,k,I,z)}function b(L,O,N,k){y();let I=k.attributes,z=N.getAttributes(),B=O.defaultAttributeValues;for(let ee in z){let W=z[ee];if(W.location>=0){let q=I[ee];if(q===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let j=q.normalized,ge=q.itemSize,Ue=e.get(q);if(Ue===void 0)continue;let K=Ue.buffer,le=Ue.type,Me=Ue.bytesPerElement,Ne=le===i.INT||le===i.UNSIGNED_INT||q.gpuType===pc;if(q.isInterleavedBufferAttribute){let xe=q.data,We=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Bt=q.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Fe=0;Fe<W.locationSize;Fe++)g(W.location+Fe,xe.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Fe=0;Fe<W.locationSize;Fe++)m(W.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Fe=0;Fe<W.locationSize;Fe++)A(W.location+Fe,ge/W.locationSize,le,j,We*Me,(Bt+ge/W.locationSize*Fe)*Me,Ne)}else{if(q.isInstancedBufferAttribute){for(let xe=0;xe<W.locationSize;xe++)g(W.location+xe,q.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let xe=0;xe<W.locationSize;xe++)m(W.location+xe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let xe=0;xe<W.locationSize;xe++)A(W.location+xe,ge/W.locationSize,le,j,ge*Me,ge/W.locationSize*xe*Me,Ne)}}else if(B!==void 0){let j=B[ee];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(W.location,j);break;case 3:i.vertexAttrib3fv(W.location,j);break;case 4:i.vertexAttrib4fv(W.location,j);break;default:i.vertexAttrib1fv(W.location,j)}}}}v()}function T(){C();for(let L in n){let O=n[L];for(let N in O){let k=O[N];for(let I in k){let z=k[I];for(let B in z)u(z[B].object),delete z[B];delete k[I]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let N in O){let k=O[N];for(let I in k){let z=k[I];for(let B in z)u(z[B].object),delete z[B];delete k[I]}}delete n[L.id]}function p(L){for(let O in n){let N=n[O];for(let k in N){let I=N[k];if(I[L.id]===void 0)continue;let z=I[L.id];for(let B in z)u(z[B].object),delete z[B];delete I[L.id]}}}function x(L){for(let O in n){let N=n[O],k=L.isInstancedMesh===!0?L.id:0,I=N[k];if(I!==void 0){for(let z in I){let B=I[z];for(let ee in B)u(B[ee].object),delete B[ee];delete I[z]}delete N[k],Object.keys(N).length===0&&delete n[O]}}}function C(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:x,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function bM(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function SM(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(p){return!(p!==oi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let x=p===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Ln&&p!==Xn&&!x&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Re("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:b,maxSamples:T,samples:M}}function EM(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Bn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let _=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!r||_===null||_.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,A=v*4,b=g.clippingState||null;l.value=b,b=u(_,d,A,f);for(let T=0;T!==A;++T)b[T]=t[T];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let g=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,b=f;A!==y;++A,b+=4)a.copy(h[A]).applyMatrix4(v,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Co=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new io(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new vi(5,5,5),s=new Li({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:hs});s.uniforms.tEquirect.value=t;let a=new ke(r,s),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=Yt),new oa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},jm=256,TM=3,AM=20,M0=256,b0=16,wM=3,RM=new U,CM=new be,tu=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new oa(1,10,null),this._boxMesh=new ke(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=RM}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(CM));let m=new oa(n,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=_,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=t0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jm,pd(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===ua?this._setSize(e.image.length===0?jm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qm(e,!1,!1),n=Math.log2(e)-TM;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fs||e.mapping===ua?(this._cubemapMaterial===null&&(this._cubemapMaterial=t0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=e0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=kM(),this._integrationMaterial=IM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/b0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wM)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(M0*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=PM());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function Qm(i,e,t){return new Co(i,{minFilter:ai,generateMipmaps:e,type:bi,colorSpace:on,depthBuffer:t})}function ko(i,e,t){return new Li({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Tn,blending:hs,depthTest:!1,depthWrite:!1})}function kM(){return ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${M0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function IM(){return ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function PM(){return ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${AM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function e0(){return ko("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function t0(){return ko("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function LM(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===hc||f===dc)if(e.has(d)){let _=e.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let y=new Co(_.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===hc||f===dc,y=f===fs||f===ua;if(_||y){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new tu(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return _&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new tu(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===hc?d.mapping=fs:f===dc&&(d.mapping=ua),d}function l(d){let f=0,_=6;for(let y=0;y<_;y++)d[y]!==void 0&&f++;return f===_}function c(d){let f=d.target;f.removeEventListener("dispose",c);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function NM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ns("WebGLRenderer: "+n+" extension not supported."),r}}}function DM(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);let y=s.get(_);y&&(e.remove(y),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(_){let y=_.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function h(_){let y=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.array.length:m.array.length/3-1,A=m.count>=65535?ja:Ja,b=new A(Math.ceil(v/3)*6,1),T=b.array;if(y!==null){let p=y.array;g=y.version;for(let x=0,C=0;x<v;x+=3){let w=p[x+0],L=p[x+1],O=p[x+2];T[C++]=w,T[C++]=L,T[C++]=L,T[C++]=O,T[C++]=O,T[C++]=w}}else{g=m.version;for(let p=0,x=0;p<v;p+=3){let C=p+0,w=p+1,L=p+2;T[x++]=C,T[x++]=w,T[x++]=w,T[x++]=L,T[x++]=L,T[x++]=C}}b.version=g;let M=s.get(_);M&&e.remove(M),s.set(_,b)}function d(_){let y=s.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&h(_)}else h(_);return s.get(_)}function f(){for(let _ in r){let y=r[_].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function UM(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,s,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,s,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];t.update(y,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function OM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function FM(i,e,t){let n=new WeakMap,r=new gt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let C=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;f===!0&&(A=1),_===!0&&(A=2),y===!0&&(A=3);let b=o.attributes.position.count*A,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*T*4*h),p=new Ka(M,b,T,h);p.type=Xn,p.needsUpdate=!0;let x=A*4;for(let w=0;w<h;w++){let L=m[w],O=g[w],N=v[w],k=b*T*4*w;for(let I=0;I<L.count;I++){let z=I*x;f===!0&&(r.fromBufferAttribute(L,I),M[k+z+0]=r.x,M[k+z+1]=r.y,M[k+z+2]=r.z,M[k+z+3]=0),_===!0&&(r.fromBufferAttribute(O,I),M[k+z+4]=r.x,M[k+z+5]=r.y,M[k+z+6]=r.z,M[k+z+7]=0),y===!0&&(r.fromBufferAttribute(N,I),M[k+z+8]=r.x,M[k+z+9]=r.y,M[k+z+10]=r.z,M[k+z+11]=N.itemSize===4?r.w:1)}}d={count:h,texture:p,size:new Le(b,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function zM(i,e,t,n,r){let s=new WeakMap;function a(c){let u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var BM={[qh]:"LINEAR_TONE_MAPPING",[Kh]:"REINHARD_TONE_MAPPING",[$h]:"CINEON_TONE_MAPPING",[Zh]:"ACES_FILMIC_TONE_MAPPING",[jh]:"AGX_TONE_MAPPING",[Qh]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function HM(i,e,t,n,r,s){let a=new Hn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new _t;u.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new rt([0,2,0,0,2,0],2));let h=new jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ke(u,h),f=new mr(-1,1,1,-1,0,1),_=null,y=null,m=!1,g,v=null,A=[],b=!1;this.setSize=function(T,M){a.setSize(T,M),o!==null&&o.setSize(T,M),l!==null&&l.setSize(T,M);for(let p=0;p<A.length;p++){let x=A[p];x.setSize&&x.setSize(T,M)}},this.setEffects=function(T){A=T,b=A.length>0&&A[0].isRenderPass===!0;let M=a.width,p=a.height;A.length>0&&o===null&&(o=new Hn(M,p,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(M,p,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let x=r===!0&&A.some(C=>C.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new lr(M,p),s===!0&&(c.format=gr,c.type=ms)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let C=0;C<A.length;C++){let w=A[C];w.setSize&&w.setSize(M,p),x&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(T,M){if(m||T.toneMapping===Ui&&A.length===0)return!1;if(v=M,M!==null){let p=M.width,x=M.height;(a.width!==p||a.height!==x)&&this.setSize(p,x)}return b===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Ui,!0},this.hasRenderPass=function(){return b},this.end=function(T,M){T.toneMapping=g,m=!0;let p=a,x=o;for(let C=0;C<A.length;C++){let w=A[C];w.enabled!==!1&&(w.render(T,x,p,M),w.needsSwap!==!1&&(p=x,x=x===o?l:o))}if(_!==T.outputColorSpace||y!==T.toneMapping){_=T.outputColorSpace,y=T.toneMapping,h.defines={},qe.getTransfer(_)===ft&&(h.defines.SRGB_TRANSFER="");let C=BM[y];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=p.texture,T.setRenderTarget(v),T.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var S0=new Qt,E0=new lr(1,1),T0=new ro(1),A0=new Ka,w0=new Kl,R0=new io,n0=[],i0=[],r0=new Float32Array(16),s0=new Float32Array(9),a0=new Float32Array(4);function ma(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=n0[r];if(s===void 0&&(s=new Float32Array(r),n0[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function iu(i,e){let t=i0[e];t===void 0&&(t=new Int32Array(e),i0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function GM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function WM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function XM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function YM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,n))return;a0.set(n),i.uniformMatrix2fv(this.addr,!1,a0),Kt(t,n)}}function qM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,n))return;s0.set(n),i.uniformMatrix3fv(this.addr,!1,s0),Kt(t,n)}}function KM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(qt(t,n))return;r0.set(n),i.uniformMatrix4fv(this.addr,!1,r0),Kt(t,n)}}function $M(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ZM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function JM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function jM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function QM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function ru(i){return i.version===0&&(i.compareFunction=ud,i.needsUpdate=!0),i}function ib(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=ru(E0):s=S0,t.setTexture2D(e||s,r)}function rb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||w0,r)}function sb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ru(T0):s=R0,t.setTextureCube(e||s,r)}function ab(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||A0,r)}function ob(i){switch(i){case 5126:return GM;case 35664:return VM;case 35665:return WM;case 35666:return XM;case 35674:return YM;case 35675:return qM;case 35676:return KM;case 5124:case 35670:return $M;case 35667:case 35671:return ZM;case 35668:case 35672:return JM;case 35669:case 35673:return jM;case 5125:return QM;case 36294:return eb;case 36295:return tb;case 36296:return nb;case 35678:case 36198:case 36298:case 36306:case 35682:return ib;case 35679:case 36299:case 36307:return rb;case 35680:case 36300:case 36308:case 36293:return sb;case 36289:case 36303:case 36311:case 36292:return ab}}function lb(i,e){i.uniform1fv(this.addr,e)}function cb(i,e){let t=ma(e,this.size,2);i.uniform2fv(this.addr,t)}function ub(i,e){let t=ma(e,this.size,3);i.uniform3fv(this.addr,t)}function hb(i,e){let t=ma(e,this.size,4);i.uniform4fv(this.addr,t)}function db(i,e){let t=ma(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fb(i,e){let t=ma(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pb(i,e){let t=ma(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mb(i,e){i.uniform1iv(this.addr,e)}function gb(i,e){i.uniform2iv(this.addr,e)}function _b(i,e){i.uniform3iv(this.addr,e)}function yb(i,e){i.uniform4iv(this.addr,e)}function xb(i,e){i.uniform1uiv(this.addr,e)}function vb(i,e){i.uniform2uiv(this.addr,e)}function Mb(i,e){i.uniform3uiv(this.addr,e)}function bb(i,e){i.uniform4uiv(this.addr,e)}function Sb(i,e,t){let n=this.cache,r=e.length,s=iu(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=ru(E0):a=S0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Eb(i,e,t){let n=this.cache,r=e.length,s=iu(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||w0,s[a])}function Tb(i,e,t){let n=this.cache,r=e.length,s=iu(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ru(T0):a=R0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function Ab(i,e,t){let n=this.cache,r=e.length,s=iu(t,r);qt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||A0,s[a])}function wb(i){switch(i){case 5126:return lb;case 35664:return cb;case 35665:return ub;case 35666:return hb;case 35674:return db;case 35675:return fb;case 35676:return pb;case 5124:case 35670:return mb;case 35667:case 35671:return gb;case 35668:case 35672:return _b;case 35669:case 35673:return yb;case 5125:return xb;case 36294:return vb;case 36295:return Mb;case 36296:return bb;case 35678:case 36198:case 36298:case 36306:case 35682:return Sb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}var Rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ob(t.type)}},Cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wb(t.type)}},kd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Ad=/(\w+)(\])?(\[|\.)?/g;function o0(i,e){i.seq.push(e),i.map[e.id]=e}function Rb(i,e,t){let n=i.name,r=n.length;for(Ad.lastIndex=0;;){let s=Ad.exec(n),a=Ad.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){o0(t,c===void 0?new Rd(o,i,e):new Cd(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new kd(o),o0(t,h)),t=h}}}var pa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Rb(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function l0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cb=37297,kb=0;function Ib(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var c0=new He;function Pb(i){qe._getMatrix(c0,qe.workingColorSpace,i);let e=`mat3( ${c0.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case Ya:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function u0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Ib(i.getShaderSource(e),o)}else return s}function Lb(i,e){let t=Pb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Nb={[qh]:"Linear",[Kh]:"Reinhard",[$h]:"Cineon",[Zh]:"ACESFilmic",[jh]:"AgX",[Qh]:"Neutral",[Jh]:"Custom"};function Db(i,e){let t=Nb[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eu=new U;function Ub(){qe.getLuminanceCoefficients(eu);let i=eu.x.toFixed(4),e=eu.y.toFixed(4),t=eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ob(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function Fb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ro(i){return i!==""}function h0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function d0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(i){return i.replace(Bb,Hb)}function Hb(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Id(t)}var Gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f0(i){return i.replace(Gb,Vb)}function Vb(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function p0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Wb={[us]:"SHADOWMAP_TYPE_PCF",[la]:"SHADOWMAP_TYPE_VSM"};function Xb(i){return Wb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Yb={[ua]:"ENVMAP_MODE_REFRACTION"};function qb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kb={[uc]:"ENVMAP_BLENDING_MULTIPLY",[Im]:"ENVMAP_BLENDING_MIX",[Pm]:"ENVMAP_BLENDING_ADD"};function $b(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kb[i.combine]||"ENVMAP_BLENDING_NONE"}function Zb(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Xb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=qb(t),h=$b(t),d=Ob(t),f=Fb(s),_=r.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ro).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ro).join(`
`),m.length>0&&(m+=`
`)):(y=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),m=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ui?Db("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Lb("linearToOutputTexel",t.outputColorSpace),Ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ro).join(`
`)),a=Id(a),a=h0(a,t),a=d0(a,t),o=Id(o),o=h0(o,t),o=d0(o,t),a=f0(a),o=f0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+a,A=g+m+o,b=l0(r,r.VERTEX_SHADER,v),T=l0(r,r.FRAGMENT_SHADER,A);r.attachShader(_,b),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function M(w){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(_)||"",O=r.getShaderInfoLog(b)||"",N=r.getShaderInfoLog(T)||"",k=L.trim(),I=O.trim(),z=N.trim(),B=!0,ee=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,b,T);else{let W=u0(r,b,"vertex"),q=u0(r,T,"fragment");ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+W+`
`+q)}else k!==""?Re("WebGLProgram: Program Info Log:",k):(I===""||z==="")&&(ee=!1);ee&&(w.diagnostics={runnable:B,programLog:k,vertexShader:{log:I,prefix:y},fragmentShader:{log:z,prefix:m}})}r.deleteShader(b),r.deleteShader(T),p=new pa(r,_),x=zb(r,_)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let x;this.getAttributes=function(){return x===void 0&&M(this),x};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(_,Cb)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}var Jb=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ld(e),t.set(e,n)),n}},Ld=class{constructor(e){this.id=Jb++,this.code=e,this.usedTimes=0}};function jb(i){return i===Fr||i===So||i===Eo}function Qb(i,e,t,n,r,s){let a=new Js,o=new Pd,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,x,C,w,L,O){let N=w.fog,k=L.geometry,I=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=e.get(p.envMap||I,z),ee=d[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Re("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,j=q!==void 0?q.length:0,ge=0;k.morphAttributes.position!==void 0&&(ge=1),k.morphAttributes.normal!==void 0&&(ge=2),k.morphAttributes.color!==void 0&&(ge=3);let Ue,K,le,Me;if(ee){let _e=zi[ee];Ue=_e.vertexShader,K=_e.fragmentShader}else{Ue=p.vertexShader,K=p.fragmentShader;let _e=o.getVertexShaderStage(p),mt=o.getFragmentShaderStage(p);o.update(p,_e,mt),le=_e.id,Me=mt.id}let Ne=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),We=L.isInstancedMesh===!0,Bt=L.isBatchedMesh===!0,Fe=!!p.map,pt=!!p.matcap,yt=!!B,tt=yt&&B.isPMREMTexture===!0,rn=!!p.aoMap,Wt=!!p.lightMap,Rn=!!p.bumpMap&&p.wireframe===!1,Ct=!!p.normalMap,Ti=!!p.displacementMap,$t=!!p.emissiveMap,Zn=!!p.metalnessMap,Jn=!!p.roughnessMap,jn=p.anisotropy>0,F=p.clearcoat>0,Qn=p.diffuseRoughness>0,Et=p.dispersion>0,Tt=p.retroreflectivity>0,me=p.iridescence>0,Xt=p.sheen>0,De=p.transmission>0,Ge=jn&&!!p.anisotropyMap,R=F&&!!p.clearcoatMap,S=F&&!!p.clearcoatNormalMap,G=F&&!!p.clearcoatRoughnessMap,ie=Qn&&!!p.diffuseRoughnessMap,Q=me&&!!p.iridescenceMap,ae=me&&!!p.iridescenceThicknessMap,de=Xt&&!!p.sheenColorMap,$=Xt&&!!p.sheenRoughnessMap,Z=!!p.specularMap,ce=!!p.specularColorMap,P=!!p.specularIntensityMap,J=De&&!!p.transmissionMap,Y=De&&!!p.thicknessMap,ue=!!p.gradientMap,se=!!p.alphaMap,oe=p.alphaTest>0,Ce=!!p.alphaHash,$e=!!p.extensions,re=Ui;p.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(re=i.toneMapping);let Pe=tt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ye={shaderID:ee,shaderType:p.type,shaderName:p.name,vertexShader:Ue,fragmentShader:K,defines:p.defines,customVertexShaderID:le,customFragmentShaderID:Me,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:Bt,batchingColor:Bt&&L._colorsTexture!==null,instancing:We,instancingColor:We&&L.instanceColor!==null,instancingMorph:We&&L.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Fe,matcap:pt,envMap:yt,envMapMode:yt&&B.mapping,envMapPMREM:tt,envMapMaxLod:tt?Pe.length-1:null,envMapSize:tt?Pe[0].width:null,aoMap:rn,lightMap:Wt,bumpMap:Rn,normalMap:Ct,displacementMap:Ti,emissiveMap:$t,normalMapObjectSpace:Ct&&p.normalMapType===Um,normalMapTangentSpace:Ct&&p.normalMapType===Ao,packedNormalMap:Ct&&p.normalMapType===Ao&&jb(p.normalMap.format),metalnessMap:Zn,roughnessMap:Jn,anisotropy:jn,anisotropyMap:Ge,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:Qn,diffuseRoughnessMap:ie,dispersion:Et,retroreflection:Tt,iridescence:me,iridescenceMap:Q,iridescenceThicknessMap:ae,sheen:Xt,sheenColorMap:de,sheenRoughnessMap:$,specularMap:Z,specularColorMap:ce,specularIntensityMap:P,transmission:De,transmissionMap:J,thicknessMap:Y,gradientMap:ue,opaque:p.transparent===!1&&p.blending===ca&&p.alphaToCoverage===!1,alphaMap:se,alphaTest:oe,alphaHash:Ce,combine:p.combine,mapUv:Fe&&f(p.map.channel),aoMapUv:rn&&f(p.aoMap.channel),lightMapUv:Wt&&f(p.lightMap.channel),bumpMapUv:Rn&&f(p.bumpMap.channel),normalMapUv:Ct&&f(p.normalMap.channel),displacementMapUv:Ti&&f(p.displacementMap.channel),emissiveMapUv:$t&&f(p.emissiveMap.channel),metalnessMapUv:Zn&&f(p.metalnessMap.channel),roughnessMapUv:Jn&&f(p.roughnessMap.channel),anisotropyMapUv:Ge&&f(p.anisotropyMap.channel),clearcoatMapUv:R&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(p.sheenRoughnessMap.channel),specularMapUv:Z&&f(p.specularMap.channel),specularColorMapUv:ce&&f(p.specularColorMap.channel),specularIntensityMapUv:P&&f(p.specularIntensityMap.channel),transmissionMapUv:J&&f(p.transmissionMap.channel),thicknessMapUv:Y&&f(p.thicknessMap.channel),alphaMapUv:se&&f(p.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ct||jn),vertexNormals:!!k.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Fe||se),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||k.attributes.normal===void 0&&Ct===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ge,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:O.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Fe&&p.map.isVideoTexture===!0&&qe.getTransfer(p.map.colorSpace)===ft,decodeVideoTextureEmissive:$t&&p.emissiveMap.isVideoTexture===!0&&qe.getTransfer(p.emissiveMap.colorSpace)===ft,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Pn,flipSided:p.side===Tn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:$e&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&p.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function y(p){let x=[];if(p.shaderID?x.push(p.shaderID):(x.push(p.customVertexShaderID),x.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)x.push(C),x.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(m(x,p),g(x,p),x.push(i.outputColorSpace)),x.push(p.customProgramCacheKey),x.join()}function m(p,x){p.push(x.precision),p.push(x.outputColorSpace),p.push(x.envMapMode),p.push(x.envMapPMREM),p.push(x.envMapMaxLod),p.push(x.envMapSize),p.push(x.mapUv),p.push(x.alphaMapUv),p.push(x.lightMapUv),p.push(x.aoMapUv),p.push(x.bumpMapUv),p.push(x.normalMapUv),p.push(x.displacementMapUv),p.push(x.emissiveMapUv),p.push(x.metalnessMapUv),p.push(x.roughnessMapUv),p.push(x.anisotropyMapUv),p.push(x.clearcoatMapUv),p.push(x.clearcoatNormalMapUv),p.push(x.clearcoatRoughnessMapUv),p.push(x.diffuseRoughnessMapUv),p.push(x.iridescenceMapUv),p.push(x.iridescenceThicknessMapUv),p.push(x.sheenColorMapUv),p.push(x.sheenRoughnessMapUv),p.push(x.specularMapUv),p.push(x.specularColorMapUv),p.push(x.specularIntensityMapUv),p.push(x.transmissionMapUv),p.push(x.thicknessMapUv),p.push(x.combine),p.push(x.fogExp2),p.push(x.sizeAttenuation),p.push(x.morphTargetsCount),p.push(x.numSunLights),p.push(x.numDirLights),p.push(x.numPointLights),p.push(x.numSpotLights),p.push(x.numSpotLightMaps),p.push(x.numHemiLights),p.push(x.numRectAreaLights),p.push(x.numSunLightShadows),p.push(x.numDirLightShadows),p.push(x.numPointLightShadows),p.push(x.numSpotLightShadows),p.push(x.numSpotLightShadowsWithMaps),p.push(x.numLightProbes),p.push(x.numLightProbeGrids),p.push(x.shadowMapType),p.push(x.toneMapping),p.push(x.numClippingPlanes),p.push(x.numClipIntersection),p.push(x.depthPacking)}function g(p,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function v(p){let x=d[p.type],C;if(x){let w=zi[x];C=$m.clone(w.uniforms)}else C=p.uniforms;return C}function A(p,x){let C=u.get(x);return C!==void 0?++C.usedTimes:(C=new Zb(i,x,p,r),c.push(C),u.set(x,C)),C}function b(p){if(--p.usedTimes===0){let x=c.indexOf(p);c[x]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function M(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:v,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:M}}function eS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function tS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function m0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function g0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,_,y,m,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:_,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=_,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,f,_,y,m,g,v){v.reversedDepth===!0&&(m=-m);let A=o(d,f,_,y,m,g);_.transmission>0?n.push(A):_.transparent===!0?r.push(A):t.push(A)}function c(d,f,_,y,m,g){let v=o(d,f,_,y,m,g);_.transmission>0?n.unshift(v):_.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||tS),n.length>1&&n.sort(f||m0),r.length>1&&r.sort(f||m0)}function h(){for(let d=e,f=i.length;d<f;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function nS(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new g0,i.set(n,[a])):r>=s.length?(a=new g0,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function iS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new be};break;case"SpotLight":t={position:new U,direction:new U,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function rS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var sS=0;function aS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function oS(i){let e=new iS,t=rS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let r=new U,s=new Oe,a=new Oe;function o(c){let u=0,h=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,_=0,y=0,m=0,g=0,v=0,A=0,b=0,T=0,M=0,p=0,x=0,C=0,w=0;c.sort(aS);for(let O=0,N=c.length;O<N;O++){let k=c[O],I=k.color,z=k.intensity,B=k.distance,ee=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Fr?ee=k.shadow.map.texture:ee=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=I.r*z,h+=I.g*z,d+=I.b*z;else if(k.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(k.sh.coefficients[W],z);w++}else if(k.isSunLight){let W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let q=k.shadow,j=t.get(k);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[_]=j,n.sunShadowMap[_]=ee;let ge=q.getViewportCount();for(let Ue=0;Ue<ge;Ue++)n.sunShadowMatrix[y+Ue]=q.getMatrix(Ue),n.sunShadowCascade[y+Ue]=q._cascadeData[Ue];y+=ge,_++}n.sun[f]=W,f++}else if(k.isDirectionalLight){let W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let q=k.shadow,j=t.get(k);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=k.shadow.matrix,T++}n.directional[m]=W,m++}else if(k.isSpotLight){let W=e.get(k);W.position.setFromMatrixPosition(k.matrixWorld),W.color.copy(I).multiplyScalar(z),W.distance=B,W.coneCos=Math.cos(k.angle),W.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),W.decay=k.decay,n.spot[v]=W;let q=k.shadow;if(k.map&&(n.spotLightMap[x]=k.map,x++,q.updateMatrices(k),k.castShadow&&C++),n.spotLightMatrix[v]=q.matrix,k.castShadow){let j=t.get(k);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=ee,p++}v++}else if(k.isRectAreaLight){let W=e.get(k);W.color.copy(I).multiplyScalar(z),W.halfWidth.set(k.width*.5,0,0),W.halfHeight.set(0,k.height*.5,0),n.rectArea[A]=W,A++}else if(k.isPointLight){let W=e.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),W.distance=k.distance,W.decay=k.decay,k.castShadow){let q=k.shadow,j=t.get(k);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=ee,n.pointShadowMatrix[g]=k.shadow.matrix,M++}n.point[g]=W,g++}else if(k.isHemisphereLight){let W=e.get(k);W.skyColor.copy(k.color).multiplyScalar(z),W.groundColor.copy(k.groundColor).multiplyScalar(z),n.hemi[b]=W,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==A||L.hemiLength!==b||L.numSunShadows!==_||L.numDirectionalShadows!==T||L.numPointShadows!==M||L.numSpotShadows!==p||L.numSpotMaps!==x||L.numLightProbes!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=A,n.point.length=g,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+x-C,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=w,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=v,L.rectAreaLength=A,L.hemiLength=b,L.numSunShadows=_,L.numDirectionalShadows=T,L.numPointShadows=M,L.numSpotShadows=p,L.numSpotMaps=x,L.numLightProbes=w,n.version=sS++)}function l(c,u){let h=0,d=0,f=0,_=0,y=0,m=0,g=u.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let b=c[v];if(b.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),d++}else if(b.isSpotLight){let T=n.spot[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),_++}else if(b.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),a.identity(),s.copy(b.matrixWorld),s.premultiply(g),a.extractRotation(s),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function _0(i){let e=new oS(i),t=[],n=[],r=[];function s(h){u.camera=h,t.length=0,n.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lS(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new _0(i),e.set(r,[o])):s>=a.length?(o=new _0(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var cS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hS=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],dS=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],y0=new Oe,wo=new U,wd=new U;function fS(i,e,t){let n=new Dr,r=new Le,s=new Le,a=new gt,o=new Ql,l=new ec,c={},u=t.maxTextureSize,h={[Di]:Tn,[Tn]:Di,[Pn]:Pn},d=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:cS,fragmentShader:uS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new _t;_.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ke(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=us;let g=this.type;this.render=function(M,p,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===dm&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=us);let C=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(hs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=g!==this.type;N&&p.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(I=>I.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,I=M.length;k<I;k++){let z=M[k],B=z.shadow;if(B===void 0){Re("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let ee=B.getFrameExtents();r.multiply(ee),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,B.mapSize.y=s.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===la){if(z.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Hn(r.x,r.y,{format:Fr,type:bi,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new lr(r.x,r.y,Xn),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=ir,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ot,B.map.depthTexture.magFilter=Ot}else z.isPointLight?(B.map=new Co(r.x),B.map.depthTexture=new ro(r.x,Mi)):(B.map=new Hn(r.x,r.y),B.map.depthTexture=new lr(r.x,r.y,Mi)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=ir,this.type===us?(B.map.depthTexture.compareFunction=W?cd:ld,B.map.depthTexture.minFilter=Yt,B.map.depthTexture.magFilter=Yt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ot,B.map.depthTexture.magFilter=Ot);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);let q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();z.isPointLight!==!0&&B.updateMatrices(z,x);let j=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:x.layers;for(let ge=0;ge<q;ge++){let Ue=B.getCamera(ge);if(z.isPointLight){let K=B.camera,le=B.matrix,Me=z.distance||K.far;Me!==K.far&&(K.far=Me,K.updateProjectionMatrix()),wo.setFromMatrixPosition(z.matrixWorld),K.position.copy(wo),wd.copy(K.position),wd.add(hS[ge]),K.up.copy(dS[ge]),K.lookAt(wd),K.updateMatrixWorld(),le.makeTranslation(-wo.x,-wo.y,-wo.z),y0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(y0,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(B.map),i.clear());let K=B.getViewport(ge);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),O.viewport(a)}n=B.getFrustum(ge),b(p,x,Ue,z,j,this.type)}B.isPointLightShadow!==!0&&this.type===la&&v(B,x),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,w,L)};function v(M,p){let x=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Hn(r.x,r.y,{format:Fr,type:bi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(p,null,x,d,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(p,null,x,f,y,null)}function A(M,p,x,C){let w=null,L=x.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)w=L;else if(w=x.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=w.uuid,N=p.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let I=k[N];I===void 0&&(I=w.clone(),k[N]=I,p.addEventListener("dispose",T)),w=I}if(w.visible=p.visible,w.wireframe=p.wireframe,C===la?w.side=p.shadowSide!==null?p.shadowSide:p.side:w.side=p.shadowSide!==null?p.shadowSide:h[p.side],w.alphaMap=p.alphaMap,w.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,w.map=p.map,w.clipShadows=p.clipShadows,w.clippingPlanes=p.clippingPlanes,w.clipIntersection=p.clipIntersection,w.displacementMap=p.displacementMap,w.displacementScale=p.displacementScale,w.displacementBias=p.displacementBias,w.wireframeLinewidth=p.wireframeLinewidth,w.linewidth=p.linewidth,x.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=i.properties.get(w);O.light=x}return w}function b(M,p,x,C,w,L){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===la)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,M.matrixWorld);let k=e.update(M),I=M.material;if(Array.isArray(I)){let z=k.groups;for(let B=0,ee=z.length;B<ee;B++){let W=z[B],q=I[W.materialIndex];if(q&&q.visible){let j=A(M,q,C,L);M.onBeforeShadow(i,M,p,x,k,j,W),i.renderBufferDirect(x,null,k,j,M,W),M.onAfterShadow(i,M,p,x,k,j,W)}}}else if(I.visible){let z=A(M,I,C,L);M.onBeforeShadow(i,M,p,x,k,z,null),i.renderBufferDirect(x,null,k,z,M,null),M.onAfterShadow(i,M,p,x,k,z,null)}}let N=M.children;for(let k=0,I=N.length;k<I;k++)b(N[k],p,x,C,w,L)}function T(M){M.target.removeEventListener("dispose",T);for(let x in c){let C=c[x],w=M.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function pS(i,e){function t(){let P=!1,J=new gt,Y=null,ue=new gt(0,0,0,0);return{setMask:function(se){Y!==se&&!P&&(i.colorMask(se,se,se,se),Y=se)},setLocked:function(se){P=se},setClear:function(se,oe,Ce,$e,re){re===!0&&(se*=$e,oe*=$e,Ce*=$e),J.set(se,oe,Ce,$e),ue.equals(J)===!1&&(i.clearColor(se,oe,Ce,$e),ue.copy(J))},reset:function(){P=!1,Y=null,ue.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,Y=null,ue=null,se=null;return{setReversed:function(oe){if(J!==oe){let Ce=e.get("EXT_clip_control");oe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),J=oe;let $e=se;se=null,this.setClear($e)}},getReversed:function(){return J},setTest:function(oe){oe?xe(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(oe){Y!==oe&&!P&&(i.depthMask(oe),Y=oe)},setFunc:function(oe){if(J&&(oe=Ym[oe]),ue!==oe){switch(oe){case zl:i.depthFunc(i.NEVER);break;case Bl:i.depthFunc(i.ALWAYS);break;case Hl:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case Gl:i.depthFunc(i.EQUAL);break;case Vl:i.depthFunc(i.GEQUAL);break;case Wl:i.depthFunc(i.GREATER);break;case Xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=oe}},setLocked:function(oe){P=oe},setClear:function(oe){se!==oe&&(se=oe,J&&(oe=1-oe),i.clearDepth(oe))},reset:function(){P=!1,Y=null,ue=null,se=null,J=!1}}}function r(){let P=!1,J=null,Y=null,ue=null,se=null,oe=null,Ce=null,$e=null,re=null;return{setTest:function(Pe){P||(Pe?xe(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(Pe){J!==Pe&&!P&&(i.stencilMask(Pe),J=Pe)},setFunc:function(Pe,Ye,_e){(Y!==Pe||ue!==Ye||se!==_e)&&(i.stencilFunc(Pe,Ye,_e),Y=Pe,ue=Ye,se=_e)},setOp:function(Pe,Ye,_e){(oe!==Pe||Ce!==Ye||$e!==_e)&&(i.stencilOp(Pe,Ye,_e),oe=Pe,Ce=Ye,$e=_e)},setLocked:function(Pe){P=Pe},setClear:function(Pe){re!==Pe&&(i.clearStencil(Pe),re=Pe)},reset:function(){P=!1,J=null,Y=null,ue=null,se=null,oe=null,Ce=null,$e=null,re=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,_=[],y=null,m=!1,g=null,v=null,A=null,b=null,T=null,M=null,p=null,x=new be(0,0,0),C=0,w=!1,L=null,O=null,N=null,k=null,I=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ee=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=ee>=2);let q=null,j={},ge=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),K=new gt().fromArray(ge),le=new gt().fromArray(Ue);function Me(P,J,Y,ue){let se=new Uint8Array(4),oe=i.createTexture();i.bindTexture(P,oe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<Y;Ce++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(J+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return oe}let Ne={};Ne[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(Xs),Rn(!1),Ct(Hh),xe(i.CULL_FACE),rn(hs);function xe(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function We(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Bt(P,J){return d[P]!==J?(i.bindFramebuffer(P,J),d[P]=J,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=J),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Fe(P,J){let Y=_,ue=!1;if(P){Y=f.get(J),Y===void 0&&(Y=[],f.set(J,Y));let se=P.textures;if(Y.length!==se.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ce=se.length;oe<Ce;oe++)Y[oe]=i.COLOR_ATTACHMENT0+oe;Y.length=se.length,ue=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ue=!0);ue&&i.drawBuffers(Y)}function pt(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let yt={[ds]:i.FUNC_ADD,[pm]:i.FUNC_SUBTRACT,[mm]:i.FUNC_REVERSE_SUBTRACT};yt[gm]=i.MIN,yt[_m]=i.MAX;let tt={[ym]:i.ZERO,[xm]:i.ONE,[vm]:i.SRC_COLOR,[Xh]:i.SRC_ALPHA,[Am]:i.SRC_ALPHA_SATURATE,[Em]:i.DST_COLOR,[bm]:i.DST_ALPHA,[Mm]:i.ONE_MINUS_SRC_COLOR,[Yh]:i.ONE_MINUS_SRC_ALPHA,[Tm]:i.ONE_MINUS_DST_COLOR,[Sm]:i.ONE_MINUS_DST_ALPHA,[wm]:i.CONSTANT_COLOR,[Rm]:i.ONE_MINUS_CONSTANT_COLOR,[Cm]:i.CONSTANT_ALPHA,[km]:i.ONE_MINUS_CONSTANT_ALPHA};function rn(P,J,Y,ue,se,oe,Ce,$e,re,Pe){if(P===hs){m===!0&&(We(i.BLEND),m=!1);return}if(m===!1&&(xe(i.BLEND),m=!0),P!==fm){if(P!==g||Pe!==w){if((v!==ds||T!==ds)&&(i.blendEquation(i.FUNC_ADD),v=ds,T=ds),Pe)switch(P){case ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gh:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",P);break}else switch(P){case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",P);break}A=null,b=null,M=null,p=null,x.set(0,0,0),C=0,g=P,w=Pe}return}se=se||J,oe=oe||Y,Ce=Ce||ue,(J!==v||se!==T)&&(i.blendEquationSeparate(yt[J],yt[se]),v=J,T=se),(Y!==A||ue!==b||oe!==M||Ce!==p)&&(i.blendFuncSeparate(tt[Y],tt[ue],tt[oe],tt[Ce]),A=Y,b=ue,M=oe,p=Ce),($e.equals(x)===!1||re!==C)&&(i.blendColor($e.r,$e.g,$e.b,re),x.copy($e),C=re),g=P,w=!1}function Wt(P,J){P.side===Pn?We(i.CULL_FACE):xe(i.CULL_FACE);let Y=P.side===Tn;J&&(Y=!Y),Rn(Y),P.blending===ca&&P.transparent===!1?rn(hs):rn(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);let ue=P.stencilWrite;o.setTest(ue),ue&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),$t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rn(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function Ct(P){P!==um?(xe(i.CULL_FACE),P!==O&&(P===Hh?i.cullFace(i.BACK):P===hm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),O=P}function Ti(P){P!==N&&(B&&i.lineWidth(P),N=P)}function $t(P,J,Y){P?(xe(i.POLYGON_OFFSET_FILL),(k!==J||I!==Y)&&(k=J,I=Y,a.getReversed()&&(J=-J,Y=-Y),i.polygonOffset(J,Y))):We(i.POLYGON_OFFSET_FILL)}function Zn(P){P?xe(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function Jn(P){P===void 0&&(P=i.TEXTURE0+z-1),q!==P&&(i.activeTexture(P),q=P)}function jn(P,J,Y){Y===void 0&&(q===null?Y=i.TEXTURE0+z-1:Y=q);let ue=j[Y];ue===void 0&&(ue={type:void 0,texture:void 0},j[Y]=ue),(ue.type!==P||ue.texture!==J)&&(q!==Y&&(i.activeTexture(Y),q=Y),i.bindTexture(P,J||Ne[P]),ue.type=P,ue.texture=J)}function F(){let P=j[q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Qn(){try{i.compressedTexImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Et(){try{i.compressedTexImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function me(){try{i.texSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function Ge(){try{i.texStorage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function R(){try{i.texStorage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function S(){try{i.texImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function G(){try{i.texImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function ie(P){return h[P]!==void 0?h[P]:i.getParameter(P)}function Q(P,J){h[P]!==J&&(i.pixelStorei(P,J),h[P]=J)}function ae(P){K.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function de(P){le.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),le.copy(P))}function $(P,J){let Y=c.get(J);Y===void 0&&(Y=new WeakMap,c.set(J,Y));let ue=Y.get(P);ue===void 0&&(ue=i.getUniformBlockIndex(J,P.name),i.uniformBlockBinding(J,ue,ue),Y.set(P,ue))}function Z(P,J,Y){let se=c.get(J).get(P);l[se]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,se,Y),l[se]=Y)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,j={},d={},l={},f=new WeakMap,_=[],y=null,m=!1,g=null,v=null,A=null,b=null,T=null,M=null,p=null,x=new be(0,0,0),C=0,w=!1,L=null,O=null,N=null,k=null,I=null,K.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:xe,disable:We,bindFramebuffer:Bt,drawBuffers:Fe,useProgram:pt,setBlending:rn,setMaterial:Wt,setFlipSided:Rn,setCullFace:Ct,setLineWidth:Ti,setPolygonOffset:$t,setScissorTest:Zn,activeTexture:Jn,bindTexture:jn,unbindTexture:F,compressedTexImage2D:Qn,compressedTexImage3D:Et,texImage2D:S,texImage3D:G,pixelStorei:Q,getParameter:ie,updateUBOMapping:$,uniformBlockBinding:Z,texStorage2D:Ge,texStorage3D:R,texSubImage2D:Tt,texSubImage3D:me,compressedTexSubImage2D:Xt,compressedTexSubImage3D:De,scissor:ae,viewport:de,reset:ce}}function mS(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,u=new WeakMap,h=new Set,d,f=new WeakMap,_=new Set,y=new FinalizationRegistry(R=>_.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return m?new OffscreenCanvas(R,S):Ks("canvas")}function v(R,S,G){let ie=1,Q=Ge(R);if((Q.width>G||Q.height>G)&&(ie=G/Math.max(Q.width,Q.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ae=Math.floor(ie*Q.width),de=Math.floor(ie*Q.height);d===void 0&&(d=g(ae,de));let $=S?g(ae,de):d;return $.width=ae,$.height=de,$.getContext("2d").drawImage(R,0,0,ae,de),Re("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ae+"x"+de+")."),$}else return"data"in R&&Re("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function A(R){return R.generateMipmaps}function b(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,S,G,ie,Q,ae=!1){if(R!==null){if(i[R]!==void 0)return i[R];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let de;ie&&(de=e.get("EXT_texture_norm16"),de||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8),G===i.UNSIGNED_SHORT&&de&&($=de.R16_EXT),G===i.SHORT&&de&&($=de.R16_SNORM_EXT)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),S===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8),G===i.UNSIGNED_SHORT&&de&&($=de.RG16_EXT),G===i.SHORT&&de&&($=de.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_SHORT&&de&&($=de.RGB16_EXT),G===i.SHORT&&de&&($=de.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),S===i.RGBA){let Z=ae?Ya:qe.getTransfer(Q);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=Z===ft?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&de&&($=de.RGBA16_EXT),G===i.SHORT&&de&&($=de.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function p(R,S){let G;return R?S===null||S===Mi||S===ms?G=i.DEPTH24_STENCIL8:S===Xn?G=i.DEPTH32F_STENCIL8:S===da&&(G=i.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Mi||S===ms?G=i.DEPTH_COMPONENT24:S===Xn?G=i.DEPTH_COMPONENT32F:S===da&&(G=i.DEPTH_COMPONENT16),G}function x(R,S){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ot&&R.minFilter!==Yt?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){let S=new WeakRef(R);n.get(R).__ref=S,_.add(S),y.register(R,S,S)}function w(R){let S=n.get(R).__ref;S!==void 0&&(_.delete(S),y.unregister(S))}function L(R){N(R.target)}function O(R){k(R.target)}function N(R){R.removeEventListener("dispose",L),w(R),z(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function k(R){R.removeEventListener("dispose",O),w(R),ee(R)}function I(){for(let R of _){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?k(S):N(S))}_.clear(),h.clear()}function z(R){let S=n.get(R);if(S.__webglInit===void 0)return;let G=R.source,ie=f.get(G);if(ie){let Q=ie[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(R),Object.keys(ie).length===0&&f.delete(G)}n.remove(R)}function B(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let G=R.source,ie=f.get(G);delete ie[S.__cacheKey],a.memory.textures--}function ee(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&N(G),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ae=0;ae<S.__webglFramebuffer[Q].length;ae++)i.deleteFramebuffer(S.__webglFramebuffer[Q][ae]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ie=R.textures;for(let Q=0,ae=ie.length;Q<ae;Q++){let de=n.get(ie[Q]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(ie[Q])}n.remove(R)}let W=0;function q(){W=0}function j(){return W}function ge(R){W=R}function Ue(){let R=W;return R>=r.maxTextures&&Re("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,R}function K(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function le(R,S){let G=n.get(R);if(R.isVideoTexture&&Xt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let ie=R.image;if(ie===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(G,R,S);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function Me(R,S){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Wt(G,R,S);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function Ne(R,S){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){Wt(G,R,S);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function xe(R,S){let G=n.get(R);if(R.version>0&&G.__version!==R.version){Rn(G,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let We={[Pr]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Ys]:i.MIRRORED_REPEAT},Bt={[Ot]:i.NEAREST,[fc]:i.NEAREST_MIPMAP_NEAREST,[ps]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[ha]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},Fe={[Fm]:i.NEVER,[ud]:i.ALWAYS,[zm]:i.LESS,[ld]:i.LEQUAL,[Bm]:i.EQUAL,[cd]:i.GEQUAL,[Hm]:i.GREATER,[Gm]:i.NOTEQUAL};function pt(R,S){if(S.type===Xn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Yt||S.magFilter===ha||S.magFilter===ps||S.magFilter===ai||S.minFilter===Yt||S.minFilter===ha||S.minFilter===ps||S.minFilter===ai)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,We[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,We[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,We[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Bt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Bt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Fe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ot||S.minFilter!==ps&&S.minFilter!==ai||S.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function yt(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L),C(S));let ie=S.source,Q=f.get(ie);Q===void 0&&(Q={},f.set(ie,Q));let ae=K(S);if(ae!==R.__cacheKey){Q[ae]===void 0&&(Q[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[ae].usedTimes++;let de=Q[R.__cacheKey];de!==void 0&&(Q[R.__cacheKey].usedTimes--,de.usedTimes===0&&B(S)),R.__cacheKey=ae,R.__webglTexture=Q[ae].texture}return G}function tt(R,S,G){return Math.floor(Math.floor(R/G)/S)}function rn(R,S,G,ie){let ae=R.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,ie,S.data);else{ae.sort((P,J)=>P.start-J.start);let de=0;for(let P=1;P<ae.length;P++){let J=ae[de],Y=ae[P],ue=J.start+J.count,se=tt(Y.start,S.width,4),oe=tt(J.start,S.width,4);Y.start<=ue+1&&se===oe&&tt(Y.start+Y.count-1,S.width,4)===se?J.count=Math.max(J.count,Y.start+Y.count-J.start):(++de,ae[de]=Y)}ae.length=de+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let P=0,J=ae.length;P<J;P++){let Y=ae[P],ue=Math.floor(Y.start/4),se=Math.ceil(Y.count/4),oe=ue%S.width,Ce=Math.floor(ue/S.width),$e=se,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,oe,Ce,$e,re,G,ie,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function Wt(R,S,G){let ie=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=i.TEXTURE_3D);let Q=yt(R,S),ae=S.source;t.bindTexture(ie,R.__webglTexture,i.TEXTURE0+G);let de=n.get(ae);if(ae.version!==de.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let re=qe.getPrimaries(qe.workingColorSpace),Pe=S.colorSpace===_r?null:qe.getPrimaries(S.colorSpace),Ye=S.colorSpace===_r||re===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Z=v(S.image,!1,r.maxTextureSize);Z=De(S,Z);let ce=s.convert(S.format,S.colorSpace),P=s.convert(S.type),J=M(S.internalFormat,ce,P,S.normalized,S.colorSpace,S.isVideoTexture);pt(ie,S);let Y,ue=S.mipmaps,se=S.isVideoTexture!==!0,oe=de.__version===void 0||Q===!0,Ce=ae.dataReady,$e=x(S,Z);if(S.isDepthTexture)J=p(S.format===gr,S.type),oe&&(se?t.texStorage2D(i.TEXTURE_2D,1,J,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,ce,P,null));else if(S.isDataTexture)if(ue.length>0){se&&oe&&t.texStorage2D(i.TEXTURE_2D,$e,J,ue[0].width,ue[0].height);for(let re=0,Pe=ue.length;re<Pe;re++)Y=ue[re],se?Ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Y.width,Y.height,ce,P,Y.data):t.texImage2D(i.TEXTURE_2D,re,J,Y.width,Y.height,0,ce,P,Y.data);S.generateMipmaps=!1}else se?(oe&&t.texStorage2D(i.TEXTURE_2D,$e,J,Z.width,Z.height),Ce&&rn(S,Z,ce,P)):t.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,ce,P,Z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){se&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,J,ue[0].width,ue[0].height,Z.depth);for(let re=0,Pe=ue.length;re<Pe;re++)if(Y=ue[re],S.format!==oi)if(ce!==null)if(se){if(Ce)if(S.layerUpdates.size>0){let Ye=vd(Y.width,Y.height,S.format,S.type);for(let _e of S.layerUpdates){let mt=Y.data.subarray(_e*Ye/Y.data.BYTES_PER_ELEMENT,(_e+1)*Ye/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,_e,Y.width,Y.height,1,ce,mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,Z.depth,ce,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,J,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,Z.depth,ce,P,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,J,Y.width,Y.height,Z.depth,0,ce,P,Y.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{se&&oe&&t.texStorage2D(i.TEXTURE_2D,$e,J,ue[0].width,ue[0].height);for(let re=0,Pe=ue.length;re<Pe;re++)Y=ue[re],S.format!==oi?ce!==null?se?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Y.width,Y.height,ce,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,re,J,Y.width,Y.height,0,Y.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?Ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Y.width,Y.height,ce,P,Y.data):t.texImage2D(i.TEXTURE_2D,re,J,Y.width,Y.height,0,ce,P,Y.data)}else if(S.isDataArrayTexture)if(se){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,J,Z.width,Z.height,Z.depth),Ce)if(S.layerUpdates.size>0){let re=vd(Z.width,Z.height,S.format,S.type);for(let Pe of S.layerUpdates){let Ye=Z.data.subarray(Pe*re/Z.data.BYTES_PER_ELEMENT,(Pe+1)*re/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,Z.width,Z.height,1,ce,P,Ye)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ce,P,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,ce,P,Z.data);else if(S.isData3DTexture)se?(oe&&t.texStorage3D(i.TEXTURE_3D,$e,J,Z.width,Z.height,Z.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ce,P,Z.data)):t.texImage3D(i.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,ce,P,Z.data);else if(S.isFramebufferTexture){if(oe)if(se)t.texStorage2D(i.TEXTURE_2D,$e,J,Z.width,Z.height);else{let re=Z.width,Pe=Z.height;for(let Ye=0;Ye<$e;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,J,re,Pe,0,ce,P,null),re>>=1,Pe>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),Z.parentNode!==re){re.appendChild(Z),h.add(S),re.onpaint=Pe=>{let Ye=Pe.changedElements;for(let _e of h)Ye.includes(_e.image)&&(_e.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Ye=i.RGBA,_e=i.RGBA,mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,_e,mt,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(se&&oe){let re=Ge(ue[0]);t.texStorage2D(i.TEXTURE_2D,$e,J,re.width,re.height)}for(let re=0,Pe=ue.length;re<Pe;re++)Y=ue[re],se?Ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ce,P,Y):t.texImage2D(i.TEXTURE_2D,re,J,ce,P,Y);S.generateMipmaps=!1}else if(se){if(oe){let re=Ge(Z);t.texStorage2D(i.TEXTURE_2D,$e,J,re.width,re.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,P,Z)}else t.texImage2D(i.TEXTURE_2D,0,J,ce,P,Z);A(S)&&S.mipmapsAutoUpdate===!0&&b(ie),de.__version=ae.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Rn(R,S,G){if(S.image.length!==6)return;let ie=yt(R,S),Q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let ae=n.get(Q);if(Q.version!==ae.__version||ie===!0){t.activeTexture(i.TEXTURE0+G);let de=qe.getPrimaries(qe.workingColorSpace),$=S.colorSpace===_r?null:qe.getPrimaries(S.colorSpace),Z=S.colorSpace===_r||de===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ce=S.isCompressedTexture||S.image[0].isCompressedTexture,P=S.image[0]&&S.image[0].isDataTexture,J=[];for(let _e=0;_e<6;_e++)!ce&&!P?J[_e]=v(S.image[_e],!0,r.maxCubemapSize):J[_e]=P?S.image[_e].image:S.image[_e],J[_e]=De(S,J[_e]);let Y=J[0],ue=s.convert(S.format,S.colorSpace),se=s.convert(S.type),oe=M(S.internalFormat,ue,se,S.normalized,S.colorSpace),Ce=S.isVideoTexture!==!0,$e=ae.__version===void 0||ie===!0,re=Q.dataReady,Pe=x(S,Y);pt(i.TEXTURE_CUBE_MAP,S);let Ye;if(S.isDepthTexture){if(oe=p(S.format===gr,S.type),$e)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,oe,Y.width,Y.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,oe,Y.width,Y.height,0,ue,se,null)}else if(ce){Ce&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,oe,Y.width,Y.height);for(let _e=0;_e<6;_e++){Ye=J[_e].mipmaps;for(let mt=0;mt<Ye.length;mt++){let Zt=Ye[mt];S.format!==oi?ue!==null?Ce?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt,0,0,Zt.width,Zt.height,ue,Zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt,oe,Zt.width,Zt.height,0,Zt.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt,0,0,Zt.width,Zt.height,ue,se,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt,oe,Zt.width,Zt.height,0,ue,se,Zt.data)}}}else{if(Ye=S.mipmaps,Ce&&$e){Ye.length>0&&Pe++;let _e=Ge(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,oe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(P){Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,J[_e].width,J[_e].height,ue,se,J[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,oe,J[_e].width,J[_e].height,0,ue,se,J[_e].data);for(let mt=0;mt<Ye.length;mt++){let Er=Ye[mt].image[_e].image;Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt+1,0,0,Er.width,Er.height,ue,se,Er.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt+1,oe,Er.width,Er.height,0,ue,se,Er.data)}}else{Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ue,se,J[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,oe,ue,se,J[_e]);for(let mt=0;mt<Ye.length;mt++){let Zt=Ye[mt];Ce?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt+1,0,0,ue,se,Zt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,mt+1,oe,ue,se,Zt.image[_e])}}}A(S)&&S.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ae.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ct(R,S,G,ie,Q,ae){let de=s.convert(G.format,G.colorSpace),$=s.convert(G.type),Z=M(G.internalFormat,de,$,G.normalized,G.colorSpace),ce=n.get(S),P=n.get(G);if(P.__renderTarget=S,!ce.__hasExternalTextures){let J=Math.max(1,S.width>>ae),Y=Math.max(1,S.height>>ae);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ae,Z,J,Y,S.depth,0,de,$,null):t.texImage2D(Q,ae,Z,J,Y,0,de,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,Q,P.__webglTexture,0,Tt(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,Q,P.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ti(R,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let ie=S.depthTexture,Q=ie&&ie.isDepthTexture?ie.type:null,ae=p(S.stencilBuffer,Q),de=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(S),ae,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(S),ae,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ae,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,R)}else{let ie=S.textures;for(let Q=0;Q<ie.length;Q++){let ae=ie[Q],de=s.convert(ae.format,ae.colorSpace),$=s.convert(ae.type),Z=M(ae.internalFormat,de,$,ae.normalized,ae.colorSpace);me(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(S),Z,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(S),Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(R,S,G){let ie=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(S.depthTexture);Q.__renderTarget=S;let ae=ie?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||ae.width!==S.width||ae.height!==S.height)&&(ae.width=S.width,ae.height=S.height,S.depthTexture.needsUpdate=!0),ie?xe(S.depthTexture,0):le(S.depthTexture,0);let de=Q.__webglTexture,$=Tt(S),Z=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ce=S.depthTexture.format===gr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ir)me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Z,de,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Z,de,0);else if(S.depthTexture.format===gr)me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Z,de,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Z,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zn(R){let S=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",Q)};ie.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=ie}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let ie=0;ie<6;ie++)$t(S.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?$t(S.__webglFramebuffer[0],R,0):$t(S.__webglFramebuffer,R,0);else if(G){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=i.createRenderbuffer(),Ti(S.__webglDepthbuffer[ie],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=S.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ae)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ti(S.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Jn(R,S,G){let ie=n.get(R);S!==void 0&&Ct(ie.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Zn(R)}function jn(R){let S=R.texture,G=n.get(R),ie=n.get(S);R.addEventListener("dispose",O),C(R);let Q=R.textures,ae=R.isWebGLCubeRenderTarget===!0,de=Q.length>1;if(de||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=S.version,a.memory.textures++),ae){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let Z=0;Z<S.mipmaps.length;Z++)G.__webglFramebuffer[$][Z]=i.createFramebuffer()}else G.__webglFramebuffer[$]=i.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)G.__webglFramebuffer[$]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(de)for(let $=0,Z=Q.length;$<Z;$++){let ce=n.get(Q[$]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&me(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let Z=Q[$];G.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let ce=s.convert(Z.format,Z.colorSpace),P=s.convert(Z.type),J=M(Z.internalFormat,ce,P,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),Y=Tt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,J,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,G.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ti(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),pt(i.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)Ct(G.__webglFramebuffer[$][Z],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else Ct(G.__webglFramebuffer[$],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);A(S)?b(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(de){for(let $=0,Z=Q.length;$<Z;$++){let ce=Q[$],P=n.get(ce),J=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,P.__webglTexture),pt(J,ce),Ct(G.__webglFramebuffer,R,ce,i.COLOR_ATTACHMENT0+$,J,0),A(ce)&&b(J)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ie.__webglTexture),pt($,S),S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)Ct(G.__webglFramebuffer[Z],R,S,i.COLOR_ATTACHMENT0,$,Z);else Ct(G.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,$,0);A(S)?b($):S.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Zn(R)}function F(R){let S=R.textures;for(let G=0,ie=S.length;G<ie;G++){let Q=S[G];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let ae=T(R),de=n.get(Q).__webglTexture;t.bindTexture(ae,de),b(ae),t.unbindTexture()}}}let Qn=[];function Et(R){if(R.samples>0){if(me(R)===!1){let S=R.textures,G=R.width,ie=R.height,Q=i.COLOR_BUFFER_BIT,ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(R),$=S.length>1;if($)for(let ce=0;ce<S.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ce=0;ce<S.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let P=n.get(S[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,G,ie,0,0,G,ie,Q,i.NEAREST),l===!0&&(Qn.length=0,Qn.push(i.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Qn.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ce=0;ce<S.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let P=n.get(S[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Tt(R){return Math.min(r.maxSamples,R.samples)}function me(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Xt(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function De(R,S){let G=R.colorSpace,ie=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==on&&G!==_r&&(qe.getTransfer(G)===ft?(ie!==oi||Q!==Ln)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",G)),S}function Ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=q,this.getTextureUnits=j,this.setTextureUnits=ge,this.setTexture2D=le,this.setTexture2DArray=Me,this.setTexture3D=Ne,this.setTextureCube=xe,this.rebindTextures=Jn,this.setupRenderTarget=jn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Zn,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=me,this.dispose=I}function gS(i,e){function t(n,r=_r){let s,a=qe.getTransfer(r);if(n===Ln)return i.UNSIGNED_BYTE;if(n===mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===id)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===td)return i.BYTE;if(n===nd)return i.SHORT;if(n===da)return i.UNSIGNED_SHORT;if(n===pc)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===sd)return i.ALPHA;if(n===ad)return i.RGB;if(n===oi)return i.RGBA;if(n===ir)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===_c)return i.RED;if(n===yc)return i.RED_INTEGER;if(n===Fr)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===xo||n===vo||n===Mo||n===bo)if(a===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===bc||n===Sc||n===Ec)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Mc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===Ac||n===wc||n===Rc||n===Cc||n===So||n===kc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Tc||n===Ac)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===wc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rc)return s.COMPRESSED_R11_EAC;if(n===Cc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===So)return s.COMPRESSED_RG11_EAC;if(n===kc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ic||n===Pc||n===Lc||n===Nc||n===Dc||n===Uc||n===Oc||n===Fc||n===zc||n===Bc||n===Hc||n===Gc||n===Vc||n===Wc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ic)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wc)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xc||n===Yc||n===qc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Xc)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kc||n===$c||n===Eo||n===Zc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Kc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _S=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new so(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Li({vertexShader:_S,fragmentShader:yS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends Ci{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null,y=typeof XRWebGLBinding<"u",m=new Nd,g={},v=t.getContextAttributes(),A=null,b=null,T=[],M=[],p=new Le,x=null,C=null,w=new an;w.viewport=new gt;let L=new an;L.viewport=new gt;let O=[w,L],N=new lc,k=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=T[K];return le===void 0&&(le=new js,T[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=T[K];return le===void 0&&(le=new js,T[K]=le),le.getGripSpace()},this.getHand=function(K){let le=T[K];return le===void 0&&(le=new js,T[K]=le),le.getHandSpace()};function z(K){let le=M.indexOf(K.inputSource);if(le===-1)return;let Me=T[le];Me!==void 0&&(Me.update(K.inputSource,K.frame,c||a),Me.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",ee);for(let K=0;K<T.length;K++){let le=M[K];le!==null&&(M[K]=null,T[K].disconnect(le))}k=null,I=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(A),f=null,d=null,h=null,r=null,b=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(p.width,p.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",B),r.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ne=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=v.stencil?gr:ir,Ne=v.stencil?ms:Mi);let We={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(We),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Hn(d.textureWidth,d.textureHeight,{format:oi,type:Ln,depthTexture:new lr(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Hn(f.framebufferWidth,f.framebufferHeight,{format:oi,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ue.setContext(r),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(K){for(let le=0;le<K.removed.length;le++){let Me=K.removed[le],Ne=M.indexOf(Me);Ne>=0&&(M[Ne]=null,T[Ne].disconnect(Me))}for(let le=0;le<K.added.length;le++){let Me=K.added[le],Ne=M.indexOf(Me);if(Ne===-1){for(let We=0;We<T.length;We++)if(We>=M.length){M.push(Me),Ne=We;break}else if(M[We]===null){M[We]=Me,Ne=We;break}if(Ne===-1)break}let xe=T[Ne];xe&&xe.connect(Me)}}function W(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let le=K.near,Me=K.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),N.near=L.near=w.near=le,N.far=L.far=w.far=Me,(k!==N.near||I!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,I=N.far),N.layers.mask=K.layers.mask|6,w.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Ne=K.parent,xe=N.cameras;W(N,Ne);for(let We=0;We<xe.length;We++)W(xe[We],Ne);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),q(K,N,Ne)};function q(K,le,Me){Me===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(Me.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ss*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return g[K]};let j=null;function ge(K,le){if(u=le.getViewerPose(c||a),_=le,u!==null){let Me=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ne=!1;Me.length!==N.cameras.length&&(N.cameras.length=0,Ne=!0);for(let Fe=0;Fe<Me.length;Fe++){let pt=Me[Fe],yt=null;if(f!==null)yt=f.getViewport(pt);else{let rn=h.getViewSubImage(d,pt);yt=rn.viewport,Fe===0&&(e.setRenderTargetTextures(b,rn.colorTexture,rn.depthStencilTexture),e.setRenderTarget(b))}let tt=O[Fe];tt===void 0&&(tt=new an,tt.layers.enable(Fe),tt.viewport=new gt,O[Fe]=tt),tt.matrix.fromArray(pt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(pt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(yt.x,yt.y,yt.width,yt.height),Fe===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ne===!0&&N.cameras.push(tt)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let Fe=h.getDepthInformation(Me[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,r.renderState)}if(xe&&xe.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let Fe=0;Fe<Me.length;Fe++){let pt=Me[Fe].camera;if(pt){let yt=g[pt];yt||(yt=new so,g[pt]=yt);let tt=h.getCameraImage(pt);yt.sourceTexture=tt}}}}for(let Me=0;Me<T.length;Me++){let Ne=M[Me],xe=T[Me];Ne!==null&&xe!==void 0&&xe.update(Ne,le,c||a)}j&&j(K,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),_=null}let Ue=new x0;Ue.setAnimationLoop(ge),this.setAnimationLoop=function(K){j=K},this.dispose=function(){}}},xS=new Oe,C0=new He;C0.set(-1,0,0,0,1,0,0,0,1);function vS(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,_d(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,v,A,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),h(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(s(m,g),_(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),y(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),A=v.envMap,b=v.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(xS.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(C0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function MS(i,e,t,n){let r={},s={};function a(v,A){let b=A.program;n.uniformBlockBinding(v,b,r[v.id])}function o(v,A){let b=r[v.id];b===void 0&&(_(v),b=l(v),r[v.id]=b,v.addEventListener("dispose",m));let T=A.program;n.updateUBOMapping(v,T);let M=e.render.frame;s[v.id]!==M&&(c(v),s[v.id]=M)}function l(v){let A=i.createBuffer(),b=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=r[v.id],b=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let M=0,p=b.length;M<p;M++){let x=b[M];if(Array.isArray(x))for(let C=0,w=x.length;C<w;C++)u(x[C],M,C,T);else u(x,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,A,b,T){if(d(v,A,b,T)===!0){let M=v.__offset,p=v.value;if(Array.isArray(p)){let x=0;for(let C=0;C<p.length;C++){let w=p[C],L=y(w,!0);h(w,v.__data,x),x+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function h(v,A,b){typeof v=="number"||typeof v=="boolean"?A[b]=v:v.isMatrix3?(A[b]=v.elements[0],A[b+1]=v.elements[1],A[b+2]=v.elements[2],A[b+3]=0,A[b+4]=v.elements[3],A[b+5]=v.elements[4],A[b+6]=v.elements[5],A[b+7]=0,A[b+8]=v.elements[6],A[b+9]=v.elements[7],A[b+10]=v.elements[8],A[b+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-b),b):v.toArray(A,b)}function d(v,A,b,T){let M=v.value,p=A+"_"+b;if(Array.isArray(M)){T[p]===void 0&&(T[p]=[]);let x=T[p],C=!1;for(let w=0;w<M.length;w++)f(M[w],x,w)===!0&&(C=!0);return C}return f(M,T,p)}function f(v,A,b){if(A[b]===void 0)return typeof v=="number"||typeof v=="boolean"?A[b]=v:ArrayBuffer.isView(v)?A[b]=v.slice():A[b]=v.clone(),!0;{let T=A[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return A[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function _(v){let A=v.uniforms,b=0,T=16;for(let p=0,x=A.length;p<x;p++){let C=Array.isArray(A[p])?A[p]:[A[p]];for(let w=0,L=C.length;w<L;w++){let O=C[w],N=Array.isArray(O.value)?O.value:[O.value],k=Array.isArray(A[p])||Array.isArray(O.value),I=b;for(let B=0,ee=N.length;B<ee;B++){let W=N[B],q=y(W,k),j=b%T,ge=j%q.boundary,Ue=j+ge;b+=ge,Ue!==0&&T-Ue<q.storage&&(b+=T-Ue),B===0&&(I=b),b+=q.storage}let z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new z((b-I)/Float32Array.BYTES_PER_ELEMENT),O.__offset=I}}let M=b%T;return M>0&&(b+=T-M),v.__size=b,v.__cache={},this}function y(v,A){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let A=v.target;A.removeEventListener("dispose",m),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function g(){for(let v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:g}}var bS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function SS(){return Fi===null&&(Fi=new ta(bS,16,16,Fr,bi),Fi.name="DFG_LUT",Fi.minFilter=Yt,Fi.magFilter=Yt,Fi.wrapS=ti,Fi.wrapT=ti,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var nu=class{constructor(e={}){let{canvas:t=Vm(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ln}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=f,m=new Set([vc,xc,yc]),g=new Set([Ln,Mi,da,ms,mc,gc]),v=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,M=null,p=[],x=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1,O=null,N=null,k=null,I=null;this._outputColorSpace=It;let z=0,B=0,ee=null,W=-1,q=null,j=new gt,ge=new gt,Ue=null,K=new be(0),le=0,Me=t.width,Ne=t.height,xe=1,We=null,Bt=null,Fe=new gt(0,0,Me,Ne),pt=new gt(0,0,Me,Ne),yt=!1,tt=new Dr,rn=new $l,Wt=!1,Rn=!1,Ct=new Oe,Ti=new U,$t=new gt,Zn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jn=!1;function jn(){return ee===null?xe:1}let F=n;function Qn(E,D){return t.getContext(E,D)}let Et,Tt,me,Xt,De,Ge,R,S,G,ie,Q,ae,de,$,Z,ce,P,J,Y,ue,se,oe,Ce;try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",_e,!1),F===null){let D="webgl2";if(F=Qn(D,E),F===null)throw Qn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(E){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ze("WebGLRenderer: "+E.message),E}function $e(){Et=new NM(F),Et.init(),se=new gS(F,Et),Tt=new SM(F,Et,e,se),me=new pS(F,Et),Tt.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),N=F.createFramebuffer(),k=F.createFramebuffer(),I=F.createFramebuffer(),Xt=new OM(F),De=new eS,Ge=new mS(F,Et,me,De,Tt,se,Xt),R=new LM(w),S=new zy(F),oe=new MM(F,S),G=new DM(F,S,Xt,oe),ie=new zM(F,G,S,oe,Xt),J=new FM(F,Tt,Ge),Z=new EM(De),Q=new Qb(w,R,Et,Tt,oe,Z),ae=new vS(w,De),de=new nS,$=new lS(Et),P=new vM(w,R,me,ie,_,l),ce=new fS(w,ie,Tt),Ce=new MS(F,Xt,Tt,me),Y=new bM(F,Et,Xt),ue=new UM(F,Et,Xt),Xt.programs=Q.programs,w.capabilities=Tt,w.extensions=Et,w.properties=De,w.renderLists=de,w.shadowMap=ce,w.state=me,w.info=Xt}y!==Ln&&(C=new HM(y,t.width,t.height,o,r,s));let re=new Dd(w,F);this.xr=re,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=Et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(E){E!==void 0&&(xe=E,this.setSize(Me,Ne,!1))},this.getSize=function(E){return E.set(Me,Ne)},this.setSize=function(E,D,X=!0){if(re.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=E,Ne=D,t.width=Math.floor(E*xe),t.height=Math.floor(D*xe),X===!0&&(t.style.width=E+"px",t.style.height=D+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(Me*xe,Ne*xe).floor()},this.setDrawingBufferSize=function(E,D,X){Me=E,Ne=D,xe=X,t.width=Math.floor(E*X),t.height=Math.floor(D*X),this.setViewport(0,0,E,D)},this.setEffects=function(E){if(y===Ln){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let D=0;D<E.length;D++)if(E[D].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(Fe)},this.setViewport=function(E,D,X,H){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,D,X,H),me.viewport(j.copy(Fe).multiplyScalar(jn()).round())},this.getScissor=function(E){return E.copy(pt)},this.setScissor=function(E,D,X,H){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,D,X,H),me.scissor(ge.copy(pt).multiplyScalar(jn()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(E){me.setScissorTest(yt=E)},this.setOpaqueSort=function(E){We=E},this.setTransparentSort=function(E){Bt=E},this.getClearColor=function(E){return E.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(E=!0,D=!0,X=!0){let H=0;if(E){let V=!1;if(ee!==null){let fe=ee.texture.format;V=m.has(fe)}if(V){let fe=ee.texture.type,Se=g.has(fe),he=P.getClearColor(),ve=P.getClearAlpha(),Ae=he.r,Ve=he.g,nt=he.b;Se?(v[0]=Ae,v[1]=Ve,v[2]=nt,v[3]=ve,F.clearBufferuiv(F.COLOR,0,v)):(A[0]=Ae,A[1]=Ve,A[2]=nt,A[3]=ve,F.clearBufferiv(F.COLOR,0,A))}else H|=F.COLOR_BUFFER_BIT}D&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),P.dispose(),de.dispose(),$.dispose(),Ge.dispose(),De.dispose(),R.dispose(),ie.dispose(),G.dispose(),oe.dispose(),Ce.dispose(),Q.dispose(),re.dispose(),re.removeEventListener("sessionstart",up),re.removeEventListener("sessionend",hp),$r.stop()};function Pe(E){E.preventDefault(),qa("WebGLRenderer: Context Lost."),L=!0}function Ye(){qa("WebGLRenderer: Context Restored."),L=!1;let E=Xt.autoReset,D=ce.enabled,X=ce.autoUpdate,H=ce.needsUpdate,V=ce.type;$e(),Xt.autoReset=E,ce.enabled=D,ce.autoUpdate=X,ce.needsUpdate=H,ce.type=V}function _e(E){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function mt(E){let D=E.target;D.removeEventListener("dispose",mt),Zt(D)}function Zt(E){Er(E),De.remove(E)}function Er(E){let D=De.get(E).programs;D!==void 0&&(D.forEach(function(X){Q.releaseProgram(X)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,X,H,V,fe){D===null&&(D=Zn);let Se=V.isMesh&&V.matrixWorld.determinantAffine()<0,he=k_(E,D,X,H,V);me.setMaterial(H,Se);let ve=X.index,Ae=1;if(H.wireframe===!0){if(ve=G.getWireframeAttribute(X),ve===void 0)return;Ae=2}let Ve=X.drawRange,nt=X.attributes.position,Ee=Ve.start*Ae,it=(Ve.start+Ve.count)*Ae;fe!==null&&(Ee=Math.max(Ee,fe.start*Ae),it=Math.min(it,(fe.start+fe.count)*Ae)),ve!==null?(Ee=Math.max(Ee,0),it=Math.min(it,ve.count)):nt!=null&&(Ee=Math.max(Ee,0),it=Math.min(it,nt.count));let Ht=it-Ee;if(Ht<0||Ht===1/0)return;oe.setup(V,H,he,X,ve);let Mt,xt=Y;if(ve!==null&&(Mt=S.get(ve),xt=ue,xt.setIndex(Mt)),V.isMesh)H.wireframe===!0?(me.setLineWidth(H.wireframeLinewidth*jn()),xt.setMode(F.LINES)):xt.setMode(F.TRIANGLES);else if(V.isLine){let cn=H.linewidth;cn===void 0&&(cn=1),me.setLineWidth(cn*jn()),V.isLineSegments?xt.setMode(F.LINES):V.isLineLoop?xt.setMode(F.LINE_LOOP):xt.setMode(F.LINE_STRIP)}else V.isPoints?xt.setMode(F.POINTS):V.isSprite&&xt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))xt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let cn=V._multiDrawStarts,Te=V._multiDrawCounts,vn=V._multiDrawCount,ct=ve?S.get(ve).bytesPerElement:1,Zr=De.get(H).currentProgram.getUniforms();for(let un=0;un<vn;un++)Zr.setValue(F,"_gl_DrawID",un),xt.render(cn[un]/ct,Te[un])}else if(V.isInstancedMesh)xt.renderInstances(Ee,Ht,V.count);else if(X.isInstancedBufferGeometry){let cn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,cn);xt.renderInstances(Ee,Ht,Te)}else xt.render(Ee,Ht)};function cp(E,D,X,H){O!==null&&E.isNodeMaterial&&O.setObject(H,E),Wt===!0&&Z.setState(E,X,!1),E.transparent===!0&&E.side===Pn&&E.forceSinglePass===!1?(E.side=Tn,E.needsUpdate=!0,ka(E,D,H),E.side=Di,E.needsUpdate=!0,ka(E,D,H),E.side=Pn):ka(E,D,H)}this.compile=function(E,D,X=null){X===null&&(X=E),O!==null&&O.renderStart(E,D,X),M=$.get(X),M.init(D),x.push(M),X.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),E!==X&&E.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Rn=this.localClippingEnabled,Wt=Z.init(this.clippingPlanes,Rn),Wt===!0&&Z.setGlobalState(this.clippingPlanes,D),O!==null&&ce.render(M.state.shadowsArray,X,D);let H=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let fe=V.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){let he=fe[Se];cp(he,X,D,V),H.add(he)}else cp(fe,X,D,V),H.add(fe)}),M=x.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(E,D,X=null){let H=this.compile(E,D,X);return new Promise(V=>{function fe(){if(H.forEach(function(Se){let ve=De.get(Se).currentProgram;(ve===void 0||ve.isReady())&&H.delete(Se)}),H.size===0){V(E);return}setTimeout(fe,10)}Et.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let th=null;function R_(E){th&&th(E)}function up(){$r.stop()}function hp(){$r.start()}let $r=new x0;$r.setAnimationLoop(R_),typeof self<"u"&&$r.setContext(self),this.setAnimationLoop=function(E){th=E,re.setAnimationLoop(E),E===null?$r.stop():$r.start()},re.addEventListener("sessionstart",up),re.addEventListener("sessionend",hp),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(E,D);let X=re.enabled===!0&&re.isPresenting===!0,H=C!==null&&(ee===null||X)&&C.begin(w,ee);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(D),D=re.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,D,ee),M=$.get(E,x.length),M.init(D),M.state.textureUnits=Ge.getTextureUnits(),x.push(M),Ct.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?rn.setFromArrayCamera(D):tt.setFromProjectionMatrix(Ct,ni,D.reversedDepth),Rn=this.localClippingEnabled,Wt=Z.init(this.clippingPlanes,Rn),T=de.get(E,p.length),T.init(),p.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Se=w.xr.getDepthSensingMesh();Se!==null&&nh(Se,D,-1/0,w.sortObjects)}nh(E,D,0,w.sortObjects),T.finish(),O!==null&&O.updateLights(M.state.lightsArray),w.sortObjects===!0&&T.sort(We,Bt),Jn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Jn&&P.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Wt===!0&&Z.beginShadows();let V=M.state.shadowsArray;if(ce.render(V,E,D),Wt===!0&&Z.endShadows(),(H&&C.hasRenderPass())===!1){let Se=T.opaque,he=T.transmissive;if(M.setupLights(),D.isArrayCamera){let ve=D.cameras;if(he.length>0)for(let Ae=0,Ve=ve.length;Ae<Ve;Ae++){let nt=ve[Ae];fp(Se,he,E,nt)}Jn&&P.render(E);for(let Ae=0,Ve=ve.length;Ae<Ve;Ae++){let nt=ve[Ae];dp(T,E,nt,nt.viewport)}}else he.length>0&&fp(Se,he,E,D),Jn&&P.render(E),dp(T,E,D)}ee!==null&&B===0&&(Ge.updateMultisampleRenderTarget(ee),Ge.updateRenderTargetMipmap(ee)),H&&C.end(w),E.isScene===!0&&E.onAfterRender(w,E,D),oe.resetDefaultState(),W=-1,q=null,x.pop(),x.length>0?(M=x[x.length-1],Ge.setTextureUnits(M.state.textureUnits),Wt===!0&&Z.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,O!==null&&O.renderEnd()};function nh(E,D,X,H){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Se=D.isArrayCamera?rn:tt;if(!E.frustumCulled||E.intersectsFrustum(Se)){H&&$t.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ct);let he=ie.update(E),ve=E.material;ve.visible&&T.push(E,he,ve,X,$t.z,null,D)}}else if(E.isMesh||E.isLine||E.isPoints){let Se=D.isArrayCamera?rn:tt;if(!E.frustumCulled||E.intersectsFrustum(Se)){let he=ie.update(E),ve=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$t.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),$t.copy(he.boundingSphere.center)),$t.applyMatrix4(E.matrixWorld).applyMatrix4(Ct)),Array.isArray(ve)){let Ae=he.groups;for(let Ve=0,nt=Ae.length;Ve<nt;Ve++){let Ee=Ae[Ve],it=ve[Ee.materialIndex];it&&it.visible&&T.push(E,he,it,X,$t.z,Ee,D)}}else ve.visible&&T.push(E,he,ve,X,$t.z,null,D)}}}let fe=E.children;for(let Se=0,he=fe.length;Se<he;Se++)nh(fe[Se],D,X,H)}function dp(E,D,X,H){let{opaque:V,transmissive:fe,transparent:Se}=E;M.setupLightsView(X),Wt===!0&&Z.setGlobalState(w.clippingPlanes,X),H&&me.viewport(j.copy(H)),V.length>0&&al(V,D,X),fe.length>0&&al(fe,D,X),Se.length>0&&al(Se,D,X),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function fp(E,D,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Ee=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Hn(1,1,{generateMipmaps:!0,type:Ee?bi:Ln,minFilter:ai,samples:Math.max(4,Tt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let fe=M.state.transmissionRenderTarget[H.id],Se=H.viewport||j;fe.setSize(Se.z*w.transmissionResolutionScale,Se.w*w.transmissionResolutionScale);let he=w.getRenderTarget(),ve=w.getActiveCubeFace(),Ae=w.getActiveMipmapLevel();w.setRenderTarget(fe),w.getClearColor(K),le=w.getClearAlpha(),le<1&&w.setClearColor(16777215,.5),w.clear(),Jn&&P.render(X);let Ve=w.toneMapping;w.toneMapping=Ui;let nt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),Wt===!0&&Z.setGlobalState(w.clippingPlanes,H),al(E,X,H),Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let it=0,Ht=D.length;it<Ht;it++){let Mt=D[it],{object:xt,geometry:cn,material:Te,group:vn}=Mt;if(Te.side===Pn&&xt.layers.test(H.layers)){let ct=Te.side;Te.side=Tn,Te.needsUpdate=!0,pp(xt,X,H,cn,Te,vn),Te.side=ct,Te.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe))}w.setRenderTarget(he,ve,Ae),w.setClearColor(K,le),nt!==void 0&&(H.viewport=nt),w.toneMapping=Ve}function al(E,D,X){let H=D.isScene===!0?D.overrideMaterial:null;for(let V=0,fe=E.length;V<fe;V++){let Se=E[V],{object:he,geometry:ve,group:Ae}=Se,Ve=Se.material;Ve.allowOverride===!0&&H!==null&&(Ve=H),he.layers.test(X.layers)&&pp(he,D,X,ve,Ve,Ae)}}function pp(E,D,X,H,V,fe){O!==null&&V.isNodeMaterial&&O.setObject(E,V),E.onBeforeRender(w,D,X,H,V,fe),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(w,D,X,H,E,fe),V.transparent===!0&&V.side===Pn&&V.forceSinglePass===!1?(V.side=Tn,V.needsUpdate=!0,w.renderBufferDirect(X,D,H,V,E,fe),V.side=Di,V.needsUpdate=!0,w.renderBufferDirect(X,D,H,V,E,fe),V.side=Pn):w.renderBufferDirect(X,D,H,V,E,fe),E.onAfterRender(w,D,X,H,V,fe)}function mp(E){let D=0;for(let X of E)X.texture!==null&&D++;return D}function ka(E,D,X){D.isScene!==!0&&(D=Zn);let H=De.get(E),V=M.state.lights,fe=M.state.shadowsArray,Se=V.state.version,he=Q.getParameters(E,V.state,fe,D,X,M.state.lightProbeGridArray),ve=Q.getProgramCacheKey(he),Ae=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let Ve=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=R.get(E.envMap||H.environment,Ve),H.envMapRotation=H.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,Ae===void 0&&(E.addEventListener("dispose",mt),Ae=new Map,H.programs=Ae,H.programVariants=new Map);let nt=Ae.get(ve);if(nt!==void 0){if(H.currentProgram===nt&&H.lightsStateVersion===Se)return _p(E,he),nt}else he.uniforms=Q.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,X,he),E.onBeforeCompile(he,w),nt=Q.acquireProgram(he,ve),Ae.set(ve,nt),H.uniforms=he.uniforms;let Ee=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ee.clippingPlanes=Z.uniform),_p(E,he),H.needsLights=P_(E),H.lightsStateVersion=Se,H.needsLights&&(Ee.ambientLightColor.value=V.state.ambient,Ee.lightProbe.value=V.state.probe,Ee.sunLights.value=V.state.sun,Ee.sunLightShadows.value=V.state.sunShadow,Ee.directionalLights.value=V.state.directional,Ee.directionalLightShadows.value=V.state.directionalShadow,Ee.spotLights.value=V.state.spot,Ee.spotLightShadows.value=V.state.spotShadow,Ee.rectAreaLights.value=V.state.rectArea,Ee.ltc_1.value=V.state.rectAreaLTC1,Ee.ltc_2.value=V.state.rectAreaLTC2,Ee.pointLights.value=V.state.point,Ee.pointLightShadows.value=V.state.pointShadow,Ee.hemisphereLights.value=V.state.hemi,Ee.sunShadowMatrix.value=V.state.sunShadowMatrix,Ee.sunShadowCascade.value=V.state.sunShadowCascade,Ee.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ee.spotLightMatrix.value=V.state.spotLightMatrix,Ee.spotLightMap.value=V.state.spotLightMap,Ee.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=mp(M.state.lightProbeGridArray),H.currentProgram=nt,H.uniformsList=null,nt}function C_(E,D,X,H,V){let fe=De.get(E),Se=fe.currentProgram.id+","+H+","+V,he=fe.programVariants.get(Se);return he===void 0?(he=ka(E,D,X),fe.programVariants.set(Se,he)):(fe.currentProgram=he,fe.uniformsList=null,fe.outputColorSpace=H,fe.toneMapping=V),he}function gp(E){if(E.uniformsList===null){let D=E.currentProgram.getUniforms();E.uniformsList=pa.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function _p(E,D){let X=De.get(E);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function k_(E,D,X,H,V){D.isScene!==!0&&(D=Zn),Ge.resetTextureUnits();let fe=D.fog,Se=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,he=ee===null?w.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:qe.workingColorSpace,ve=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ae=R.get(H.envMap||Se,ve),Ve=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,nt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ee=!!X.morphAttributes.position,it=!!X.morphAttributes.normal,Ht=!!X.morphAttributes.color,Mt=Ui;H.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Mt=w.toneMapping);let xt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,cn=xt!==void 0?xt.length:0,Te=De.get(H),vn=M.state.lights;if(Wt===!0&&(Rn===!0||E!==q)){let kt=E===q&&H.id===W;Z.setState(H,E,kt)}let ct=!1,Zr=!1;H.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==vn.state.version||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==Ae||H.fog===!0&&Te.fog!==fe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Z.numPlanes||Te.numIntersection!==Z.numIntersection)||Te.vertexAlphas!==Ve||Te.vertexTangents!==nt||Te.morphTargets!==Ee||Te.morphNormals!==it||Te.morphColors!==Ht||Te.morphTargetsCount!==cn||Te.numLightProbeGrids!==mp(M.state.lightProbeGridArray)?ct=!0:(Te.outputColorSpace!==he||Te.toneMapping!==Mt)&&(Zr=!0):(ct=!0,Te.__version=H.version);let un=Te.currentProgram;(ct===!0||Zr===!0)&&(un=Zr===!0?C_(H,D,V,he,Mt):ka(H,D,V),O&&H.isNodeMaterial&&O.onUpdateProgram(H,un,Te));let ol=!1,Tr=!1,Jr=!1,at=un.getUniforms(),sn=Te.uniforms;if(me.useProgram(un.program)&&(ol=!0,Tr=!0,Jr=!0),H.id!==W&&(W=H.id,Tr=!0),ol||q!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),at.setValue(F,"projectionMatrix",E.projectionMatrix),at.setValue(F,"viewMatrix",E.matrixWorldInverse);let Jt=at.map.cameraPosition;Jt!==void 0&&Jt.setValue(F,Ti.setFromMatrixPosition(E.matrixWorld)),Tt.logarithmicDepthBuffer&&at.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&at.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,Tr=!0,Jr=!0)}if(Te.needsLights&&(vn.state.sunShadowMap.length>0&&at.setValue(F,"sunShadowMap",vn.state.sunShadowMap,Ge),vn.state.directionalShadowMap.length>0&&at.setValue(F,"directionalShadowMap",vn.state.directionalShadowMap,Ge),vn.state.spotShadowMap.length>0&&at.setValue(F,"spotShadowMap",vn.state.spotShadowMap,Ge),vn.state.pointShadowMap.length>0&&at.setValue(F,"pointShadowMap",vn.state.pointShadowMap,Ge)),V.isSkinnedMesh){at.setOptional(F,V,"bindMatrix"),at.setOptional(F,V,"bindMatrixInverse");let kt=V.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),at.setValue(F,"boneTexture",kt.boneTexture,Ge))}V.isBatchedMesh&&(at.setOptional(F,V,"batchingTexture"),at.setValue(F,"batchingTexture",V._matricesTexture,Ge),at.setOptional(F,V,"batchingIdTexture"),at.setValue(F,"batchingIdTexture",V._indirectTexture,Ge),at.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&at.setValue(F,"batchingColorTexture",V._colorsTexture,Ge));let gi=X.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&J.update(V,X,un),(Tr||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,at.setValue(F,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(sn.envMapIntensity.value=D.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=SS()),Tr){if(at.setValue(F,"toneMappingExposure",w.toneMappingExposure),Te.needsLights&&I_(sn,Jr),fe&&H.fog===!0&&ae.refreshFogUniforms(sn,fe),ae.refreshMaterialUniforms(sn,H,xe,Ne,M.state.transmissionRenderTarget[E.id]),Te.needsLights&&Te.numLightProbeGrids>0){let kt=b,Jt=0;for(let Ki of M.state.lightProbeGridArray)Ki.texture!==null&&(kt.textures[Jt]=Ki.texture,kt.min[Jt]=Ki.boundingBox.min,kt.max[Jt]=Ki.boundingBox.max,kt.resolution[Jt]=Ki.resolution,Jt++);for(let Ki in kt)kt[Ki].length=Jt;sn.probesSH.value=kt.textures,sn.probesMin.value=kt.min,sn.probesMax.value=kt.max,sn.probesResolution.value=kt.resolution}pa.upload(F,gp(Te),sn,Ge)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(pa.upload(F,gp(Te),sn,Ge),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&at.setValue(F,"center",V.center),at.setValue(F,"modelViewMatrix",V.modelViewMatrix),at.setValue(F,"normalMatrix",V.normalMatrix),at.setValue(F,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let kt=H.uniformsGroups;for(let Jt=0,Ki=kt.length;Jt<Ki;Jt++){let xp=kt[Jt];Ce.update(xp,un),Ce.bind(xp,un)}}return un}function I_(E,D){E.ambientLightColor.needsUpdate=D,E.lightProbe.needsUpdate=D,E.sunLights.needsUpdate=D,E.sunLightShadows.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function P_(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(E,D,X){let H=De.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),De.get(E.texture).__webglTexture=D,De.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,D){let X=De.get(E);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,X=0){ee=E,z=D,B=X;let H=null,V=!1,fe=!1;if(E){let he=De.get(E);if(he.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(F.FRAMEBUFFER,he.__webglFramebuffer),j.copy(E.viewport),ge.copy(E.scissor),Ue=E.scissorTest,me.viewport(j),me.scissor(ge),me.setScissorTest(Ue),W=-1;return}else if(he.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(he.__hasExternalTextures)Ge.rebindTextures(E,De.get(E.texture).__webglTexture,De.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ve=E.depthTexture;if(he.__boundDepthTexture!==Ve){if(Ve!==null&&De.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}let ve=E.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(fe=!0);let Ae=De.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ae[D])?H=Ae[D][X]:H=Ae[D],V=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?H=De.get(E).__webglMultisampledFramebuffer:Array.isArray(Ae)?H=Ae[X]:H=Ae,j.copy(E.viewport),ge.copy(E.scissor),Ue=E.scissorTest}else j.copy(Fe).multiplyScalar(xe).floor(),ge.copy(pt).multiplyScalar(xe).floor(),Ue=yt;if(X!==0&&(H=N),me.bindFramebuffer(F.FRAMEBUFFER,H)&&me.drawBuffers(E,H),me.viewport(j),me.scissor(ge),me.setScissorTest(Ue),V){let he=De.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,he.__webglTexture,X)}else if(fe){let he=D;for(let ve=0;ve<E.textures.length;ve++){let Ae=De.get(E.textures[ve]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ve,Ae.__webglTexture,X,he)}}else if(E!==null&&X!==0){let he=De.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,he.__webglTexture,X)}W=-1};function yp(E){let D=De.get(E);return(D.__readFormat!==E.format||D.__readType!==E.type)&&(D.__readFormat=E.format,D.__readType=E.type,D.__formatReadable=Tt.textureFormatReadable(E.format),D.__typeReadable=Tt.textureTypeReadable(E.type)),D}this.readRenderTargetPixels=function(E,D,X,H,V,fe,Se,he=0){if(!(E&&E.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve){me.bindFramebuffer(F.FRAMEBUFFER,ve);try{let Ae=E.textures[he],Ve=Ae.format,nt=Ae.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);let Ee=yp(Ae);if(Ee.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-H&&X>=0&&X<=E.height-V&&F.readPixels(D,X,H,V,se.convert(Ve),se.convert(nt),fe)}finally{let Ae=ee!==null?De.get(ee).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(E,D,X,H,V,fe,Se,he=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve)if(D>=0&&D<=E.width-H&&X>=0&&X<=E.height-V){me.bindFramebuffer(F.FRAMEBUFFER,ve);let Ae=E.textures[he],Ve=Ae.format,nt=Ae.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);let Ee=yp(Ae);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.bufferData(F.PIXEL_PACK_BUFFER,fe.byteLength,F.STREAM_READ),F.readPixels(D,X,H,V,se.convert(Ve),se.convert(nt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ht=ee!==null?De.get(ee).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,Ht);let Mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Xm(F,Mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,fe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(it),F.deleteSync(Mt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,D=null,X=0){let H=Math.pow(2,-X),V=Math.floor(E.image.width*H),fe=Math.floor(E.image.height*H),Se=D!==null?D.x:0,he=D!==null?D.y:0;Ge.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Se,he,V,fe),me.unbindTexture()},this.copyTextureToTexture=function(E,D,X=null,H=null,V=0,fe=0){let Se,he,ve,Ae,Ve,nt,Ee,it,Ht,Mt=E.isCompressedTexture?E.mipmaps[fe]:E.image;if(X!==null)Se=X.max.x-X.min.x,he=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,Ae=X.min.x,Ve=X.min.y,nt=X.isBox3?X.min.z:0;else{let at=Math.pow(2,-V);Se=Math.floor(Mt.width*at),he=Math.floor(Mt.height*at),E.isDataArrayTexture?ve=Mt.depth:E.isData3DTexture?ve=Math.floor(Mt.depth*at):ve=1,Ae=0,Ve=0,nt=0}H!==null?(Ee=H.x,it=H.y,Ht=H.z):(Ee=0,it=0,Ht=0);let xt=se.convert(D.format),cn=se.convert(D.type),Te;D.isData3DTexture?(Ge.setTexture3D(D,0),Te=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ge.setTexture2DArray(D,0),Te=F.TEXTURE_2D_ARRAY):(Ge.setTexture2D(D,0),Te=F.TEXTURE_2D),me.activeTexture(F.TEXTURE0),me.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),me.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),me.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let vn=me.getParameter(F.UNPACK_ROW_LENGTH),ct=me.getParameter(F.UNPACK_IMAGE_HEIGHT),Zr=me.getParameter(F.UNPACK_SKIP_PIXELS),un=me.getParameter(F.UNPACK_SKIP_ROWS),ol=me.getParameter(F.UNPACK_SKIP_IMAGES);me.pixelStorei(F.UNPACK_ROW_LENGTH,Mt.width),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Mt.height),me.pixelStorei(F.UNPACK_SKIP_PIXELS,Ae),me.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),me.pixelStorei(F.UNPACK_SKIP_IMAGES,nt);let Tr=E.isDataArrayTexture||E.isData3DTexture,Jr=D.isDataArrayTexture||D.isData3DTexture;if(E.isDepthTexture){let at=De.get(E),sn=De.get(D),gi=De.get(at.__renderTarget),kt=De.get(sn.__renderTarget);me.bindFramebuffer(F.READ_FRAMEBUFFER,gi.__webglFramebuffer),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Jt=0;Jt<ve;Jt++)Tr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(E).__webglTexture,V,nt+Jt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(D).__webglTexture,fe,Ht+Jt)),F.blitFramebuffer(Ae,Ve,Ae+Se,Ve+he,Ee,it,Ee+Se,it+he,F.DEPTH_BUFFER_BIT,F.NEAREST);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||De.has(E)){let at=De.get(E),sn=De.get(D);me.bindFramebuffer(F.READ_FRAMEBUFFER,k),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,I);for(let gi=0;gi<ve;gi++)Tr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,at.__webglTexture,V,nt+gi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,at.__webglTexture,V),Jr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,sn.__webglTexture,fe,Ht+gi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,sn.__webglTexture,fe),V!==0?F.blitFramebuffer(Ae,Ve,Ae+Se,Ve+he,Ee,it,Ee+Se,it+he,F.COLOR_BUFFER_BIT,F.NEAREST):Jr?F.copyTexSubImage3D(Te,fe,Ee,it,Ht+gi,Ae,Ve,Se,he):F.copyTexSubImage2D(Te,fe,Ee,it,Ae,Ve,Se,he);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Jr?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Te,fe,Ee,it,Ht,Se,he,ve,xt,cn,Mt.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,fe,Ee,it,Ht,Se,he,ve,xt,Mt.data):F.texSubImage3D(Te,fe,Ee,it,Ht,Se,he,ve,xt,cn,Mt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,fe,Ee,it,Se,he,xt,cn,Mt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,fe,Ee,it,Mt.width,Mt.height,xt,Mt.data):F.texSubImage2D(F.TEXTURE_2D,fe,Ee,it,Se,he,xt,cn,Mt);me.pixelStorei(F.UNPACK_ROW_LENGTH,vn),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct),me.pixelStorei(F.UNPACK_SKIP_PIXELS,Zr),me.pixelStorei(F.UNPACK_SKIP_ROWS,un),me.pixelStorei(F.UNPACK_SKIP_IMAGES,ol),fe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(Te),me.unbindTexture()},this.initRenderTarget=function(E){De.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){z=0,B=0,ee=null,me.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var Io=["altin","elektrik","petrol"],Bi={altin:"Alt\u0131n",elektrik:"Elektrik",petrol:"Petrol"},Dn=20,au=10,ES=1,yr=60,Si=3600,gn=86400;function zr(i){if(i<=0)return 0;if(i<100)return Math.round(i);let e=10**(Math.floor(Math.log10(i))-1);return Math.round(i/e)*e}function I0(i){return i<=0?0:i<yr?Math.max(5,Math.round(i/5)*5):i<Si?Math.round(i/yr)*yr:i<gn?Math.round(i/(10*yr))*10*yr:Math.round(i/Si)*Si}function _n(i){if(i<=0)return"an\u0131nda";let e=Math.floor(i/gn),t=Math.floor(i%gn/Si),n=Math.floor(i%Si/yr),r=i%yr,s=[];return e&&s.push(`${e}g`),t&&s.push(`${t}sa`),n&&s.push(`${n}dk`),r&&!e&&!t&&s.push(`${r}sn`),s.slice(0,2).join(" ")}function P0(i){let e=[],t=0;for(let n=1;n<=Dn;n++)i[n]!==void 0&&(t=i[n]),e.push(t);return e}function L0(i,e,t=.8){let n=[];for(let r=1;r<=Dn;r++){if(r<i){n.push(0);continue}let s=(r-i+1)/(Dn-i+1);n.push(Math.max(1,Math.min(e,Math.round(e*s**t))))}for(let r=1;r<n.length;r++)n[r]=Math.max(n[r],n[r-1]);return n[Dn-1]=e,n}var TS=[[0,0],[1e3,10*ES],[4e3,5*yr],[2e4,30*yr],[8e4,2*Si],[2e5,6*Si],[45e4,12*Si],[8e5,1*gn],[13e5,36*Si],[2e6,2*gn],[28e5,3*gn],[38e5,84*Si],[5e6,4*gn],[63e5,5*gn],[78e5,132*Si],[95e5,6*gn],[115e5,7*gn],[135e5,8*gn],[16e6,9*gn],[19e6,10*gn]],AS=P0({1:2});var N0=[250,500,1e3,2e3],ou=500;function Hi(i){if(i<=0)return 0;let e=[[60,1],[3600,20],[86400,260],[604800,1e3]];if(i<=60)return 1;for(let t=1;t<e.length;t++)if(i<=e[t][0]){let[n,r]=e[t-1],[s,a]=e[t];return Math.ceil(r+(a-r)*Math.log(i/n)/Math.log(s/n))}return Math.ceil(1e3*(i/604800))}var wS=i=>i<=3?"Ba\u015Flang\u0131\xE7 yerle\u015Fimi":i<=6?"Geli\u015Fen yerle\u015Fim":i<=9?"G\xFC\xE7l\xFC yerle\u015Fim":i<=12?"\u0130leri teknoloji":i<=15?"Geli\u015Fmi\u015F medeniyet":i<=18?"B\xFCy\xFCk medeniyet":"En \xFCst geli\u015Fim",Gi=TS.map(([i,e],t)=>({seviye:t+1,deger:i,sure:e,isci:AS[t],asama:wS(t+1)})),Ud={altin:2500,elektrik:2500,petrol:250},D0={altin:1500,elektrik:1e3,petrol:0};function U0(i){return i>=Dn?10*gn:Gi[i].sure}function Br(i){return i>=Dn?22e6:Gi[i].deger}function Od(i,e,t="altin"){let n={altin:0,elektrik:0,petrol:0};t==="altin"?i<=3?n.altin=e:i<=5?(n.altin=.7*e,n.elektrik=.3*e):(n.altin=.6*e,n.elektrik=.3*e,n.petrol=.1*e/au):t==="elektrik"?i<=5?n.elektrik=e:(n.elektrik=.8*e,n.petrol=.2*e/au):i<=5?n.altin=e:(n.altin=.5*e,n.petrol=.5*e/au);for(let r of Io)n[r]=zr(n[r]);return n}function O0(i){return Od(i-1,Gi[i-1].deger)}function je(i,e,t,n,r,s,a,o,l,c,u,h={}){return{id:i,ad:e,tur:t,boyut:n,acilis:r,maxSeviye:s,sayi:P0(a),tavan:L0(r,s),oran:o,sureOran:l,ana:"altin",asama:c,aciklama:u,...h}}var Yn=[je("ev","Ev","ev",4,1,20,{1:1},0,0,1,"Ana bina. Seviyesi her \u015Feyi a\xE7ar."),je("altin_madeni","Alt\u0131n Madeni","kaynak",3,1,15,{1:1,2:2,3:3,4:4,5:5,7:6,10:7},.05,.25,2,"Alt\u0131n \xFCretir.",{kaynak:"altin"}),je("ruzgar_turbini","R\xFCzg\xE2r T\xFCrbini","kaynak",3,1,15,{1:1,2:2,3:3,4:4,5:5,7:6,10:7},.05,.25,2,"Elektrik \xFCretir.",{kaynak:"elektrik"}),je("petrol_tesisi","Petrol \xC7\u0131karma Tesisi","kaynak",3,6,10,{6:1,8:2,11:3,15:4},.08,.35,2,"Petrol \xFCretir.",{kaynak:"petrol"}),je("altin_deposu","Alt\u0131n Deposu","depo",3,1,16,{1:1,3:2,6:3,10:4},.06,.3,2,"Alt\u0131n saklar.",{kaynak:"altin"}),je("elektrik_deposu","Elektrik Deposu","depo",3,1,16,{1:1,3:2,6:3,10:4},.06,.3,2,"Elektrik saklar (batarya).",{kaynak:"elektrik"}),je("petrol_deposu","Petrol Deposu","depo",3,6,10,{6:1,12:2},.08,.35,2,"Petrol saklar.",{kaynak:"petrol"}),je("ordu_kampi","Ordu Kamp\u0131","asker",5,1,12,{1:1,3:2,5:3,7:4},.05,.3,4,"Ordu kapasitesi sa\u011Flar."),je("elektro_fabrika","Elektro Fabrika","asker",3,1,14,{1:1,8:2},.06,.3,4,"Elektrikle asker \xFCreten makine; seviyesi yeni askerleri a\xE7ar.",{ana:"elektrik"}),je("arge_merkezi","Ar-Ge Merkezi","asker",4,3,12,{3:1},.08,.4,4,"Asker ve teknoloji geli\u015Ftirme.",{ana:"elektrik"}),je("agir_sanayi","A\u011F\u0131r Sanayi Tesisi","asker",4,7,8,{7:1},.1,.45,4,"Petrolle \xE7al\u0131\u015Fan a\u011F\u0131r/\xF6zel birlik \xFCretimi.",{ana:"petrol"}),je("yaratik_agili","Yarat\u0131k A\u011F\u0131l\u0131","asker",4,9,6,{9:1},.1,.45,8,"E\u011Fitilmi\u015F yarat\u0131klar\u0131 geli\u015Ftirir.",{ana:"petrol"}),je("gozcu_kulesi","G\xF6zc\xFC Kulesi","savunma",3,2,18,{2:1,4:2,5:3,7:4,8:5,9:6,10:7,11:8},.05,.3,4,"Menzilli; yer ve hava."),je("agir_top","A\u011F\u0131r Top","savunma",3,1,18,{1:2,5:3,7:5,10:6,11:7},.05,.3,4,"Tek hedefe y\xFCksek hasar; yaln\u0131z yer."),je("havan","Havan","savunma",3,3,14,{3:1,6:2,7:3,8:4},.07,.35,4,"Alan hasar\u0131; yaln\u0131z yer; yak\u0131n k\xF6r nokta."),je("hava_savar","Hava Savar","savunma",3,4,12,{4:1,6:2,7:3,9:4},.07,.35,4,"Yaln\u0131z hava; \xE7ok y\xFCksek hasar."),je("simsek_kulesi","\u015Eim\u015Fek Kulesi","savunma",2,5,12,{5:1,7:2,8:3,9:4,10:5},.06,.35,4,"Elektrikli; hedefler aras\u0131nda zincirlenir.",{ana:"elektrik"}),je("alev_kulesi","Alev Kulesi","savunma",3,10,10,{10:1,13:2,16:3},.09,.4,4,"Petrolle yanar; yak\u0131n alan\u0131 s\xFCrekli yakar.",{ana:"petrol"}),je("dev_mancinik","Dev Manc\u0131n\u0131k","savunma",4,11,6,{11:1,17:2},.12,.5,4,"\xD6zel savunma makinesi; \xE7ok uzun menzil, yava\u015F.",{ana:"petrol"}),je("mayin","May\u0131n","tuzak",1,3,8,{3:2,5:4,8:6,12:8},.005,.05,4,"Gizli; yer birliklerine alan hasar\u0131."),je("yay_tuzagi","Yayl\u0131 Tuzak","tuzak",1,4,5,{4:2,8:4,12:6},.006,.05,4,"\xDCst\xFCne basan hafif birlikleri f\u0131rlat\u0131r."),je("hava_mayini","Hava May\u0131n\u0131","tuzak",1,5,6,{5:2,8:4,12:6},.008,.05,4,"Hava birliklerine patlar."),je("elektrik_agi","Elektrik A\u011F\u0131","tuzak",2,8,5,{8:2,13:4},.01,.05,4,"Alandaki birlikleri yava\u015Flat\u0131r.",{ana:"elektrik"}),je("duvar","Ta\u015F Duvar","duvar",1,2,14,{2:25,3:50,4:75,5:100,6:125,7:175,8:225,9:250,11:275,13:300},.0015,0,4,"Par\xE7a par\xE7a yerle\u015Ftirilir."),je("cit","Ah\u015Fap \xC7it","duvar",1,1,8,{1:20,4:40,8:60},6e-4,0,4,"Ucuz, zay\u0131f engel; s\xFCs olarak da kullan\u0131l\u0131r."),je("belediye_merkezi","Belediye Merkezi","sosyal",4,3,10,{3:1},.04,.2,7,"Belediyeye kat\u0131lma, ba\u011F\u0131\u015F, belediye sava\u015F\u0131."),je("etkinlik_cadiri","Etkinlik \xC7ad\u0131r\u0131","sosyal",3,4,5,{4:1},.03,.2,9,"Etkinlik ve g\xF6revler."),je("kesif_limani","Ke\u015Fif Liman\u0131","kesif",4,8,8,{8:1},.08,.4,8,"Ke\u015Fif gemileri; yeni b\xF6lgeler ve yarat\u0131klar."),je("cesme","\xC7e\u015Fme","dekor",2,2,1,{2:2,8:4},0,0,1,"Dekor."),je("isci_kulubesi","\u0130\u015F\xE7i Kul\xFCbesi","dekor",2,1,1,{1:4},0,0,1,"+1 i\u015F\xE7i. Yaln\u0131z Ma\u011Faza'dan al\u0131n\u0131r.",{magaza:!0}),je("engel_agac","A\u011Fa\xE7","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),je("engel_cam","\xC7am A\u011Fac\u0131","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),je("engel_kaya","Kaya","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),je("engel_buyuk_kaya","B\xFCy\xFCk Kaya","dekor",3,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),je("engel_cali","\xC7al\u0131","dekor",1,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),je("engel_kutuk","K\xFCt\xFCk","dekor",1,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),je("palmiye","Palmiye","dekor",1,1,1,{1:6,6:12,12:20},0,0,1,"Dekor."),je("deniz_feneri","Deniz Feneri","dekor",2,5,1,{5:1},0,0,1,"Dekor.")],Xe=Object.fromEntries(Yn.map(i=>[i.id,i])),RS={cesme:5e3,palmiye:1e3,deniz_feneri:5e4};function ga(i,e){for(let t=1;t<=Dn;t++)if(i.tavan[t-1]>=e)return t;return 99}function Fd(i,e){let t=ga(i,e),n=0;for(let r=e-1;r>=1&&ga(i,r)===t;r--)n++;return n}function _s(i,e){if(i.id==="ev")return O0(e);if(i.tur==="dekor")return{altin:RS[i.id]??1e3,elektrik:0,petrol:0};let t=ga(i,e),n=Math.max(100,i.oran*Br(t)*(1+.2*Fd(i,e)));return Od(t,n,i.ana)}function lu(i,e){if(i.id==="ev")return Gi[e-1].sure;if(i.sureOran===0)return 0;let t=ga(i,e);return Math.min(10*gn,I0(Math.max(10,i.sureOran*U0(t)*(1+.15*Fd(i,e)))))}var CS={altin:500,elektrik:500,petrol:200},kS=.42;function zd(i,e){let t=ga(i,e),n=Math.pow(Br(t)/Br(i.acilis),kS);return zr(CS[i.kaynak]*n*(1+.12*Fd(i,e)))}function F0(i,e){return zr(zd(i,e)*10)}var k0=new Map;function Po(i,e){let t=i.id+":"+e,n=k0.get(t);if(n!==void 0)return n;let r=i.kaynak,s=l=>{let c=0;for(let u=1;u<=Dn;u++)i.tavan[u-1]===l&&(c=Math.max(c,(1.3*IS(u)[r]-Ud[r])/Math.max(1,i.sayi[u-1])));return c},a=0;for(let l=e;l<=i.maxSeviye;l++)a=Math.max(a,s(l)*.55**(l-e));a=Math.max(1500,a),e>1&&(a=Math.max(a,Po(i,e-1)*1.08));let o=zr(a);return k0.set(t,o),o}function IS(i){let e={altin:0,elektrik:0,petrol:0},t=n=>{for(let r of Io)e[r]=Math.max(e[r],n[r])};i<Dn&&t(O0(i+1));for(let n of Yn)if(!(n.id==="ev"||n.tur==="dekor"))for(let r=1;r<=n.maxSeviye;r++)ga(n,r)===i&&t(_s(n,r));for(let n of Un)for(let r=1;r<=cu;r++)Hd(n,r)===i&&t(No(n,r));return e}function z0(i){let e=i-1,t=[];for(let n of["altin_deposu","elektrik_deposu","petrol_deposu","altin_madeni","ruzgar_turbini"]){let s=Xe[n].tavan[e-1];s>0&&t.push({bina:n,seviye:Math.max(1,s-1),asama:2})}if(e>=4)for(let n of["gozcu_kulesi","agir_top"]){let r=Xe[n].tavan[e-1];r>0&&t.push({bina:n,seviye:Math.max(1,r-2),asama:4})}return e>=3&&t.push({bina:"ordu_kampi",seviye:Math.max(1,Xe.ordu_kampi.tavan[e-1]-2),asama:4}),t}var cu=15;function Nn(i,e,t,n,r,s,a,o,l,c,u,h,d,f,_,y,m={}){return{id:i,ad:e,kat:t,acilis:n,fabrika:"elektro_fabrika",kapasite:r,can:s,hasar:a,vurusSn:o,hiz:l,menzil:c,alan:u,hedef:h,ucar:!1,yetenek:d,egitimDeger:f,egitimSure:_,aciklama:y,...m}}var Un=[Nn("muhafiz","Kalkanl\u0131 Muhaf\u0131z","yakin",1,1,90,10,1,1.6,.4,0,"herhangi","Kalkan: ilk 3 sn %30 az hasar al\u0131r.",30,20,"Ucuz, dengeli yak\u0131n d\xF6v\xFC\u015F\xE7\xFC."),Nn("sapanci","Sapanc\u0131","uzak",1,1,30,9,1,1.9,3.5,0,"herhangi","Duvar\u0131n arkas\u0131ndan at\u0131\u015F yapar.",40,25,"K\u0131r\u0131lgan, menzilli."),Nn("kosucu","Ko\u015Fucu","hizli",2,1,45,14,1,3.2,.4,0,"kaynak","Kaynak binalar\u0131na 2 kat hasar.",40,25,"H\u0131zl\u0131 ya\u011Fmac\u0131."),Nn("kazmaci","Kazmac\u0131","yakin",3,2,25,6,1,2.6,.4,1.5,"duvar","Duvara 30 kat hasar, patlayarak \xF6l\xFCr.",120,60,"Duvar a\xE7\u0131c\u0131."),Nn("demir_dev","Demir Dev","agir",4,5,700,22,2,1.1,.8,0,"savunma","Yaln\u0131z savunmalar\u0131 hedefler.",450,120,"Hasar emici tank."),Nn("kivilcim","K\u0131v\u0131lc\u0131m Ustas\u0131","alan",5,4,75,50,1.5,1.5,3,1.5,"herhangi","Alan hasar\u0131 (s\u0131\xE7rama).",500,150,"Kalabal\u0131k binalara kar\u015F\u0131 g\xFC\xE7l\xFC."),Nn("sifaci","\u015Eifac\u0131","destek",6,10,400,0,1,1.3,4,2,"herhangi","Alandaki birlikleri iyile\u015Ftirir; sald\u0131rmaz.",1500,300,"Destek; kendini savunamaz.",{ucar:!0}),Nn("planorcu","Plan\xF6rc\xFC","hava",6,5,160,35,1.2,2,2.5,0,"herhangi","U\xE7ar; yer savunmalar\u0131 vuramaz.",1200,240,"Hava birli\u011Fi.",{ucar:!0}),Nn("mekanik_ari","Mekanik Ar\u0131","hava",8,3,70,18,.7,3,.6,0,"herhangi","S\xFCr\xFC; hava may\u0131n\u0131na zay\u0131f.",900,150,"H\u0131zl\u0131 hava s\xFCr\xFCs\xFC.",{ucar:!0}),Nn("volt_golem","Volt Golem","agir",9,10,1800,45,2,.9,1,0,"savunma","\xD6l\xFCnce \xE7evredeki savunmalar\u0131 4 sn sersemletir.",4e3,480,"Elektrikli a\u011F\u0131r tank.",{fabrika:"agir_sanayi"}),Nn("mancinikci","Manc\u0131n\u0131k\xE7\u0131","alan",10,8,300,120,3,.9,6,2,"savunma","\xC7ok uzun menzilli ku\u015Fatma.",5e3,480,"Ku\u015Fatma birli\u011Fi.",{fabrika:"agir_sanayi"}),Nn("kaya_kurdu","Kaya Kurdu","yaratik",9,6,380,40,.8,2.5,.5,0,"herhangi","S\xFCr\xFC halinde +%20 hasar.",3e3,300,"E\u011Fitilmi\u015F vah\u015Fi yarat\u0131k.",{fabrika:"yaratik_agili"}),Nn("firtina_kartali","Anka Ku\u015Fu","yaratik",12,15,1100,90,1.5,2.4,3,1,"hava_savunma","\xD6nce hava savunmalar\u0131n\u0131 hedefler.",9e3,900,"U\xE7an yarat\u0131k.",{fabrika:"yaratik_agili",ucar:!0}),Nn("derin_dev","Derin Dev","efsanevi",15,25,6500,260,2.5,.8,1.2,2,"herhangi","Her 10 sn dalga: alan hasar\u0131 + duvar y\u0131k\u0131m\u0131.",4e4,1800,"Efsanevi deniz devi.",{fabrika:"agir_sanayi"})],ot=Object.fromEntries(Un.map(i=>[i.id,i])),Bd=i=>L0(i.acilis,cu,.85);function Hd(i,e){let t=Bd(i);for(let n=1;n<=Dn;n++)if(t[n-1]>=e)return n;return 99}function Lo(i,e){return{can:Math.round(i.can*1.09**(e-1)),hasar:Math.round(i.hasar*1.085**(e-1)*10)/10}}function B0(i,e){let t=i.egitimDeger*1.1**(e-1);return i.fabrika==="elektro_fabrika"?{altin:0,elektrik:zr(t),petrol:0}:{altin:0,elektrik:zr(t*.5),petrol:zr(t*.5/au)}}function No(i,e){if(e<=1)return{altin:0,elektrik:0,petrol:0};let t=Hd(i,e);return Od(t,.06*Br(t)*(i.kapasite>=10?1.3:1),"elektrik")}function uu(i,e){return e<=1?0:Math.min(10*gn,I0(.4*U0(Hd(i,e))))}var hu=i=>15+5*(i-1),H0={gozcu_kulesi:{can:400,hasar:11,vurusSn:1,menzil:10,minMenzil:0,alan:0,hedef:"ikisi"},agir_top:{can:450,hasar:18,vurusSn:1.2,menzil:9,minMenzil:0,alan:0,hedef:"yer"},havan:{can:400,hasar:22,vurusSn:5,menzil:11,minMenzil:4,alan:1.5,hedef:"yer"},hava_savar:{can:800,hasar:80,vurusSn:1,menzil:10,minMenzil:0,alan:0,hedef:"hava"},simsek_kulesi:{can:300,hasar:30,vurusSn:.6,menzil:7,minMenzil:0,alan:0,hedef:"ikisi"},alev_kulesi:{can:1200,hasar:25,vurusSn:.25,menzil:5,minMenzil:0,alan:2,hedef:"yer"},dev_mancinik:{can:3e3,hasar:300,vurusSn:6,menzil:16,minMenzil:5,alan:2.5,hedef:"yer"},mayin:{can:1,hasar:25,vurusSn:0,menzil:1,minMenzil:0,alan:3,hedef:"yer"},yay_tuzagi:{can:1,hasar:0,vurusSn:0,menzil:1,minMenzil:0,alan:0,hedef:"yer"},hava_mayini:{can:1,hasar:200,vurusSn:0,menzil:4,minMenzil:0,alan:1,hedef:"hava"},elektrik_agi:{can:1,hasar:0,vurusSn:0,menzil:3,minMenzil:0,alan:3,hedef:"ikisi"}};function du(i,e){let t=H0[i];return{...t,can:Math.round(t.can*1.12**(e-1)),hasar:Math.round(t.hasar*1.1**(e-1)*10)/10}}function G0(i,e){if(H0[i.id])return du(i.id,e).can;let t={ev:1500,kaynak:400,depo:600,asker:500,sosyal:600,kesif:600,dekor:0};return i.id==="duvar"?Math.round(300*1.3**(e-1)):i.id==="cit"?Math.round(120*1.25**(e-1)):Math.round((t[i.tur]??400)*1.12**(e-1))}var V0=30,ys=180,fu=.5;function W0(i,e){return e||i>=100?3:i>=75?2:i>=50?1:0}var pu=i=>zr(50*i*i);function mu(i,e,t){let n=1/(1+10**((e-i)/400)),r=Math.round(40*(t/3-n));return{saldiran:r,savunan:-r}}function Y0(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new _t;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in h.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;s[_]===void 0&&(s[_]=[]),s[_].push(h.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in h.morphAttributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(h.morphAttributes[_]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=h.index.count;else if(h.attributes.position!==void 0)_=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,u),c+=_}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let _=0;_<f.count;++_)h.push(f.getX(_)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=X0(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let y=0;y<a[u].length;++y)f.push(a[u][y][d]);let _=X0(f);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}}return l}function X0(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new Pt(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let _=0;_<t;_++){let y=u.getComponent(d,_);o.setComponent(d+h,_,y)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function Gd(i,e){if(e===od)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===fa||e===To){let t=i.getIndex();if(t===null){let s=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===fa)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function q0(i){let e=new Map,t=new Map,n=i.clone();return K0(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function K0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)K0(i.children[n],e.children[n],t)}var gu=class extends si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $d(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new _u(t,Je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _u(t,Je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new uf(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Wn.extractUrlBase(e);a=Wn.resolveURL(c,this.path)}else a=Wn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new pr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Q0){try{a[Je.KHR_BINARY_GLTF]=new hf(e)}catch(h){r&&r(h);return}s=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case Je.KHR_MATERIALS_UNLIT:a[h]=new qd;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[h]=new df(s,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[h]=new ff;break;case Je.KHR_MESH_QUANTIZATION:a[h]=new pf;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function PS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Lt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Yd=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new be(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],on);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new cs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new mo(u),c.distance=h;break;case"spot":c=new po(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},qd=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return en}extendParams(e,t,n){let r=[];e.color=new be(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],on),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,It))}return Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},$d=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(s,s)}return Promise.all(r)}},Zd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},jd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Qd=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],on)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,It)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},ef=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},tf=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(s[0],s[1],s[2],on),Promise.all(r)}},nf=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},rf=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(s[0],s[1],s[2],on),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,It)),Promise.all(r)}},sf=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},af=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},of=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},lf=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},cf=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},_u=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,r.mode,r.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,r.mode,r.filter),f})})}else return null}},uf=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==li.TRIANGLES&&c.mode!==li.TRIANGLE_STRIP&&c.mode!==li.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let _ of h){let y=new Oe,m=new U,g=new Sn,v=new U(1,1,1),A=new Nr(_.geometry,_.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,T),l.SCALE&&v.fromBufferAttribute(l.SCALE,T),A.setMatrixAt(T,y.compose(m,g,v));let b=null;for(let T in l)if(T==="_COLOR_0"){let M=l[T];A.instanceColor=new sr(M.array,M.itemSize,M.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(b===null){let p=A.geometry;b=new _t,b.name=p.name;for(let x in p.attributes)b.setAttribute(x,p.attributes[x]);for(let x in p.morphAttributes)b.morphAttributes[x]=p.morphAttributes[x];p.index!==null&&b.setIndex(p.index),b.morphTargetsRelative=p.morphTargetsRelative;for(let x of p.groups)b.addGroup(x.start,x.count,x.materialIndex);p.boundingBox!==null&&(b.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(b.boundingSphere=p.boundingSphere.clone()),b.drawRange.start=p.drawRange.start,b.drawRange.count=p.drawRange.count,b.userData=Object.assign({},p.userData),A.geometry=b}let M=l[T];b.setAttribute(T,new sr(M.array,M.itemSize,M.normalized))}St.prototype.copy.call(A,_),this.parser.assignFinalMaterial(A),f.push(A)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Q0="glTF",Do=12,$0={JSON:1313821514,BIN:5130562},hf=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Do),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Q0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Do,s=new DataView(e,Do),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===$0.JSON){let c=new Uint8Array(e,Do+a,o);this.content=n.decode(c)}else if(l===$0.BIN){let c=Do+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},df=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=gf[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=gf[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=_a[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){r.decodeDracoFile(u,function(f){for(let _ in f.attributes){let y=f.attributes[_],m=l[_];m!==void 0&&(y.normalized=m)}h(f)},o,c,on,d)})})}},ff=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},pf=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},yu=class extends Ni{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(n-t)/u,d=h*h,f=d*h,_=e*c,y=_-c,m=-2*f+3*d,g=f-d,v=1-m,A=g-d+h;for(let b=0;b!==o;b++){let T=a[y+b+o],M=a[y+b+l]*u,p=a[_+b+o],x=a[_+b]*u;s[b]=v*T+A*M+m*p+g*x}return s}},LS=new Sn,mf=class extends yu{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return LS.fromArray(s).normalize().toArray(s),s}},li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_a={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Z0={9728:Ot,9729:Yt,9984:fc,9985:ha,9986:ps,9987:ai},J0={33071:ti,33648:Ys,10497:Pr},Vd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},NS={CUBICSPLINE:void 0,LINEAR:rs,STEP:is},Wd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function DS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new os({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Di})),i.DefaultMaterial}function xs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function US(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(r){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function OS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function FS(i){let e,t=i.extensions&&i.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xd(t.attributes):e=i.indices+":"+Xd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Xd(i.targets[n]);return e}function Xd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function _f(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function zS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var BS=new Oe,yf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new PS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?(this.textureLoader=new uo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new go(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return xs(s,o,r),Vi(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())s(u,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(Wn.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=Vd[r.type],o=_a[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new Pt(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Vd[r.type],c=_a[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,_=r.normalized===!0,y,m;if(f&&f!==h){let g=Math.floor(d/f),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+g+":"+r.count,A=t.cache.get(v);A||(y=new c(o,g*f,r.count*f/u),A=new rr(y,f/u),t.cache.add(v,A)),m=new ki(A,l,d%f/u,_)}else o===null?y=new c(r.count*l):y=new c(o,d,r.count*l),m=new Pt(y,l,_);if(r.sparse!==void 0){let g=Vd.SCALAR,v=_a[r.sparse.indices.componentType],A=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,T=new v(a[1],A,r.sparse.count*g),M=new c(a[2],b,r.sparse.count*l);o!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let p=0,x=T.length;p<x;p++){let C=T[p];if(m.setX(C,M[p*l]),l>=2&&m.setY(C,M[p*l+1]),l>=3&&m.setZ(C,M[p*l+2]),l>=4&&m.setW(C,M[p*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return u.magFilter=Z0[d.magFilter]||Yt,u.minFilter=Z0[d.minFilter]||ai,u.wrapS=J0[d.wrapS]||Pr,u.wrapT=J0[d.wrapT]||Pr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ot&&u.minFilter!==Yt,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,_){t.parse(d,f,_)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,_){let y=f;t.isImageBitmapLoader===!0&&(y=function(m){let g=new Qt(m);g.needsUpdate=!0,f(g)}),t.load(Wn.resolveURL(d,s.path),y,void 0,_)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),Vi(d,a),d.userData.mimeType=a.mimeType||zS(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Je.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ia,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ar,pn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return os}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){let h=r[Je.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new be(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],on),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,It)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Pn);let u=s.alphaMode||Wd.OPAQUE;if(u===Wd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Wd.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==en&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Le(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==en&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==en){let h=s.emissiveFactor;o.emissive=new be().setRGB(h[0],h[1],h[2],on)}return s.emissiveTexture!==void 0&&a!==en&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,It)),Promise.all(c).then(function(){let h=new a(o);return s.name&&(h.name=s.name),Vi(h,s),t.associations.set(h,{materials:e}),s.extensions&&xs(r,h,s),h})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return j0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=FS(c),h=r[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=j0(new _t,c,t),c.mode===li.TRIANGLE_STRIP?d=d.then(f=>Gd(f,To)):c.mode===li.TRIANGLE_FAN&&(d=d.then(f=>Gd(f,fa))),r[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?DS(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,_=u.length;f<_;f++){let y=u[f],m=a[f],g,v=c[f];if(m.mode===li.TRIANGLES||m.mode===li.TRIANGLE_STRIP||m.mode===li.TRIANGLE_FAN||m.mode===void 0){let A=s.isSkinnedMesh===!0,b=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");A&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=A&&b?new Qa(y,v):new ke(y,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===li.LINES)g=new na(y,v);else if(m.mode===li.LINE_STRIP)g=new or(y,v);else if(m.mode===li.LINE_LOOP)g=new to(y,v);else if(m.mode===li.POINTS)g=new no(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&OS(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),Vi(g,s),m.extensions&&xs(r,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,_=h.length;f<_;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&xs(r,h[0],s),h[0];let d=new Be;s.extensions&&xs(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,_=h.length;f<_;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new an(jc.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new mr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new Oe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new eo(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=r.channels.length;h<d;h++){let f=r.channels[h],_=r.samplers[f.sampler],y=f.target,m=y.node,g=r.parameters!==void 0?r.parameters[_.input]:_.input,v=r.parameters!==void 0?r.parameters[_.output]:_.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(_),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],_=h[2],y=h[3],m=h[4],g=[];for(let A=0,b=d.length;A<b;A++){let T=d[A],M=f[A],p=_[A],x=y[A],C=m[A];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let w=n._createAnimationTracks(T,M,p,x,C);if(w)for(let L=0;L<w.length;L++)g.push(w[L])}let v=new co(s,void 0,g);return Vi(v,r),v})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,BS)});for(let f=0,_=h.length;f<_;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,_=h[0];u.pivot=new U().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],_.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new ea:c.length>1?u=new Be:c.length===1?u=c[0]:u=new St,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=a),Vi(u,s),s.extensions&&xs(n,u,s),s.matrix!==void 0){let h=new Oe;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new Be;n.name&&(s.name=r.createUniqueName(n.name)),Vi(s,n),n.extensions&&xs(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?s.add(q0(d)):s.add(d)}let c=u=>{let h=new Map;for(let[d,f]of r.associations)(d instanceof pn||d instanceof Qt)&&h.set(d,f);return u.traverse(d=>{let f=r.associations.get(d);f!=null&&h.set(d,f)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Hr[s.path]===Hr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Hr[s.path]){case Hr.weights:u=hr;break;case Hr.rotation:u=dr;break;case Hr.translation:case Hr.scale:u=Or;break;default:n.itemSize===1?u=hr:u=Or;break}let h=r.interpolation!==void 0?NS[r.interpolation]:rs,d=this._getArrayFromAccessor(n);for(let f=0,_=l.length;f<_;f++){let y=new u(l[f]+"."+Hr[s.path],t.array,d,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_f(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof dr?mf:yu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function HS(i,e,t){let n=e.attributes,r=new Vt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let u=_f(_a[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new U,l=new U;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,_=d.max;if(f!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(_[2]))),d.normalized){let y=_f(_a[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new kn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function j0(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=gf[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return qe.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),Vi(i,e),HS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?US(i,e.targets,t):i})}var xf=new WeakMap,GS=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),VS=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),WS=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),jA={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},xu=class extends si{constructor(e){super(e),this.decoderPaths={js:VS,wasm:GS,dep_js:WS},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Wn.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Wn.resolveURL("draco_decoder.wasm",e),t.dep_js=Wn.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let s=new pr(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,a=>{this.parse(a,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,It,n).catch(n)}decodeDracoFile(e,t,n,r,s=on,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:s};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(xf.has(e)){let l=xf.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let r,s=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(s,a).then(l=>(r=l,new Promise((c,u)=>{r._callbacks[s]={resolve:c,reject:u},r.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{r&&s&&this._releaseTask(r,s)}),xf.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new _t;e.index&&t.setIndex(new Pt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:r,array:s,itemSize:a,stride:o,vertexColorSpace:l}=e.attributes[n],c;if(a===o)c=new Pt(s,a);else{let u=new rr(s,o);c=new ki(u,a,0)}r==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(s instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==It)return;let n=new be;for(let r=0,s=e.count;r<s;r++)n.fromBufferAttribute(e,r),qe.colorSpaceToWorking(n,It),e.setXYZ(r,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new pr(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((r,s)=>{n.load(e,r,void 0,s)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(r=>{let s=r[0];e||(this.decoderConfig.wasmBinary=r[1]);let a=XS.toString(),o=["/* draco decoder */",s,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let r=new Worker(this.workerSourceURL);r._callbacks={},r._taskCosts={},r._taskLoad=0,r.postMessage({type:"init",decoderConfig:this.decoderConfig}),r.onmessage=function(s){let a=s.data;switch(a.type){case"decode":r._callbacks[a.id].resolve(a);break;case"error":r._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(r)}else this.workerPool.sort(function(r,s){return r._taskLoad>s._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function XS(){let i,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(i)});break;case"decode":let l=o.buffer,c=o.taskConfig;e.then(u=>{let h=u.draco,d=new h.Decoder;try{let f=t(h,d,new Int8Array(l),c),_=f.attributes.map(y=>y.array.buffer);f.index&&_.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},_)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{h.destroy(d)}});break}};function t(a,o,l,c){let u=c.attributeIDs,h=c.attributeTypes,d,f,_=o.GetEncodedGeometryType(l);if(_===a.TRIANGULAR_MESH)d=new a.Mesh,f=o.DecodeArrayToMesh(l,l.byteLength,d);else if(_===a.POINT_CLOUD)d=new a.PointCloud,f=o.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let y={index:null,attributes:[]};for(let m in u){let g=self[h[m]],v,A;if(c.useUniqueIDs)A=u[m],v=o.GetAttributeByUniqueId(d,A);else{if(A=o.GetAttributeId(d,a[u[m]]),A===-1)continue;v=o.GetAttribute(d,A)}let b=r(a,o,d,m,g,v);m==="color"&&(b.vertexColorSpace=c.vertexColorSpace),y.attributes.push(b)}return _===a.TRIANGULAR_MESH&&(y.index=n(a,o,d)),a.destroy(d),y}function n(a,o,l){let u=l.num_faces()*3,h=u*4,d=a._malloc(h);o.GetTrianglesUInt32Array(l,h,d);let f=new Uint32Array(a.HEAPF32.buffer,d,u).slice();return a._free(d),{array:f,itemSize:1}}function r(a,o,l,c,u,h){let d=l.num_points(),f=h.num_components(),_=s(a,u),y=f*u.BYTES_PER_ELEMENT,m=Math.ceil(y/4)*4,g=m/u.BYTES_PER_ELEMENT,v=d*y,A=d*m,b=a._malloc(v);o.GetAttributeDataArrayForAllPoints(l,h,_,v,b);let T=new u(a.HEAPF32.buffer,b,v/u.BYTES_PER_ELEMENT),M;if(y===m)M=T.slice();else{M=new u(A/u.BYTES_PER_ELEMENT);let p=0;for(let x=0;x<d;x++){for(let C=0;C<f;C++)M[p+C]=T[x*f+C];p+=g}}return a._free(b),{name:c,count:d,itemSize:f,array:M,stride:g}}function s(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}var YS=new Set(["pervane","kol","vagon","bayrak","lamba","kristal","ates","tarete","kanat","kanat2"]),qS=new Vn({vertexColors:!0});function KS(i){i.updateMatrixWorld(!0);let e=new Oe().copy(i.matrixWorld).invert(),t=[],n=[];if(i.traverse(a=>{let o=a;if(!o.isMesh||Array.isArray(o.material))return;for(let y=o;y&&y!==i;y=y.parent)if(YS.has(y.name))return;let l=o.material;if(l.emissive&&l.emissive.getHex()!==0)return;let c=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),u=c.getAttribute("position").count,h=new Float32Array(u*3),d=l.color,f=l.vertexColors?c.getAttribute("color"):null;for(let y=0;y<u;y++){let m=f?[f.getX(y),f.getY(y),f.getZ(y)]:[1,1,1];h[y*3]=d.r*m[0],h[y*3+1]=d.g*m[1],h[y*3+2]=d.b*m[2]}let _=new _t;_.setAttribute("position",c.getAttribute("position")),c.getAttribute("normal")||c.computeVertexNormals(),_.setAttribute("normal",c.getAttribute("normal")),_.setAttribute("color",new Pt(h,3)),_.applyMatrix4(new Oe().multiplyMatrices(e,o.matrixWorld)),t.push(_),n.push(o)}),t.length<2)return;let r=Y0(t,!1);if(!r)return;for(let a of n)a.parent?.remove(a);let s=new ke(r,qS);s.castShadow=s.receiveShadow=!0,s.name="govde",i.add(s)}var eg=new Map;function ut(i,e={}){let t=`${i}:${e.isik??0}:${e.saydam??1}`,n=eg.get(t);return n||(n=new Vn({color:i,flatShading:!0,emissive:e.isik?i:0,emissiveIntensity:e.isik??0,transparent:(e.saydam??1)<1,opacity:e.saydam??1}),eg.set(t,n)),n}function ui(i){return i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),i}function Ie(i,e,t,n,r,s=0,a=0,o=0,l={}){let c=new ke(new vi(e,t,n),ut(r,l));return c.position.set(s,a+t/2,o),i.add(c),c}function ci(i,e,t,n,r=0,s=0,a=0,o=10,l=e,c={}){let u=new ke(new Gn(l,e,t,o),ut(n,c));return u.position.set(r,s+t/2,a),i.add(u),u}function Uo(i,e,t,n,r=0,s=0,a=0,o=4,l=Math.PI/4){let c=new ke(new cr(e,t,o),ut(n));return c.position.set(r,s+t/2,a),c.rotation.y=l,i.add(c),c}function ya(i,e,t,n=0,r=0,s=0,a={},o=0){let l=new ke(new Ii(e,o),ut(t,a));return l.position.set(n,r,s),i.add(l),l}function xr(i,e,t=12165754){let n=new ke(new vi(e-.3,.08,e-.3),ut(t));return n.position.y=.04,n.receiveShadow=!0,i.add(n),n}var we={ahsap:9067059,koyuAhsap:6175522,tas:12104358,koyuTas:8222573,krem:15852744,kiremit:12866874,altin:15909424,beyaz:16053488,gri:10133928,koyu:3356477,camgobegi:3790335,petrol:2829104,turuncu:16747050,yesil:5221962,koyuYesil:3112250,mavi:3832009,mor:8015825,mermer:16249834};function $S(i){return i<=3?1:i<=6?2:i<=9?3:i<=12?4:i<=15?5:i<=18?6:7}function ZS(i){let e=new Be,t=[],n=$S(i);xr(e,4,n>=5?14209732:n>=2?11050118:12165754);let r=n===1?we.ahsap:n<=3?we.krem:n===4?14673642:we.mermer,s=n===1?we.koyuAhsap:n<=3?we.kiremit:n===4?4878218:n<=6?3104138:we.altin,a=[2.2,2.6,2.8,2.8,3,2.4,2.4][n-1],o=[1.2,1.4,2.4,2.6,2.6,2.8,3][n-1];Ie(e,a,o,a,r,0,.08,0),Ie(e,.55,.85,.06,we.koyuAhsap,0,.08,a/2+.01);for(let f of[-1,1])Ie(e,.4,.4,.05,n>=4?we.camgobegi:2768213,f*a*.3,.6,a/2+.01,n>=4?{isik:.4}:{});if(n>=3)for(let f of[-1,1])Ie(e,.4,.4,.05,n>=4?we.camgobegi:2768213,f*a*.3,1.6,a/2+.01,n>=4?{isik:.4}:{});let l=.08+o;if(n<=4?Uo(e,a*.82,n===1?1:1.2,s,0,l,0):Ie(e,a+.2,.18,a+.2,n>=7?we.altin:13616820,0,l,0),n===1&&(Ie(e,.18,.5,.18,we.koyuTas,.6,l+.2,-.4),Ie(e,.6,.35,.4,we.koyuAhsap,-1.3,.08,1.2)),n>=2&&n<=4&&Ie(e,.28,.9,.28,we.koyuTas,a*.28,l,-a*.2),n>=3){let f=n>=6?1.55:1.45;for(let _ of n>=6?[-1,1]:[1])ci(e,.45,o+.9,n>=5?we.mermer:we.tas,_*f,.08,-1.3,8),Uo(e,.6,.9,s,_*f,.08+o+.9,-1.3,8,0)}if(n>=4){for(let _ of[-1,1]){let y=Ie(e,.7,.05,.5,1912661,_*.55,l+(n<=4?.5:.2),.6);y.rotation.x=-.4}Ie(e,.05,1,.05,we.gri,-a*.35,l+.1,-a*.3);let f=ya(e,.09,16726843,-a*.35,l+1.15,-a*.3,{isik:1});t.push(_=>{f.visible=Math.sin(_*3)>-.2})}if(n>=5){let f=new ke(new ri(.9,12,8,0,Math.PI*2,0,Math.PI/2),ut(n>=6?we.altin:7317724));f.position.set(0,l+.18,0),e.add(f)}if(n>=6){for(let f of[-.9,-.3,.3,.9])ci(e,.09,o*.8,we.mermer,f,.08,a/2+.35,8);Ie(e,2.2,.15,.5,we.mermer,0,.08+o*.8,a/2+.3)}if(n>=7){Ie(e,.06,.9,.06,we.altin,0,l+1,0);let f=new ke(new Ur(.32),ut(we.camgobegi,{isik:.8}));f.position.set(0,l+2.1,0),e.add(f),t.push(_=>{f.rotation.y=_,f.position.y=l+2.1+Math.sin(_*2)*.08})}let[c,u]=n>=5?[a*.38,a*.38]:[0,0],h=n>=5?l+.18:l+(n===1?.8:1);Ie(e,.04,.9,.04,we.gri,c,h,u);let d=Ie(e,.45,.28,.02,2074010,c+.24,h+.6,u);return t.push(f=>{d.rotation.y=Math.sin(f*2.5)*.25}),{grup:ui(e),anim:t}}function JS(){let i=[],e=new Be;xr(e,3,10259050),ya(e,1.05,9273197,0,.55,-.2,{},0).scale.set(1.2,.8,1);for(let[r,s,a]of[[.6,.9,.3],[-.5,1,.1],[.1,1.25,-.4],[.75,.5,.6]]){let o=new ke(new Ur(.22),ut(we.altin,{isik:.35}));o.position.set(r,s,a),o.rotation.set(r,s,a),e.add(o)}Ie(e,.12,.8,.12,we.ahsap,-.45,.08,.75),Ie(e,.12,.8,.12,we.ahsap,.45,.08,.75),Ie(e,1.05,.14,.14,we.ahsap,0,.85,.75),Ie(e,.75,.7,.1,2236962,0,.08,.68);let n=Ie(e,.55,.3,.4,we.koyu,-.9,.16,1.05);return ya(e,.16,we.altin,-.9,.5,1.05,{isik:.3}),i.push(r=>{n.position.x=-.9+Math.sin(r*.8)*.15}),{grup:ui(e),anim:i}}function jS(){let i=[],e=new Be;xr(e,3,11120800),ci(e,.5,.25,13619924,0,.08,0,8),ci(e,.13,3,we.beyaz,0,.3,0,8,.08),Ie(e,.3,.28,.55,we.beyaz,0,3.2,.05);let t=new Be;t.position.set(0,3.34,.36),e.add(t);for(let n=0;n<3;n++){let r=Ie(t,.14,1.35,.05,we.beyaz,0,0,0);r.position.y=.7;let s=new Be;s.add(r),s.rotation.z=n*Math.PI*2/3,t.add(s)}return ya(t,.1,we.camgobegi,0,0,.04,{isik:.6}),i.push(n=>{t.rotation.z=-n*2.2}),{grup:ui(e),anim:i}}function QS(){let i=[],e=new Be;xr(e,3,8024678),Ie(e,.9,.3,.9,we.koyuTas,.6,.08,0),Ie(e,.12,1.2,.12,we.koyu,-.2,.08,-.15),Ie(e,.12,1.2,.12,we.koyu,-.2,.08,.15);let t=new Be;return t.position.set(-.2,1.3,0),e.add(t),Ie(t,2,.16,.16,we.turuncu,0,-.08,0),Ie(t,.3,.45,.22,we.turuncu,-1,-.35,0),Ie(e,.08,.8,.08,we.koyu,-1.2,.08,0),ci(e,.35,.7,we.petrol,.9,.08,.9,10),i.push(n=>{t.rotation.z=Math.sin(n*1.6)*.28}),{grup:ui(e),anim:i}}function vf(i){let e=new Be,t=[];if(xr(e,3,10852224),i==="altin"){Ie(e,2,1.1,1.5,we.koyuAhsap,0,.08,0);for(let r of[-.7,0,.7])Ie(e,.12,1.14,1.54,we.altin,r,.08,0);let n=new ke(new Gn(.75,.75,2,10,1,!1,0,Math.PI),ut(we.ahsap));n.rotation.z=Math.PI/2,n.rotation.y=Math.PI/2,n.position.set(0,1.18,0),n.scale.set(1,1,1),e.add(n);for(let[r,s]of[[.9,.95],[1.1,.7],[-1,.9]])ci(e,.22,.16,we.altin,r,.08,s,10,.22,{isik:.2})}else if(i==="elektrik"){ci(e,.85,1.9,we.koyu,0,.08,0,12);for(let r of[.45,.95,1.45])ci(e,.88,.1,we.camgobegi,0,r,0,12,.88,{isik:.9});ci(e,.25,.25,we.gri,0,1.98,0,8);let n=e.children[e.children.length-2];t.push(r=>{n.material.emissiveIntensity=.6+Math.sin(r*3)*.3})}else{ci(e,.9,1.5,4013892,0,.08,0,14),ci(e,.92,.12,we.turuncu,0,1.2,0,14);let n=new ke(new ri(.9,14,6,0,Math.PI*2,0,Math.PI/2),ut(4013892));n.position.y=1.58,e.add(n),Ie(e,.08,1.9,.08,we.gri,1,.08,.3)}return{grup:ui(e),anim:t}}function eE(){let i=new Be,e=[];xr(i,5,13218954);for(let[n,r]of[[-1.3,-1.2],[1.3,-1.2],[-1.3,1.1]])Uo(i,.8,1.1,8096842,n,.08,r,4,Math.PI/4),Ie(i,.3,.5,.05,3949606,n,.08,r+.58);for(let n=0;n<6;n++){let r=n/6*Math.PI*2;ya(i,.16,we.koyuTas,.9+Math.cos(r)*.45,.16,.9+Math.sin(r)*.45)}let t=new ke(new cr(.28,.6,6),ut(we.turuncu,{isik:1}));return t.position.set(.9,.4,.9),i.add(t),e.push(n=>{t.scale.y=.8+Math.sin(n*9)*.2}),Ie(i,.06,1.6,.06,we.gri,1.9,.08,-1.9),Ie(i,.5,.3,.02,2074010,2.15,1.35,-1.9),{grup:ui(i),anim:e}}function tE(){let i=new Be;xr(i,3,10852224);for(let[e,t]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]]){let n=Ie(i,.16,2.2,.16,we.ahsap,e,.08,t);n.rotation.z=e*-.05}Ie(i,1.8,.16,1.8,we.koyuAhsap,0,2.2,0);for(let[e,t,n,r]of[[0,.85,1.8,.08],[0,-.85,1.8,.08],[.85,0,.08,1.8],[-.85,0,.08,1.8]])Ie(i,n,.35,r,we.ahsap,e,2.36,t);Uo(i,1.45,.8,3104138,0,2.95,0);for(let[e,t]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])Ie(i,.1,.6,.1,we.ahsap,e,2.36,t);return{grup:ui(i),anim:[]}}function nE(){let i=new Be;for(let e of[-.4,.4])Ie(i,.12,.55,.12,we.ahsap,e,0,0);return Ie(i,1,.08,.06,10513726,0,.18,0),Ie(i,1,.08,.06,10513726,0,.38,0),{grup:ui(i),anim:[]}}function iE(){let i=new Be,e=[],t=new Be;i.add(t);for(let s=0;s<5;s++){let a=ci(t,.11-s*.008,.36,10123854,s*.04,s*.34,0,6);a.rotation.z=-.05}let n=new Be;n.position.set(.2,1.75,0),t.add(n);for(let s=0;s<6;s++){let a=new ke(new vi(.9,.04,.26),ut(s%2?we.yesil:we.koyuYesil));a.position.x=.4;let o=new Be;o.add(a),o.rotation.y=s/6*Math.PI*2,o.rotation.z=-.35,n.add(o)}ya(n,.1,7031338,.05,-.1,.05);let r=Math.random()*6;return e.push(s=>{t.rotation.z=Math.sin(s*1.3+r)*.03}),{grup:ui(i),anim:e}}function rE(i,e){let t=new Be;return xr(t,i,10852224),Ie(t,i*.7,1,i*.7,e,0,.08,0),Uo(t,i*.55,.6,we.koyu,0,1.08,0),{grup:ui(t),anim:[]}}var sE={asker:7174730,savunma:8222573,tuzak:5592405,sosyal:3115658,kesif:3104138,dekor:we.yesil,kaynak:9273197,depo:9071934},aE=["isci_kulubesi","altin_madeni","ruzgar_turbini","petrol_tesisi","altin_deposu","elektrik_deposu","petrol_deposu","ordu_kampi","gozcu_kulesi","cit","palmiye",...[1,2,3,4,5].flatMap(i=>[`duvar_${i}_direk`,`duvar_${i}_bag`]),"agir_top","havan","hava_savar","simsek_kulesi","alev_kulesi","dev_mancinik","elektro_fabrika","arge_merkezi","agir_sanayi","yaratik_agili","belediye_merkezi","etkinlik_cadiri","kesif_limani","cesme","deniz_feneri","mayin","yay_tuzagi","hava_mayini","elektrik_agi","enkaz",...["muhafiz","sapanci","kosucu","kazmaci","demir_dev","kivilcim","sifaci","planorcu","mekanik_ari","volt_golem","mancinikci","kaya_kurdu","firtina_kartali","derin_dev"].map(i=>`asker_${i}`)],vs=new Map,tg=new Map;function ng(i){let e=i.color.getHexString()+":"+i.emissive.getHexString()+":"+i.emissiveIntensity+":"+i.vertexColors,t=tg.get(e);return t||(t=new Vn({color:i.color,emissive:i.emissive,emissiveIntensity:Math.min(1.5,i.emissiveIntensity),vertexColors:i.vertexColors}),tg.set(e,t)),t}var vu=null,ig="./",Mf=new Map;function rg(i){if(vs.has(i))return Promise.resolve(!0);let e=Mf.get(i);return e||(e=vu.loadAsync(`${ig}modeller/${i}.glb`).then(t=>(t.scene.traverse(n=>{let r=n;r.isMesh&&(r.material=Array.isArray(r.material)?r.material.map(s=>ng(s)):ng(r.material),r.castShadow=!0,r.receiveShadow=!0)}),KS(t.scene),vs.set(i,t.scene),!0)).catch(t=>(console.warn("model y\xFCklenemedi",i,t),Mf.delete(i),!1)),Mf.set(i,e)),e}async function sg(i,e,t=[1]){ig=i;let n=new xu;n.setDecoderPath(i+"draco/"),vu=new gu,vu.setDRACOLoader(n);let r=[...t.map(a=>`ev_${a}`),...aE],s=0;return await Promise.all(r.map(async a=>{await rg(a),e?.(++s/r.length)})),vs.size}var ag=i=>vs.has(`ev_${i}`),Fo=i=>vu?rg(`ev_${Math.max(1,Math.min(20,i))}`):Promise.resolve(!1);function Oo(i){let e=vs.get(i);if(!e)return null;let t=e.clone(!0),n=[],r=m=>t.getObjectByName(m),s=r("pervane");s&&n.push(m=>{s.rotation.z=-m*2.4});let a=r("kol");a&&n.push(m=>{a.rotation.z=Math.sin(m*1.7)*.3});let o=r("vagon");if(o){let m=o.position.x;n.push(g=>{o.position.x=m+Math.sin(g*.9)*.22})}let l=r("bayrak");l&&n.push(m=>{l.rotation.y=Math.sin(m*2.6)*.3});let c=r("lamba");c&&n.push(m=>{c.visible=Math.sin(m*3)>-.3});let u=r("kristal");if(u){let m=u.position.y;n.push(g=>{u.rotation.y=g,u.position.y=m+Math.sin(g*2)*.08})}let h=r("ates");h&&n.push(m=>{h.scale.set(1,.8+Math.sin(m*9)*.2,1)});let d=r("tarete");d&&n.push(m=>{d.rotation.y=Math.sin(m*.35+t.id)*1.3});let f=r("kanat"),_=r("kanat2");f&&n.push(m=>{f.rotation.z=Math.sin(m*14)*.5,_&&(_.rotation.z=-Math.sin(m*14)*.5)});let y=new Be;return y.add(t),{grup:y,anim:n}}var oE=i=>Math.min(5,Math.ceil(Math.max(1,i)/3));function zo(i,e,t){let n=oE(i),r=Oo(`duvar_${n}_direk`);if(!r)return og("duvar",i,1,"duvar");for(let[s,a]of[[e,0],[t,-Math.PI/2]]){if(!s)continue;let o=Oo(`duvar_${n}_bag`);o&&(o.grup.rotation.y=a,r.grup.add(o.grup),r.anim.push(...o.anim))}return r}function xa(i,e,t,n){let r=og(i,e,t,n),s=new Vt().setFromObject(r.grup),a=Math.max(s.max.x-s.min.x,s.max.z-s.min.z,2*Math.abs(s.max.x),2*Math.abs(s.min.x),2*Math.abs(s.max.z),2*Math.abs(s.min.z)),o=t-(t>=2?.3:.12);return a>o&&r.grup.scale.setScalar(o/a),r}function og(i,e,t,n){if(i==="duvar"&&vs.has("duvar_1_direk"))return zo(e,!1,!1);let r=i;if(i==="ev"){r=`ev_${e}`;for(let a=e;a>=1&&!vs.has(r);a--)r=`ev_${a}`}let s=Oo(r);if(s)return s;switch(i){case"ev":return ZS(e);case"altin_madeni":return JS();case"ruzgar_turbini":return jS();case"petrol_tesisi":return QS();case"altin_deposu":return vf("altin");case"elektrik_deposu":return vf("elektrik");case"petrol_deposu":return vf("petrol");case"ordu_kampi":return eE();case"gozcu_kulesi":return tE();case"cit":return nE();case"palmiye":return iE();case"engel_agac":case"engel_cam":case"engel_kaya":case"engel_buyuk_kaya":case"engel_cali":case"engel_kutuk":return lE(i,e);default:return rE(t,sE[n]??8947848)}}function lg(i){let e=new ke(new sa(i,0),ut(9144188));return e.castShadow=!0,e}function cg(i){let e=new ke(new Ii(i,0),ut(4165434));return e.castShadow=!0,e}function bf(i,e){let t=new Be,n=[],r=i/2-.25,s=e?1.4:Math.max(1.6,i*.75);e&&xr(t,i,11901546);for(let[u,h]of[[-r,-r],[r,-r],[-r,r],[r,r]])Ie(t,.1,s,.1,13214315,u,.08,h);for(let u of[s*.45,s*.95])Ie(t,i-.4,.07,.07,11569232,0,u,r),Ie(t,i-.4,.07,.07,11569232,0,u,-r),Ie(t,.07,.07,i-.4,11569232,r,u,0),Ie(t,.07,.07,i-.4,11569232,-r,u,0);let a=Ie(t,.06,Math.hypot(i-.5,s),.06,10517062,0,.08,r);if(a.rotation.z=Math.atan2(i-.5,s),a.position.y=.08+s/2-Math.hypot(i-.5,s)/2+Math.hypot(i-.5,s)/2,e){Ie(t,.5,.4,.5,9067059,-r*.4,.08,r*.3),Ie(t,.4,.3,.4,9067059,-r*.4+.1,.48,r*.3);for(let u=0;u<3;u++)Ie(t,.9,.08,.18,12687979,r*.35,.08+u*.09,-r*.3);Ie(t,i*.45,.35,i*.45,10130826,.1,.08,.1)}let o=new Be;o.position.set(r,.08+s,-r),t.add(o),Ie(o,.08,.5,.08,15906352,0,0,0);let l=new Be;l.position.y=.5,o.add(l),Ie(l,1.3,.07,.07,15906352,-.55,0,0);let c=Ie(l,.02,.5,.02,3355443,-1.1,-.5,0);return Ie(l,.2,.15,.2,9067059,-1.1,-.65,0),n.push(u=>{l.rotation.y=Math.sin(u*.7)*1.1,c.scale.y=1+Math.sin(u*2.1)*.25}),{grup:ui(t),anim:n}}function Mu(i){let e=Oo(`asker_${i}`);if(e){e.grup.scale.setScalar(.8);let r=e.grup.getObjectByName("kol")??null;return{grup:e.grup,kol:r,anim:e.anim.filter((s,a)=>a>=0)}}let t=new Be,n=new ke(new ao(.15,.3,3,8),ut(3104138));return n.position.y=.3,n.castShadow=!0,t.add(n),{grup:t,kol:null,anim:[]}}function Sf(i){let e=Oo("enkaz"),t=new Be;if(e)e.grup.scale.set(i*.95,Math.min(1.4,.6+i*.25),i*.95),t.add(e.grup);else{let n=new ke(new vi(i*.8,.15,i*.8),ut(6971221));n.position.y=.08,t.add(n)}return t}function lE(i,e){let t=new Be,n=(e*9301+49297)%233280,r=()=>(n=(n*9301+49297)%233280)/233280,s=(a,o,l,c)=>{let u=new ke(new Gn(c*.7,c,l,7),ut(7031342));u.position.set(a,l/2,o),t.add(u)};if(i==="engel_agac"){s(0,0,.9,.16);for(let a=0;a<4;a++){let o=new ke(new Ii(.5+r()*.2,1),ut(a%2?5216831:5941317));o.position.set((r()-.5)*.5,1.15+r()*.5,(r()-.5)*.5),t.add(o)}}else if(i==="engel_cam"){s(0,0,.6,.14);for(let a=0;a<3;a++){let o=new ke(new cr(.75-a*.18,.9,8),ut(3111482));o.position.y=.85+a*.5,t.add(o)}}else if(i==="engel_kaya"||i==="engel_buyuk_kaya"){let a=i==="engel_kaya"?1:1.5;for(let o=0;o<3;o++){let l=new ke(new sa((.45-o*.1)*a,0),ut(o?9144188:10130826));l.position.set((r()-.5)*.7*a,.25*a-o*.05,(r()-.5)*.7*a),l.rotation.set(r()*3,r()*3,r()*3),l.scale.y=.75,t.add(l)}}else if(i==="engel_cali")for(let a=0;a<3;a++){let o=new ke(new Ii(.22+r()*.1,0),ut(4165434));o.position.set((r()-.5)*.4,.2,(r()-.5)*.4),t.add(o)}else{let a=new ke(new Gn(.28,.32,.35,9),ut(8016946));a.position.y=.17,t.add(a);let o=new ke(new Gn(.24,.24,.02,9),ut(13214315));o.position.y=.355,t.add(o)}return{grup:ui(t),anim:[]}}var Ef="../",Ut=null,qn=null;function ug(i){if(Ut){Ut.hidden=!1;return}Ut=document.createElement("div"),Ut.id="kesif",Ut.innerHTML=`
    <div class="k-sahne"><img alt="Ada haritas\u0131" draggable="false"><canvas class="k-villa"></canvas></div>
    <div class="k-adlar" id="k-adlar"></div>
    <div class="k-ust">
      <button class="buyuk b-kesfet" id="k-don">\u{1F3E1} Bah\xE7eme d\xF6n</button>
      <input id="k-ara" placeholder="@kullan\u0131c\u0131 ara" autocomplete="off" autocapitalize="none">
    </div>
    <div class="k-bilgi" id="k-bilgi">Ada y\xFCkleniyor\u2026</div>
    <div class="k-kart" id="k-kart" hidden></div>
    <div class="k-isaret" id="k-isaret" hidden></div>`,document.body.appendChild(Ut);let e=Ut.querySelector(".k-sahne"),t=Ut.querySelector("img"),n=Ut.querySelector("#k-bilgi"),r=Ut.querySelector("#k-kart"),s=Ut.querySelector("#k-isaret");Ut.querySelector("#k-don").onclick=()=>{Ut.hidden=!0};let a=1,o=0,l=0,c=1600,u=()=>{let N=Math.min(Mn(),hn())/c*.95;a=Math.max(N,Math.min(N*14,a));let k=c*a;o=k>Mn()?Math.min(0,Math.max(Mn()-k,o)):(Mn()-k)/2,l=k>hn()?Math.min(0,Math.max(hn()-k,l)):(hn()-k)/2,e.style.transform=`translate(${o}px, ${l}px) scale(${a})`,g&&v(),m()},h=()=>{a=Math.min(Mn(),hn())/c*.95,o=(Mn()-c*a)/2,l=(hn()-c*a)/2,u()},d=(N,k,I)=>{let z=a;a*=N,u();let B=a/z;o=k-(k-o)*B,l=I-(I-l)*B,u()},f=Ut.querySelector("#k-adlar"),_=[],y=!1,m=()=>{y||(y=!0,requestAnimationFrame(()=>{if(y=!1,!qn||Ut.hidden)return;let N=c/qn.boyut,k=[],I=0,z=(B,ee,W,q)=>{let j=o+ee*N*a,ge=l+W*N*a;if(j<-60||ge<-20||j>Mn()+60||ge>hn()+20)return;let Ue=B.length*6.6+10,K=[j-Ue/2,ge-30,j+Ue/2,ge-12];for(let Me of k)if(K[0]<Me[2]&&K[2]>Me[0]&&K[1]<Me[3]&&K[3]>Me[1])return;k.push(K);let le=_[I];le||(le=document.createElement("span"),f.appendChild(le),_.push(le)),le.className=q,le.textContent=B,le.style.transform=`translate(${j}px, ${ge}px) translate(-50%, -150%)`,le.hidden=!1,I++};z("\u{1F3F0} KURUCU V\u0130LLASI \xB7 \u{1F451} "+Gr.sahip,Gr.x,Gr.y-190,"k-ad k-ad-villa"),g&&z(g.a,g.x,g.y-18,"k-ad k-ad-sec");for(let B of qn.evler){if(I>220)break;B!==g&&z(B.a,B.x,B.y,"k-ad")}for(let B=I;B<_.length;B++)_[B].hidden=!0}))},g=null,v=()=>{if(!g||!qn)return;let N=c/qn.boyut;s.style.transform=`translate(${o+g.x*N*a}px, ${l+g.y*N*a}px) translate(-50%, -100%)`},A=()=>{g=null,s.hidden=!0,r.hidden=!1,r.innerHTML=`<b>\u{1F3F0} KURUCU V\u0130LLASI</b><br>\u{1F451} ${Gr.sahip} \u2014 Ada Medeniyeti'nin kurucusu<br><small>Alt\u0131n kubbeler, sonsuzluk havuzu, alt\u0131n \xE7e\u015Fme, helikopter pisti. Adada bir benzeri yok.</small>`},b=N=>{g=N,s.hidden=!1,v(),r.hidden=!1,r.innerHTML=`<b>${N.a}</b><br>${N.m?`Meslek: ${N.m}`:""}${N.h?`<br>${N.h}`:""}`,m()},T=new Map,M={x:0,y:0,t:0},p=!1,x=0;e.parentElement.addEventListener("pointerdown",N=>{if(!N.target.closest(".k-ust, .k-kart")&&(N.target.setPointerCapture?.(N.pointerId),T.set(N.pointerId,{x:bt(N).x,y:bt(N).y}),T.size===1&&(M={x:bt(N).x,y:bt(N).y,t:performance.now()},p=!1),T.size===2)){let[k,I]=[...T.values()];x=Math.hypot(k.x-I.x,k.y-I.y)}}),Ut.addEventListener("pointermove",N=>{let k=T.get(N.pointerId);if(!k)return;let I={x:bt(N).x,y:bt(N).y};if(T.size===1)Math.hypot(I.x-M.x,I.y-M.y)>8&&(p=!0),p&&(o+=I.x-k.x,l+=I.y-k.y,u()),T.set(N.pointerId,I);else if(T.size===2){T.set(N.pointerId,I),p=!0;let[z,B]=[...T.values()],ee=Math.hypot(z.x-B.x,z.y-B.y);x>0&&d(ee/x,(z.x+B.x)/2,(z.y+B.y)/2),x=ee}});let C=N=>{if(T.delete(N.pointerId)){if(T.size===0&&!p&&performance.now()-M.t<500&&qn){let k=c/qn.boyut,I=(bt(N).x-o)/a/k,z=(bt(N).y-l)/a/k;if(Math.abs(I-Gr.x)<215&&Math.abs(z-Gr.y)<175){A(),m();return}let B=null,ee=60;for(let W of qn.evler){let q=Math.hypot(W.x-I,W.y-z);q<ee&&(ee=q,B=W)}B?b(B):(r.hidden=!0,s.hidden=!0,g=null)}if(T.size===1){let k=[...T.values()][0];M={x:k.x,y:k.y,t:0},p=!0}}};Ut.addEventListener("pointerup",C),Ut.addEventListener("pointercancel",C),Ut.addEventListener("wheel",N=>{N.preventDefault(),d(Math.exp(-N.deltaY*.0015),bt(N).x,bt(N).y)},{passive:!1}),addEventListener("resize",()=>{Ut.hidden||u()});let w=Ut.querySelector("#k-ara");w.addEventListener("change",()=>{if(!qn)return;let N=w.value.trim().toLocaleLowerCase("tr").replace(/^@?/,"@"),k=qn.evler.find(z=>z.a.toLocaleLowerCase("tr")===N)??qn.evler.find(z=>z.a.toLocaleLowerCase("tr").includes(N.slice(1)));if(!k){i("Bu adla kay\u0131tl\u0131 vatanda\u015F bulunamad\u0131");return}let I=c/qn.boyut;a=Math.min(Mn(),hn())/c*6,o=Mn()/2-k.x*I*a,l=hn()/2-k.y*I*a,u(),b(k),w.blur()}),t.onload=()=>{c=1600,t.style.width=t.style.height=c+"px",L(),h()};let L=()=>{let N=Ut.querySelector(".k-villa"),k=c/4e3;N.dataset.cizildi||(cE(N),N.dataset.cizildi="1"),Object.assign(N.style,{left:(Gr.x-215)*k+"px",top:(Gr.y-320)*k+"px",width:430*k+"px",height:500*k+"px"})};t.src=Ef+"harita_kucuk.webp";let O=new Image;O.onload=()=>{t.src=O.src},O.src=Ef+"harita.webp",fetch(Ef+"veri.json",{cache:"no-cache"}).then(N=>N.json()).then(N=>{qn=N,m(),n.textContent=`${N.evler.length.toLocaleString("tr-TR")} vatanda\u015F evi \xB7 ${N.takipci.toLocaleString("tr-TR")} takip\xE7i \xB7 bir eve dokun`}).catch(()=>{n.textContent="Vatanda\u015F listesi y\xFCklenemedi (internet ba\u011Flant\u0131s\u0131n\u0131 kontrol et)"})}var Gr={x:2785,y:1045,sahip:"@adamedeniyeti"};function cE(i){i.width=430*2,i.height=500*2;let t=i.getContext("2d");t.scale(2,2),t.translate(215,320);let n=0,r=t.createLinearGradient(-200,-170,200,170);r.addColorStop(0,"#fff3b0"),r.addColorStop(.5,"#e0a91f"),r.addColorStop(1,"#fff3b0"),t.fillStyle="rgba(0,0,0,.25)",t.fillRect(-206,-166,420,340),t.fillStyle="#f4f1ea",t.fillRect(-210,-170,420,340),t.strokeStyle=r,t.lineWidth=7,t.strokeRect(-207,-167,414,334);for(let a=-200;a<=200;a+=20)t.fillStyle="#d9b44a",t.beginPath(),t.arc(a,-170,3.5,0,7),t.arc(a,170,3.5,0,7),t.fill();t.fillStyle="#4caf50",t.fillRect(-200,40,400,120),t.fillStyle="#d8cdb8",t.fillRect(-22,40,44,130),t.fillStyle="#b3122b",t.fillRect(-12,40,24,130),t.fillStyle="#e0a91f",t.fillRect(-12,40,2,130),t.fillRect(10,40,2,130);let s=t.createLinearGradient(-190,60,-60,150);s.addColorStop(0,"#38d6ff"),s.addColorStop(1,"#0a7fc4"),t.fillStyle=s,t.fillRect(-190,60,130,90),t.strokeStyle="#fff",t.lineWidth=3,t.strokeRect(-190,60,130,90),t.strokeStyle="rgba(255,255,255,.55)",t.lineWidth=1.5;for(let a=0;a<5;a++){t.beginPath();for(let o=0;o<=130;o+=10)t.lineTo(-190+o,72+a*17+Math.sin(n*2+o*.12+a)*3);t.stroke()}t.fillStyle="#fff";for(let a=0;a<3;a++)t.fillRect(-180+a*40,155,22,9),t.fillStyle="#ff8fb1",t.fillRect(-180+a*40,155,22,3),t.fillStyle="#fff";t.fillStyle="#cfd8e3",t.beginPath(),t.arc(120,105,30,0,7),t.fill(),t.fillStyle="#4fc3f7",t.beginPath(),t.arc(120,105,24,0,7),t.fill(),t.fillStyle=r,t.beginPath(),t.arc(120,105,7,0,7),t.fill(),t.fillStyle="rgba(0,0,0,.25)",t.fillRect(-150,-140,310,185),t.fillStyle="#fffaf0",t.fillRect(-160,-150,320,190),t.fillStyle="#f1e6cf",t.fillRect(-160,-150,320,14);for(let[a,o]of[[-120,34],[0,52],[120,34]])t.fillStyle=r,t.beginPath(),t.arc(a,-150,o,Math.PI,0),t.fill(),t.strokeStyle="#b8860b",t.lineWidth=2,t.stroke(),t.fillStyle="#fff3b0",t.fillRect(a-2,-150-o-18,4,18),t.fillStyle="#e23b3b",t.beginPath(),t.moveTo(a+2,-150-o-18),t.lineTo(a+18,-150-o-12),t.lineTo(a+2,-150-o-6),t.fill();for(let a=-140;a<=140;a+=35)t.fillStyle="#ffffff",t.fillRect(a-6,-120,12,150),t.fillStyle=r,t.fillRect(a-8,-124,16,6),t.fillRect(a-8,26,16,6);for(let a=-122;a<=122;a+=35)for(let o of[-100,-45])t.fillStyle="#7fc8ff",t.fillRect(a-9,o,18,30),t.strokeStyle=r,t.lineWidth=2,t.strokeRect(a-9,o,18,30);t.fillStyle=r,t.fillRect(-20,-10,40,50),t.fillStyle="#7a4a00",t.fillRect(-1,-8,2,46),t.font="28px serif",t.textAlign="center",t.textBaseline="middle",t.fillText("\u{1F451}",0,-32),t.fillStyle=r,t.fillRect(165,20,22,8),t.beginPath(),t.arc(176,6,8,0,7),t.fill(),t.fillRect(170,12,12,10),t.fillStyle="#37474f",t.beginPath(),t.arc(165,-110,36,0,7),t.fill(),t.strokeStyle="#fff",t.lineWidth=3,t.beginPath(),t.arc(165,-110,30,0,7),t.stroke(),t.fillStyle="#fff",t.font="bold 22px sans-serif",t.fillText("H",165,-110),t.save(),t.translate(165,-110),t.fillStyle="#111",t.beginPath(),t.ellipse(0,0,14,8,0,0,7),t.fill(),t.rotate(.6),t.fillStyle="rgba(30,30,30,.6)",t.fillRect(-30,-1.5,60,3),t.fillRect(-1.5,-30,3,60),t.restore();for(let[a,o]of[[-195,30],[195,165],[-195,165],[195,30]]){t.fillStyle="#7a5230",t.fillRect(a-3,o-26,6,26);for(let l=0;l<6;l++){let c=l/6*6.283;t.fillStyle="#2e8b3d",t.beginPath(),t.ellipse(a+Math.cos(c)*12,o-28+Math.sin(c)*6,13,4,c,0,7),t.fill()}}}var hg=["engel_agac","engel_agac","engel_cam","engel_kaya","engel_cali","engel_cali","engel_kutuk","engel_buyuk_kaya"],Su={engel_agac:{maliyet:{altin:0,elektrik:120,petrol:0},sure:10},engel_cam:{maliyet:{altin:0,elektrik:200,petrol:0},sure:15},engel_kaya:{maliyet:{altin:150,elektrik:0,petrol:0},sure:10},engel_buyuk_kaya:{maliyet:{altin:800,elektrik:0,petrol:0},sure:20},engel_cali:{maliyet:{altin:0,elektrik:60,petrol:0},sure:5},engel_kutuk:{maliyet:{altin:0,elektrik:90,petrol:0},sure:5}},Bo=i=>i.startsWith("engel_"),uE=40,dg=8*36e5;function fg(i){let e=(i*2654435761>>>0)/4294967296;return[0,1,1,2,2,3,3,4,5,6][Math.floor(e*10)]}function hE(i){let e=i>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}var bu=40;function Tf(i,e,t,n){if(e<0||t<0||e+n>bu||t+n>bu)return!1;for(let r of i.yapilar){let s=Xe[r.id].boyut;if(e<r.x+s&&r.x<e+n&&t<r.z+s&&r.z<t+n)return!1}return!0}function Ho(i,e){if(i.yapilar.filter(s=>Bo(s.id)).length>=uE)return null;let t=hE(e*2654435761+12345);t(),t(),t();let n=hg[Math.floor(t()*hg.length)],r=Xe[n].boyut;for(let s=0;s<120;s++){let a=Math.floor(t()*(bu-r)),o=Math.floor(t()*(bu-r));if(Math.abs(a+r/2-20)<5&&Math.abs(o+r/2-20)<5||!Tf(i,a-1,o-1,r+2)&&!Tf(i,a,o,r)||!Tf(i,a,o,r))continue;let l={uid:i.sonUid+1,id:n,x:a,z:o,sv:1};return i.sonUid++,i.yapilar.push(l),l}return null}function pg(i,e){i.engelSon??(i.engelSon=e);let t=0;for(;e-i.engelSon>=dg;)i.engelSon+=dg,Ho(i,i.engelSon)&&t++;return t}var dE=3,Eu=i=>i.yapilar.filter(e=>e.id==="isci_kulubesi").length,Go=i=>Gi[i.ev-1].isci+Eu(i),Tu=i=>N0[Eu(i)]??null,Au=i=>i.yapilar.filter(e=>e.insa||e.temiz).length,fE=i=>i.sv>0&&!i.insa,Vr=999999999;function Ms(i,e){if(i.test)return Vr;let t=Ud[e];for(let n of i.yapilar){let r=Xe[n.id];r.tur==="depo"&&r.kaynak===e&&fE(n)&&(t+=Po(r,n.sv))}return t}function va(i,e){let t=Xe[i.id];if(t.tur!=="kaynak"||i.sv<1)return null;let n=zd(t,i.sv),r=F0(t,i.sv),s=i.birikmis??0;return!i.insa&&i.uretimSon&&(s+=n*Math.max(0,e-i.uretimSon)/36e5),{miktar:Math.min(r,Math.floor(s)),tampon:r,saatlik:n,kaynak:t.kaynak}}function Af(i,e){for(let t of Io)if(i.kaynak[t]<e[t])return t;return null}function wf(i,e){for(let t of Io)i.kaynak[t]-=e[t]}function Vo(i,e){let t=[];for(let n of i.yapilar)n.insa&&n.insa.bitis<=e&&(n.sv=n.insa.hedef,n.id==="ev"&&(i.ev=n.sv),n.uretimSon=n.insa.bitis,delete n.insa,t.push(n));return t}function mg(i,e,t){let n=va(e,t);if(!n||n.miktar<1)return null;let r=Math.max(0,Ms(i,n.kaynak)-i.kaynak[n.kaynak]),s=Math.min(n.miktar,Math.floor(r));return i.kaynak[n.kaynak]+=s,e.birikmis=n.miktar-s,e.uretimSon=t,{alinan:s,kaynak:n.kaynak,dolu:s<n.miktar}}function Rf(i,e,t){let n=Xe[e.id],r=e.sv+1;if(e.insa)return"Bu yap\u0131 zaten in\u015Fa ediliyor.";if(r>n.maxSeviye)return"En y\xFCksek seviyede.";if(e.id==="ev")for(let c of z0(r)){if(c.asama>dE)continue;if(Math.max(0,...i.yapilar.filter(h=>h.id===c.bina&&!h.insa).map(h=>h.sv))<c.seviye)return`\xD6nce ${Xe[c.bina].ad} seviye ${c.seviye} olmal\u0131.`}else if(r>(n.tavan[i.ev-1]??0)){let c=n.tavan.findIndex(u=>u>=r)+1;return`Seviye ${r} i\xE7in Ev ${c} gerekir.`}if(Au(i)>=Go(i))return"Bo\u015F i\u015F\xE7i yok \u2014 bir in\u015Faat\u0131n bitmesini bekle.";let s=_s(n,r),a=Af(i,s);if(a)return`Yeterli ${Bi[a]} yok (${s[a].toLocaleString("tr-TR")} gerekli).`;wf(i,s);let o=va(e,t);o&&(e.birikmis=o.miktar,e.uretimSon=void 0);let l=lu(n,r);return e.insa={hedef:r,bitis:t+l*1e3,sure:l},l===0&&Vo(i,t),null}function gg(i,e,t,n,r){let s=Xe[e];if(i.yapilar.filter(o=>o.id===e).length>=(s.sayi[i.ev-1]??0))return{hata:"Bu Ev seviyesinde daha fazla kurulamaz."};let a={uid:i.sonUid+1,id:e,x:t,z:n,sv:0};if(s.tur==="dekor")if(e==="isci_kulubesi"){let o=Tu(i);if(o===null)return{hata:"En fazla i\u015F\xE7i say\u0131s\u0131na ula\u015Ft\u0131n."};if((i.kristal??0)<o)return{hata:`Yeterli Kristal yok (${o} gerekli).`};i.kristal=(i.kristal??0)-o,a.sv=1}else{let o=_s(s,1),l=Af(i,o);if(l)return{hata:`Yeterli ${Bi[l]} yok.`};wf(i,o),a.sv=1}else{let o=Rf(i,a,r);if(o)return{hata:o}}return i.sonUid++,i.yapilar.push(a),{yapi:a}}function Cf(i,e){if(!i||!Array.isArray(i.yapilar)||i.surum!==3)return null;if(i.kristal===void 0){i.kristal=ou,i.engelSon=e;for(let t=0;t<12;t++)Ho(i,104729*(t+1)+e%1e5)}return i}function _g(i,e,t){if(!e.insa)return"\u0130n\u015Faat yok.";let n=Hi(Math.ceil((e.insa.bitis-t)/1e3));return(i.kristal??0)<n?`Yeterli Kristal yok (${n} gerekli).`:(i.kristal=(i.kristal??0)-n,e.insa.bitis=t,Vo(i,t),null)}function yg(i,e,t){let n=Su[e.id];if(!n)return"Bu bir engel de\u011Fil.";if(e.temiz)return"Zaten temizleniyor.";if(Au(i)>=Go(i))return"Bo\u015F i\u015F\xE7i yok \u2014 bir i\u015Fin bitmesini bekle.";let r=Af(i,n.maliyet);return r?`Yeterli ${Bi[r]} yok (${n.maliyet[r]} gerekli).`:(wf(i,n.maliyet),e.temiz={bitis:t+n.sure*1e3,sure:n.sure},null)}function xg(i,e){let t=[];return i.yapilar=i.yapilar.filter(n=>{if(n.temiz&&n.temiz.bitis<=e){let r=fg(n.uid);return i.kristal=(i.kristal??0)+r,t.push({yapi:n,kristal:r}),!1}return!0}),t}var wu=[{id:"ev",ad:"B\xFCy\xFCyen Yuva",aciklama:i=>`Ev'i seviye ${i}'e y\xFCkselt`,hedef:[3,6,10],odul:[10,25,60],deger:i=>i.ev},{id:"engel",ad:"Temiz Bah\xE7e",aciklama:i=>`${i} engel temizle`,hedef:[5,50,300],odul:[5,10,30],deger:i=>i.say?.engel??0},{id:"yildiz",ad:"Fatih",aciklama:i=>`Sald\u0131r\u0131larda toplam ${i} y\u0131ld\u0131z kazan`,hedef:[10,150,1e3],odul:[5,20,60],deger:i=>i.yildizToplam??0},{id:"yagma",ad:"Ya\u011Fmac\u0131",aciklama:i=>`Toplam ${i.toLocaleString("tr-TR")} kaynak ya\u011Fmala`,hedef:[2e4,2e6,1e8],odul:[5,20,60],deger:i=>i.yagmaToplam??0},{id:"kupa",ad:"Kupa Avc\u0131s\u0131",aciklama:i=>`${i} kupaya ula\u015F`,hedef:[400,1200,2600],odul:[10,30,100],deger:i=>i.kupa??0},{id:"savunma",ad:"Kale Bek\xE7isi",aciklama:i=>`${i} sald\u0131r\u0131y\u0131 y\u0131ld\u0131z vermeden savu\u015Ftur`,hedef:[3,50,500],odul:[5,20,60],deger:i=>i.say?.savunmaZafer??0},{id:"egitim",ad:"Ordu Komutan\u0131",aciklama:i=>`${i} asker e\u011Fit`,hedef:[50,2e3,2e4],odul:[5,20,60],deger:i=>i.say?.egitim??0},{id:"arge",ad:"Bilim Ustas\u0131",aciklama:i=>`Ar-Ge'de ${i} geli\u015Ftirme tamamla`,hedef:[1,15,80],odul:[5,20,60],deger:i=>i.say?.arge??0},{id:"duvar",ad:"Sur Ustas\u0131",aciklama:i=>`${i} duvar par\xE7as\u0131 kur`,hedef:[10,75,200],odul:[5,15,40],deger:i=>i.yapilar.filter(e=>e.id==="duvar"&&e.sv>0).length}],Ru=(i,e)=>i.basarim?.[e]??0;function Cu(i,e){let t=Ru(i,e.id);return t<3&&e.deger(i)>=e.hedef[t]}var vg=i=>wu.filter(e=>Cu(i,e)).length;function Mg(i,e){let t=wu.find(s=>s.id===e);if(!t||!Cu(i,t))return 0;let n=Ru(i,e);i.basarim??(i.basarim={}),i.basarim[e]=n+1;let r=t.odul[n];return i.kristal=(i.kristal??0)+r,r}function Wo(i,e,t=1){i.say??(i.say={}),i.say[e]=(i.say[e]??0)+t}var pE=[5,5,10,10,15,15,30];function kf(i){return new Date(i+3*36e5).toISOString().slice(0,10)}function ku(i,e){let t=kf(e),n=i.gunluk;if(!n)return{alinabilir:!0,gun:1};if(n.gun===t)return{alinabilir:!1,gun:n.seri};let r=kf(e-24*36e5);return{alinabilir:!0,gun:n.gun===r?n.seri%7+1:1}}function If(i,e){let t=Math.max(500,Br(i.ev)*.02)*(e===7?3:1),n=r=>Math.round(r/50)*50;return{altin:n(t),elektrik:n(t),petrol:i.ev>=6?n(t/20):0,kristal:pE[e-1]}}function bg(i,e,t){let n=ku(i,e);if(!n.alinabilir)return null;let r=If(i,n.gun);for(let s of["altin","elektrik","petrol"])i.kaynak[s]=Math.min(t(s),i.kaynak[s]+r[s]);return i.kristal=(i.kristal??0)+r.kristal,i.gunluk={gun:kf(e),seri:n.gun},r}var yn=40;function Sg(i){let e=new Uint8Array(yn*yn),t=[],n=0,r=(M,p,x)=>{if(M<0||p<0||M+x>yn||p+x>yn)return!1;for(let C=0;C<x;C++)for(let w=0;w<x;w++)if(e[(p+w)*yn+M+C])return!1;return!0},s=(M,p,x)=>{let C=Xe[M].boyut;for(let L=0;L<C;L++)for(let O=0;O<C;O++)e[(x+O)*yn+p+L]=1;let w={uid:++n,id:M,x:p,z:x,sv:M==="ev"?Dn:Xe[M].maxSeviye};Xe[M].tur==="kaynak"&&(w.uretimSon=i),t.push(w)},a=[];for(let M=0;M<yn;M++)for(let p=0;p<yn;p++)a.push([M,p,Math.max(Math.abs(M+.5-yn/2),Math.abs(p+.5-yn/2))]);let o=[...a].sort((M,p)=>M[2]-p[2]),l=[...a].sort((M,p)=>p[2]-M[2]),c=(M,p)=>{let x=Xe[M].boyut;for(let[C,w]of p){let L=C-Math.floor(x/2),O=w-Math.floor(x/2);if(r(L,O,x))return s(M,L,O),!0}return!1},u=M=>Xe[M].sayi[Dn-1]??0;s("ev",yn/2-2,yn/2-2);let h=Yn.filter(M=>M.tur==="savunma"||M.tur==="depo").sort((M,p)=>p.boyut-M.boyut);for(let M of h)for(let p=0;p<u(M.id);p++)c(M.id,o);for(let M of Yn.filter(p=>p.tur==="tuzak"))for(let p=0;p<u(M.id);p++)c(M.id,o);let d=Yn.filter(M=>["kaynak","asker","sosyal","kesif"].includes(M.tur)).sort((M,p)=>p.boyut-M.boyut);for(let M of d)if(M.boyut>=4)for(let p=0;p<u(M.id);p++)c(M.id,l);let f=u("duvar"),y=(()=>{let M=yn,p=yn,x=0,C=0;for(let w of t){let L=Xe[w.id].boyut;M=Math.min(M,w.x),p=Math.min(p,w.z),x=Math.max(x,w.x+L),C=Math.max(C,w.z+L)}return{x0:M,z0:p,x1:x,z1:C}})();for(let M=0;M<3&&f>0;M++){let p=M*4,x=Math.max(0,y.x0-1-p),C=Math.max(0,y.z0-1-p),w=Math.min(yn-1,y.x1+p),L=Math.min(yn-1,y.z1+p),O=[];for(let N=x;N<=w;N++)O.push([N,C]);for(let N=C+1;N<=L;N++)O.push([w,N]);for(let N=w-1;N>=x;N--)O.push([N,L]);for(let N=L-1;N>C;N--)O.push([x,N]);for(let[N,k]of O){if(f<=0)break;r(N,k,1)&&(s("duvar",N,k),f--)}}for(let M of d)if(M.boyut<4)for(let p=0;p<u(M.id);p++)c(M.id,l);for(let M=0;M<4;M++)c("isci_kulubesi",l);for(let M of["cesme","deniz_feneri","palmiye","cit"])if(Xe[M])for(let p=0;p<u(M)&&c(M,l);p++);for(let M=0;M<6&&f>0;M++)for(let[p,x]of o){if(f<=0)break;r(p,x,1)&&t.some(C=>C.id==="duvar"&&Math.abs(C.x-p)+Math.abs(C.z-x)===1)&&(s("duvar",p,x),f--)}let m=t.filter(M=>M.id==="ordu_kampi").reduce((M,p)=>M+hu(p.sv),0),g={},v=m,A=[...Un];for(;v>0;){let M=!1;for(let p of A)p.kapasite<=v&&(g[p.id]=(g[p.id]??0)+1,v-=p.kapasite,M=!0);if(!M)break}let b={};for(let M of Un)b[M.id]=cu;let T=999999999;return{surum:3,ev:Dn,sonUid:n,kaynak:{altin:T,elektrik:T,petrol:T},yapilar:t,ordu:g,kuyruk:[],askerSv:b,kupa:0,savaslar:0,kristal:T,test:!0,engelSon:i,sonGorulme:i,kalkan:0}}var Eg=40,mE=30,Xo=new Be,Pf=[],Lf="";function Ag(i){i.add(Xo)}function wg(i){Xo.visible=i}function Tg(i){i.hx=i.x0+Math.random()*(i.x1-i.x0),i.hz=i.z0+Math.random()*(i.z1-i.z0)}function Rg(i,e,t,n){let r=JSON.stringify(i)+"|"+e.map(s=>`${s.x},${s.z}`).join(";");if(r!==Lf&&(Lf=r,Xo.clear(),Pf=[],e.length)){let s=[];for(let[l,c]of Object.entries(i).sort((u,h)=>(ot[h[0]]?.kapasite??0)-(ot[u[0]]?.kapasite??0)))for(let u=0;u<c;u++)s.push(l);let a=Xe.ordu_kampi.boyut,o=e.map(()=>0);s.forEach((l,c)=>{let u=c%e.length;if(o[u]>=mE||!ot[l])return;o[u]++;let h=Mu(l),d=e[u],f={g:h.grup,kol:h.kol,x:0,z:0,hx:0,hz:0,bekle:Math.random()*3,hiz:.35+ot[l].hiz*.12,faz:Math.random()*6,x0:d.x+.5,z0:d.z+.5,x1:d.x+a-.5,z1:d.z+a-.5};f.x=f.x0+Math.random()*(f.x1-f.x0),f.z=f.z0+Math.random()*(f.z1-f.z0),Tg(f),ot[l].ucar&&(f.g.position.y=.9),f.g.scale.multiplyScalar(.8),Xo.add(f.g),Pf.push(f)})}if(Xo.visible)for(let s of Pf){let a=s.hx-s.x,o=s.hz-s.z,l=Math.hypot(a,o);if(s.bekle>0)s.bekle-=t,s.kol&&(s.kol.rotation.x*=.85),s.g.rotation.y+=Math.sin(n*.8+s.faz)*.004,s.bekle<=0&&Tg(s);else if(l<.05)s.bekle=1+Math.random()*4;else{let c=Math.min(l,s.hiz*t);s.x+=a/l*c,s.z+=o/l*c;let h=Math.atan2(a,o)-s.g.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),s.g.rotation.y+=h*Math.min(1,t*8),s.kol&&(s.kol.rotation.x=Math.sin(n*8+s.faz)*.6)}s.g.position.x=s.x-Eg/2,s.g.position.z=s.z-Eg/2,s.g.position.y<.5&&(s.g.position.y=Math.abs(Math.sin(n*8+s.faz))*(s.bekle>0?0:.04))}}function Cg(){Lf=""}var pe=40,Kn=.1,Ma=class{constructor(e,t){Cn(this,"t",0);Cn(this,"tik",0);Cn(this,"binalar",[]);Cn(this,"askerler",[]);Cn(this,"olaylar",[]);Cn(this,"bitti",!1);Cn(this,"gecikme",[]);Cn(this,"sayac",0);Cn(this,"izgara",new Int32Array(pe*pe).fill(-1));Cn(this,"yolSurum",1);Cn(this,"birakmalar",[]);Cn(this,"toplamSayilir",0);Cn(this,"havuz");for(let n of e){let r=Xe[n.id];if(!r||n.sv<1||r.tur==="dekor")continue;let s=_E.has(n.id)?du(n.id,n.sv):void 0,a=r.tur==="tuzak",o=a?1:G0(r,n.sv),l={uid:n.uid,id:n.id,tur:r.tur,x:n.x,z:n.z,boyut:r.boyut,sv:n.sv,cx:n.x+r.boyut/2,cz:n.z+r.boyut/2,can:o,maxCan:o,yikildi:!1,sayilir:r.tur!=="duvar"&&!a,sav:s,bekleme:0,hedef:null,sersem:0,tuzak:a,tetik:-1,acik:!1,yagma:{altin:0,elektrik:0,petrol:0},alinan:{altin:0,elektrik:0,petrol:0}};if(this.binalar.push(l),!a)for(let c=0;c<r.boyut;c++)for(let u=0;u<r.boyut;u++){let h=n.x+c,d=n.z+u;h>=0&&d>=0&&h<pe&&d<pe&&(this.izgara[d*pe+h]=this.binalar.length-1)}}this.toplamSayilir=this.binalar.filter(n=>n.sayilir).length,this.havuz={altin:Math.floor(t.altin*fu),elektrik:Math.floor(t.elektrik*fu),petrol:Math.floor(t.petrol*fu)};for(let n of["altin","elektrik","petrol"]){let r=this.binalar.filter(l=>Xe[l.id].kaynak===n&&(l.tur==="depo"||l.tur==="kaynak")||l.id==="ev"),s=l=>l.id==="ev"?1:l.tur==="depo"?3:1,a=r.reduce((l,c)=>l+s(c),0),o=this.havuz[n];r.forEach((l,c)=>{let u=c===r.length-1?o:Math.floor(this.havuz[n]*s(l)/a);l.yagma[n]=u,o-=u})}}birakilabilir(e,t){if(e<.3||t<.3||e>pe-.3||t>pe-.3)return!1;for(let n of this.binalar)if(!n.tuzak&&e>n.x-1&&e<n.x+n.boyut+1&&t>n.z-1&&t<n.z+n.boyut+1)return!1;return!0}birak(e,t,n,r){let s=ot[e];if(!s||this.bitti||!this.birakilabilir(n,r))return null;let a=Lo(s,t),o={no:++this.sayac,id:e,sv:t,x:n,z:r,can:a.can,maxCan:a.can,hasar:a.hasar,hiz:s.hiz,menzil:Math.max(.5,s.menzil),ucar:s.ucar,hedef:null,yol:[],bekleme:0,yon:0,olu:!1,yavas:0,dogum:this.t,dalga:10,saldiriyor:!1,yolSurum:0};return this.askerler.push(o),this.birakmalar.push({tik:this.tik,id:e,sv:t,x:n,z:r}),o}get yuzde(){let e=this.binalar.filter(t=>t.sayilir&&t.yikildi).length;return this.toplamSayilir?Math.floor(e/this.toplamSayilir*100):0}get evYikildi(){return this.binalar.some(e=>e.id==="ev"&&e.yikildi)}get yildiz(){return W0(this.yuzde,this.evYikildi)}get yagma(){let e={altin:0,elektrik:0,petrol:0};for(let t of this.binalar)for(let n of["altin","elektrik","petrol"])e[n]+=t.alinan[n];return e}adim(){if(this.olaylar=[],this.bitti)return this.olaylar;this.tik++,this.t=this.tik*Kn;for(let e of this.askerler)e.olu||this.askerAdim(e);for(let e of this.binalar)e.yikildi||(e.sav&&!e.tuzak?this.savunmaAdim(e):e.tuzak&&this.tuzakAdim(e));for(let e=this.gecikme.length-1;e>=0;e--){let t=this.gecikme[e];t.kalan-=Kn,!(t.kalan>0)&&(this.gecikme.splice(e,1),this.alanHasar(t.x,t.z,t.r,t.hasar,t.hedef,t.tek),this.olaylar.push({tur:"patlama",x:t.x,z:t.z,r:t.r,renk:t.renk}))}return(this.t>=ys||this.yuzde>=100)&&(this.bitti=!0),this.olaylar}hepsiOlduMu(){return this.askerler.length>0&&this.askerler.every(e=>e.olu)}hedefSec(e){let t=ot[e.id],n=s=>!s.yikildi&&!s.tuzak&&s.tur!=="duvar",r=[];if(t.hedef==="savunma"&&r.push(s=>!!s.sav),t.hedef==="kaynak"&&r.push(s=>s.tur==="kaynak"||s.tur==="depo"),t.hedef==="hava_savunma"&&r.push(s=>s.id==="hava_savar",s=>!!s.sav),t.hedef==="duvar"){let s=this.enYakin(e,a=>a.tur==="duvar"&&!a.yikildi);if(s)return s}for(let s of r){let a=this.enYakin(e,o=>n(o)&&s(o));if(a)return a}return this.enYakin(e,n)}enYakin(e,t){let n=null,r=1/0;for(let s of this.binalar)if(t(s)){let a=Wr(e.x,e.z,s);a<r&&(r=a,n=s)}return n}askerAdim(e){let t=ot[e.id];if(e.bekleme>0&&(e.bekleme-=Kn),e.yavas>0&&(e.yavas-=Kn),e.id==="sifaci"){this.sifaciAdim(e);return}let n=e.hedef!==null?this.binalar[e.hedef]:null;if(!n||n.yikildi){let h=this.hedefSec(e);if(e.hedef=h?this.binalar.indexOf(h):null,n=h,e.yol=[],!n){e.saldiriyor=!1;return}e.ucar||(e.yol=this.yolBul(e,n))}else!e.ucar&&e.yolSurum!==this.yolSurum&&!e.saldiriyor&&(e.yol=this.yolBul(e,n));if(Wr(e.x,e.z,n)<=e.menzil){e.saldiriyor=!0,this.saldir(e,n,t.alan);return}e.saldiriyor=!1;let s=e.hiz*(e.yavas>0?.5:1)*Kn,a=n.cx,o=n.cz;if(!e.ucar&&e.yol.length){let h=e.yol[0];a=h%pe+.5,o=Math.floor(h/pe)+.5;let d=this.izgara[h],f=d>=0?this.binalar[d]:null;if(f&&!f.yikildi&&f!==n){if(Wr(e.x,e.z,f)<=Math.max(e.menzil,.6)){e.saldiriyor=!0,this.saldir(e,f,t.alan);return}}else if(Math.hypot(a-e.x,o-e.z)<.35){e.yol.shift();return}}let l=a-e.x,c=o-e.z,u=Math.hypot(l,c)||1;e.x+=l/u*Math.min(s,u),e.z+=c/u*Math.min(s,u),e.yon=Math.atan2(l,c)}saldir(e,t,n){if(e.yon=Math.atan2(t.cx-e.x,t.cz-e.z),e.bekleme>0)return;let r=ot[e.id];e.bekleme=r.vurusSn;let s=e.hasar;if(e.id==="kosucu"&&(t.tur==="kaynak"||t.tur==="depo")&&(s*=2),e.id==="kaya_kurdu"&&this.askerler.filter(a=>!a.olu&&a.id==="kaya_kurdu"&&Math.hypot(a.x-e.x,a.z-e.z)<3).length>=3&&(s*=1.2),e.id==="kazmaci"){for(let a of this.binalar)!a.yikildi&&!a.tuzak&&Wr(e.x,e.z,a)<=n&&this.binaHasar(a,a.tur==="duvar"?s*30:s);this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:n,renk:"#ffb040"}),this.askerOl(e);return}if(e.menzil>1.2?this.olaylar.push({tur:"atis",kaynak:-e.no,hx:t.cx,hz:t.cz,renk:e.ucar?"#9fe3ff":"#ffe08a",sure:.25,yay:e.id==="mancinikci"}):this.olaylar.push({tur:"vurus",no:e.no,uid:t.uid}),n>0)for(let a of this.binalar)!a.yikildi&&!a.tuzak&&Math.hypot(a.cx-t.cx,a.cz-t.cz)<=n+a.boyut/2&&this.binaHasar(a,s);else this.binaHasar(t,s);if(e.id==="derin_dev"&&(e.dalga-=r.vurusSn,e.dalga<=0)){e.dalga=10,this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:3,renk:"#3fb6ff"});for(let a of this.binalar)!a.yikildi&&!a.tuzak&&Wr(e.x,e.z,a)<=3&&this.binaHasar(a,s*2)}}sifaciAdim(e){let t=null,n=1/0;for(let s of this.askerler)if(!s.olu&&!s.ucar&&s!==e){let a=Math.hypot(s.x-e.x,s.z-e.z)+(s.can<s.maxCan?0:6);a<n&&(n=a,t=s)}if(!t)return;let r=Math.hypot(t.x-e.x,t.z-e.z);if(r>2){let s=e.hiz*Kn;e.x+=(t.x-e.x)/r*s,e.z+=(t.z-e.z)/r*s,e.yon=Math.atan2(t.x-e.x,t.z-e.z)}if(e.bekleme<=0){e.bekleme=1;let s=35*1.08**(e.sv-1);for(let a of this.askerler)!a.olu&&!a.ucar&&Math.hypot(a.x-e.x,a.z-e.z)<=2.5&&(a.can=Math.min(a.maxCan,a.can+s));this.olaylar.push({tur:"sifa",x:e.x,z:e.z})}}askerHasar(e,t){e.olu||(e.id==="muhafiz"&&this.t-e.dogum<3&&(t*=.7),e.can-=t,e.can<=0&&this.askerOl(e))}askerOl(e){if(!e.olu&&(e.olu=!0,e.can=0,this.olaylar.push({tur:"olum",no:e.no}),e.id==="volt_golem")){this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:4,renk:"#6fe8ff"});for(let t of this.binalar)t.sav&&!t.yikildi&&Wr(e.x,e.z,t)<=4&&(t.sersem=4)}}binaHasar(e,t){if(e.yikildi)return;let n=e.can;e.can=Math.max(0,e.can-t);let r=(n-e.can)/e.maxCan;for(let s of["altin","elektrik","petrol"]){if(!e.yagma[s])continue;let a=e.can<=0?e.yagma[s]-e.alinan[s]:Math.floor(e.yagma[s]*r);e.alinan[s]=Math.min(e.yagma[s],e.alinan[s]+a)}if(e.can<=0){e.yikildi=!0,this.olaylar.push({tur:"yikildi",uid:e.uid});let s=this.binalar.indexOf(e);for(let a=0;a<e.boyut;a++)for(let o=0;o<e.boyut;o++){let l=(e.z+o)*pe+e.x+a;this.izgara[l]===s&&(this.izgara[l]=-1)}this.yolSurum++}}uygunMu(e,t){if(t.olu)return!1;let n=e.sav;if(n.hedef==="yer"&&t.ucar||n.hedef==="hava"&&!t.ucar)return!1;let r=Math.hypot(t.x-e.cx,t.z-e.cz)-e.boyut/2+.5;return r<=n.menzil&&r>=n.minMenzil}savunmaAdim(e){if(e.sersem>0){e.sersem-=Kn;return}e.bekleme>0&&(e.bekleme-=Kn);let t=e.hedef!==null?this.askerler.find(r=>r.no===e.hedef)??null:null;if(!t||!this.uygunMu(e,t)){t=null;let r=1/0;for(let s of this.askerler)if(this.uygunMu(e,s)){let a=Math.hypot(s.x-e.cx,s.z-e.cz);a<r&&(r=a,t=s)}e.hedef=t?t.no:null}if(!t||e.bekleme>0)return;let n=e.sav;switch(e.bekleme=n.vurusSn,e.id){case"havan":case"dev_mancinik":{let s=.8+Math.hypot(t.x-e.cx,t.z-e.cz)*.08;this.gecikme.push({kalan:s,x:t.x,z:t.z,r:n.alan,hasar:n.hasar,hedef:n.hedef,renk:e.id==="havan"?"#ff9a3c":"#ff5a2a"}),this.olaylar.push({tur:"atis",kaynak:e.uid,hx:t.x,hz:t.z,renk:"#333",sure:s,yay:!0});break}case"simsek_kulesi":{let r=[t],s=t;for(;r.length<4;){let a=null,o=2.5;for(let l of this.askerler)if(!l.olu&&!r.includes(l)){let c=Math.hypot(l.x-s.x,l.z-s.z);c<o&&(o=c,a=l)}if(!a)break;r.push(a),s=a}r.forEach((a,o)=>this.askerHasar(a,n.hasar*.7**o)),this.olaylar.push({tur:"zincir",noktalar:[[e.cx,e.cz],...r.map(a=>[a.x,a.z])]});break}case"alev_kulesi":{for(let r of this.askerler)!r.olu&&!r.ucar&&Math.hypot(r.x-t.x,r.z-t.z)<=n.alan&&this.askerHasar(r,n.hasar);this.olaylar.push({tur:"alev",kaynak:e.uid,hx:t.x,hz:t.z});break}default:{this.olaylar.push({tur:"atis",kaynak:e.uid,hx:t.x,hz:t.z,renk:e.id==="hava_savar"?"#ff4040":e.id==="agir_top"?"#222":"#ffd36a",sure:.18});let r=t.no;this.gecikme.push({kalan:.18,x:t.x,z:t.z,r:0,hasar:n.hasar,hedef:n.hedef,renk:"yok",tek:r})}}}alanHasar(e,t,n,r,s,a){if(a!==void 0){let o=this.askerler.find(l=>l.no===a);o&&this.askerHasar(o,r);return}for(let o of this.askerler)o.olu||s==="yer"&&o.ucar||s==="hava"&&!o.ucar||Math.hypot(o.x-e,o.z-t)<=n&&this.askerHasar(o,r)}tuzakAdim(e){let t=du(e.id,e.sv);if(e.tetik>=0){if(e.tetik-=Kn,e.tetik>0)return;if(e.yikildi=!0,e.acik=!0,this.olaylar.push({tur:"tuzak",uid:e.uid}),e.id==="yay_tuzagi"){let n=0;for(let r of this.askerler)!r.olu&&!r.ucar&&Math.hypot(r.x-e.cx,r.z-e.cz)<=1&&n+ot[r.id].kapasite<=10&&(n+=ot[r.id].kapasite,this.askerOl(r))}else if(e.id==="elektrik_agi"){for(let n of this.askerler)!n.olu&&Math.hypot(n.x-e.cx,n.z-e.cz)<=t.alan&&(n.yavas=8);this.olaylar.push({tur:"patlama",x:e.cx,z:e.cz,r:t.alan,renk:"#6fe8ff"})}else this.alanHasar(e.cx,e.cz,t.alan,t.hasar,t.hedef),this.olaylar.push({tur:"patlama",x:e.cx,z:e.cz,r:t.alan,renk:e.id==="hava_mayini"?"#ff6ad5":"#ffb040"});return}for(let n of this.askerler)if(!(n.olu||t.hedef==="yer"&&n.ucar||t.hedef==="hava"&&!n.ucar)&&Math.hypot(n.x-e.cx,n.z-e.cz)<=t.menzil){e.tetik=e.id==="mayin"?.5:.1;return}}yolBul(e,t){e.yolSurum=this.yolSurum;let n=Math.min(pe-1,Math.max(0,Math.floor(e.z)))*pe+Math.min(pe-1,Math.max(0,Math.floor(e.x))),r=this.binalar.indexOf(t),s=y=>Wr(y%pe+.5,Math.floor(y/pe)+.5,t)<=Math.max(e.menzil,.5)&&(this.izgara[y]<0||this.izgara[y]===r||this.binalar[this.izgara[y]].yikildi),a=new Float32Array(pe*pe).fill(1/0),o=new Int32Array(pe*pe).fill(-1),l=new Uint8Array(pe*pe),c=[n];a[n]=0;let u=y=>Math.max(0,Wr(y%pe+.5,Math.floor(y/pe)+.5,t)-e.menzil),h=new Float32Array(pe*pe).fill(1/0);h[n]=u(n);let d=-1,f=0;for(;c.length&&f++<4e3;){let y=0;for(let A=1;A<c.length;A++)h[c[A]]<h[c[y]]&&(y=A);let m=c.splice(y,1)[0];if(l[m])continue;if(l[m]=1,s(m)){d=m;break}let g=m%pe,v=Math.floor(m/pe);for(let[A,b,T]of gE){let M=g+A,p=v+b;if(M<0||p<0||M>=pe||p>=pe)continue;let x=p*pe+M;if(l[x])continue;let C=this.izgara[x],w=T;if(C>=0&&C!==r&&!this.binalar[C].yikildi){let O=this.binalar[C];if(w+=O.tur==="duvar"?6+O.can/400:25,A&&b)continue}let L=a[m]+w;L<a[x]&&(a[x]=L,o[x]=m,h[x]=L+u(x),c.push(x))}}if(d<0)return[];let _=[];for(let y=d;y!==n&&y>=0;y=o[y])_.push(y);return _.reverse()}},gE=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],_E=new Set(["gozcu_kulesi","agir_top","havan","hava_savar","simsek_kulesi","alev_kulesi","dev_mancinik","mayin","yay_tuzagi","hava_mayini","elektrik_agi"]);function Wr(i,e,t){let n=Math.max(t.x-i,0,i-(t.x+t.boyut)),r=Math.max(t.z-e,0,e-(t.z+t.boyut));return Math.hypot(n,r)}var yE=72*36e5,Nf=6*36e5;function xE(i){return i>=90?16:i>=40?12:0}function Ig(i){let e=i*2654435761+977>>>0||1,t=()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296);return t(),t(),t}var kg=["DemirKral","GeceKurdu","F\u0131rt\u0131naBey","K\u0131z\u0131lKartal","\xC7elikYumruk","DalgaK\u0131ran","Y\u0131ld\u0131zAvc\u0131","KayaBa\u015F\u0131","\u015Eim\u015FekHan","G\xF6lgeUstas\u0131","Alt\u0131nPen\xE7e","VolkanEr","MaviTayfun","KurtReis"];function vE(i){return i.yapilar.filter(e=>e.sv>0&&!e.id.startsWith("engel_")).map(e=>({uid:e.uid,id:e.id,x:e.x,z:e.z,sv:e.sv}))}function ME(i,e,t){let n=Ig(e),r=Math.max(1,Math.min(20,i.ev+(i.ev<=2?0:n()<.3?1:n()<.5?-1:0))),s=kg[Math.floor(n()*kg.length)]+(10+Math.floor(n()*89)),a=Math.max(0,i.kupa+Math.round((n()-.5)*160)),o=Un.filter(T=>T.acilis<=r&&!T.ucar||T.acilis<=r&&n()<.4),l=r<=2?12+6*r:20+12*(r-1),c={},u=Math.max(1,Math.min(15,Math.round(r*.7))),h=0;for(;l>0&&h++<200;){let T=o[Math.floor(n()*Math.min(o.length,3+Math.floor(r/2)))]??o[0];if(T.kapasite>l){if(T.kapasite===1)break;continue}c[T.id]=(c[T.id]??0)+1,l-=T.kapasite}let d=vE(i),f={...i.kaynak},_=new Ma(d,f),y=()=>{for(let T=0;T<60;T++){let M=n(),p=Math.floor(n()*4),x=1+M*(pe-2),[C,w]=p===0?[x,1]:p===1?[x,pe-2]:p===2?[1,x]:[pe-2,x];if(_.birakilabilir(C,w))return[C,w]}return[1,1]},m=Array.from({length:1+Math.floor(n()*3)},y),g=[],v=0;for(let[T,M]of Object.entries(c).sort((p,x)=>Un.findIndex(C=>C.id===p[0])-Un.findIndex(C=>C.id===x[0]))){for(let p=0;p<M;p++){let[x,C]=m[(p+g.length)%m.length];g.push({id:T,tik:v,x:x+(n()-.5)*1.5,z:C+(n()-.5)*1.5}),v+=2+Math.floor(n()*3)}v+=15}let A=0;for(;!_.bitti;){for(;A<g.length&&g[A].tik<=_.tik;){let T=g[A++];_.birak(T.id,u,Math.max(.2,Math.min(pe-.2,T.x)),Math.max(.2,Math.min(pe-.2,T.z)))}if(_.adim(),A>=g.length&&_.hepsiOlduMu())break}let b=mu(a,i.kupa,_.yildiz);return{ad:s,ev:r,kupa:a,yapilar:d,kaynak:f,birakmalar:_.birakmalar,yildiz:_.yildiz,yuzde:_.yuzde,yagma:{..._.yagma},zaman:t,kupaFark:b.savunan,ordu:c}}function Df(i,e){if(i.savunmalar??(i.savunmalar=[]),i.sonGorulme===void 0)return i.sonGorulme=e,i.kalkan??(i.kalkan=e+yE),[];let t=[],n=i.sonGorulme;for(;e-n>=Nf&&t.length<3;){if(n+=Nf,(i.kalkan??0)>n)continue;let r=Ig(Math.floor(n/1e3));if(r()>.6)continue;let s=ME(i,Math.floor(n/1e3)^i.sonUid,n+Math.floor(r()*Nf*.5));for(let o of["altin","elektrik","petrol"])s.yagma[o]=Math.min(s.yagma[o],i.kaynak[o]),i.kaynak[o]-=s.yagma[o];i.kupa=Math.max(0,i.kupa+s.kupaFark);let a=xE(s.yuzde);a&&(i.kalkan=s.zaman+a*36e5),t.push(s)}return i.savunmalar=[...t.reverse(),...i.savunmalar].slice(0,10),i.sonGorulme=e,t}function Yo(i){i.ordu??(i.ordu={muhafiz:8,sapanci:6}),i.kuyruk??(i.kuyruk=[]),i.askerSv??(i.askerSv={}),i.kupa??(i.kupa=0),i.savaslar??(i.savaslar=0)}var Pu=(i,e)=>i.yapilar.filter(t=>t.id===e&&t.sv>0);function Iu(i){return Pu(i,"ordu_kampi").reduce((e,t)=>e+hu(t.sv),0)}var qo=(i,e)=>i.askerSv[e]??1;function Lu(i,e=!0){let t=0;for(let[n,r]of Object.entries(i.ordu))t+=(ot[n]?.kapasite??0)*r;if(e)for(let n of i.kuyruk)t+=ot[n.id]?.kapasite??0;return t}function Ko(i,e){if(e.acilis>i.ev)return`Ev ${e.acilis}'te a\xE7\u0131l\u0131r`;let t=Pu(i,e.fabrika);if(!t.length)return`${Xe[e.fabrika].ad} gerekli`;if(e.fabrika==="elektro_fabrika"){let n=Un.filter(s=>s.fabrika==="elektro_fabrika").indexOf(e)+1;if(Math.max(...t.map(s=>s.sv))<n)return`${Xe[e.fabrika].ad} seviye ${n} gerekli`}return null}function Nu(i,e){return B0(ot[e],qo(i,e))}function Pg(i,e,t){let n=ot[e];if(!n)return"Bilinmeyen asker.";let r=Ko(i,n);if(r)return r;if(Lu(i)+n.kapasite>Iu(i))return Iu(i)?"Ordu kamplar\u0131 dolu.":"\xD6nce bir Ordu Kamp\u0131 kur.";let s=Nu(i,e);for(let u of["altin","elektrik","petrol"])if(i.kaynak[u]<s[u])return`Yeterli ${Bi[u]} yok.`;for(let u of["altin","elektrik","petrol"])i.kaynak[u]-=s[u];let a=i.kuyruk.length?i.kuyruk[i.kuyruk.length-1].bitis:t,l=Pu(i,n.fabrika).reduce((u,h)=>u+1+.05*(h.sv-1),0)||1,c=Math.max(1,Math.round(n.egitimSure/l));return i.kuyruk.push({id:e,bitis:Math.max(a,t)+c*1e3,sure:c}),null}function Lg(i,e,t){let n=i.kuyruk.map(o=>o.id).lastIndexOf(e);if(n<0)return!1;let[r]=i.kuyruk.splice(n,1),s=Nu(i,e);for(let o of["altin","elektrik","petrol"])i.kaynak[o]+=s[o];let a=n>0?i.kuyruk[n-1].bitis:t;for(let o=n;o<i.kuyruk.length;o++)i.kuyruk[o].bitis=Math.max(a,t)+i.kuyruk[o].sure*1e3,a=i.kuyruk[o].bitis;return!0}function Ng(i,e){let t=0;for(;i.kuyruk.length&&i.kuyruk[0].bitis<=e;){let n=i.kuyruk.shift();i.ordu[n.id]=(i.ordu[n.id]??0)+1,t++}if(i.kuyruk.length&&i.kuyruk[0].bitis-i.kuyruk[0].sure*1e3>e){let n=e;for(let r of i.kuyruk)r.bitis=n+r.sure*1e3,n=r.bitis}return t}function Uf(i,e){return i.kuyruk.length?Math.max(0,Math.ceil((i.kuyruk[i.kuyruk.length-1].bitis-e)/1e3)):0}function Dg(i,e,t){if(!i.kuyruk.length)return"E\u011Fitimde asker yok.";if((i.kristal??0)<t)return`Yeterli Kristal yok (${t} gerekli).`;i.kristal=(i.kristal??0)-t;for(let n of i.kuyruk)n.bitis=e;return null}function Ug(i,e,t){return i.arastirma?(i.kristal??0)<t?`Yeterli Kristal yok (${t} gerekli).`:(i.kristal=(i.kristal??0)-t,i.arastirma.bitis=e,null):"Ara\u015Ft\u0131rma yok."}var Of=(i,e)=>Bd(ot[e])[i.ev-1]||0;function Ff(i){return Pu(i,"arge_merkezi").length>0}function zf(i,e){let t=ot[e];if(!t)return"Bilinmeyen asker.";if(!Ff(i))return"\xD6nce Ar-Ge Merkezi kur (Ev 3).";if(i.arastirma)return`Ar-Ge me\u015Fgul: ${ot[i.arastirma.id].ad} geli\u015Ftiriliyor.`;if(Ko(i,t))return"\xD6nce bu askeri a\xE7.";let n=qo(i,e);return n>=Of(i,e)?n>=15?"En y\xFCksek seviyede.":`Seviye ${n+1} i\xE7in Ev'i y\xFCkselt.`:null}function Og(i,e,t){let n=zf(i,e);if(n)return n;let r=qo(i,e)+1,s=No(ot[e],r);for(let o of["altin","elektrik","petrol"])if(i.kaynak[o]<s[o])return`Yeterli ${Bi[o]} yok.`;for(let o of["altin","elektrik","petrol"])i.kaynak[o]-=s[o];let a=uu(ot[e],r);return i.arastirma={id:e,hedef:r,bitis:t+a*1e3,sure:a},null}function Fg(i,e){let t=i.arastirma;return!t||t.bitis>e?null:(i.askerSv[t.id]=t.hedef,i.arastirma=null,t.id)}function bE(i){let e=i>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}var zg=["Demir","Kartal","F\u0131rt\u0131na","K\u0131z\u0131l","Y\u0131ld\u0131z","G\xF6lge","Alt\u0131n","\u015Eim\u015Fek","Kaya","Dalga","Kurt","Volkan","Mavi","Gece","\xC7elik"],Bg=["Kale","K\xF6y\xFC","Obas\u0131","Yurdu","Liman\u0131","Vadisi","Tepesi","Oca\u011F\u0131","Burcu","Diyar\u0131"];function Bf(i,e,t){let n=bE(i),r=n(),s=Math.max(1,Math.min(20,e+(e<=2?r<.5?0:-1:r<.25?1:r<.6?0:-1))),a=`${zg[Math.floor(n()*zg.length)]} ${Bg[Math.floor(n()*Bg.length)]}`,o=new Uint8Array(pe*pe),l=[],c=1,u=(I,z,B,ee)=>{for(let W=-ee;W<B+ee;W++)for(let q=-ee;q<B+ee;q++){let j=I+W,ge=z+q;if(j<0||ge<0||j>=pe||ge>=pe){if(W>=0&&q>=0&&W<B&&q<B)return!1;continue}if(o[ge*pe+j])return!1}return I>=1&&z>=1&&I+B<=pe-1&&z+B<=pe-1},h=(I,z,B,ee)=>{let W=Xe[I].boyut;for(let q=0;q<W;q++)for(let j=0;j<W;j++)o[(B+j)*pe+z+q]=1;l.push({uid:c++,id:I,x:z,z:B,sv:ee})},d=I=>{let z=Xe[I].tavan[s-1]??1;return Math.max(1,z-Math.floor(n()*Math.min(3,z)))},f=pe/2,_=(I,z,B,ee=1)=>{let W=Xe[I].boyut;for(let q=0;q<300;q++){let j=n()*Math.PI*2,ge=z+n()*(B-z),Ue=Math.round(f+Math.cos(j)*ge-W/2),K=Math.round(f+Math.sin(j)*ge-W/2);if(u(Ue,K,W,ee))return h(I,Ue,K,d(I)),!0}for(let q=0;q<300;q++){let j=1+Math.floor(n()*(pe-W-2)),ge=1+Math.floor(n()*(pe-W-2));if(u(j,ge,W,0))return h(I,j,ge,d(I)),!0}return!1},y=I=>Xe[I].sayi[s-1]??0;h("ev",f-2,f-2,s);let m=Yn.filter(I=>I.tur==="savunma");for(let I of m)for(let z=0;z<y(I.id);z++)_(I.id,3.5,6.5+s*.25);for(let I of Yn.filter(z=>z.tur==="depo"))for(let z=0;z<y(I.id);z++)_(I.id,3,6+s*.2);let g=l.map(I=>({x0:I.x,z0:I.z,x1:I.x+Xe[I.id].boyut,z1:I.z+Xe[I.id].boyut})),v=Math.max(1,Math.min(...g.map(I=>I.x0))-1),A=Math.max(1,Math.min(...g.map(I=>I.z0))-1),b=Math.min(pe-2,Math.max(...g.map(I=>I.x1))),T=Math.min(pe-2,Math.max(...g.map(I=>I.z1))),M=y("duvar"),p=d("duvar"),x=[];for(let I=v;I<=b;I++)x.push([I,A]);for(let I=A+1;I<=T;I++)x.push([b,I]);for(let I=b-1;I>=v;I--)x.push([I,T]);for(let I=T-1;I>A;I--)x.push([v,I]);let C=Math.floor(n()*x.length);for(let I=0;I<x.length&&M>0;I++){let[z,B]=x[(C+I)%x.length];u(z,B,1,0)&&(h("duvar",z,B,p),M--)}if(!y("duvar")){let I=y("cit");for(let z=0;z<x.length&&I>0;z+=2){let[B,ee]=x[z];u(B,ee,1,0)&&(h("cit",B,ee,d("cit")),I--)}}for(let I of Yn.filter(z=>z.tur==="tuzak"))for(let z=0;z<y(I.id);z++)_(I.id,2.5,8,0);for(let I of Yn.filter(z=>z.tur==="kaynak"||z.tur==="asker"||z.tur==="sosyal"))for(let z=0;z<y(I.id);z++)_(I.id,9+s*.2,17);for(let I=0;I<2+Math.floor(n()*2);I++)_("isci_kulubesi",12,17);for(let I=0;I<4;I++)_("palmiye",10,18,0);let w=Br(Math.max(1,s-1)),L=.5+n()*1.3,O=.5+n()*1.3,N={altin:Math.round(w*.9*L),elektrik:Math.round(w*.7*O),petrol:s>=6?Math.round(w*.03*(.5+n())):0},k=Math.max(0,t+Math.floor(n()*120)-50);return{tohum:i,ad:a,ev:s,kupa:k,yapilar:l,kaynak:N}}var Wg="ada_strateji_tekrar",ht=i=>document.getElementById(i),lt,Ta=!1,Nt=!1,Xg=null,et=null,di=null,vr=null,At="inceleme",Xr=0,$o=0,An=null,hi={},Ea={},Zo=[],ba=0,Sa=1,Yr=new Map,bs=new Map,Jo=[],jo=null,Du=0,Ss=()=>Ta;function Yg(i){lt=i,AE()}var SE=new as({color:1710618,depthTest:!1,transparent:!0,opacity:.75});function qg(i,e,t){let n=new Be;n.position.y=t,n.visible=!1;let r=new Qs(SE);r.scale.set(i+.06,.12,1),r.renderOrder=10;let s=new Qs(new as({color:e,depthTest:!1}));return s.center.set(0,.5),s.position.x=-i/2,s.scale.set(i,.08,1),s.renderOrder=11,n.add(r,s),{kap:n,on:s,set:a=>{n.visible=a<.999&&a>0,s.scale.x=i*Math.max(0,a),s.material.color.setHex(a>.5?e:a>.25?15909424:15218255)}}}function Kg(){let i=lt.D();if(!Object.values(i.ordu).some(t=>t>0)){lt.bildir("\xD6nce asker e\u011Fit: Elektro Fabrika'ya dokun \u2192 \u{1FA96} Asker E\u011Fit");return}let e=pu(i.ev);if(i.kaynak.altin<e){lt.bildir(`Rakip aramak i\xE7in ${lt.sayiF(e)} Alt\u0131n gerekli`);return}i.kaynak.altin-=e,(i.kalkan??0)>Date.now()&&(i.kalkan=0,lt.bildir("\u{1F6E1}\uFE0F Sald\u0131rd\u0131\u011F\u0131n i\xE7in kalkan\u0131n kalkt\u0131")),lt.kaydet(),lt.arayuzGuncelle(),Nt=!1,Ta=!0,hi={...i.ordu},Ea={},ht("saldiri").hidden=!1,document.body.classList.add("savasta"),Vf(Bf((Date.now()^Math.random()*1e9)>>>0,i.ev,i.kupa))}function Vf(i){Xg=i,EE(),et=new Ma(i.yapilar,i.kaynak),globalThis.__sim=et,At="inceleme",Xr=V0,$o=0,lt.evGrup.visible=!1,TE(i.yapilar),lt.odakla(pe/2,pe/2,25),ht("s-ad").textContent=`${i.ad} \xB7 Ev ${i.ev} \xB7 \u{1F3C6} ${i.kupa}`;let e=t=>t>=1e6?`\u2248 ${(t/1e6).toFixed(1)} milyon`:t>=1e3?`\u2248 ${Math.round(t/1e3)} bin`:`\u2248 ${Math.round(t/10)*10}`;ht("s-yagma").innerHTML=["altin","elektrik","petrol"].filter(t=>et.havuz[t]>0).map(t=>`<span class="m-${t}">${e(et.havuz[t])}</span>`).join(" "),ht("s-sonraki").innerHTML=`Sonraki \u25B6<small><span class="m-altin">${lt.sayiF(pu(lt.D().ev))}</span></small>`,ht("s-sonraki").hidden=Nt,ht("s-bitir").textContent=Nt?"Tekrar\u0131 kapat":"Eve d\xF6n",Uu(),Ou()}function EE(){di&&lt.sahne.remove(di),vr&&lt.sahne.remove(vr),di=new Be,vr=new Be,lt.sahne.add(di,vr),Yr.clear(),bs.clear(),Jo.length=0}function TE(i){let e=new Set(i.filter(r=>r.id==="duvar").map(r=>`${r.x},${r.z}`));for(let r of et.binalar){let s=Xe[r.id],a=new Be;a.position.set(r.cx-pe/2,0,r.cz-pe/2);let o;r.id==="duvar"?o=zo(r.sv,e.has(`${r.x+1},${r.z}`),e.has(`${r.x},${r.z+1}`)):o=xa(r.id,r.sv,s.boyut,s.tur),a.add(o.grup),a.visible=!r.tuzak;let l=qg(Math.min(1.6,s.boyut*.5),5233754,new Vt().setFromObject(o.grup).max.y+.35);r.tur!=="duvar"&&a.add(l.kap),di.add(a),Yr.set(r.uid,{grup:a,tarete:o.grup.getObjectByName("tarete")??null,anim:o.anim,bar:l,sb:r})}for(let r of i)if(Xe[r.id]?.tur==="dekor"){let s=Xe[r.id],a=xa(r.id,1,s.boyut,s.tur);a.grup.position.set(r.x+s.boyut/2-pe/2,0,r.z+s.boyut/2-pe/2),di.add(a.grup)}let t=[];for(let r=0;r<pe;r++)for(let s=0;s<pe;s++)if(!et.birakilabilir(r+.5,s+.5)){let a=r-pe/2,o=s-pe/2;t.push(a,0,o,a,0,o+1,a+1,0,o,a+1,0,o,a,0,o+1,a+1,0,o+1)}let n=new _t;n.setAttribute("position",new rt(t,3)),jo=new ke(n,new en({color:16722474,transparent:!0,opacity:0,depthWrite:!1})),jo.position.y=.025,di.add(jo)}function AE(){ht("s-bitir").addEventListener("click",()=>{At==="savas"&&!Nt?Jg():Vg()}),ht("s-sonraki").addEventListener("click",()=>{if(At!=="inceleme"||Nt)return;let i=lt.D(),e=pu(i.ev);if(i.kaynak.altin<e){lt.bildir(`Yeterli Alt\u0131n yok (${lt.sayiF(e)})`);return}i.kaynak.altin-=e,lt.kaydet(),lt.arayuzGuncelle(),Vf(Bf((Date.now()^Math.random()*1e9)>>>0,i.ev,i.kupa))}),ht("s-sonuc-don").addEventListener("click",Vg),ht("s-sonuc-izle").addEventListener("click",()=>{let i=Fu();i.length&&Xf(i[0])}),ht("s-hiz").addEventListener("click",()=>{Sa=Sa===1?2:Sa===2?4:1,ht("s-hiz").textContent=`${Sa}\xD7`})}function Uu(){let i=ht("s-askerler");if(i.innerHTML="",Nt){i.innerHTML='<div class="s-tekrar-yazi">\u25B6 Sava\u015F tekrar\u0131</div>';return}let e=Object.keys(hi).filter(t=>hi[t]>0||Ea[t]);(!An||!hi[An])&&(An=e.find(t=>hi[t]>0)??null);for(let t of e){let n=document.createElement("button");n.className="s-asker"+(t===An?" sec":"")+(hi[t]?"":" bos"),n.innerHTML=`<img src="ikon/asker_${t}.webp" alt=""><b>\xD7${hi[t]}</b><span>${ot[t].ad}</span>`,n.onclick=()=>{hi[t]&&(An=t,Uu())},i.appendChild(n)}}function Ou(){if(!et)return;let i=Math.max(0,Math.ceil(Xr));ht("s-sure").textContent=`${At==="inceleme"?"Sald\u0131r\u0131 ba\u015Fl\u0131yor":"Kalan"} ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,ht("s-yuzde").textContent=`%${et.yuzde}`,ht("s-yildiz").innerHTML=[0,1,2].map(t=>`<i class="${t<et.yildiz?"dolu":""}">\u2605</i>`).join("");let e=et.yagma;ht("s-kazanc").innerHTML=["altin","elektrik","petrol"].filter(t=>et.havuz[t]>0).map(t=>`<span class="m-${t}">${lt.sayiF(e[t])}</span>`).join(" "),ht("s-inceleme").hidden=At!=="inceleme",ht("s-sonraki").hidden=At!=="inceleme"||Nt,ht("s-bitir").textContent=Nt?"Tekrar\u0131 kapat":At==="savas"?"Sava\u015F\u0131 bitir":"Eve d\xF6n",ht("s-hiz").hidden=!Nt}function Wf(i,e){if(!et||Nt||At==="bitti"||!An||!hi[An])return;if(!et.birakilabilir(i,e)){Du=1.6,lt.bildir("Buraya asker b\u0131rak\u0131lamaz \u2014 k\u0131rm\u0131z\u0131 alan\u0131n d\u0131\u015F\u0131na b\u0131rak");return}let t=et.birak(An,lt.D().askerSv[An]??1,i,e);t&&(hi[An]--,Ea[An]=(Ea[An]??0)+1,At==="inceleme"&&(At="savas",Xr=ys-et.t),$g(t),Uu(),hi[An]||(An=null,Uu()))}function $g(i){let e=Mu(i.id),t=new Be;t.add(e.grup);let n=qg(.5,5222655,i.ucar?2.4:.95);t.add(n.kap),t.position.set(i.x-pe/2,i.ucar?1.5:0,i.z-pe/2),di.add(t),bs.set(i.no,{grup:t,kol:e.kol,anim:e.anim,bar:n,onceX:i.x,onceZ:i.z,ucar:i.ucar}),Ei(Gf(16777215,.2,.7),.35,(r,s)=>{s.scale.setScalar(.3+r*1.2),s.material.opacity=.6*(1-r)},i.x,i.z,.05)}function Zg(i,e){if(!Ta||!et)return;if(jo&&(Du=Math.max(0,Du-e),jo.material.opacity=(An&&At!=="bitti"&&!Nt?.14:0)+Math.min(.35,Du*.3)),At==="inceleme"&&(Xr-=e,Xr<=0&&!Nt&&(At="savas",Xr=ys)),At==="savas"||Nt&&At!=="bitti")for($o+=Math.min(.5,e)*(Nt?Sa:1);$o>=Kn&&At!=="bitti";){if($o-=Kn,Nt){for(;ba<Zo.length&&Zo[ba].tik<=et.tik;){let r=Zo[ba++],s=et.birak(r.id,r.sv,r.x,r.z);s&&$g(s)}At==="inceleme"&&ba>0&&(At="savas")}if(At!=="savas"&&!Nt)break;for(let r of et.askerler){let s=bs.get(r.no);s&&(s.onceX=r.x,s.onceZ=r.z)}for(let r of et.adim())wE(r);Xr=ys-et.t;let n=Nt?ba>=Zo.length:!Object.values(hi).some(r=>r>0);if(et.bitti||n&&et.hepsiOlduMu()){Jg();break}}let t=Math.min(1,$o/Kn);for(let n of et.askerler){let r=bs.get(n.no);if(!r)continue;let s=r.onceX+(n.x-r.onceX)*t,a=r.onceZ+(n.z-r.onceZ)*t;r.grup.position.set(s-pe/2,r.ucar?1.5+Math.sin(i*3+n.no)*.08:n.saldiriyor?0:Math.abs(Math.sin(i*11+n.no))*.06,a-pe/2);let l=n.yon-r.grup.rotation.y;l=Math.atan2(Math.sin(l),Math.cos(l)),r.grup.rotation.y+=l*Math.min(1,e*10),r.kol&&(r.kol.rotation.x=n.saldiriyor?-Math.abs(Math.sin(i*7+n.no))*1.3:Math.sin(i*9+n.no)*.35);for(let c of r.anim)c(i);r.bar.set(n.can/n.maxCan)}for(let n of Yr.values())if(!n.sb.yikildi){if(n.bar.set(n.sb.can/n.sb.maxCan),n.tarete&&n.sb.hedef!==null){let r=et.askerler.find(s=>s.no===n.sb.hedef);if(r&&!r.olu){let a=Math.atan2(r.x-n.sb.cx,r.z-n.sb.cz)-n.tarete.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a)),n.tarete.rotation.y+=a*Math.min(1,e*8)}}else n.tarete&&At==="inceleme"&&(n.tarete.rotation.y=Math.sin(i*.35+n.sb.uid)*1.2);for(let r of n.anim)n.tarete||r(i)}for(let n=Jo.length-1;n>=0;n--){let r=Jo[n];r.yas+=e;let s=r.yas/r.omur;if(s>=1){vr.remove(r.obje),Jo.splice(n,1);continue}r.guncelle(s)}Ou()}var Hf=new ri(.1,8,6);function Hg(i){let e=Yr.get(i);return e?new U(e.sb.cx-pe/2,e.bar.kap.position.y-.4,e.sb.cz-pe/2):null}function Ei(i,e,t,n,r,s=0){n!==void 0&&r!==void 0&&i.position.set(n-pe/2,s,r-pe/2),vr.add(i);let a={obje:i,omur:e,yas:0,guncelle:o=>t(o,i)};Jo.push(a),t(0,i)}function Gf(i,e,t){let n=new ke(new oo(e,t,24),new en({color:i,transparent:!0,depthWrite:!1,side:Pn}));return n.rotation.x=-Math.PI/2,n}function wE(i){switch(i.tur){case"atis":{let e;if(i.kaynak<0){let a=bs.get(-i.kaynak);e=a?a.grup.position.clone().add(new U(0,.45,0)):null}else e=Hg(i.kaynak);if(!e)return;let t=new U(i.hx-pe/2,.35,i.hz-pe/2);(i.kaynak>0?et.askerler.find(a=>Math.abs(a.x-i.hx)<.01&&Math.abs(a.z-i.hz)<.01):void 0)?.ucar&&(t.y=1.6);let r=new ke(Hf,ut(new be(i.renk).getHex(),{isik:i.renk==="#222"||i.renk==="#333"?0:.8}));r.scale.setScalar(i.yay?1.6:i.renk==="#222"?1.3:.8);let s=i.yay?3+e.distanceTo(t)*.25:0;if(Ei(r,i.sure,a=>{r.position.lerpVectors(e,t,a),r.position.y+=Math.sin(a*Math.PI)*s}),i.kaynak>0&&Yr.get(i.kaynak)&&!i.yay){let o=e.clone();Ei(new ke(Hf,ut(16773808,{isik:2})),.08,(l,c)=>c.scale.setScalar(2.2*(1-l)),o.x+pe/2,o.z+pe/2,o.y)}break}case"patlama":{let e=new be(i.renk).getHex();Ei(Gf(e,.05,1),.45,(n,r)=>{r.scale.setScalar(Math.max(.3,i.r)*(.3+n)),r.material.opacity=.8*(1-n)},i.x,i.z,.06);let t=new ke(new ri(.5,10,8),new en({color:e,transparent:!0,depthWrite:!1}));Ei(t,.35,(n,r)=>{r.scale.setScalar(Math.max(.4,i.r)*(.4+n*.8)),r.material.opacity=.7*(1-n)},i.x,i.z,.3);break}case"zincir":{let e=i.noktalar.map(([r,s],a)=>new U(r-pe/2,a===0?2.5:.5,s-pe/2)),t=[];for(let r=0;r<e.length-1;r++)for(let s=0;s<=4;s++){let a=e[r].clone().lerp(e[r+1],s/4);s%4&&a.add(new U((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3)),t.push(a)}let n=new or(new _t().setFromPoints(t),new ar({color:10482687,transparent:!0}));Ei(n,.18,(r,s)=>{s.material.opacity=1-r});break}case"alev":{let e=Hg(i.kaynak);if(!e)return;let t=new U(i.hx-pe/2,.3,i.hz-pe/2),n=new ke(new ri(.22,8,6),new en({color:16742938,transparent:!0,depthWrite:!1}));Ei(n,.3,r=>{n.position.lerpVectors(e,t,r),n.scale.setScalar(.6+r*2),n.material.opacity=.85*(1-r),n.material.color.setHex(r<.5?16756778:16730650)});break}case"vurus":{let e=Yr.get(i.uid);if(!e)return;let t=et.askerler.find(r=>r.no===i.no);if(!t)return;let n=new U((t.x+e.sb.cx)/2,.4,(t.z+e.sb.cz)/2);Ei(new ke(Hf,ut(16773808,{isik:1.5})),.12,(r,s)=>s.scale.setScalar(1.4*(1-r)),n.x,n.z,.45),e.grup.position.y=.04,setTimeout(()=>{e.grup.position.y=0},60);break}case"yikildi":{let e=Yr.get(i.uid);if(!e)return;let t=Xe[e.sb.id];e.grup.clear(),e.sb.tur!=="duvar"?e.grup.add(Sf(t.boyut)):e.grup.add(Sf(.9));for(let n=0;n<6;n++){let r=new ke(new ri(.3,6,5),new Vn({color:10129280,transparent:!0})),s=(Math.random()-.5)*t.boyut,a=(Math.random()-.5)*t.boyut;Ei(r,.9,(o,l)=>{l.position.set(e.sb.cx-pe/2+s*(.5+o),.3+o*1.2,e.sb.cz-pe/2+a*(.5+o)),l.scale.setScalar(.6+o*1.6),l.material.opacity=.8*(1-o)})}break}case"olum":{let e=bs.get(i.no);if(!e)return;di.remove(e.grup),bs.delete(i.no);let t=e.grup.position,n=new ke(new ri(.25,8,6),new en({color:14540253,transparent:!0,depthWrite:!1}));Ei(n,.5,(r,s)=>{s.scale.setScalar(.5+r*1.5),s.material.opacity=.7*(1-r)},t.x+pe/2,t.z+pe/2,t.y+.3);break}case"tuzak":{let e=Yr.get(i.uid);if(!e)return;e.grup.visible=!0,setTimeout(()=>{e.grup.visible=!1},700);break}case"sifa":{Ei(Gf(8388512,2.2,2.5),.6,(e,t)=>{t.scale.setScalar(.4+e*.6),t.material.opacity=.6*(1-e)},i.x,i.z,.05);break}}}function Jg(){if(!et||At==="bitti")return;if(At="bitti",et.bitti=!0,Nt){Ou(),setTimeout(()=>{Nt&&Ta&&Gg(null)},800);return}let i=lt.D(),e=Xg,t=et.yagma,n={altin:0,elektrik:0,petrol:0};for(let l of["altin","elektrik","petrol"]){let c=Math.max(0,Ms(i,l)-i.kaynak[l]);n[l]=Math.min(t[l],c),i.kaynak[l]+=n[l]}for(let[l,c]of Object.entries(Ea))i.ordu[l]=Math.max(0,(i.ordu[l]??0)-c);let r=mu(i.kupa,e.kupa,et.yildiz),s=i.kupa;i.kupa=Math.max(0,i.kupa+r.saldiran);let a=i.kupa-s;i.savaslar++,i.yildizToplam=(i.yildizToplam??0)+et.yildiz,i.yagmaToplam=(i.yagmaToplam??0)+n.altin+n.elektrik+n.petrol*10,lt.kaydet(),lt.arayuzGuncelle();let o={ad:e.ad,ev:e.ev,yapilar:e.yapilar,kaynak:e.kaynak,birakmalar:et.birakmalar,yildiz:et.yildiz,yuzde:et.yuzde,yagma:n,zaman:Date.now(),kupa:a};try{localStorage.setItem(Wg,JSON.stringify([o,...Fu()].slice(0,5)))}catch{}setTimeout(()=>Gg({...o,tam:t}),700)}function Gg(i){let e=et;ht("s-sonuc").hidden=!1,ht("s-sonuc-baslik").textContent=Nt?"Tekrar bitti":e.yildiz>0?"Zafer!":"Yenilgi",ht("s-sonuc-yildiz").innerHTML=[0,1,2].map(n=>`<i class="${n<e.yildiz?"dolu":""}" style="animation-delay:${.25*n}s">\u2605</i>`).join("");let t=i?i.yagma:e.yagma;ht("s-sonuc-bilgi").innerHTML=`Y\u0131k\u0131m <b>%${e.yuzde}</b>${e.evYikildi?" \xB7 Ev y\u0131k\u0131ld\u0131!":""}<br>Ya\u011Fma: ${["altin","elektrik","petrol"].map(n=>`<span class="m-${n}">${lt.sayiF(t[n])}</span>`).join(" ")}`+(i&&["altin","elektrik","petrol"].some(n=>i.tam[n]>i.yagma[n])?"<br><small>Depolar\u0131n dolu oldu\u011Fu i\xE7in bir k\u0131sm\u0131 al\u0131namad\u0131</small>":"")+(i?`<br>Kupa: <b>${i.kupa>=0?"+":""}${i.kupa}</b> \u{1F3C6} (toplam ${lt.D().kupa})`:"")+(i?`<br><small>Kullan\u0131lan askerler: ${Object.entries(Ea).map(([n,r])=>`${ot[n].ad} \xD7${r}`).join(", ")||"\u2014"}</small>`:""),ht("s-sonuc-izle").hidden=Nt}function Vg(){Ta=!1,Nt=!1,At="bitti",di&&lt.sahne.remove(di),vr&&lt.sahne.remove(vr),di=vr=null,et=null,ht("saldiri").hidden=!0,ht("s-sonuc").hidden=!0,document.body.classList.remove("savasta"),lt.evGrup.visible=!0,lt.evDon()}function Fu(){try{return JSON.parse(localStorage.getItem(Wg)||"[]")}catch{return[]}}function Xf(i){ht("s-sonuc").hidden=!0,Ta=!0,Nt=!0,Zo=i.birakmalar,ba=0,Sa=1,ht("s-hiz").textContent="1\xD7",ht("saldiri").hidden=!1,document.body.classList.add("savasta"),Vf({tohum:0,ad:`${i.ad} (tekrar)`,ev:i.ev,kupa:0,yapilar:i.yapilar,kaynak:i.kaynak}),At="savas",Xr=ys,Ou()}var Mr,fi=i=>document.getElementById(i);function Aa(i,e){let t=fi(i);t.dataset.h!==e&&(t.dataset.h=e,t.innerHTML=e)}var Yf=(i,e)=>Math.max(0,Math.ceil((i-e)/1e3)),wa="egit";function jg(i){Mr=i,fi("ordu-kapat").addEventListener("click",()=>{fi("ordu").hidden=!0}),fi("ordu").addEventListener("click",e=>{let t=e.target.closest("button");if(!t||t.disabled)return;let n=Mr.D(),r=Date.now(),s=null,a="";if(t.dataset.s){wa=t.dataset.s,Qo();return}if(t.id==="kuyruk-bitir")s=Dg(n,r,Hi(Uf(n,r)));else if(t.id==="arge-bitir")s=n.arastirma?Ug(n,r,Hi(Math.max(1,Yf(n.arastirma.bitis,r)))):null;else if(t.dataset.iptal)if(Lg(n,t.dataset.iptal,r))a=`${ot[t.dataset.iptal].ad} iptal edildi, kaynak iade`;else return;else if(t.dataset.egit)s=Pg(n,t.dataset.egit,r);else if(t.dataset.arge)s=Og(n,t.dataset.arge,r),s||(a=`\u{1F52C} ${ot[t.dataset.arge].ad} geli\u015Ftirmesi ba\u015Flad\u0131`);else return;s?Mr.bildir(s):(Mr.kaydet(),Mr.arayuzGuncelle(),a&&Mr.bildir(a)),Qo()})}function qf(i="egit"){wa=i,fi("ordu").hidden=!1,Qo()}var Qg=()=>!fi("ordu").hidden;function Qo(){let i=Mr.D(),e=Date.now();for(let r of document.querySelectorAll("#ordu-sekme button"))r.classList.toggle("aktif",r.dataset.s===wa);if(fi("ordu-egit-bolum").hidden=wa!=="egit",fi("ordu-arge-bolum").hidden=wa!=="arge",wa==="arge"){RE(i,e);return}let t=Iu(i),n=Lu(i);if(Aa("ordu-durum",t?`Ordu: <b>${Lu(i,!1)}</b> haz\u0131r \xB7 kuyrukla <b>${n}/${t}</b>`:"<b>\xD6nce bir Ordu Kamp\u0131 kur</b> (\u0130n\u015Fa Et \u2192 Ordu) \u2014 askerler kampta bekler."),Aa("ordu-hazir",Object.entries(i.ordu).filter(([,r])=>r>0).map(([r,s])=>`<span class="o-cip"><img src="ikon/asker_${r}.webp" alt="">\xD7${s}</span>`).join("")||"<small>Haz\u0131r asker yok</small>"),Aa("ordu-kuyruk",i.kuyruk.length?i.kuyruk.map((r,s)=>`<button class="o-cip q" data-iptal="${r.id}"><img src="ikon/asker_${r.id}.webp" alt="">${s===0?'<em class="q-sure"></em>':""}<i>\u2715</i></button>`).join("")+' <button class="ana o-bitir" id="kuyruk-bitir">Hemen bitir <span class="ikon i-kristal"></span><b class="q-ucret"></b></button>':"<small>E\u011Fitim kuyru\u011Fu bo\u015F</small>"),i.kuyruk.length){let r=fi("ordu-kuyruk").querySelector(".q-sure");r&&(r.textContent=_n(Yf(i.kuyruk[0].bitis,e)));let s=fi("ordu-kuyruk").querySelector(".q-ucret");s&&(s.textContent=String(Hi(Uf(i,e))))}Aa("ordu-liste",Un.map(r=>{let s=Ko(i,r),a=Nu(i,r.id);return`<button class="o-kart ${s?"kilitli":""}" data-egit="${r.id}" data-id="${r.id}" ${s?"disabled":""}>
      <img src="ikon/asker_${r.id}.webp" alt=""><b>${r.ad}</b>
      <span class="o-alt">${s?"\u{1F512} "+s:`${Mr.malYazi(a)} \xB7 ${_n(r.egitimSure)}`}</span>
      <span class="o-yer">\u{1F464}${r.kapasite}</span></button>`}).join(""))}function RE(i,e){let t=i.arastirma;if(Aa("arge-durum",Ff(i)?t?`\u{1F52C} <b>${ot[t.id].ad}</b> \u2192 seviye ${t.hedef} \xB7 kalan <b class="a-sure"></b> <button class="ana o-bitir" id="arge-bitir">Hemen bitir <span class="ikon i-kristal"></span><b class="a-ucret"></b></button>`:"Ar-Ge bo\u015Fta \u2014 geli\u015Ftirmek i\xE7in bir asker se\xE7. Seviye askerin can\u0131n\u0131 ve hasar\u0131n\u0131 art\u0131r\u0131r.":"<b>Ar-Ge Merkezi yok</b> \u2014 Ev 3'te a\xE7\u0131l\u0131r (\u0130n\u015Fa Et \u2192 Ordu)."),t){let n=Yf(t.bitis,e),r=fi("arge-durum").querySelector(".a-sure");r&&(r.textContent=_n(n));let s=fi("arge-durum").querySelector(".a-ucret");s&&(s.textContent=String(Hi(Math.max(1,n))))}Aa("arge-liste",Un.map(n=>{let r=qo(i,n.id),s=Of(i,n.id),a=Ko(i,n),o=zf(i,n.id),l=Lo(n,r),c=Lo(n,r+1),u=a?"\u{1F512} "+a:r>=s?r>=15?"En y\xFCksek":"Ev'i y\xFCkselt":`${Mr.malYazi(No(n,r+1))} \xB7 ${_n(uu(n,r+1))}<br><small>\u2764${l.can}\u2192${c.can} \u2694${l.hasar}\u2192${c.hasar}</small>`;return`<button class="o-kart ${o?"kilitli":""}" data-arge="${n.id}" data-id="${n.id}" ${o?"disabled":""}>
      <img src="ikon/asker_${n.id}.webp" alt=""><b>${n.ad}</b><span class="o-yer">Sv ${r}/${s||"-"}</span>
      <span class="o-alt">${u}</span></button>`}).join(""))}var Ke=40,a_="ada_strateji_v1",CE=5,kE=62;function o_(){let i=Date.now(),e={surum:3,ev:1,sonUid:8,kaynak:{...D0},yapilar:[{uid:1,id:"ev",x:18,z:18,sv:1},{uid:2,id:"altin_madeni",x:12,z:19,sv:1,uretimSon:i},{uid:3,id:"ruzgar_turbini",x:25,z:19,sv:1,uretimSon:i},{uid:4,id:"palmiye",x:17,z:24,sv:1},{uid:5,id:"ordu_kampi",x:22,z:25,sv:1},{uid:6,id:"elektro_fabrika",x:12,z:25,sv:1},{uid:7,id:"gozcu_kulesi",x:18,z:12,sv:1},{uid:8,id:"altin_deposu",x:23,z:13,sv:1}],ordu:{muhafiz:8,sapanci:6},kuyruk:[],askerSv:{},kupa:0,savaslar:0,kristal:ou,engelSon:i};for(let t=0;t<28;t++)Ho(e,7919*(t+1)+i%1e5);return e}var l_=!1;function IE(){try{let i=JSON.parse(localStorage.getItem(a_)||"null"),e=Cf(i,Date.now());if(e)return e;i&&(l_=!0)}catch{}return o_()}var ne=IE();Yo(ne);var Kf=Df(ne,Date.now());Wo(ne,"savunmaZafer",Kf.filter(i=>i.yildiz===0).length);var wt=()=>{ne.sonGorulme=Date.now();try{localStorage.setItem(a_,JSON.stringify(ne))}catch{}};wt();var $n=document.getElementById("oyun"),br=new nu({canvas:$n,antialias:!0,powerPreference:"high-performance"});br.setPixelRatio(Math.min(window.devicePixelRatio||1,2));br.shadowMap.enabled=!0;br.shadowMap.type=us;br.shadowMap.autoUpdate=!1;var tl=!0,e_=0,nn=new Za;nn.background=new be(2906668);nn.fog=new $a(2906668,150,300);var pi=new mr(-1,1,1,-1,.1,500),tn=new U(0,0,0),PE=new U(1,1.25,1).normalize(),On=9;nn.add(new ho(16777215,6982234,1.35));var Wi=new cs(16773846,1.6);Wi.castShadow=!0;Wi.shadow.mapSize.set(2048,2048);Wi.shadow.bias=-5e-4;Wi.shadow.normalBias=.03;nn.add(Wi,Wi.target);var Qu=new ke(new Pi(700,700),new Vn({color:4157237}));Qu.rotation.x=-Math.PI/2;Qu.position.y=-.03;Qu.receiveShadow=!0;nn.add(Qu);var eh=new ke(new Pi(Ke+3,Ke+3),new Vn({color:11045468}));eh.rotation.x=-Math.PI/2;eh.position.y=-.015;eh.receiveShadow=!0;nn.add(eh);{let i=new Pi(Ke,Ke,Ke,Ke).toNonIndexed();i.rotateX(-Math.PI/2);let e=[],t=new be(7845967),n=new be(7319624),r=i.attributes.position;for(let a=0;a<r.count;a+=6){let o=Math.floor((r.getX(a)+r.getX(a+1)+r.getX(a+2))/3+Ke/2),l=Math.floor((r.getZ(a)+r.getZ(a+1)+r.getZ(a+2))/3+Ke/2),c=(o+l)%2?t:n;for(let u=0;u<6;u++)e.push(c.r,c.g,c.b)}i.setAttribute("color",new rt(e,3));let s=new ke(i,new Vn({vertexColors:!0}));s.position.y=.001,s.receiveShadow=!0,nn.add(s)}var Kr=new yo(Ke,Ke,16777215,16777215);Kr.material.transparent=!0;Kr.material.opacity=.25;Kr.position.y=.01;Kr.visible=!1;nn.add(Kr);{let i=7,e=()=>(i=i*16807%2147483647)/2147483647,t=[[],[],[]],n=[[],[],[]],r=new Oe,s=new Sn,a=new ii,o=new U,l=new U,c=Ke/2+2.2,u=c+26,h=150,d=(v,A,b,T)=>{let M=e()<.55?0:e()<.6?1:2;a.set(0,e()*6.28,0),s.setFromEuler(a),l.setScalar(T*(.75+e()*.5)),l.y*=.85+e()*.4,v[M].push(r.compose(o.set(A,0,b),s,l).clone())};for(let[v,A,b,T,M]of[[1.55,c,u,t,1],[2.8,u,h,n,1.6]])for(let p=-b;p<=b;p+=v)for(let x=-b;x<=b;x+=v){let C=p+(e()-.5)*v*.8,w=x+(e()-.5)*v*.8,L=Math.max(Math.abs(C),Math.abs(w));L<A||L>=b||d(T,C,w,M)}let f=new Gn(.09,.13,.7,5).translate(0,.35,0),_=new cr(.62,1.7,7).translate(0,1.35,0),y=new Ii(.68,0).translate(0,1.2,0),m=[[_,3111482],[y,5216831],[_,2384698]],g=ut(7031342);for(let[v,A]of[[t,!0],[n,!1]])m.forEach(([b,T],M)=>{let p=v[M].length;if(!p)return;let x=new Nr(b,ut(T),p),C=new Nr(f,g,p);v[M].forEach((w,L)=>{x.setMatrixAt(L,w),C.setMatrixAt(L,w)}),x.castShadow=A,C.castShadow=!1,x.receiveShadow=A,nn.add(x,C)});for(let v=0;v<50;v++){let A=Math.floor(e()*4),b=(e()-.5)*(Ke+2),T=Ke/2+.6+e()*1.2,M=A<2?b:A===2?T:-T,p=A===0?T:A===1?-T:b,x=e()<.5?lg(.2+e()*.3):cg(.25+e()*.3);x.position.set(M,.08,p),x.rotation.y=e()*6,nn.add(x)}}var qr=new Be;nn.add(qr);Ag(nn);globalThis.__odak=(i,e,t)=>{tn.set(i-Ke/2,0,e-Ke/2),On=t,mi()};var Ft=new Map,Dt=i=>Xe[i],c_=(i,e=new U)=>{let t=Dt(i.id).boyut;return e.set(i.x+t/2-Ke/2,0,i.z+t/2-Ke/2)};function Es(i){tl=!0;let e=Ft.get(i.uid);e&&qr.remove(e.grup);let t=Dt(i.id),n=new Be,r=[],s=[];if(i.sv>0){let o=nl??ne.ev;i.id==="ev"&&!ag(o)&&Fo(o).then(c=>{c&&Ft.get(i.uid)?.yapi===i&&Es(i)});let l=i.id==="duvar"?zo(i.sv,t_(i.x+1,i.z,i.uid),t_(i.x,i.z+1,i.uid)):xa(i.id,i.id==="ev"?o:i.sv,t.boyut,t.tur);n.add(l.grup),r=l.anim}if(i.sv>0&&t.tur==="kaynak"){let o=t.kaynak==="altin"?16765773:t.kaynak==="elektrik"?3790335:5592415,l=t.kaynak==="elektrik"?new Ur(.12):new Gn(.13,.13,.04,10),c=new Vt().setFromObject(n).max.y;for(let u=0;u<3;u++){let h=new ke(l,ut(o,{isik:.6}));n.add(h);let d=u/3,f=(u-1)*.35;r.push(_=>{let y=(_*.45+d)%1;h.position.set(f,c*.6+y*1.4,.2),h.rotation.y=_*4+u,h.scale.setScalar(y<.15?y/.15:1-Math.max(0,y-.7)/.3)})}}if(i.insa&&t.boyut>1){let o=bf(t.boyut,i.sv===0);n.add(o.grup),s.push(...o.anim)}else if(i.insa){let o=bf(1.2,!0);o.grup.scale.setScalar(.8),n.add(o.grup)}n.userData.uid=i.uid,c_(i,n.position),qr.add(n);let a=new Vt().setFromObject(n).max.y;Ft.set(i.uid,{yapi:i,grup:n,anim:r,iskeleAnim:s,ust:a})}function t_(i,e,t){return ne.yapilar.some(n=>n.id==="duvar"&&n.uid!==t&&n.sv>0&&n.x===i&&n.z===e)}function Bu(i,e){for(let t of ne.yapilar)t.id==="duvar"&&(t.x===i-1&&t.z===e||t.x===i&&t.z===e-1||t.x===i&&t.z===e)&&Es(t)}var nl=null;function qi(){tl=!0,qr.clear(),Ft.clear();for(let i of ne.yapilar)Es(i)}function qu(i,e,t,n=-1){let r=Dt(i).boyut;if(e<0||t<0||e+r>Ke||t+r>Ke)return!1;for(let s of ne.yapilar){if(s.uid===n)continue;let a=Dt(s.id).boyut;if(e<s.x+a&&s.x<e+r&&t<s.z+a&&s.z<t+r)return!1}return!0}function LE(i,e,t,n=-1){for(let r of ne.yapilar){if(r.uid===n)continue;let s=Dt(r.id).boyut;if(i<r.x+s&&r.x<i+t&&e<r.z+s&&r.z<e+t)return!1}return!0}var u_=i=>ne.yapilar.filter(e=>e.id===i).length,h_=i=>Dt(i).sayi[ne.ev-1]??0,ep=new en({color:16777215,transparent:!0,opacity:.55,depthWrite:!1}),Xi=new ke(new Pi(1,1),ep);Xi.rotation.x=-Math.PI/2;Xi.position.y=.02;Xi.visible=!1;nn.add(Xi);function d_(i,e,t,n){let r=Dt(i).boyut;Xi.scale.set(r,r,1),Xi.position.set(e+r/2-Ke/2,.02,t+r/2-Ke/2),ep.color.setHex(n),Xi.visible=!0}function mi(){tl=!0;let i=$n.clientWidth||1,e=$n.clientHeight||1,t=On/Math.min(i,e),n=i*t/2,r=e*t/2;pi.left=-n,pi.right=n,pi.top=r,pi.bottom=-r,pi.updateProjectionMatrix();let s=Ke/2+2;tn.x=Math.max(-s,Math.min(s,tn.x)),tn.z=Math.max(-s,Math.min(s,tn.z)),pi.position.copy(tn).addScaledVector(PE,120),pi.lookAt(tn),Wi.position.copy(tn).add(new U(-18,40,12)),Wi.target.position.copy(tn);let a=Math.min(45,On*.9+6);Object.assign(Wi.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:200}),Wi.shadow.camera.updateProjectionMatrix()}function tp(){let i=Mn(),e=hn();br.setSize(i,e,!1),$n.style.width=i+"px",$n.style.height=e+"px",mi()}window.addEventListener("resize",()=>{ll(),tp()});window.addEventListener("orientationchange",()=>setTimeout(()=>{ll(),tp()},250));var NE=new Bn(new U(0,1,0),0),Ku=new _o,$u=new Le;function Yi(i,e){let t=Ia($n);$u.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Ku.setFromCamera($u,pi);let n=new U;return Ku.ray.intersectPlane(NE,n),n}function DE(i,e){let t=Ia($n);$u.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Ku.setFromCamera($u,pi);let r=Ku.intersectObjects(qr.children,!0)[0]?.object??null;for(;r&&r.userData.uid===void 0;)r=r.parent;return r?r.userData.uid:null}function f_(i,e,t){let n=Yi(e,t);On=Math.max(CE,Math.min(kE,i)),mi();let r=Yi(e,t);tn.add(n.sub(r)),mi()}var st=null,dt=null;function sl(i,e){if(!st)return;let t=Dt(st.id).boyut;st.x=Math.max(0,Math.min(Ke-t,i)),st.z=Math.max(0,Math.min(Ke-t,e)),st.grup.position.set(st.x+t/2-Ke/2,.15,st.z+t/2-Ke/2);let n=qu(st.id,st.x,st.z,st.uid??-1);d_(st.id,st.x,st.z,n?4063086:16730955),M_.disabled=!n}function np(i){wn(),Sr();let e=Dt(i),t=xa(i,1,e.boyut,e.tur);nn.add(t.grup),st={id:i,x:0,z:0,uid:null,grup:t.grup,anim:t.anim};let n=Yi(Mn()/2,hn()/2),r=Math.round(n.x+Ke/2-e.boyut/2),s=Math.round(n.z+Ke/2-e.boyut/2),a=e.tur==="duvar"||e.tur==="dekor"?0:1,o=!1;for(let l of a?[1,0]:[0]){e:for(let c=0;c<Ke;c++)for(let u=-c;u<=c;u++)for(let h=-c;h<=c;h++)if(Math.max(Math.abs(u),Math.abs(h))===c&&qu(i,r+u,s+h)&&(l===0||LE(r+u-1,s+h-1,e.boyut+2))){r+=u,s+=h,o=!0;break e}if(o)break}sl(r,s),Kr.visible=!0,rp.hidden=!1,te("alt").hidden=!0,v_.textContent=e.ad}function p_(i){let e=Ft.get(i);e&&(st={id:e.yapi.id,x:e.yapi.x,z:e.yapi.z,uid:i,grup:e.grup,anim:e.anim,eskiX:e.yapi.x,eskiZ:e.yapi.z},Kr.visible=!0,rp.hidden=!1,te("alt").hidden=!0,v_.textContent=Dt(e.yapi.id).ad+" \u2014 ta\u015F\u0131",sl(e.yapi.x,e.yapi.z))}function m_(i){if(!st)return;let e=st;if(st=null,Kr.visible=!1,rp.hidden=!0,Xi.visible=!1,te("alt").hidden=!1,e.uid===null){if(nn.remove(e.grup),i&&qu(e.id,e.x,e.z)){let t=gg(ne,e.id,e.x,e.z,Date.now());if(!t.yapi){Rt(t.hata),zt();return}let n=t.yapi;wt(),Es(n),n.id==="duvar"&&Bu(n.x,n.z),Rt(n.insa?`${Dt(e.id).ad} in\u015Faat\u0131 ba\u015Flad\u0131 \xB7 ${_n(n.insa.sure)}`:`${Dt(e.id).ad} yerle\u015Ftirildi`),Dt(e.id).tur==="duvar"&&u_(e.id)<h_(e.id)&&(np(e.id),sl(e.x+1,e.z))}}else{let t=Ft.get(e.uid);if(i&&qu(e.id,e.x,e.z,e.uid)){let n=t.yapi.x,r=t.yapi.z;t.yapi.x=e.x,t.yapi.z=e.z,wt(),e.id==="duvar"&&(Bu(n,r),Bu(e.x,e.z))}c_(t.yapi,t.grup.position),Ts(e.uid)}zt()}var ln=new Map,Hu=null,Gu=null,il=!1,Vu={x:0,y:0},Zu=()=>{Hu&&clearTimeout(Hu),Gu&&clearInterval(Gu),Hu=Gu=null},rl={x:0,y:0,t:0},Ra=!1,Wu=!1,$f=0,g_=On;$n.addEventListener("pointerdown",i=>{if($n.setPointerCapture(i.pointerId),ln.set(i.pointerId,{x:bt(i).x,y:bt(i).y}),ln.size===1){if(rl={x:bt(i).x,y:bt(i).y,t:performance.now()},Ra=!1,Wu=!1,il=!1,Vu={x:bt(i).x,y:bt(i).y},Zu(),Ss()&&(Hu=setTimeout(()=>{il=!0,Gu=setInterval(()=>{if(Ra||ln.size!==1){Zu();return}let e=Yi(Vu.x,Vu.y);Wf(e.x+Ke/2+(Math.random()-.5)*.6,e.z+Ke/2+(Math.random()-.5)*.6)},140)},320)),st){let e=Yi(bt(i).x,bt(i).y),t=Dt(st.id).boyut,n=e.x+Ke/2,r=e.z+Ke/2;Wu=n>=st.x-.5&&n<=st.x+t+.5&&r>=st.z-.5&&r<=st.z+t+.5}}else if(ln.size===2){let[e,t]=[...ln.values()];$f=Math.hypot(e.x-t.x,e.y-t.y),g_=On,Wu=!1}});$n.addEventListener("pointermove",i=>{let e=ln.get(i.pointerId);if(!e)return;let t={x:bt(i).x,y:bt(i).y};if(ln.size===1){if(Math.hypot(t.x-rl.x,t.y-rl.y)>8&&(Ra=!0,il||Zu()),Vu=t,il){ln.set(i.pointerId,t);return}if(Ra)if(Wu&&st){let n=Yi(t.x,t.y),r=Dt(st.id).boyut;sl(Math.round(n.x+Ke/2-r/2),Math.round(n.z+Ke/2-r/2))}else{let n=Yi(e.x,e.y),r=Yi(t.x,t.y);tn.add(n.sub(r)),mi()}}else if(ln.size===2){ln.set(i.pointerId,t);let[n,r]=[...ln.values()],s=Math.hypot(n.x-r.x,n.y-r.y);$f>0&&f_(g_*($f/s),(n.x+r.x)/2,(n.y+r.y)/2);return}ln.set(i.pointerId,t)});function __(i){let e=ln.has(i.pointerId);if(ln.delete(i.pointerId),Zu(),!!e){if(ln.size===1){let t=[...ln.values()][0];rl={x:t.x,y:t.y,t:performance.now()},Ra=!0;return}ln.size===0&&!Ra&&performance.now()-rl.t<500&&UE(bt(i).x,bt(i).y)}}$n.addEventListener("pointerup",__);$n.addEventListener("pointercancel",__);$n.addEventListener("wheel",i=>{i.preventDefault(),f_(On*Math.exp(i.deltaY*.0015),bt(i).x,bt(i).y)},{passive:!1});for(let i of["gesturestart","gesturechange","gestureend"])document.addEventListener(i,e=>e.preventDefault(),{passive:!1});document.addEventListener("dblclick",i=>i.preventDefault());function UE(i,e){if(Ss()){if(!il){let n=Yi(i,e);Wf(n.x+Ke/2,n.z+Ke/2)}return}if(st){let n=Yi(i,e),r=Dt(st.id).boyut;sl(Math.round(n.x+Ke/2-r/2),Math.round(n.z+Ke/2-r/2));return}let t=DE(i,e);if(t===null){wn();return}if(dt===t){p_(t);return}Ts(t)}var te=i=>document.getElementById(i),Xu={altin:te("k-altin"),elektrik:te("k-elektrik"),petrol:te("k-petrol")},OE=te("ev-sv"),y_=te("isci"),FE={altin:te("c-altin"),elektrik:te("c-elektrik"),petrol:te("c-petrol")},ip=te("secim"),zE=te("secim-ad"),BE=te("secim-bilgi"),Zf=te("insa"),x_=te("insa-liste"),rp=te("yerlestir"),v_=te("yerlestir-ad"),M_=te("onay"),xn=i=>i.toLocaleString("tr-TR"),Ju=i=>["altin","elektrik","petrol"].filter(e=>i[e]>0).map(e=>`<span class="m-${e}">${xn(i[e])}</span>`).join(" ")||"\xDCcretsiz";function Rt(i){let e=document.createElement("div");e.className="bildirim",e.textContent=i,te("bildirimler").appendChild(e),setTimeout(()=>e.remove(),2600)}function zt(){for(let n of["altin","elektrik","petrol"])Xu[n].textContent=xn(ne.kaynak[n]);let i=(ne.kalkan??0)-Date.now();te("kalkan-rozet").hidden=i<=0,i>0&&(te("kalkan").textContent=_n(Math.ceil(i/1e3)).split(" ").slice(0,2).join(" "));let e=vg(ne)+(ku(ne,Date.now()).alinabilir?1:0);te("basarim-sayi").hidden=!e,te("basarim-sayi").textContent=String(e);let t=(ne.savunmalar??[]).filter(n=>!n.izlendi).length;te("kayit-sayi").hidden=!t,te("kayit-sayi").textContent=String(t),OE.textContent=String(ne.ev),te("kupa").textContent=String(ne.kupa),te("kristal").textContent=xn(ne.kristal??0),y_.textContent=`${Go(ne)-Au(ne)}/${Go(ne)}`;for(let n of["altin","elektrik","petrol"]){let r=Ms(ne,n);FE[n].style.width=`${Math.min(100,ne.kaynak[n]/r*100)}%`,Xu[n].parentElement.title=`${xn(ne.kaynak[n])} / ${xn(r)}`,Xu[n].parentElement.classList.toggle("dolu",ne.kaynak[n]>=r)}}function Ts(i){dt=i;let t=Ft.get(i).yapi,n=Dt(t.id),r=Date.now();d_(t.id,t.x,t.z,16777215),zE.textContent=`${n.ad} \xB7 Seviye ${t.sv}`;let s=[n.aciklama+(n.id==="ev"?` <b>${Gi[ne.ev-1].asama}</b>`:"")],a=va(t,r);if(a&&s.push(`\xDCretim: <b>${xn(a.saatlik)}/saat</b> ${Bi[a.kaynak]} \xB7 Birikmi\u015F: ${xn(a.miktar)} / ${xn(a.tampon)}${t.insa?" (y\xFCkseltmede \xFCretim durur)":""}`),n.tur==="depo"&&t.sv>0&&s.push(`Kapasite: <b>${xn(Po(n,t.sv))}</b>${t.insa?" (y\xFCkseltme bitene kadar devre d\u0131\u015F\u0131)":""}`),t.insa?s.push(`\u{1F528} Seviye ${t.insa.hedef} in\u015Fa ediliyor \u2014 kalan <b id="secim-kalan">${_n(Math.ceil((t.insa.bitis-r)/1e3))}</b>`):t.sv<n.maxSeviye&&n.tur!=="dekor"?s.push(`<small>Seviye ${t.sv+1}: ${Ju(_s(n,t.sv+1))} \xB7 ${_n(lu(n,t.sv+1))}</small>`):n.tur!=="dekor"&&s.push("<small>En y\xFCksek seviyede</small>"),Bo(t.id)){s.length=0;let l=Su[t.id];s.push(t.temiz?`\u{1FA93} Temizleniyor \u2014 kalan <b id="secim-kalan">${_n(Math.ceil((t.temiz.bitis-r)/1e3))}</b>`:`Temizlemek i\xE7in: ${Ju(l.maliyet)} \xB7 ${_n(l.sure)} \xB7 1 i\u015F\xE7i<br><small>Temizlenen engelden <b>Kristal</b> \xE7\u0131kabilir.</small>`)}let o=t.insa?Math.ceil((t.insa.bitis-r)/1e3):0;te("hizlandir").hidden=!t.insa,t.insa&&(te("hizlandir").innerHTML=`Bitir <span class="ikon i-kristal"></span>${Hi(o)}`),te("temizle").hidden=!Bo(t.id)||!!t.temiz,BE.innerHTML=s.join("<br>"),te("kaldir").hidden=!(n.tur==="dekor"||n.tur==="duvar")||!!n.magaza,te("yukselt").hidden=!!t.insa||n.tur==="dekor"||t.sv>=n.maxSeviye,te("tasi").hidden=Bo(t.id),te("topla").hidden=!(a&&a.miktar>=1),te("egit").hidden=!((t.id==="elektro_fabrika"||t.id==="ordu_kampi"||t.id==="agir_sanayi"||t.id==="yaratik_agili"||t.id==="arge_merkezi")&&t.sv>0),te("egit").textContent=t.id==="arge_merkezi"?"\u{1F52C} Geli\u015Ftir":"\u{1FA96} Asker E\u011Fit",ip.hidden=!1}function wn(){dt=null,st||(Xi.visible=!1),ip.hidden=!0}function Sr(){Zf.hidden=!0}var n_=[["Kaynak",["kaynak","depo"]],["Ordu",["asker"]],["Savunma",["savunma","tuzak","duvar"]],["Di\u011Fer",["sosyal","kesif","dekor"]]],Jf=0;function b_(){te("insa-sekmeler").innerHTML=n_.map(([e],t)=>`<button class="${t===Jf?"aktif":""}" data-k="${t}">${e}</button>`).join("");let i=n_[Jf][1];x_.innerHTML=Yn.filter(e=>i.includes(e.tur)&&!e.magaza).map(e=>{let t=h_(e.id),n=u_(e.id),r=t===0,s=!r&&n>=t;return`<button class="kart ${r||s?"kapali":""}" data-id="${e.id}" ${r||s?"disabled":""}>
      <b>${e.ad}</b><span class="adet">${r?`Ev ${e.acilis}'te a\xE7\u0131l\u0131r`:`${n}/${t}`}</span>
      <span class="fiyat">${r?"":Ju(_s(e,1))}</span></button>`}).join("")}te("insa-sekmeler").addEventListener("click",i=>{let e=i.target.dataset.k;e&&(Jf=+e,b_())});x_.addEventListener("click",i=>{let e=i.target.closest("button.kart");e?.dataset.id&&(Sr(),np(e.dataset.id))});te("insa-ac").addEventListener("click",()=>{st||(wn(),b_(),Zf.hidden=!Zf.hidden)});te("insa-kapat").addEventListener("click",Sr);M_.addEventListener("click",()=>m_(!0));te("iptal").addEventListener("click",()=>m_(!1));te("tasi").addEventListener("click",()=>{if(dt!==null){let i=dt;ip.hidden=!0,p_(i)}});te("yukselt").addEventListener("click",()=>{if(dt===null)return;let i=Ft.get(dt),e=Rf(ne,i.yapi,Date.now());if(e){Rt(e);return}wt(),Es(i.yapi),i.yapi.id==="ev"&&qi(),Rt(i.yapi.insa?`${Dt(i.yapi.id).ad} seviye ${i.yapi.insa.hedef} in\u015Faat\u0131 ba\u015Flad\u0131 \xB7 ${_n(i.yapi.insa.sure)}`:"Y\xFCkseltildi"),Ts(dt),zt()});te("topla").addEventListener("click",()=>{dt!==null&&w_(dt)});te("temizle").addEventListener("click",()=>{if(dt===null)return;let i=Ft.get(dt),e=yg(ne,i.yapi,Date.now());if(e){Rt(e);return}wt(),Rt(`\u{1FA93} ${Dt(i.yapi.id).ad} temizleniyor`),Ts(dt),zt()});te("hizlandir").addEventListener("click",()=>{if(dt===null)return;let i=Ft.get(dt),e=_g(ne,i.yapi,Date.now());if(e){Rt(e);return}wt(),qi(),Rt(`\u2705 ${Dt(i.yapi.id).ad} seviye ${i.yapi.sv} tamamland\u0131`),zt(),Ft.has(dt)&&Ts(dt)});te("kaldir").addEventListener("click",()=>{if(dt===null)return;let i=Ft.get(dt);ne.yapilar=ne.yapilar.filter(e=>e.uid!==dt),qr.remove(i.grup),Ft.delete(dt),wt(),wn(),zt()});jg({D:()=>ne,kaydet:()=>wt(),bildir:Rt,arayuzGuncelle:()=>zt(),malYazi:Ju});Yg({sahne:nn,evGrup:qr,D:()=>ne,kaydet:()=>wt(),bildir:Rt,arayuzGuncelle:()=>zt(),sayiF:xn,odakla:(i,e,t)=>{tn.set(i-Ke/2,0,e-Ke/2),On=t,mi()},evDon:()=>{tn.set(0,0,0),On=9,mi(),zt()}});te("saldir-ac").addEventListener("click",()=>{wn(),Sr(),te("ordu").hidden=!0,Kg()});te("ordu-ac").addEventListener("click",()=>{wn(),Sr(),qf()});te("egit").addEventListener("click",()=>{let i=dt!==null?Ft.get(dt)?.yapi:null;wn(),qf(i?.id==="arge_merkezi"?"arge":"egit")});te("kesfet").addEventListener("click",()=>{wn(),Sr(),ug(Rt)});te("merkez").addEventListener("click",()=>{tn.set(0,0,0),On=9,mi()});var sp=()=>{nl!==null&&(nl=null,qi())};te("ayar-ac").addEventListener("click",()=>{te("ayar").hidden=!te("ayar").hidden,T_(),te("yedek-don").hidden=!localStorage.getItem(ju),te("ev-bak").value=String(ne.ev),te("ev-bak-deger").textContent=String(ne.ev),te("ayar").hidden&&sp()});te("ev-bak").addEventListener("input",i=>{nl=+i.target.value,te("ev-bak-deger").textContent=String(nl);let e=ne.yapilar.find(t=>t.id==="ev");e&&(Es(e),tn.set(0,0,0),On=11,mi())});function HE(){let i=Eu(ne),e=Tu(ne);te("magaza-liste").innerHTML=`<div class="kart urun"><b>\u{1F477} \u0130\u015F\xE7i Kul\xFCbesi</b>
    <span class="adet">+1 i\u015F\xE7i \xB7 ${2+i}/6 i\u015F\xE7i</span>
    <span class="fiyat">${e!==null?`<span class="ikon i-kristal"></span>${xn(e)}`:"Tamam\u0131 al\u0131nd\u0131"}</span>
    <button class="ana" id="isci-al" ${e?"":"disabled"}>${e?"Sat\u0131n al ve yerle\u015Ftir":"En fazla i\u015F\xE7i"}</button></div>
    <div class="ipucu">\u0130\u015F\xE7i say\u0131s\u0131 Ev seviyesiyle artmaz; her yeni i\u015F\xE7i i\xE7in kul\xFCbe al\u0131n\u0131r. Kul\xFCbeler <b>Kristal</b>'le al\u0131n\u0131r. Kristal; a\u011Fa\xE7/kaya temizleyerek ve ba\u015Far\u0131mlarla kazan\u0131l\u0131r (ger\xE7ek para yok).</div>`;let t=document.getElementById("isci-al");t&&(t.onclick=()=>{let n=Tu(ne);if(n!==null){if((ne.kristal??0)<n){Rt(`Yeterli Kristal yok (${xn(n)} gerekli)`);return}te("magaza").hidden=!0,np("isci_kulubesi")}})}var S_=()=>{wn(),Sr(),HE(),te("magaza").hidden=!1};te("magaza-ac").addEventListener("click",S_);y_.parentElement.addEventListener("click",S_);te("magaza-kapat").addEventListener("click",()=>{te("magaza").hidden=!0});te("sifirla").addEventListener("click",()=>{ne=o_(),Yo(ne),Df(ne,Date.now()),wt(),qi(),wn(),zt(),te("ayar").hidden=!0,tn.set(0,0,0),On=9,mi(),Rt("Bah\xE7e s\u0131f\u0131rland\u0131")});function E_(){if(ne.test){for(let i of["altin","elektrik","petrol"])ne.kaynak[i]=Vr;ne.kristal=Vr}}function T_(){te("test-modu").textContent=ne.test?"Test modunu kapat":"Test modunu a\xE7"}te("test-modu").addEventListener("click",()=>{if(ne.test=!ne.test,ne.test)E_();else{for(let i of["altin","elektrik","petrol"])ne.kaynak[i]=Math.min(ne.kaynak[i],Ms(ne,i));ne.kristal=Math.min(ne.kristal??0,5e3)}wt(),zt(),T_(),Rt(ne.test?"\u{1F9EA} Test modu a\xE7\u0131k: s\u0131n\u0131rs\u0131z kaynak ve kristal":"Test modu kapand\u0131")});var ju="ada_strateji_yedek";te("tam-hesap").addEventListener("click",()=>{if(!ne.tam)try{localStorage.setItem(ju,JSON.stringify(ne))}catch{}ne=Sg(Date.now()),ne.tam=!0,Yo(ne),wt(),te("ayar").hidden=!0,sp(),wn(),Rt("\u{1F451} Tam hesap y\xFCkleniyor \u2014 Ev 20, her \u015Fey a\xE7\u0131k\u2026"),Fo(20).catch(()=>0).finally(()=>{qi(),zt(),tn.set(0,0,0),On=22,mi()})});te("yedek-don").addEventListener("click",()=>{let i=localStorage.getItem(ju);if(!i)return;let e=Cf(JSON.parse(i),Date.now());e&&(ne=e,Yo(ne),wt(),localStorage.removeItem(ju),te("ayar").hidden=!0,wn(),Fo(ne.ev).catch(()=>0).finally(()=>{qi(),zt(),tn.set(0,0,0),On=9,mi()}),Rt("\u21A9 \xD6nceki bah\xE7ene d\xF6n\xFCld\xFC"))});te("ayar-kapat").addEventListener("click",()=>{te("ayar").hidden=!0,sp()});var A_=i=>"\u2605".repeat(i)+"\u2606".repeat(3-i),GE=i=>{let e=Math.floor((Date.now()-i)/6e4);return e<60?`${Math.max(1,e)} dk \xF6nce`:e<1440?`${Math.floor(e/60)} sa \xF6nce`:`${Math.floor(e/1440)} g\xFCn \xF6nce`},ap=i=>["altin","elektrik","petrol"].filter(e=>i[e]>0).map(e=>`<span class="m-${e}">${xn(i[e])}</span>`).join(" ")||"0",Yu="savunma";function op(){for(let t of document.querySelectorAll("#kayit-sekme button"))t.classList.toggle("aktif",t.dataset.s===Yu),t.onclick=()=>{Yu=t.dataset.s,op()};let i=Yu==="savunma",e=i?ne.savunmalar??[]:Fu();te("kayit-liste").innerHTML=e.length?e.map((t,n)=>`<div class="k-satir ${i?t.yildiz?"kayip":"kazanc":t.yildiz?"kazanc":"kayip"}">
      <div><b>${t.ad}</b> \xB7 Ev ${t.ev} <small>${GE(t.zaman)}</small><br>
      <span class="k-yildiz">${A_(t.yildiz)}</span> %${t.yuzde} \xB7 ${i?"Kaybedilen":"Kazan\u0131lan"}: ${ap(t.yagma)} \xB7 \u{1F3C6} ${(i?t.kupaFark:t.kupa)>=0?"+":""}${i?t.kupaFark:t.kupa}
      ${i?`<br><small>Ordusu: ${Object.entries(t.ordu).map(([r,s])=>`${ot[r].ad} \xD7${s}`).join(", ")}</small>`:""}</div>
      <button class="ana" data-i="${n}">\u25B6 \u0130zle</button></div>`).join(""):`<div class="ipucu">${i?"Hen\xFCz k\xF6y\xFCne sald\u0131r\u0131 olmad\u0131. Sen yokken sald\u0131rganlar gelebilir \u2014 kalkan\u0131n varken gelemezler.":"Hen\xFCz sald\u0131r\u0131 yapmad\u0131n. \u2694\uFE0F Sald\u0131r ile ba\u015Fla."}</div>`;for(let t of document.querySelectorAll("#kayit-liste button[data-i]"))t.onclick=()=>{let n=e[+t.dataset.i];i&&(n.izlendi=!0,wt(),zt()),te("kayitlar").hidden=!0,Xf(n)}}te("kayit-ac").addEventListener("click",()=>{wn(),Sr(),op(),te("kayitlar").hidden=!1});te("kayit-kapat").addEventListener("click",()=>{te("kayitlar").hidden=!0});function jf(){let i=ku(ne,Date.now()),e=If(ne,i.gun);te("gunluk").innerHTML=`<div class="g-gunler">${[1,2,3,4,5,6,7].map(n=>`<i class="${n<i.gun||!i.alinabilir&&n===i.gun?"alindi":n===i.gun?"bugun":""}">${n}</i>`).join("")}</div>
    <div>\u{1F381} <b>G\xFCnl\xFCk \xF6d\xFCl \xB7 G\xFCn ${i.gun}</b><br>${ap(e)} \xB7 <span class="ikon i-kristal"></span>${e.kristal}</div>
    <button class="ana" id="gunluk-al" ${i.alinabilir?"":"disabled"}>${i.alinabilir?"Al":"Yar\u0131n gel"}</button>`;let t=document.getElementById("gunluk-al");t&&(t.onclick=()=>{let n=bg(ne,Date.now(),r=>Ms(ne,r));n&&(wt(),Rt(`\u{1F381} G\xFCnl\xFCk \xF6d\xFCl al\u0131nd\u0131 \xB7 +${n.kristal} Kristal`),zt(),jf())}),te("basarim-liste").innerHTML=wu.map(n=>{let r=Ru(ne,n.id),s=r>=3,a=n.hedef[Math.min(2,r)],o=n.deger(ne),l=Cu(ne,n);return`<div class="b-satir ${l?"hazir":""}"><div class="b-yildiz">${"\u2605".repeat(r)}${"\u2606".repeat(3-r)}</div>
      <div class="b-orta"><b>${n.ad}</b><br><small>${s?"Tamamland\u0131!":n.aciklama(a)}</small>
      <div class="b-bar"><i style="width:${s?100:Math.min(100,o/a*100)}%"></i></div><small>${s?"":`${xn(Math.min(o,a))} / ${xn(a)}`}</small></div>
      ${s?"":`<button class="ana" data-b="${n.id}" ${l?"":"disabled"}><span class="ikon i-kristal"></span>${n.odul[r]}</button>`}</div>`}).join("");for(let n of document.querySelectorAll("#basarim-liste button[data-b]"))n.onclick=()=>{let r=Mg(ne,n.dataset.b);r&&(wt(),Rt(`\u{1F3C5} Ba\u015Far\u0131m \xF6d\xFCl\xFC \xB7 +${r} Kristal`),zt(),jf())}}te("basarim-ac").addEventListener("click",()=>{wn(),Sr(),jf(),te("basarimlar").hidden=!1});te("basarim-kapat").addEventListener("click",()=>{te("basarimlar").hidden=!0});function VE(i){let e={altin:0,elektrik:0,petrol:0},t=0;for(let n of i){for(let r of["altin","elektrik","petrol"])e[r]+=n.yagma[r];t+=n.kupaFark}te("yokken-bilgi").innerHTML=`Sen yokken k\xF6y\xFCne <b>${i.length}</b> sald\u0131r\u0131 oldu.<br>`+i.map(n=>`<div class="k-mini"><b>${n.ad}</b> <span class="k-yildiz">${A_(n.yildiz)}</span> %${n.yuzde}</div>`).join("")+`<br>Kaybedilen: ${ap(e)} \xB7 \u{1F3C6} ${t>=0?"+":""}${t}`+((ne.kalkan??0)>Date.now()?`<br>\u{1F6E1}\uFE0F Kalkan\u0131n var: ${_n(Math.ceil(((ne.kalkan??0)-Date.now())/1e3))}`:""),te("yokken").hidden=!1}te("yokken-izle").addEventListener("click",()=>{te("yokken").hidden=!0,Yu="savunma",op(),te("kayitlar").hidden=!1});te("yokken-kapat").addEventListener("click",()=>{te("yokken").hidden=!0});tp();zt();var Ca=te("etiketler"),zu=new Map,Qf={altin:"altin",elektrik:"elektrik",petrol:"petrol"},el=new U;function w_(i,e){let t=Ft.get(i);if(!t)return;let n=mg(ne,t.yapi,Date.now());n&&(n.alinan>0&&WE(t,n.kaynak,n.alinan),n.dolu&&Rt(`${Bi[n.kaynak]} deposu dolu \u2014 yeni depo kur ya da y\xFCkselt`),wt(),zt(),dt===i&&Ts(i))}function lp(i,e=.3){return el.copy(i.grup.position),el.y=i.ust+e,el.project(pi),{x:(el.x*.5+.5)*Mn(),y:(-el.y*.5+.5)*hn()}}function WE(i,e,t){let n=lp(i),r=Ia(Xu[e].parentElement),s=document.createElement("div");s.className=`artis m-${Qf[e]}`,s.textContent=`+${xn(t)}`,s.style.left=n.x+"px",s.style.top=n.y+"px",Ca.appendChild(s),setTimeout(()=>s.remove(),1200);for(let a=0;a<6;a++){let o=document.createElement("div");o.className=`ucan i-${Qf[e]}`,o.style.left=n.x+(Math.random()-.5)*30+"px",o.style.top=n.y+(Math.random()-.5)*20+"px",Ca.appendChild(o),requestAnimationFrame(()=>requestAnimationFrame(()=>{o.style.transitionDelay=a*60+"ms",o.style.transform=`translate(${r.left+12-parseFloat(o.style.left)}px, ${r.top+12-parseFloat(o.style.top)}px) scale(.6)`,o.style.opacity="0.2"})),setTimeout(()=>o.remove(),1100)}}function XE(i,e){let t=lp(i),n=Ia(te("kristal").parentElement),r=document.createElement("div");r.className="artis m-kristal",r.textContent=`+${e}`,r.style.left=t.x+"px",r.style.top=t.y+"px",Ca.appendChild(r),setTimeout(()=>r.remove(),1200);for(let s=0;s<Math.min(6,e+1);s++){let a=document.createElement("div");a.className="ucan i-kristal",a.style.left=t.x+(Math.random()-.5)*30+"px",a.style.top=t.y+(Math.random()-.5)*20+"px",Ca.appendChild(a),requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.transitionDelay=s*70+"ms",a.style.transform=`translate(${n.left+12-parseFloat(a.style.left)}px, ${n.top+12-parseFloat(a.style.top)}px) scale(.6)`,a.style.opacity="0.2"})),setTimeout(()=>a.remove(),1100)}}Ca.addEventListener("pointerdown",i=>{let e=i.target.closest(".kabarcik");e&&(i.stopPropagation(),w_(+e.dataset.uid))});function YE(i){let e=new Set;for(let t of Ft.values()){let n=t.yapi,r="",s="",a=n.insa??n.temiz;if(a){let c=Math.max(0,Math.ceil((a.bitis-i)/1e3)),u=1-c/Math.max(1,a.sure);s="sayac",r=`<span>${_n(c)||"\u2026"}</span><i style="width:${Math.min(100,u*100)}%"></i>`}else{let c=va(n,i);c&&c.miktar>=Math.max(10,c.saatlik/60)&&(s=`kabarcik i-${Qf[c.kaynak]}${c.miktar>=c.tampon?" tam":""}`,r="")}if(!s)continue;e.add(n.uid);let o=zu.get(n.uid);o||(o=document.createElement("div"),Ca.appendChild(o),zu.set(n.uid,o)),o.className="etiket "+s,o.dataset.uid=String(n.uid),o.innerHTML!==r&&(o.innerHTML=r);let l=lp(t);o.style.transform=`translate(${l.x}px, ${l.y}px) translate(-50%, -100%)`}for(let[t,n]of zu)e.has(t)||(n.remove(),zu.delete(t))}var i_=0,r_=Date.now();Vo(ne,Date.now()).length&&(wt(),qi());var s_=performance.now();br.setAnimationLoop(()=>{let i=performance.now()/1e3,e=Date.now(),t=Math.min(.5,(performance.now()-s_)/1e3);if(s_=performance.now(),e-i_>250){i_=e;let n=Vo(ne,e);if(n.length){if(wt(),n.some(l=>l.id==="ev"))qi();else for(let l of n)Es(l),l.id==="duvar"&&Bu(l.x,l.z);for(let l of n)Rt(`\u2705 ${Dt(l.id).ad} seviye ${l.sv} tamamland\u0131`);zt(),dt!==null&&Ts(dt)}ne.test&&((ne.kristal??0)<Vr||ne.kaynak.altin<Vr||ne.kaynak.elektrik<Vr||ne.kaynak.petrol<Vr)&&(E_(),zt());let r=xg(ne,e);r.length&&Wo(ne,"engel",r.length);for(let{yapi:l,kristal:c}of r){let u=Ft.get(l.uid);u&&(c>0&&XE(u,c),qr.remove(u.grup),Ft.delete(l.uid)),dt===l.uid&&wn(),Rt(c>0?`${Dt(l.id).ad} temizlendi \xB7 +${c} Kristal`:`${Dt(l.id).ad} temizlendi`)}r.length&&(wt(),zt()),pg(ne,e)&&(wt(),qi());let s=document.getElementById("secim-kalan");if(s&&dt!==null){let l=Ft.get(dt)?.yapi,c=l?.insa??l?.temiz;c&&(s.textContent=_n(Math.ceil((c.bitis-e)/1e3)))}if(dt!==null&&!te("hizlandir").hidden){let l=Ft.get(dt)?.yapi;l?.insa&&(te("hizlandir").innerHTML=`Bitir <span class="ikon i-kristal"></span>${Hi(Math.ceil((l.insa.bitis-e)/1e3))}`)}let a=Fg(ne,e);a&&(Wo(ne,"arge"),wt(),Rt(`\u{1F52C} ${ot[a].ad} seviye ${ne.askerSv[a]} oldu!`));let o=Ng(ne,e);o&&(Wo(ne,"egitim",o),wt(),Ss()||Rt(`\u{1FA96} ${o} asker haz\u0131r`)),Qg()&&Qo(),e-r_>5e3&&(r_=e,wt())}if(e_++,br.shadowMap.needsUpdate=Ss()||tl||e_%8===0,tl=!1,wg(!Ss()),Ss()){Zg(i,t),br.render(nn,pi);return}Rg(ne.ordu,ne.yapilar.filter(n=>n.id==="ordu_kampi"&&n.sv>0&&(!st||st.uid!==n.uid)).map(n=>({x:n.x,z:n.z})),t,i);for(let n of Ft.values()){for(let s of n.iskeleAnim)s(i);if(n.yapi.insa)continue;let r=va(n.yapi,e);if(!(r&&r.miktar>=r.tampon))for(let s of n.anim)s(i)}if(st&&st.uid===null)for(let n of st.anim)n(i);Xi.visible&&(ep.opacity=.4+Math.sin(i*5)*.15),YE(e),br.render(nn,pi)});Kf.length&&setTimeout(()=>VE(Kf),1200);l_&&setTimeout(()=>Rt("Yeni s\xFCr\xFCm: deneme bah\xE7esi s\u0131f\u0131rland\u0131 \u2014 Ev art\u0131k yaln\u0131z kaynakla y\xFCkselir"),1500);sg("./",i=>{let e=document.getElementById("yukleniyor");e&&(e.textContent=`Ada y\xFCkleniyor\u2026 %${Math.round(i*100)}`)},[ne.ev]).catch(()=>0).finally(()=>{qi(),Cg(),document.getElementById("yukleniyor")?.remove(),ne.ev<20&&Fo(ne.ev+1)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
