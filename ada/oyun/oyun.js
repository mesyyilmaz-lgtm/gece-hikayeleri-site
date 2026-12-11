var Y_=Object.defineProperty;var q_=(i,e,t)=>e in i?Y_(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var On=(i,e,t)=>q_(i,typeof e!="symbol"?e+"":e,t);var Di=!1,K_=matchMedia("(pointer: coarse)").matches,In=()=>Di?innerHeight:innerWidth,Mn=()=>Di?innerWidth:innerHeight;function wt(i){return Di?{x:i.clientY,y:innerWidth-i.clientX}:{x:i.clientX,y:i.clientY}}function io(i){let e=i.getBoundingClientRect();return Di?{left:e.top,top:innerWidth-e.right,width:e.height,height:e.width}:{left:e.left,top:e.top,width:e.width,height:e.height}}function Dl(){let i=Di;Di=K_&&innerHeight>innerWidth,document.body.classList.toggle("donuk",Di),document.body.style.width=Di?innerHeight+"px":"",document.body.style.height=Di?innerWidth+"px":"";let e=document.documentElement.style;return e.setProperty("--eh",Mn()/100+"px"),e.setProperty("--ew",In()/100+"px"),document.body.classList.toggle("alcak",Mn()<=430),i!==Di}Dl();addEventListener("pointerdown",function i(){removeEventListener("pointerdown",i,!0);let e=document.documentElement;!matchMedia("(pointer: coarse)").matches||!e.requestFullscreen||document.fullscreenElement||e.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>0)).catch(()=>0)},!0);var i0=0,Ed=1,s0=2;var Rr=1,r0=2,ka=3,Wi=0,_n=1,Bn=2,kr=0,Ca=1,Td=2,Ad=3,wd=4,a0=5;var Cr=100,o0=101,l0=102,c0=103,u0=104,h0=200,d0=201,f0=202,p0=203,Rd=204,kd=205,m0=206,g0=207,y0=208,_0=209,x0=210,v0=211,b0=212,M0=213,S0=214,dc=0,fc=1,pc=2,da=3,mc=4,gc=5,yc=6,_c=7,Oc=0,E0=1,T0=2,Xi=0,Cd=1,Id=2,Ld=3,Pd=4,Nd=5,Dd=6,Ud=7,hd="attached",A0="detached",Od=300,Ir=301,Ia=302,Fc=303,zc=304,Xs=1e3,hi=1001,fa=1002,Ht=1003,Bc=1004;var Lr=1005;var en=1006,La=1007;var mi=1008;var Hn=1009,Fd=1010,zd=1011,Pa=1012,Hc=1013,Ci=1014,ti=1015,Ii=1016,Gc=1017,Vc=1018,Pr=1020,Bd=35902,Hd=35899,Gd=1021,Vd=1022,Gn=1023,ps=1026,ws=1027,Wc=1028,Xc=1029,Qs=1030,$c=1031;var Yc=1033,Xo=33776,$o=33777,Yo=33778,qo=33779,qc=35840,Kc=35841,Zc=35842,Jc=35843,jc=36196,Qc=37492,eu=37496,tu=37488,nu=37489,Ko=37490,iu=37491,su=37808,ru=37809,au=37810,ou=37811,lu=37812,cu=37813,uu=37814,hu=37815,du=37816,fu=37817,pu=37818,mu=37819,gu=37820,yu=37821,_u=36492,xu=36494,vu=36495,bu=36283,Mu=36284,Zo=36285,Su=36286;var br=2300,Mr=2301,uc=2302,dd=2303,fd=2400,pd=2401,md=2402,w0=2500;var Wd=0,Jo=1,Na=2,R0=3200;var Da=0,k0=1,Rs="",zt="srgb",gn="srgb-linear",xo="linear",xt="srgb";var hc=7680;var C0=519,I0=512,L0=513,P0=514,Xd=515,N0=516,D0=517,$d=518,Yd=519,qd=35044;var Kd="300 es",di=2e3,pa=2001;function Z_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function J_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function U0(){let i=ma("canvas");return i.style.display="block",i}var fm={},ga=null;function vo(...i){let e="THREE."+i.shift();ga?ga("log",e,...i):console.log(e,...i)}function O0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=O0(i);let e="THREE."+i.shift();if(ga)ga("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=O0(i);let e="THREE."+i.shift();if(ga)ga("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vr(...i){let e=i.join(" ");e in fm||(fm[e]=!0,Le(...i))}function F0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var z0={[dc]:dc,[pc]:yc,[mc]:mc,[da]:gc,[fc]:fc,[yc]:pc,[_c]:_c,[gc]:da},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pm=1234567,yo=Math.PI/180,Sr=180/Math.PI;function $i(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Zd(i,e){return(i%e+e)%e}function j_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Q_(i,e,t){return i!==e?(t-i)/(e-i):0}function _o(i,e,t){return(1-t)*i+t*e}function ex(i,e,t,n){return _o(i,e,1-Math.exp(-t*n))}function tx(i,e=1){return e-Math.abs(Zd(i,e*2)-e)}function nx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ix(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rx(i,e){return i+Math.random()*(e-i)}function ax(i){return i*(.5-Math.random())}function ox(i){i!==void 0&&(pm=i);let e=pm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lx(i){return i*yo}function cx(i){return i*Sr}function ux(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function hx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Eu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jd(i,e){if(e.constructor===Float32Array)return i;let t=Eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qd(i,e){if(e.constructor===Float32Array)return i;let t=Eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Tu={DEG2RAD:yo,RAD2DEG:Sr,generateUUID:$i,clamp:rt,euclideanModulo:Zd,mapLinear:j_,inverseLerp:Q_,lerp:_o,damp:ex,pingpong:tx,smoothstep:nx,smootherstep:ix,randInt:sx,randFloat:rx,randFloatSpread:ax,seededRandom:ox,degToRad:lx,radToDeg:cx,isPowerOfTwo:ux,ceilPowerOfTwo:hx,floorPowerOfTwo:Jd,setQuaternionFromProperEuler:dx,normalize:Qd,denormalize:jd},rf=class rf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rf.prototype.isVector2=!0;var Ne=rf,Pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||l!==d||c!==f||u!==g){let p=l*d+c*f+u*g+h*_;p<0&&(d=-d,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let x=Math.acos(p),E=Math.sin(x);m=Math.sin(m*x)/E,o=Math.sin(o*x)/E,l=l*m+d*o,c=c*m+f*o,u=u*m+g*o,h=h*m+_*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+g*o,h=h*m+_*o;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},af=class af{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bh.copy(this).projectOnVector(e),this.sub(Bh)}reflect(e){return this.sub(Bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};af.prototype.isVector3=!0;var D=af,Bh=new D,mm=new Pn,of=class of{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],x=s[1],E=s[4],v=s[7],T=s[2],A=s[5],y=s[8];return r[0]=a*_+o*x+l*T,r[3]=a*p+o*E+l*A,r[6]=a*m+o*v+l*y,r[1]=c*_+u*x+h*T,r[4]=c*p+u*E+h*A,r[7]=c*m+u*v+h*y,r[2]=d*_+f*x+g*T,r[5]=d*p+f*E+g*A,r[8]=d*m+f*v+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(e,t)),this}rotate(e){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-e)),this}translate(e,t){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};of.prototype.isMatrix3=!0;var Ve=of,Hh=new Ve,gm=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ym=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fx(){let i={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=ha(s.r),s.g=ha(s.g),s.b=ha(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gn]:{primaries:e,whitePoint:n,transfer:xo,toXYZ:gm,fromXYZ:ym,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:gm,fromXYZ:ym,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var qe=fx();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ha(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yr,xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yr===void 0&&(Yr=ma("canvas")),Yr.width=e.width,Yr.height=e.height;let s=Yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},px=0,ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=$i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gh(s[a].image)):r.push(Gh(s[a]))}else r=Gh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var mx=0,Vh=new D,hn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hi,s=hi,r=en,a=mi,o=Gn,l=Hn,c=i.DEFAULT_ANISOTROPY,u=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=$i(),this.name="",this.source=new ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Od;hn.DEFAULT_ANISOTROPY=1;var lf=class lf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,v=(f+1)/2,T=(m+1)/2,A=(u+d)/4,y=(h+_)/4,b=(g+p)/4;return E>v&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=y/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=y/r,s=b/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lf.prototype.isVector4=!0;var St=lf,vc=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ya(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Uc=class Uc{constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,p)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qr.setFromMatrixColumn(e,0).length(),r=1/qr.setFromMatrixColumn(e,1).length(),a=1/qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gx,e,yx)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),zs.crossVectors(n,qn),zs.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),zs.crossVectors(n,qn)),zs.normalize(),Ul.crossVectors(qn,zs),s[0]=zs.x,s[4]=Ul.x,s[8]=qn.x,s[1]=zs.y,s[5]=Ul.y,s[9]=qn.y,s[2]=zs.z,s[6]=Ul.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],x=n[3],E=n[7],v=n[11],T=n[15],A=s[0],y=s[4],b=s[8],C=s[12],R=s[1],P=s[5],F=s[9],U=s[13],k=s[2],H=s[6],$=s[10],B=s[14],ie=s[3],q=s[7],L=s[11],z=s[15];return r[0]=a*A+o*R+l*k+c*ie,r[4]=a*y+o*P+l*H+c*q,r[8]=a*b+o*F+l*$+c*L,r[12]=a*C+o*U+l*B+c*z,r[1]=u*A+h*R+d*k+f*ie,r[5]=u*y+h*P+d*H+f*q,r[9]=u*b+h*F+d*$+f*L,r[13]=u*C+h*U+d*B+f*z,r[2]=g*A+_*R+p*k+m*ie,r[6]=g*y+_*P+p*H+m*q,r[10]=g*b+_*F+p*$+m*L,r[14]=g*C+_*U+p*B+m*z,r[3]=x*A+E*R+v*k+T*ie,r[7]=x*y+E*P+v*H+T*q,r[11]=x*b+E*F+v*$+T*L,r[15]=x*C+E*U+v*B+T*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15],x=l*f-c*d,E=o*f-c*h,v=o*d-l*h,T=a*f-c*u,A=a*d-l*u,y=a*h-o*u;return t*(_*x-p*E+m*v)-n*(g*x-p*T+m*A)+s*(g*E-_*T+m*y)-r*(g*v-_*A+p*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],x=t*o-n*a,E=t*l-s*a,v=t*c-r*a,T=n*l-s*o,A=n*c-r*o,y=s*c-r*l,b=u*_-h*g,C=u*p-d*g,R=u*m-f*g,P=h*p-d*_,F=h*m-f*_,U=d*m-f*p,k=x*U-E*F+v*P+T*R-A*C+y*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/k;return e[0]=(o*U-l*F+c*P)*H,e[1]=(s*F-n*U-r*P)*H,e[2]=(_*y-p*A+m*T)*H,e[3]=(d*A-h*y-f*T)*H,e[4]=(l*R-a*U-c*C)*H,e[5]=(t*U-s*R+r*C)*H,e[6]=(p*v-g*y-m*E)*H,e[7]=(u*y-d*v+f*E)*H,e[8]=(a*F-o*R+c*b)*H,e[9]=(n*R-t*F-r*b)*H,e[10]=(g*A-_*v+m*x)*H,e[11]=(h*v-u*A-f*x)*H,e[12]=(o*C-a*P-l*b)*H,e[13]=(t*P-n*C+s*b)*H,e[14]=(_*E-g*T-p*x)*H,e[15]=(u*T-h*E+d*x)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,_=a*u,p=a*h,m=o*h,x=l*c,E=l*u,v=l*h,T=n.x,A=n.y,y=n.z;return s[0]=(1-(_+m))*T,s[1]=(f+v)*T,s[2]=(g-E)*T,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(d+m))*A,s[6]=(p+x)*A,s[7]=0,s[8]=(g+E)*y,s[9]=(p-x)*y,s[10]=(1-(d+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=qr.set(s[0],s[1],s[2]).length(),o=qr.set(s[4],s[5],s[6]).length(),l=qr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ai.copy(this);let c=1/a,u=1/o,h=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=h,Ai.elements[9]*=h,Ai.elements[10]*=h,t.setFromRotationMatrix(Ai),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=di,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===di)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===pa)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=di,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===di)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===pa)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Uc.prototype.isMatrix4=!0;var Be=Uc,qr=new D,Ai=new Be,gx=new D(0,0,0),yx=new D(1,1,1),zs=new D,Ul=new D,qn=new D,_m=new Be,xm=new Pn,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _m.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_m,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xm.setFromEuler(this),this.setFromQuaternion(xm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_x=0,vm=new D,Kr=new Pn,as=new Be,Ol=new D,so=new D,xx=new D,vx=new Pn,bm=new D(1,0,0),Mm=new D(0,1,0),Sm=new D(0,0,1),Em={type:"added"},bx={type:"removed"},Zr={type:"childadded",child:null},Wh={type:"childremoved",child:null},kt=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new fi,n=new Pn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ve}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(bm,e)}rotateY(e){return this.rotateOnAxis(Mm,e)}rotateZ(e){return this.rotateOnAxis(Sm,e)}translateOnAxis(e,t){return vm.copy(e).applyQuaternion(this.quaternion),this.position.add(vm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bm,e)}translateY(e){return this.translateOnAxis(Mm,e)}translateZ(e){return this.translateOnAxis(Sm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ol.copy(e):Ol.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(so,Ol,this.up):as.lookAt(Ol,so,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(as),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Em),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bx),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Em),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,xx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,vx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};kt.DEFAULT_UP=new D(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ze=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mx={type:"move"},xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},B0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function Xh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=Zd(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xh(a,r,e+1/3),this.g=Xh(a,r,e),this.b=Xh(a,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=B0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return qe.workingToColorSpace(En.copy(this),e),Math.round(rt(En.r*255,0,255))*65536+Math.round(rt(En.g*255,0,255))*256+Math.round(rt(En.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=zt){qe.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bs),this.setHSL(Bs.h+e,Bs.s+t,Bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bs),e.getHSL(Fl);let n=_o(Bs.h,Fl.h,t),s=_o(Bs.s,Fl.s,t),r=_o(Bs.l,Fl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Te;Te.NAMES=B0;var Mo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},So=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new D,os=new D,$h=new D,ls=new D,Jr=new D,jr=new D,Tm=new D,Yh=new D,qh=new D,Kh=new D,Zh=new St,Jh=new St,jh=new St,ds=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),os.subVectors(n,t),$h.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(os),l=wi.dot($h),c=os.dot(os),u=os.dot($h),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(a,ls.y),l.addScaledVector(o,ls.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Zh.setScalar(0),Jh.setScalar(0),jh.setScalar(0),Zh.fromBufferAttribute(e,t),Jh.fromBufferAttribute(e,n),jh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Zh,r.x),a.addScaledVector(Jh,r.y),a.addScaledVector(jh,r.z),a}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),os.subVectors(e,t),wi.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),wi.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Jr.subVectors(s,n),jr.subVectors(r,n),Yh.subVectors(e,n);let l=Jr.dot(Yh),c=jr.dot(Yh);if(l<=0&&c<=0)return t.copy(n);qh.subVectors(e,s);let u=Jr.dot(qh),h=jr.dot(qh);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Jr,a);Kh.subVectors(e,r);let f=Jr.dot(Kh),g=jr.dot(Kh);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(jr,o);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Tm.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Tm,o);let m=1/(p+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(Jr,a).addScaledVector(jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ri):Ri.fromBufferAttribute(r,a),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zl.copy(n.boundingBox)),zl.applyMatrix4(e.matrixWorld),this.union(zl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),Bl.subVectors(this.max,ro),Qr.subVectors(e.a,ro),ea.subVectors(e.b,ro),ta.subVectors(e.c,ro),Hs.subVectors(ea,Qr),Gs.subVectors(ta,ea),gr.subVectors(Qr,ta);let t=[0,-Hs.z,Hs.y,0,-Gs.z,Gs.y,0,-gr.z,gr.y,Hs.z,0,-Hs.x,Gs.z,0,-Gs.x,gr.z,0,-gr.x,-Hs.y,Hs.x,0,-Gs.y,Gs.x,0,-gr.y,gr.x,0];return!Qh(t,Qr,ea,ta,Bl)||(t=[1,0,0,0,1,0,0,0,1],!Qh(t,Qr,ea,ta,Bl))?!1:(Hl.crossVectors(Hs,Gs),t=[Hl.x,Hl.y,Hl.z],Qh(t,Qr,ea,ta,Bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new D,new D,new D,new D,new D,new D,new D,new D],Ri=new D,zl=new Zt,Qr=new D,ea=new D,ta=new D,Hs=new D,Gs=new D,gr=new D,ro=new D,Bl=new D,Hl=new D,yr=new D;function Qh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yr.fromArray(i,r);let o=s.x*Math.abs(yr.x)+s.y*Math.abs(yr.y)+s.z*Math.abs(yr.z),l=e.dot(yr),c=t.dot(yr),u=n.dot(yr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Kt=new D,Gl=new Ne,Sx=0,Bt=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qd,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?Eu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gl.fromBufferAttribute(this,t),Gl.applyMatrix3(e),this.setXY(t,Gl.x,Gl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.array)}};var Eo=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var To=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ex=new Zt,ao=new D,ed=new D,Fn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ex.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(ed)),this.expandByPoint(ao.copy(e.center).sub(ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tx=0,ui=new Be,td=new kt,na=new D,Kn=new Zt,oo=new Zt,un=new D,vt=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Z_(e)?To:Eo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return td.lookAt(e),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];oo.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Kn.min,oo.min),Kn.expandByPoint(un),un.addVectors(Kn.max,oo.max),Kn.expandByPoint(un)):(Kn.expandByPoint(oo.min),Kn.expandByPoint(oo.max))}Kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)un.fromBufferAttribute(o,c),l&&(na.fromBufferAttribute(e,c),un.add(na)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;let u=new D,h=new D,d=new D,f=new Ne,g=new Ne,_=new Ne,p=new D,m=new D;function x(C,R,P){c[C]=c[R]=c[P]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,P),h.sub(u),d.sub(u),g.sub(f),_.sub(f);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(F),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(F),o[C].add(p),o[R].add(p),o[P].add(p),l[C].add(m),l[R].add(m),l[P].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,R=E.length;C<R;++C){let P=E[C],F=P.start,U=P.count;for(let k=F,H=F+U;k<H;k+=3)x(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new D,T=new D,A=new D,y=new D;function b(C){A.fromBufferAttribute(s,C),y.copy(A);let R=o[C];v.copy(R),v.sub(A.multiplyScalar(A.dot(R))).normalize(),T.crossVectors(y,R);let F=T.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,F)}for(let C=0,R=n.count;C<R;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new Bt(d,u,h)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qd,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Am(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Am(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Am(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=$i()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new D,zi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Eu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.data.array)}},nd=new D,Ax=new D,wx=new Ve,Zn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nd.subVectors(n,t).cross(Ax.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(nd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wx.getNormalMatrix(e),s=this.coplanarPoint(nd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rx=0,yn=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Ca,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rd,this.blendDst=kd,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=C0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hc,this.stencilZFail=hc,this.stencilZPass=hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Er=class extends yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ia,lo=new D,sa=new D,ra=new D,aa=new Ne,co=new Ne,H0=new Be,Vl=new D,uo=new D,Wl=new D,wm=new Ne,id=new Ne,Rm=new Ne,va=class extends kt{constructor(e=new Er){if(super(),this.isSprite=!0,this.type="Sprite",ia===void 0){ia=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ms(t,5);ia.setIndex([0,1,2,0,2,3]),ia.setAttribute("position",new zi(n,3,0,!1)),ia.setAttribute("uv",new zi(n,2,3,!1))}this.geometry=ia,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),H0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ra.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-ra.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Xl(Vl.set(-.5,-.5,0),ra,a,sa,s,r),Xl(uo.set(.5,-.5,0),ra,a,sa,s,r),Xl(Wl.set(.5,.5,0),ra,a,sa,s,r),wm.set(0,0),id.set(1,0),Rm.set(1,1);let o=e.ray.intersectTriangle(Vl,uo,Wl,!1,lo);if(o===null&&(Xl(uo.set(-.5,.5,0),ra,a,sa,s,r),id.set(0,1),o=e.ray.intersectTriangle(Vl,Wl,uo,!1,lo),o===null))return;let l=e.ray.origin.distanceTo(lo);l<e.near||l>e.far||t.push({distance:l,point:lo.clone(),uv:ds.getInterpolation(lo,Vl,uo,Wl,wm,id,Rm,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Xl(i,e,t,n,s,r){aa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(co.x=r*aa.x-s*aa.y,co.y=s*aa.x+r*aa.y):co.copy(aa),i.copy(e),i.x+=co.x,i.y+=co.y,i.applyMatrix4(H0)}var us=new D,sd=new D,$l=new D,Yl=new D,$s=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sd.copy(e).add(t).multiplyScalar(.5),$l.copy(t).sub(e).normalize(),Yl.copy(this.origin).sub(sd);let r=e.distanceTo(t)*.5,a=-this.direction.dot($l),o=Yl.dot(this.direction),l=-Yl.dot($l),c=Yl.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sd).addScaledVector($l,d),f}intersectSphere(e,t){if(e.radius<0)return null;us.subVectors(e.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=n.x-a.x,x=n.y-a.y,E=n.z-a.z,v=Math.abs(l),T=Math.abs(c),A=Math.abs(u),y,b,C,R,P,F,U,k,H,$,B,ie;if(v>=T&&v>=A?(C=l,F=h,H=g,ie=m,l>=0?(y=c,b=u,R=d,P=f,U=_,k=p,$=x,B=E):(y=u,b=c,R=f,P=d,U=p,k=_,$=E,B=x)):T>=A?(C=c,F=d,H=_,ie=x,c>=0?(y=u,b=l,R=f,P=h,U=p,k=g,$=E,B=m):(y=l,b=u,R=h,P=f,U=g,k=p,$=m,B=E)):(C=u,F=f,H=p,ie=E,u>=0?(y=l,b=c,R=h,P=d,U=g,k=_,$=m,B=x):(y=c,b=l,R=d,P=h,U=_,k=g,$=x,B=m)),C===0)return null;let q=y/C,L=b/C,z=1/C,Q=R-q*F,re=P-L*F,W=U-q*H,J=k-L*H,ge=$-q*ie,Ee=B-L*ie,oe=ge*J-Ee*W,Me=Q*Ee-re*ge,pt=W*re-J*Q;if(s){if(oe<0||Me<0||pt<0)return null}else if((oe<0||Me<0||pt<0)&&(oe>0||Me>0||pt>0))return null;let Oe=oe+Me+pt;if(Oe===0)return null;let mt=z*(oe*F+Me*H+pt*ie);return(Oe>0?mt<0:mt>0)?null:this.at(mt/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},km=new Be,_r=new $s,ql=new Fn,Cm=new D,Kl=new D,Zl=new D,Jl=new D,rd=new D,jl=new D,Im=new D,Ql=new D,Ae=class extends kt{constructor(e=new vt,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){jl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(rd.fromBufferAttribute(h,e),a?jl.addScaledVector(rd,u):jl.addScaledVector(rd.sub(t),u))}t.add(jl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ql.copy(n.boundingSphere),ql.applyMatrix4(r),_r.copy(e.ray).recast(e.near),!(ql.containsPoint(_r.origin)===!1&&(_r.intersectSphere(ql,Cm)===null||_r.origin.distanceToSquared(Cm)>(e.far-e.near)**2))&&(km.copy(r).invert(),_r.copy(e.ray).applyMatrix4(km),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,T=E;v<T;v+=3){let A=o.getX(v),y=o.getX(v+1),b=o.getX(v+2);s=ec(this,m,e,n,c,u,h,A,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=o.getX(p),E=o.getX(p+1),v=o.getX(p+2);s=ec(this,a,e,n,c,u,h,x,E,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,T=E;v<T;v+=3){let A=v,y=v+1,b=v+2;s=ec(this,m,e,n,c,u,h,A,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let x=p,E=p+1,v=p+2;s=ec(this,a,e,n,c,u,h,x,E,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function kx(i,e,t,n,s,r,a,o){let l;if(e.side===_n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Wi,o),l===null)return null;Ql.copy(o),Ql.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ql);return c<t.near||c>t.far?null:{distance:c,point:Ql.clone(),object:i}}function ec(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Kl),i.getVertexPosition(l,Zl),i.getVertexPosition(c,Jl);let u=kx(i,e,t,n,Kl,Zl,Jl,Im);if(u){let h=new D;ds.getBarycoord(Im,Kl,Zl,Jl,h),s&&(u.uv=ds.getInterpolatedAttribute(s,o,l,c,h,new Ne)),r&&(u.uv1=ds.getInterpolatedAttribute(r,o,l,c,h,new Ne)),a&&(u.normal=ds.getInterpolatedAttribute(a,o,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};ds.getNormal(Kl,Zl,Jl,d.normal),u.face=d,u.barycoord=h}return u}var ho=new St,Lm=new St,Pm=new St,Cx=new St,Nm=new Be,tc=new D,ad=new Fn,Dm=new Be,od=new $s,Ao=class extends Ae{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hd,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tc),this.boundingBox.expandByPoint(tc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tc),this.boundingSphere.expandByPoint(tc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ad.copy(this.boundingSphere),ad.applyMatrix4(s),e.ray.intersectsSphere(ad)!==!1&&(Dm.copy(s).invert(),od.copy(e.ray).applyMatrix4(Dm),!(this.boundingBox!==null&&od.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,od)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===A0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Lm.fromBufferAttribute(s.attributes.skinIndex,e),Pm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ho.copy(t),t.set(0,0,0,0)):(ho.set(t.x,t.y,t.z,1),t.set(0,0,0)),ho.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Pm.getComponent(r);if(a!==0){let o=Lm.getComponent(r);Nm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Cx.copy(ho).applyMatrix4(Nm),a)}}return t.isVector4&&(t.w=ho.w),t.applyMatrix4(this.bindMatrixInverse)}},ba=class extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ys=class extends hn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ht,u=Ht,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Um=new Be,Ix=new Be,wo=class i{constructor(e=[],t=[]){this.uuid=$i(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ix;Um.multiplyMatrices(o,t[r]),Um.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ys(t,e,e,Gn,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Le("Skeleton: No bone found with UUID:",r),a=new ba),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},gs=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new Be,Om=new Be,nc=[],Fm=new Zt,Lx=new Be,fo=new Ae,po=new Fn,qs=class extends Ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),Fm.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(Fm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),po.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),e.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oa),Om.multiplyMatrices(n,oa),fo.matrixWorld=Om,fo.raycast(e,nc);for(let a=0,o=nc.length;a<o;a++){let l=nc[a];l.instanceId=r,l.object=this,t.push(l)}nc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(s*this.count),s,this.count,Wc,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xr=new Fn,Px=new Ne(.5,.5),ic=new D,Ks=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],x=r[12],E=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-a,f-u,m-g,T-x).normalize(),s[1].setComponents(c+a,f+u,m+g,T+x).normalize(),s[2].setComponents(c+o,f+h,m+_,T+E).normalize(),s[3].setComponents(c-o,f-h,m-_,T-E).normalize(),n)s[4].setComponents(l,d,p,v).normalize(),s[5].setComponents(c-l,f-d,m-p,T-v).normalize();else if(s[4].setComponents(c-l,f-d,m-p,T-v).normalize(),t===di)s[5].setComponents(c+l,f+d,m+p,T+v).normalize();else if(t===pa)s[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=Px.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ic.x=s.normal.x>0?e.max.x:e.min.x,ic.y=s.normal.y>0?e.max.y:e.min.y,ic.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zm=new Be,Mc=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ks),n[s].setFromProjectionMatrix(zm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ks),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ys=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sc=new D,Ec=new D,Bm=new Be,mo=new $s,sc=new Fn,ld=new D,Hm=new D,_s=class extends kt{constructor(e=new vt,t=new ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Sc.fromBufferAttribute(t,s-1),Ec.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Sc.distanceTo(Ec);e.setAttribute("lineDistance",new tt(n,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(s),sc.radius+=r,e.ray.intersectsSphere(sc)===!1)return;Bm.copy(s).invert(),mo.copy(e.ray).applyMatrix4(Bm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){let m=u.getX(_),x=u.getX(_+1),E=rc(this,e,mo,l,m,x,_);E&&t.push(E)}if(this.isLineLoop){let _=u.getX(g-1),p=u.getX(f),m=rc(this,e,mo,l,_,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){let m=rc(this,e,mo,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=rc(this,e,mo,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Sc.fromBufferAttribute(o,s),Ec.fromBufferAttribute(o,r),t.distanceSqToSegment(Sc,Ec,ld,Hm)>n)return;ld.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ld);if(!(c<e.near||c>e.far))return{distance:c,point:Hm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Gm=new D,Vm=new D,Ma=class extends _s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gm.fromBufferAttribute(t,s),Vm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gm.distanceTo(Vm);e.setAttribute("lineDistance",new tt(n,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ro=class extends _s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Sa=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wm=new Be,gd=new $s,ac=new Fn,oc=new D,ko=class extends kt{constructor(e=new vt,t=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;Wm.copy(s).invert(),gd.copy(e.ray).applyMatrix4(Wm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let p=c.getX(g);oc.fromBufferAttribute(h,p),Xm(oc,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,_=f;g<_;g++)oc.fromBufferAttribute(h,g),Xm(oc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xm(i,e,t,n,s,r,a){let o=gd.distanceSqToPoint(i);if(o<t){let l=new D;gd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Co=class extends hn{constructor(e=[],t=Ir,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var xs=class extends hn{constructor(e,t,n=Ci,s,r,a,o=Ht,l=Ht,c,u=ps,h=1){if(u!==ps&&u!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Io=class extends xs{constructor(e,t=Ci,n=Ir,s,r,a=Ht,o=Ht,l,c=ps){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lo=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tn=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2));function g(_,p,m,x,E,v,T,A,y,b,C){let R=v/y,P=T/b,F=v/2,U=T/2,k=A/2,H=y+1,$=b+1,B=0,ie=0,q=new D;for(let L=0;L<$;L++){let z=L*P-U;for(let Q=0;Q<H;Q++){let re=Q*R-F;q[_]=re*x,q[p]=z*E,q[m]=k,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[m]=A>0?1:-1,u.push(q.x,q.y,q.z),h.push(Q/y),h.push(1-L/b),B+=1}}for(let L=0;L<b;L++)for(let z=0;z<y;z++){let Q=d+z+H*L,re=d+z+H*(L+1),W=d+(z+1)+H*(L+1),J=d+(z+1)+H*L;l.push(Q,re,J),l.push(re,W,J),ie+=6}o.addGroup(f,ie,C),f+=ie,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Po=class i extends vt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,g=n*2+r,_=s+1,p=new D,m=new D;for(let x=0;x<=g;x++){let E=0,v=0,T=0,A=0;if(x<=n){let C=x/n,R=C*Math.PI/2;v=-u-e*Math.cos(R),T=e*Math.sin(R),A=-e*Math.cos(R),E=C*h}else if(x<=n+r){let C=(x-n)/r;v=-u+C*t,T=e,A=0,E=h+C*d}else{let C=(x-n-r)/n,R=C*Math.PI/2;v=u+e*Math.sin(R),T=e*Math.cos(R),A=e*Math.sin(R),E=h+d+C*h}let y=Math.max(0,Math.min(1,E/f)),b=0;x===0?b=.5/s:x===g&&(b=-.5/s);for(let C=0;C<=s;C++){let R=C/s,P=R*Math.PI*2,F=Math.sin(P),U=Math.cos(P);m.x=-T*U,m.y=v,m.z=T*F,o.push(m.x,m.y,m.z),p.set(-T*U,A,T*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+b,y)}if(x>0){let C=(x-1)*_;for(let R=0;R<s;R++){let P=C+R,F=C+R+1,U=x*_+R,k=x*_+R+1;a.push(P,F,U),a.push(F,k,U)}}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},No=class i extends vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,u=new Ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jn=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,_=[],p=n/2,m=0;x(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function x(){let v=new D,T=new D,A=0,y=(t-e)/n;for(let b=0;b<=r;b++){let C=[],R=b/r,P=R*(t-e)+e;for(let F=0;F<=s;F++){let U=F/s,k=U*l+o,H=Math.sin(k),$=Math.cos(k);T.x=P*H,T.y=-R*n+p,T.z=P*$,h.push(T.x,T.y,T.z),v.set(H,y,$).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-R),C.push(g++)}_.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let R=_[C][b],P=_[C+1][b],F=_[C+1][b+1],U=_[C][b+1];(e>0||C!==0)&&(u.push(R,P,U),A+=3),(t>0||C!==r-1)&&(u.push(P,F,U),A+=3)}c.addGroup(m,A,0),m+=A}function E(v){let T=g,A=new Ne,y=new D,b=0,C=v===!0?e:t,R=v===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;let P=g;for(let F=0;F<=s;F++){let k=F/s*l+o,H=Math.cos(k),$=Math.sin(k);y.x=C*$,y.y=p*R,y.z=C*H,h.push(y.x,y.y,y.z),d.push(0,R,0),A.x=H*.5+.5,A.y=$*.5*R+.5,f.push(A.x,A.y),g++}for(let F=0;F<s;F++){let U=T+F,k=P+F;v===!0?u.push(k,k+1,U):u.push(k+1,k,U),b+=3}c.addGroup(m,b,v===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vs=class i extends jn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ea=class i extends vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let E=new D,v=new D,T=new D;for(let A=0;A<t.length;A+=3)f(t[A+0],E),f(t[A+1],v),f(t[A+2],T),l(E,v,T,x)}function l(x,E,v,T){let A=T+1,y=[];for(let b=0;b<=A;b++){y[b]=[];let C=x.clone().lerp(v,b/A),R=E.clone().lerp(v,b/A),P=A-b;for(let F=0;F<=P;F++)F===0&&b===A?y[b][F]=C:y[b][F]=C.clone().lerp(R,F/P)}for(let b=0;b<A;b++)for(let C=0;C<2*(A-b)-1;C++){let R=Math.floor(C/2);C%2===0?(d(y[b][R+1]),d(y[b+1][R]),d(y[b][R])):(d(y[b][R+1]),d(y[b+1][R+1]),d(y[b+1][R]))}}function c(x){let E=new D;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(x),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function u(){let x=new D;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let v=p(x)/2/Math.PI+.5,T=m(x)/Math.PI+.5;a.push(v,1-T)}g(),h()}function h(){for(let x=0;x<a.length;x+=6){let E=a[x+0],v=a[x+2],T=a[x+4],A=Math.max(E,v,T),y=Math.min(E,v,T);A>.9&&y<.1&&(E<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,E){let v=x*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function g(){let x=new D,E=new D,v=new D,T=new D,A=new Ne,y=new Ne,b=new Ne;for(let C=0,R=0;C<r.length;C+=9,R+=6){x.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),A.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),T.copy(x).add(E).add(v).divideScalar(3);let P=p(T);_(A,R+0,x,P),_(y,R+2,E,P),_(b,R+4,v,P)}}function _(x,E,v,T){T<0&&x.x===1&&(a[E]=x.x-1),v.x===0&&v.z===0&&(a[E]=T/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ta=class i extends Ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bi=class i extends Ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Zs=class i extends Ea{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Hi=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let x=m*d-a;for(let E=0;E<c;E++){let v=E*h-r;g.push(v,-x,0),_.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let E=x+c*m,v=x+c*(m+1),T=x+1+c*(m+1),A=x+1+c*m;f.push(E,v,A),f.push(v,T,A)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Js=class i extends vt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new D,g=new Ne;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let x=m+p,E=x,v=x+n+1,T=x+n+2,A=x+1;o.push(E,v,A),o.push(v,T,A)}}this.setIndex(o),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qn=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new D,d=new D,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let x=[],E=m/n,v=a+E*o,T=e*Math.cos(v),A=Math.sqrt(e*e-T*T),y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let C=b/t,R=s+C*r;h.x=-A*Math.cos(R),h.y=T,h.z=A*Math.sin(R),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(C+y,1-E),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let E=u[m][x+1],v=u[m][x],T=u[m+1][x],A=u[m+1][x+1];(m!==0||a>0)&&f.push(E,v,A),(m!==n-1||l<Math.PI)&&f.push(v,T,A)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(_,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if($m(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if($m(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Tn(i){let e={};for(let t=0;t<i.length;t++){let n=Nr(i[t]);for(let s in n)e[s]=n[s]}return e}function $m(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Nx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ef(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var G0={clone:Nr,merge:Tn},Dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gi=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dx,this.fragmentShader=Ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=Nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tc=class extends Gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tr=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nn=class extends Tr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Aa=class extends yn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Te(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ki=class extends yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ac=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=R0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wc=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ws(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ox(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ym(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Fx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rc=class extends Vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fd,endingEnd:fd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pd:r=e,o=2*t-n;break;case md:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pd:a=e,l=2*n-t;break;case md:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,x=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,E=(-1-f)*p+(1.5+f)*_+.5*g,v=f*p-f*_;for(let T=0;T!==o;++T)r[T]=m*a[u+T]+x*a[c+T]+E*a[l+T]+v*a[h+T];return r}},kc=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Cc=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ic=class extends Vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*d+g*2,x=h[m],E=h[m+1],v=e*d+g*2,T=u[v],A=u[v+1],y=Bx(n,t,x,T,s);r[g]=V0(y,_,E,A,p)}return r}};function V0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function zx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Bx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=V0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=zx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ws(t,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ws(e.times,Array),values:Ws(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),go(e.settings)&&(n.settings={inTangents:Ws(e.settings.inTangents,Array),outTangents:Ws(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case Mr:t=this.InterpolantFactoryMethodLinear;break;case uc:t=this.InterpolantFactoryMethodSmooth;break;case dd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Mr;case this.InterpolantFactoryMethodSmooth:return uc;case this.InterpolantFactoryMethodBezier:return dd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;go(this.settings)&&(qm(this.settings.inTangents,e),qm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;go(this.settings)&&(Km(this.settings.inTangents,e),Km(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){He("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&J_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Km(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Mr;var bs=class extends zn{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=br;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Do.prototype.ValueTypeName="color";var Ms=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Ms.prototype.ValueTypeName="number";var Lc=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ss=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}};Ss.prototype.ValueTypeName="quaternion";Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends zn{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=br;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};js.prototype.ValueTypeName="vector";var Uo=class{constructor(e="",t=-1,n=[],s=w0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=$i(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Gx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Ox(l);l=Ym(l,1,u),c=Ym(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ms(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ms;case"vector":case"vector2":case"vector3":case"vector4":return js;case"color":return Do;case"quaternion":return Ss;case"bool":case"boolean":return bs;case"string":return Es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Gx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hx(i.type);if(i.times===void 0){let n=[],s=[];Fx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),go(i.settings)&&(t.settings={inTangents:Ws(i.settings.inTangents,Float32Array),outTangents:Ws(i.settings.outTangents,Float32Array)}),t}var Oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Pc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},W0=new Pc,pi=class{constructor(e){this.manager=e!==void 0?e:W0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs={},yd=class extends Error{constructor(e,t){super(e),this.response=t}},Ts=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Oi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(hs[e]!==void 0){hs[e].push({onLoad:t,onProgress:n,onError:s});return}hs[e]=[],hs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=hs[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,p=new ReadableStream({start(m){x();function x(){h.read().then(({done:E,value:v})=>{if(E)m.close();else{_+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let A=0,y=u.length;A<y;A++){let b=u[A];b.onProgress&&b.onProgress(T)}m.enqueue(v),x()}},E=>{m.error(E)})}}});return new Response(p)}else throw new yd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Oi.add(`file:${e}`,c);let u=hs[e];delete hs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=hs[e];if(u===void 0)throw this.manager.itemError(e),c;delete hs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var la=new WeakMap,Nc=class extends pi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=la.get(a);h===void 0&&(h=[],la.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=ma("img");function l(){u(),t&&t(this);let h=la.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}la.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Oi.remove(`image:${e}`);let d=la.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}la.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Oo=class extends pi{constructor(e){super(e)}load(e,t,n,s){let r=new hn,a=new Nc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ar=class extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fo=class extends Ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cd=new Be,Jm=new D,jm=new D,wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jm),jm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){cd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(cd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(cd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lc=new D,cc=new Pn,Ui=new D,zo=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lc,cc,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,cc,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(lc,cc,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,cc,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vs=new D,Qm=new Ne,e0=new Ne,mn=class extends zo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z)}getViewSize(e,t){return this.getViewBounds(e,Qm,e0),t.subVectors(e0,Qm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_d=class extends wa{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Sr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Bo=class extends Ar{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _d}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xd=class extends wa{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Ho=class extends Ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},As=class extends zo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vd=class extends wa{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new vd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ei=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ud=new WeakMap,Go=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Oi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{ud.has(a)===!0?(s&&s(ud.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Oi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ud.set(l,c),Oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ca=-90,ua=1,Ra=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(ca,ua,e,t);s.layers=this.layers,this.add(s);let r=new mn(ca,ua,e,t);r.layers=this.layers,this.add(r);let a=new mn(ca,ua,e,t);a.layers=this.layers,this.add(a);let o=new mn(ca,ua,e,t);o.layers=this.layers,this.add(o);let l=new mn(ca,ua,e,t);l.layers=this.layers,this.add(l);let c=new mn(ca,ua,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dc=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var tf="\\[\\]\\.:\\/",Vx=new RegExp("["+tf+"]","g"),nf="[^"+tf+"]",Wx="[^"+tf.replace("\\.","")+"]",Xx=/((?:WC+[\/:])*)/.source.replace("WC",nf),$x=/(WCOD+)?/.source.replace("WCOD",Wx),Yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),Kx=new RegExp("^"+Xx+$x+Yx+qx+"$"),Zx=["material","materials","bones","map"],bd=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vx,"")}static parseTrackName(e){let t=Kx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=bd;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CT=new Float32Array(1);var t0=new Be,Vo=class{constructor(e,t,n=0,s=1/0){this.ray=new $s(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new _a,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return t0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(t0),this}intersectObject(e,t=!0,n=[]){return Md(e,this,n,t),n.sort(n0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Md(e[s],this,n,t);return n.sort(n0),n}};function n0(i,e){return i.distance-e.distance}function Md(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Md(r[a],e,t,!0)}}var cf=class cf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};cf.prototype.isMatrix2=!0;var Sd=cf;var Wo=class extends Ma{constructor(e=10,t=10,n=4473924,s=8947848){n=new Te(n),s=new Te(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,g=-o;d<=t;d++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);let _=d===r?n:s;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}let u=new vt;u.setAttribute("position",new tt(l,3)),u.setAttribute("color",new tt(c,3));let h=new ys({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function sf(i,e,t,n){let s=Jx(n);switch(t){case Gd:return i*e;case Wc:return i*e/s.components*s.byteLength;case Xc:return i*e/s.components*s.byteLength;case Qs:return i*e*2/s.components*s.byteLength;case $c:return i*e*2/s.components*s.byteLength;case Vd:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case Yc:return i*e*4/s.components*s.byteLength;case Xo:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:case Jc:return Math.max(i,16)*Math.max(e,8)/4;case qc:case Zc:return Math.max(i,8)*Math.max(e,8)/2;case jc:case Qc:case tu:case nu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eu:case Ko:case iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ru:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case au:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ou:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case du:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _u:case xu:case vu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bu:case Mu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zo:case Su:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jx(i){switch(i){case Hn:case Fd:return{byteLength:1,components:1};case Pa:case zd:case Ii:return{byteLength:2,components:1};case Gc:case Vc:return{byteLength:2,components:4};case Ci:case Hc:case ti:return{byteLength:4,components:1};case Bd:case Hd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function dg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Qx(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tv=`#ifdef USE_ALPHAHASH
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
#endif`,nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,av=`#ifdef USE_AOMAP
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
#endif`,ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lv=`#ifdef USE_BATCHING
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
#endif`,cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fv=`#ifdef USE_IRIDESCENCE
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
#endif`,pv=`#ifdef USE_BUMPMAP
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sv=`#define PI 3.141592653589793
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
} // validated`,Ev=`vec3 transformedNormal = objectNormal;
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
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bv=`#ifdef USE_GRADIENTMAP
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
}`,Hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xv=`#ifdef USE_ENVMAP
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
#endif`,$v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zv=`PhysicalMaterial material;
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
#endif`,Jv=`uniform sampler2D dfgLUT;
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
}`,jv=`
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
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,eb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ib=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ab=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ob=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cb=`#if defined( USE_POINTS_UV )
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
#endif`,ub=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,db=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fb=`#if defined( USE_MORPHCOLORS )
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
#endif`,pb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mb=`#ifdef USE_MORPHTARGETS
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
#endif`,gb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_b=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mb=`#ifdef USE_NORMALMAP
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
#endif`,Sb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ab=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ib=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ub=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ob=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fb=`float getShadowMask() {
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
}`,zb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bb=`#ifdef USE_SKINNING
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
#endif`,Hb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gb=`#ifdef USE_SKINNING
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
#endif`,Vb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$b=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yb=`#ifdef USE_TRANSMISSION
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
#endif`,qb=`#ifdef USE_TRANSMISSION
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
#endif`,Kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eM=`uniform sampler2D t2D;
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
}`,tM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nM=`uniform float backgroundBlurriness;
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
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`#include <common>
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
}`,aM=`#if DEPTH_PACKING == 3200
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
}`,oM=`#define DISTANCE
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
}`,lM=`#define DISTANCE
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
}`,cM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hM=`uniform float scale;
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
}`,dM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#define LAMBERT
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
}`,gM=`#define LAMBERT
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
}`,yM=`#define MATCAP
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
}`,_M=`#define MATCAP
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
}`,xM=`#define NORMAL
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
}`,vM=`#define NORMAL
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
}`,bM=`#define PHONG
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
}`,MM=`#define PHONG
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
}`,SM=`#define STANDARD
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
}`,EM=`#define STANDARD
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
}`,TM=`#define TOON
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
}`,AM=`#define TOON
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
}`,wM=`uniform float size;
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
}`,RM=`uniform vec3 diffuse;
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
}`,kM=`#include <common>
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
}`,CM=`uniform vec3 color;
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
}`,IM=`uniform float rotation;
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
}`,LM=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:ev,alphahash_pars_fragment:tv,alphamap_fragment:nv,alphamap_pars_fragment:iv,alphatest_fragment:sv,alphatest_pars_fragment:rv,aomap_fragment:av,aomap_pars_fragment:ov,batching_pars_vertex:lv,batching_vertex:cv,begin_vertex:uv,beginnormal_vertex:hv,bsdfs:dv,iridescence_fragment:fv,bumpmap_pars_fragment:pv,clipping_planes_fragment:mv,clipping_planes_pars_fragment:gv,clipping_planes_pars_vertex:yv,clipping_planes_vertex:_v,color_fragment:xv,color_pars_fragment:vv,color_pars_vertex:bv,color_vertex:Mv,common:Sv,defaultnormal_vertex:Ev,displacementmap_pars_vertex:Tv,displacementmap_vertex:Av,emissivemap_fragment:wv,emissivemap_pars_fragment:Rv,colorspace_fragment:kv,colorspace_pars_fragment:Cv,envmap_fragment:Iv,envmap_common_pars_fragment:Lv,envmap_pars_fragment:Pv,envmap_pars_vertex:Nv,envmap_physical_pars_fragment:Xv,envmap_vertex:Dv,fog_vertex:Uv,fog_pars_vertex:Ov,fog_fragment:Fv,fog_pars_fragment:zv,gradientmap_pars_fragment:Bv,lightmap_pars_fragment:Hv,lights_lambert_fragment:Gv,lights_lambert_pars_fragment:Vv,lights_pars_begin:Wv,lights_toon_fragment:$v,lights_toon_pars_fragment:Yv,lights_phong_fragment:qv,lights_phong_pars_fragment:Kv,lights_physical_fragment:Zv,lights_physical_pars_fragment:Jv,lights_fragment_begin:jv,lights_fragment_maps:Qv,lights_fragment_end:eb,lightprobes_pars_fragment:tb,logdepthbuf_fragment:nb,logdepthbuf_pars_fragment:ib,logdepthbuf_pars_vertex:sb,logdepthbuf_vertex:rb,map_fragment:ab,map_pars_fragment:ob,map_particle_fragment:lb,map_particle_pars_fragment:cb,metalnessmap_fragment:ub,metalnessmap_pars_fragment:hb,morphinstance_vertex:db,morphcolor_vertex:fb,morphnormal_vertex:pb,morphtarget_pars_vertex:mb,morphtarget_vertex:gb,normal_fragment_begin:yb,normal_fragment_maps:_b,normal_pars_fragment:xb,normal_pars_vertex:vb,normal_vertex:bb,normalmap_pars_fragment:Mb,clearcoat_normal_fragment_begin:Sb,clearcoat_normal_fragment_maps:Eb,clearcoat_pars_fragment:Tb,iridescence_pars_fragment:Ab,opaque_fragment:wb,packing:Rb,premultiplied_alpha_fragment:kb,project_vertex:Cb,dithering_fragment:Ib,dithering_pars_fragment:Lb,roughnessmap_fragment:Pb,roughnessmap_pars_fragment:Nb,shadowmap_pars_fragment:Db,shadowmap_pars_vertex:Ub,shadowmap_vertex:Ob,shadowmask_pars_fragment:Fb,skinbase_vertex:zb,skinning_pars_vertex:Bb,skinning_vertex:Hb,skinnormal_vertex:Gb,specularmap_fragment:Vb,specularmap_pars_fragment:Wb,tonemapping_fragment:Xb,tonemapping_pars_fragment:$b,transmission_fragment:Yb,transmission_pars_fragment:qb,uv_pars_fragment:Kb,uv_pars_vertex:Zb,uv_vertex:Jb,worldpos_vertex:jb,background_vert:Qb,background_frag:eM,backgroundCube_vert:tM,backgroundCube_frag:nM,cube_vert:iM,cube_frag:sM,depth_vert:rM,depth_frag:aM,distance_vert:oM,distance_frag:lM,equirect_vert:cM,equirect_frag:uM,linedashed_vert:hM,linedashed_frag:dM,meshbasic_vert:fM,meshbasic_frag:pM,meshlambert_vert:mM,meshlambert_frag:gM,meshmatcap_vert:yM,meshmatcap_frag:_M,meshnormal_vert:xM,meshnormal_frag:vM,meshphong_vert:bM,meshphong_frag:MM,meshphysical_vert:SM,meshphysical_frag:EM,meshtoon_vert:TM,meshtoon_frag:AM,points_vert:wM,points_frag:RM,shadow_vert:kM,shadow_frag:CM,sprite_vert:IM,sprite_frag:LM},be={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},qi={basic:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Tn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Tn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Te(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Tn([be.points,be.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Tn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Tn([be.common,be.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Tn([be.sprite,be.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Tn([be.common,be.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Tn([be.lights,be.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};qi.physical={uniforms:Tn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Au={r:0,b:0,g:0},PM=new Be,fg=new Ve;fg.set(-1,0,0,0,1,0,0,0,1);function NM(i,e,t,n,s,r){let a=new Te(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){let v=x.backgroundBlurriness>0;E=e.get(E,v)}return E}function g(x){let E=!1,v=f(x);v===null?p(a,o):v&&v.isColor&&(p(v,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,E){let v=f(E);v&&v.isCubeTexture?(c===void 0&&(c=new Ae(new tn(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:Nr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(PM.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fg),c.material.toneMapped=qe.getTransfer(v.colorSpace)!==xt,(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ae(new Hi(2,2),new Gi({name:"BackgroundMaterial",uniforms:Nr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=qe.getTransfer(v.colorSpace)!==xt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,E){x.getRGB(Au,ef(i)),t.buffers.color.setClear(Au.r,Au.g,Au.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,E=1){a.set(x),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:g,addToRenderList:_,dispose:m}}function DM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,F,U,k,H){let $=!1,B=h(P,k,U,F);r!==B&&(r=B,c(r.object)),$=f(P,k,U,H),$&&g(P,k,U,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,v(P,F,U,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,F,U,k){let H=k.wireframe===!0,$=n[F.id];$===void 0&&($={},n[F.id]=$);let B=P.isInstancedMesh===!0?P.id:0,ie=$[B];ie===void 0&&(ie={},$[B]=ie);let q=ie[U.id];q===void 0&&(q={},ie[U.id]=q);let L=q[H];return L===void 0&&(L=d(l()),q[H]=L),L}function d(P){let F=[],U=[],k=[];for(let H=0;H<t;H++)F[H]=0,U[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:k,object:P,attributes:{},index:null}}function f(P,F,U,k){let H=r.attributes,$=F.attributes,B=0,ie=U.getAttributes();for(let q in ie)if(ie[q].location>=0){let z=H[q],Q=$[q];if(Q===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),z===void 0||z.attribute!==Q||Q&&z.data!==Q.data)return!0;B++}return r.attributesNum!==B||r.index!==k}function g(P,F,U,k){let H={},$=F.attributes,B=0,ie=U.getAttributes();for(let q in ie)if(ie[q].location>=0){let z=$[q];z===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(z=P.instanceColor));let Q={};Q.attribute=z,z&&z.data&&(Q.data=z.data),H[q]=Q,B++}r.attributes=H,r.attributesNum=B,r.index=k}function _(){let P=r.newAttributes;for(let F=0,U=P.length;F<U;F++)P[F]=0}function p(P){m(P,0)}function m(P,F){let U=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;U[P]=1,k[P]===0&&(i.enableVertexAttribArray(P),k[P]=1),H[P]!==F&&(i.vertexAttribDivisor(P,F),H[P]=F)}function x(){let P=r.newAttributes,F=r.enabledAttributes;for(let U=0,k=F.length;U<k;U++)F[U]!==P[U]&&(i.disableVertexAttribArray(U),F[U]=0)}function E(P,F,U,k,H,$,B){B===!0?i.vertexAttribIPointer(P,F,U,H,$):i.vertexAttribPointer(P,F,U,k,H,$)}function v(P,F,U,k){_();let H=k.attributes,$=U.getAttributes(),B=F.defaultAttributeValues;for(let ie in $){let q=$[ie];if(q.location>=0){let L=H[ie];if(L===void 0&&(ie==="instanceMatrix"&&P.instanceMatrix&&(L=P.instanceMatrix),ie==="instanceColor"&&P.instanceColor&&(L=P.instanceColor)),L!==void 0){let z=L.normalized,Q=L.itemSize,re=e.get(L);if(re===void 0)continue;let W=re.buffer,J=re.type,ge=re.bytesPerElement,Ee=J===i.INT||J===i.UNSIGNED_INT||L.gpuType===Hc;if(L.isInterleavedBufferAttribute){let oe=L.data,Me=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,pt=L.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Oe=0;Oe<q.locationSize;Oe++)m(q.location+Oe,oe.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Oe=0;Oe<q.locationSize;Oe++)p(q.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Oe=0;Oe<q.locationSize;Oe++)E(q.location+Oe,Q/q.locationSize,J,z,Me*ge,(pt+Q/q.locationSize*Oe)*ge,Ee)}else{if(L.isInstancedBufferAttribute){for(let oe=0;oe<q.locationSize;oe++)m(q.location+oe,L.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let oe=0;oe<q.locationSize;oe++)p(q.location+oe);i.bindBuffer(i.ARRAY_BUFFER,W);for(let oe=0;oe<q.locationSize;oe++)E(q.location+oe,Q/q.locationSize,J,z,Q*ge,Q/q.locationSize*oe*ge,Ee)}}else if(B!==void 0){let z=B[ie];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(q.location,z);break;case 3:i.vertexAttrib3fv(q.location,z);break;case 4:i.vertexAttrib4fv(q.location,z);break;default:i.vertexAttrib1fv(q.location,z)}}}}x()}function T(){C();for(let P in n){let F=n[P];for(let U in F){let k=F[U];for(let H in k){let $=k[H];for(let B in $)u($[B].object),delete $[B];delete k[H]}}delete n[P]}}function A(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let U in F){let k=F[U];for(let H in k){let $=k[H];for(let B in $)u($[B].object),delete $[B];delete k[H]}}delete n[P.id]}function y(P){for(let F in n){let U=n[F];for(let k in U){let H=U[k];if(H[P.id]===void 0)continue;let $=H[P.id];for(let B in $)u($[B].object),delete $[B];delete H[P.id]}}}function b(P){for(let F in n){let U=n[F],k=P.isInstancedMesh===!0?P.id:0,H=U[k];if(H!==void 0){for(let $ in H){let B=H[$];for(let ie in B)u(B[ie].object),delete B[ie];delete H[$]}delete U[k],Object.keys(U).length===0&&delete n[F]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function UM(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function OM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Gn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Hn&&y!==ti&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Le("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:v,maxSamples:T,samples:A}}function FM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Zn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let x=r?0:n,E=x*4,v=m.clippingState||null;l.value=v,v=u(g,d,E,f);for(let T=0;T!==E;++T)v[T]=t[T];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,v=f;E!==_;++E,v+=4)a.copy(h[E]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var el=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Co(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new Gi({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:kr});r.uniforms.tEquirect.value=t;let a=new Ae(s,r),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=en),new Ra(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},X0=256,zM=3,BM=20,pg=256,mg=16,HM=3,GM=new D,VM=new Te,Ru=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ra(1,10,null),this._boxMesh=new Ae(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=GM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(VM));let p=new Ra(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=q0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Y0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(X0,Jd(e))}_fromTexture(e,t){e.mapping===Ir||e.mapping===Ia?this._setSize(e.image.length===0?X0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$0(e,!1,!1),n=Math.log2(e)-zM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ir||e.mapping===Ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=q0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Y0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=WM(),this._integrationMaterial=XM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/mg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-HM)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(pg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$M());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function $0(i,e,t){return new el(i,{minFilter:mi,generateMipmaps:e,type:Ii,colorSpace:gn,depthBuffer:t})}function tl(i,e,t){return new Gi({name:i,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:_n,blending:kr,depthTest:!1,depthWrite:!1})}function WM(){return tl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pg}u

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
	`)}function XM(){return tl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mg}},`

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
	`)}function $M(){return tl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${BM}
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
	`)}function Y0(){return tl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function q0(){return tl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function YM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Fc||f===zc)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new el(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Fc||f===zc,_=f===Ir||f===Ia;if(g||_){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ru(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return g&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Ru(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===Fc?d.mapping=Ir:f===zc&&(d.mapping=Ia),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function qM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vr("WebGLRenderer: "+n+" extension not supported."),s}}}function KM(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function h(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=_!==null?_.array.length:p.array.length/3-1,E=p.count>=65535?To:Eo,v=new E(Math.ceil(x/3)*6,1),T=v.array;if(_!==null){let y=_.array;m=_.version;for(let b=0,C=0;b<x;b+=3){let R=y[b+0],P=y[b+1],F=y[b+2];T[C++]=R,T[C++]=P,T[C++]=P,T[C++]=F,T[C++]=F,T[C++]=R}}else{m=p.version;for(let y=0,b=0;y<x;y+=3){let C=y+0,R=y+1,P=y+2;T[b++]=C,T[b++]=R,T[b++]=R,T[b++]=P,T[b++]=P,T[b++]=C}}v.version=m;let A=r.get(g);A&&e.remove(A),r.set(g,v)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function ZM(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function JM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jM(i,e,t){let n=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let C=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let v=o.attributes.position.count*E,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*T*4*h),y=new bo(A,v,T,h);y.type=ti,y.needsUpdate=!0;let b=E*4;for(let R=0;R<h;R++){let P=p[R],F=m[R],U=x[R],k=v*T*4*R;for(let H=0;H<P.count;H++){let $=H*b;f===!0&&(s.fromBufferAttribute(P,H),A[k+$+0]=s.x,A[k+$+1]=s.y,A[k+$+2]=s.z,A[k+$+3]=0),g===!0&&(s.fromBufferAttribute(F,H),A[k+$+4]=s.x,A[k+$+5]=s.y,A[k+$+6]=s.z,A[k+$+7]=0),_===!0&&(s.fromBufferAttribute(U,H),A[k+$+8]=s.x,A[k+$+9]=s.y,A[k+$+10]=s.z,A[k+$+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new Ne(v,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function QM(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var eS={[Cd]:"LINEAR_TONE_MAPPING",[Id]:"REINHARD_TONE_MAPPING",[Ld]:"CINEON_TONE_MAPPING",[Pd]:"ACES_FILMIC_TONE_MAPPING",[Dd]:"AGX_TONE_MAPPING",[Ud]:"NEUTRAL_TONE_MAPPING",[Nd]:"CUSTOM_TONE_MAPPING"};function tS(i,e,t,n,s,r){let a=new Jn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new vt;u.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new tt([0,2,0,0,2,0],2));let h=new Tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ae(u,h),f=new As(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,x=null,E=[],v=!1;this.setSize=function(T,A){a.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let y=0;y<E.length;y++){let b=E[y];b.setSize&&b.setSize(T,A)}},this.setEffects=function(T){E=T,v=E.length>0&&E[0].isRenderPass===!0;let A=a.width,y=a.height;E.length>0&&o===null&&(o=new Jn(A,y,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(A,y,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(C=>C.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new xs(A,y),r===!0&&(c.format=ws,c.type=Pr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let C=0;C<E.length;C++){let R=E[C];R.setSize&&R.setSize(A,y),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,A){if(p||T.toneMapping===Xi&&E.length===0)return!1;if(x=A,A!==null){let y=A.width,b=A.height;(a.width!==y||a.height!==b)&&this.setSize(y,b)}return v===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Xi,!0},this.hasRenderPass=function(){return v},this.end=function(T,A){T.toneMapping=m,p=!0;let y=a,b=o;for(let C=0;C<E.length;C++){let R=E[C];R.enabled!==!1&&(R.render(T,b,y,A),R.needsSwap!==!1&&(y=b,b=b===o?l:o))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,h.defines={},qe.getTransfer(g)===xt&&(h.defines.SRGB_TRANSFER="");let C=eS[_];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(x),T.render(d,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var gg=new hn,yg=new xs(1,1),_g=new Io(1),xg=new bo,vg=new bc,bg=new Co,K0=[],Z0=[],J0=new Float32Array(16),j0=new Float32Array(9),Q0=new Float32Array(4);function Oa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=K0[s];if(r===void 0&&(r=new Float32Array(s),K0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cu(i,e){let t=Z0[e];t===void 0&&(t=new Int32Array(e),Z0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function nS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function iS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function sS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function rS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function aS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Q0.set(n),i.uniformMatrix2fv(this.addr,!1,Q0),sn(t,n)}}function oS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;j0.set(n),i.uniformMatrix3fv(this.addr,!1,j0),sn(t,n)}}function lS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;J0.set(n),i.uniformMatrix4fv(this.addr,!1,J0),sn(t,n)}}function cS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function uS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function hS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function dS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function fS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function pS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function mS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function gS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Iu(i){return i.version===0&&(i.compareFunction=Yd,i.needsUpdate=!0),i}function yS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Iu(yg):r=gg,t.setTexture2D(e||r,s)}function _S(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vg,s)}function xS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Iu(_g):r=bg,t.setTextureCube(e||r,s)}function vS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xg,s)}function bS(i){switch(i){case 5126:return nS;case 35664:return iS;case 35665:return sS;case 35666:return rS;case 35674:return aS;case 35675:return oS;case 35676:return lS;case 5124:case 35670:return cS;case 35667:case 35671:return uS;case 35668:case 35672:return hS;case 35669:case 35673:return dS;case 5125:return fS;case 36294:return pS;case 36295:return mS;case 36296:return gS;case 35678:case 36198:case 36298:case 36306:case 35682:return yS;case 35679:case 36299:case 36307:return _S;case 35680:case 36300:case 36308:case 36293:return xS;case 36289:case 36303:case 36311:case 36292:return vS}}function MS(i,e){i.uniform1fv(this.addr,e)}function SS(i,e){let t=Oa(e,this.size,2);i.uniform2fv(this.addr,t)}function ES(i,e){let t=Oa(e,this.size,3);i.uniform3fv(this.addr,t)}function TS(i,e){let t=Oa(e,this.size,4);i.uniform4fv(this.addr,t)}function AS(i,e){let t=Oa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wS(i,e){let t=Oa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function RS(i,e){let t=Oa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kS(i,e){i.uniform1iv(this.addr,e)}function CS(i,e){i.uniform2iv(this.addr,e)}function IS(i,e){i.uniform3iv(this.addr,e)}function LS(i,e){i.uniform4iv(this.addr,e)}function PS(i,e){i.uniform1uiv(this.addr,e)}function NS(i,e){i.uniform2uiv(this.addr,e)}function DS(i,e){i.uniform3uiv(this.addr,e)}function US(i,e){i.uniform4uiv(this.addr,e)}function OS(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Iu(yg):a=gg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function FS(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vg,r[a])}function zS(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Iu(_g):a=bg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function BS(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xg,r[a])}function HS(i){switch(i){case 5126:return MS;case 35664:return SS;case 35665:return ES;case 35666:return TS;case 35674:return AS;case 35675:return wS;case 35676:return RS;case 5124:case 35670:return kS;case 35667:case 35671:return CS;case 35668:case 35672:return IS;case 35669:case 35673:return LS;case 5125:return PS;case 36294:return NS;case 36295:return DS;case 36296:return US;case 35678:case 36198:case 36298:case 36306:case 35682:return OS;case 35679:case 36299:case 36307:return FS;case 35680:case 36300:case 36308:case 36293:return zS;case 36289:case 36303:case 36311:case 36292:return BS}}var df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bS(t.type)}},ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=HS(t.type)}},pf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},uf=/(\w+)(\])?(\[|\.)?/g;function eg(i,e){i.seq.push(e),i.map[e.id]=e}function GS(i,e,t){let n=i.name,s=n.length;for(uf.lastIndex=0;;){let r=uf.exec(n),a=uf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){eg(t,c===void 0?new df(o,i,e):new ff(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new pf(o),eg(t,h)),t=h}}}var Ua=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);GS(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function tg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var VS=37297,WS=0;function XS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ng=new Ve;function $S(i){qe._getMatrix(ng,qe.workingColorSpace,i);let e=`mat3( ${ng.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case xo:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ig(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+XS(i.getShaderSource(e),o)}else return r}function YS(i,e){let t=$S(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qS={[Cd]:"Linear",[Id]:"Reinhard",[Ld]:"Cineon",[Pd]:"ACESFilmic",[Dd]:"AgX",[Ud]:"Neutral",[Nd]:"Custom"};function KS(i,e){let t=qS[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wu=new D;function ZS(){qe.getLuminanceCoefficients(wu);let i=wu.x.toFixed(4),e=wu.y.toFixed(4),t=wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function JS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function jS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function QS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qo(i){return i!==""}function sg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var eE=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(i){return i.replace(eE,tE)}function tE(i,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mf(t)}var nE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ag(i){return i.replace(nE,iE)}function iE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function og(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var sE={[Rr]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function rE(i){return sE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var aE={[Ia]:"ENVMAP_MODE_REFRACTION"};function oE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":aE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lE={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[E0]:"ENVMAP_BLENDING_MIX",[T0]:"ENVMAP_BLENDING_ADD"};function cE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lE[i.combine]||"ENVMAP_BLENDING_NONE"}function uE(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=rE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=oE(t),h=cE(t),d=JS(t),f=jS(r),g=s.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qo).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qo).join(`
`),p.length>0&&(p+=`
`)):(_=[og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),p=[og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Xi?KS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,YS("linearToOutputTexel",t.outputColorSpace),ZS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qo).join(`
`)),a=mf(a),a=sg(a,t),a=rg(a,t),o=mf(o),o=sg(o,t),o=rg(o,t),a=ag(a),o=ag(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+_+a,E=m+p+o,v=tg(s,s.VERTEX_SHADER,x),T=tg(s,s.FRAGMENT_SHADER,E);s.attachShader(g,v),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(T)||"",k=P.trim(),H=F.trim(),$=U.trim(),B=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,T);else{let q=ig(s,v,"vertex"),L=ig(s,T,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+q+`
`+L)}else k!==""?Le("WebGLProgram: Program Info Log:",k):(H===""||$==="")&&(ie=!1);ie&&(R.diagnostics={runnable:B,programLog:k,vertexShader:{log:H,prefix:_},fragmentShader:{log:$,prefix:p}})}s.deleteShader(v),s.deleteShader(T),y=new Ua(s,g),b=QS(s,g)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,VS)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=WS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=T,this}var hE=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yf(e),t.set(e,n)),n}},yf=class{constructor(e){this.id=hE++,this.code=e,this.usedTimes=0}};function dE(i){return i===Qs||i===Ko||i===Zo}function fE(i,e,t,n,s,r){let a=new _a,o=new gf,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,b,C,R,P,F){let U=R.fog,k=P.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=e.get(y.envMap||H,$),ie=d[y.type],q=n.precision;y.precision!==null&&(q=n.getMaxPrecision(y.precision),q!==y.precision&&Le("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let L=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,z=L!==void 0?L.length:0,Q=0;k.morphAttributes.position!==void 0&&(Q=1),k.morphAttributes.normal!==void 0&&(Q=2),k.morphAttributes.color!==void 0&&(Q=3);let re,W,J,ge;if(ie){let ve=qi[ie];re=ve.vertexShader,W=ve.fragmentShader}else{re=y.vertexShader,W=y.fragmentShader;let ve=o.getVertexShaderStage(y),Mt=o.getFragmentShaderStage(y);o.update(y,ve,Mt),J=ve.id,ge=Mt.id}let Ee=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Me=P.isInstancedMesh===!0,pt=P.isBatchedMesh===!0,Oe=!!y.map,mt=!!y.matcap,bt=!!B,Je=bt&&B.isPMREMTexture===!0,fn=!!y.aoMap,jt=!!y.lightMap,Un=!!y.bumpMap&&y.wireframe===!1,Ot=!!y.normalMap,Ni=!!y.displacementMap,on=!!y.emissiveMap,ai=!!y.metalnessMap,oi=!!y.roughnessMap,li=y.anisotropy>0,O=y.clearcoat>0,ci=y.diffuseRoughness>0,Pt=y.dispersion>0,Nt=y.retroreflectivity>0,xe=y.iridescence>0,Qt=y.sheen>0,Fe=y.transmission>0,We=li&&!!y.anisotropyMap,w=O&&!!y.clearcoatMap,M=O&&!!y.clearcoatNormalMap,V=O&&!!y.clearcoatRoughnessMap,ae=ci&&!!y.diffuseRoughnessMap,te=xe&&!!y.iridescenceMap,he=xe&&!!y.iridescenceThicknessMap,ye=Qt&&!!y.sheenColorMap,Z=Qt&&!!y.sheenRoughnessMap,j=!!y.specularMap,fe=!!y.specularColorMap,I=!!y.specularIntensityMap,ee=Fe&&!!y.transmissionMap,K=Fe&&!!y.thicknessMap,pe=!!y.gradientMap,ce=!!y.alphaMap,de=y.alphaTest>0,Pe=!!y.alphaHash,je=!!y.extensions,le=Xi;y.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(le=i.toneMapping);let Ue=Je?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ye={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:re,fragmentShader:W,defines:y.defines,customVertexShaderID:J,customFragmentShaderID:ge,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:pt,batchingColor:pt&&P._colorsTexture!==null,instancing:Me,instancingColor:Me&&P.instanceColor!==null,instancingMorph:Me&&P.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Oe,matcap:mt,envMap:bt,envMapMode:bt&&B.mapping,envMapPMREM:Je,envMapMaxLod:Je?Ue.length-1:null,envMapSize:Je?Ue[0].width:null,aoMap:fn,lightMap:jt,bumpMap:Un,normalMap:Ot,displacementMap:Ni,emissiveMap:on,normalMapObjectSpace:Ot&&y.normalMapType===k0,normalMapTangentSpace:Ot&&y.normalMapType===Da,packedNormalMap:Ot&&y.normalMapType===Da&&dE(y.normalMap.format),metalnessMap:ai,roughnessMap:oi,anisotropy:li,anisotropyMap:We,clearcoat:O,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:V,diffuseRoughness:ci,diffuseRoughnessMap:ae,dispersion:Pt,retroreflection:Nt,iridescence:xe,iridescenceMap:te,iridescenceThicknessMap:he,sheen:Qt,sheenColorMap:ye,sheenRoughnessMap:Z,specularMap:j,specularColorMap:fe,specularIntensityMap:I,transmission:Fe,transmissionMap:ee,thicknessMap:K,gradientMap:pe,opaque:y.transparent===!1&&y.blending===Ca&&y.alphaToCoverage===!1,alphaMap:ce,alphaTest:de,alphaHash:Pe,combine:y.combine,mapUv:Oe&&f(y.map.channel),aoMapUv:fn&&f(y.aoMap.channel),lightMapUv:jt&&f(y.lightMap.channel),bumpMapUv:Un&&f(y.bumpMap.channel),normalMapUv:Ot&&f(y.normalMap.channel),displacementMapUv:Ni&&f(y.displacementMap.channel),emissiveMapUv:on&&f(y.emissiveMap.channel),metalnessMapUv:ai&&f(y.metalnessMap.channel),roughnessMapUv:oi&&f(y.roughnessMap.channel),anisotropyMapUv:We&&f(y.anisotropyMap.channel),clearcoatMapUv:w&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:fe&&f(y.specularColorMap.channel),specularIntensityMapUv:I&&f(y.specularIntensityMap.channel),transmissionMapUv:ee&&f(y.transmissionMap.channel),thicknessMapUv:K&&f(y.thicknessMap.channel),alphaMapUv:ce&&f(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ot||li),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(Oe||ce),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&Ot===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Oe&&y.map.isVideoTexture===!0&&qe.getTransfer(y.map.colorSpace)===xt,decodeVideoTextureEmissive:on&&y.emissiveMap.isVideoTexture===!0&&qe.getTransfer(y.emissiveMap.colorSpace)===xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bn,flipSided:y.side===_n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:je&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&y.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function _(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)b.push(C),b.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(p(b,y),m(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function p(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function m(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let b=d[y.type],C;if(b){let R=qi[b];C=G0.clone(R.uniforms)}else C=y.uniforms;return C}function E(y,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new uE(i,b,y,s),c.push(C),u.set(b,C)),C}function v(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:E,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:A}}function pE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function mE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function lg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,p,m){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=p,x.group=m),e++,x}function l(d,f,g,_,p,m,x){x.reversedDepth===!0&&(p=-p);let E=o(d,f,g,_,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(d,f,g,_,p,m){let x=o(d,f,g,_,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||mE),n.length>1&&n.sort(f||lg),s.length>1&&s.sort(f||lg)}function h(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function gE(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new cg,i.set(n,[a])):s>=r.length?(a=new cg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function yE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Te};break;case"SpotLight":t={position:new D,direction:new D,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function _E(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xE=0;function vE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bE(i){let e=new yE,t=_E(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Be,a=new Be;function o(c){let u=0,h=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,x=0,E=0,v=0,T=0,A=0,y=0,b=0,C=0,R=0;c.sort(vE);for(let F=0,U=c.length;F<U;F++){let k=c[F],H=k.color,$=k.intensity,B=k.distance,ie=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Qs?ie=k.shadow.map.texture:ie=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=H.r*$,h+=H.g*$,d+=H.b*$;else if(k.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(k.sh.coefficients[q],$);R++}else if(k.isSunLight){let q=e.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let L=k.shadow,z=t.get(k);z.shadowIntensity=L.intensity,z.shadowBias=L.bias,z.shadowNormalBias=L.normalBias,z.shadowRadius=L.radius,z.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[g]=z,n.sunShadowMap[g]=ie;let Q=L.getViewportCount();for(let re=0;re<Q;re++)n.sunShadowMatrix[_+re]=L.getMatrix(re),n.sunShadowCascade[_+re]=L._cascadeData[re];_+=Q,g++}n.sun[f]=q,f++}else if(k.isDirectionalLight){let q=e.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let L=k.shadow,z=t.get(k);z.shadowIntensity=L.intensity,z.shadowBias=L.bias,z.shadowNormalBias=L.normalBias,z.shadowRadius=L.radius,z.shadowMapSize=L.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=ie,n.directionalShadowMatrix[p]=k.shadow.matrix,T++}n.directional[p]=q,p++}else if(k.isSpotLight){let q=e.get(k);q.position.setFromMatrixPosition(k.matrixWorld),q.color.copy(H).multiplyScalar($),q.distance=B,q.coneCos=Math.cos(k.angle),q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),q.decay=k.decay,n.spot[x]=q;let L=k.shadow;if(k.map&&(n.spotLightMap[b]=k.map,b++,L.updateMatrices(k),k.castShadow&&C++),n.spotLightMatrix[x]=L.matrix,k.castShadow){let z=t.get(k);z.shadowIntensity=L.intensity,z.shadowBias=L.bias,z.shadowNormalBias=L.normalBias,z.shadowRadius=L.radius,z.shadowMapSize=L.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=ie,y++}x++}else if(k.isRectAreaLight){let q=e.get(k);q.color.copy(H).multiplyScalar($),q.halfWidth.set(k.width*.5,0,0),q.halfHeight.set(0,k.height*.5,0),n.rectArea[E]=q,E++}else if(k.isPointLight){let q=e.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),q.distance=k.distance,q.decay=k.decay,k.castShadow){let L=k.shadow,z=t.get(k);z.shadowIntensity=L.intensity,z.shadowBias=L.bias,z.shadowNormalBias=L.normalBias,z.shadowRadius=L.radius,z.shadowMapSize=L.mapSize,z.shadowCameraNear=L.camera.near,z.shadowCameraFar=L.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=ie,n.pointShadowMatrix[m]=k.shadow.matrix,A++}n.point[m]=q,m++}else if(k.isHemisphereLight){let q=e.get(k);q.skyColor.copy(k.color).multiplyScalar($),q.groundColor.copy(k.groundColor).multiplyScalar($),n.hemi[v]=q,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==E||P.hemiLength!==v||P.numSunShadows!==g||P.numDirectionalShadows!==T||P.numPointShadows!==A||P.numSpotShadows!==y||P.numSpotMaps!==b||P.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=E,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,P.sunLength=f,P.directionalLength=p,P.pointLength=m,P.spotLength=x,P.rectAreaLength=E,P.hemiLength=v,P.numSunShadows=g,P.numDirectionalShadows=T,P.numPointShadows=A,P.numSpotShadows=y,P.numSpotMaps=b,P.numLightProbes=R,n.version=xE++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0,p=0,m=u.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let v=c[x];if(v.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),h++}else if(v.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(v.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function ug(i){let e=new bE(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ME(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ug(i),e.set(s,[o])):r>=a.length?(o=new ug(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var SE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EE=`uniform sampler2D shadow_pass;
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
}`,TE=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],AE=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],hg=new Be,jo=new D,hf=new D;function wE(i,e,t){let n=new Ks,s=new Ne,r=new Ne,a=new St,o=new Ac,l=new wc,c={},u=t.maxTextureSize,h={[Wi]:_n,[_n]:Wi,[Bn]:Bn},d=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:SE,fragmentShader:EE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new vt;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ae(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let m=this.type;this.render=function(A,y,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===r0&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(kr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=m!==this.type;U&&y.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(H=>H.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,H=A.length;k<H;k++){let $=A[k],B=$.shadow;if(B===void 0){Le("WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ie=B.getFrameExtents();s.multiply(ie),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,B.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||U===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ka){if($.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Jn(s.x,s.y,{format:Qs,type:Ii,minFilter:en,magFilter:en,generateMipmaps:!1}),B.map.texture.name=$.name+".shadowMap",B.map.depthTexture=new xs(s.x,s.y,ti),B.map.depthTexture.name=$.name+".shadowMapDepth",B.map.depthTexture.format=ps,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ht,B.map.depthTexture.magFilter=Ht}else $.isPointLight?(B.map=new el(s.x),B.map.depthTexture=new Io(s.x,Ci)):(B.map=new Jn(s.x,s.y),B.map.depthTexture=new xs(s.x,s.y,Ci)),B.map.depthTexture.name=$.name+".shadowMap",B.map.depthTexture.format=ps,this.type===Rr?(B.map.depthTexture.compareFunction=q?$d:Xd,B.map.depthTexture.minFilter=en,B.map.depthTexture.magFilter=en):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ht,B.map.depthTexture.magFilter=Ht);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let L=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();$.isPointLight!==!0&&B.updateMatrices($,b);let z=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Q=0;Q<L;Q++){let re=B.getCamera(Q);if($.isPointLight){let W=B.camera,J=B.matrix,ge=$.distance||W.far;ge!==W.far&&(W.far=ge,W.updateProjectionMatrix()),jo.setFromMatrixPosition($.matrixWorld),W.position.copy(jo),hf.copy(W.position),hf.add(TE[Q]),W.up.copy(AE[Q]),W.lookAt(hf),W.updateMatrixWorld(),J.makeTranslation(-jo.x,-jo.y,-jo.z),hg.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),B._frustum.setFromProjectionMatrix(hg,W.coordinateSystem,W.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(B.map),i.clear());let W=B.getViewport(Q);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(a)}n=B.getFrustum(Q),v(y,b,re,$,z,this.type)}B.isPointLightShadow!==!0&&this.type===ka&&x(B,b),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,R,P)};function x(A,y){let b=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Jn(s.x,s.y,{format:Qs,type:Ii}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(y,null,b,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(y,null,b,f,_,null)}function E(A,y,b,C){let R=null,P=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)R=P;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=R.uuid,U=y.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let H=k[U];H===void 0&&(H=R.clone(),k[U]=H,y.addEventListener("dispose",T)),R=H}if(R.visible=y.visible,R.wireframe=y.wireframe,C===ka?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:h[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=b}return R}function v(A,y,b,C,R,P){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===ka)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let k=e.update(A),H=A.material;if(Array.isArray(H)){let $=k.groups;for(let B=0,ie=$.length;B<ie;B++){let q=$[B],L=H[q.materialIndex];if(L&&L.visible){let z=E(A,L,C,P);A.onBeforeShadow(i,A,y,b,k,z,q),i.renderBufferDirect(b,null,k,z,A,q),A.onAfterShadow(i,A,y,b,k,z,q)}}}else if(H.visible){let $=E(A,H,C,P);A.onBeforeShadow(i,A,y,b,k,$,null),i.renderBufferDirect(b,null,k,$,A,null),A.onAfterShadow(i,A,y,b,k,$,null)}}let U=A.children;for(let k=0,H=U.length;k<H;k++)v(U[k],y,b,C,R,P)}function T(A){A.target.removeEventListener("dispose",T);for(let b in c){let C=c[b],R=A.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function RE(i,e){function t(){let I=!1,ee=new St,K=null,pe=new St(0,0,0,0);return{setMask:function(ce){K!==ce&&!I&&(i.colorMask(ce,ce,ce,ce),K=ce)},setLocked:function(ce){I=ce},setClear:function(ce,de,Pe,je,le){le===!0&&(ce*=je,de*=je,Pe*=je),ee.set(ce,de,Pe,je),pe.equals(ee)===!1&&(i.clearColor(ce,de,Pe,je),pe.copy(ee))},reset:function(){I=!1,K=null,pe.set(-1,0,0,0)}}}function n(){let I=!1,ee=!1,K=null,pe=null,ce=null;return{setReversed:function(de){if(ee!==de){let Pe=e.get("EXT_clip_control");de?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),ee=de;let je=ce;ce=null,this.setClear(je)}},getReversed:function(){return ee},setTest:function(de){de?oe(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(de){K!==de&&!I&&(i.depthMask(de),K=de)},setFunc:function(de){if(ee&&(de=z0[de]),pe!==de){switch(de){case dc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case pc:i.depthFunc(i.LESS);break;case da:i.depthFunc(i.LEQUAL);break;case mc:i.depthFunc(i.EQUAL);break;case gc:i.depthFunc(i.GEQUAL);break;case yc:i.depthFunc(i.GREATER);break;case _c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=de}},setLocked:function(de){I=de},setClear:function(de){ce!==de&&(ce=de,ee&&(de=1-de),i.clearDepth(de))},reset:function(){I=!1,K=null,pe=null,ce=null,ee=!1}}}function s(){let I=!1,ee=null,K=null,pe=null,ce=null,de=null,Pe=null,je=null,le=null;return{setTest:function(Ue){I||(Ue?oe(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(Ue){ee!==Ue&&!I&&(i.stencilMask(Ue),ee=Ue)},setFunc:function(Ue,Ye,ve){(K!==Ue||pe!==Ye||ce!==ve)&&(i.stencilFunc(Ue,Ye,ve),K=Ue,pe=Ye,ce=ve)},setOp:function(Ue,Ye,ve){(de!==Ue||Pe!==Ye||je!==ve)&&(i.stencilOp(Ue,Ye,ve),de=Ue,Pe=Ye,je=ve)},setLocked:function(Ue){I=Ue},setClear:function(Ue){le!==Ue&&(i.clearStencil(Ue),le=Ue)},reset:function(){I=!1,ee=null,K=null,pe=null,ce=null,de=null,Pe=null,je=null,le=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],_=null,p=!1,m=null,x=null,E=null,v=null,T=null,A=null,y=null,b=new Te(0,0,0),C=0,R=!1,P=null,F=null,U=null,k=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ie=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=ie>=2);let L=null,z={},Q=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),W=new St().fromArray(Q),J=new St().fromArray(re);function ge(I,ee,K,pe){let ce=new Uint8Array(4),de=i.createTexture();i.bindTexture(I,de),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<K;Pe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ee+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return de}let Ee={};Ee[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(da),Un(!1),Ot(Ed),oe(i.CULL_FACE),fn(kr);function oe(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Me(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function pt(I,ee){return d[I]!==ee?(i.bindFramebuffer(I,ee),d[I]=ee,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ee),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Oe(I,ee){let K=g,pe=!1;if(I){K=f.get(ee),K===void 0&&(K=[],f.set(ee,K));let ce=I.textures;if(K.length!==ce.length||K[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Pe=ce.length;de<Pe;de++)K[de]=i.COLOR_ATTACHMENT0+de;K.length=ce.length,pe=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,pe=!0);pe&&i.drawBuffers(K)}function mt(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let bt={[Cr]:i.FUNC_ADD,[o0]:i.FUNC_SUBTRACT,[l0]:i.FUNC_REVERSE_SUBTRACT};bt[c0]=i.MIN,bt[u0]=i.MAX;let Je={[h0]:i.ZERO,[d0]:i.ONE,[f0]:i.SRC_COLOR,[Rd]:i.SRC_ALPHA,[x0]:i.SRC_ALPHA_SATURATE,[y0]:i.DST_COLOR,[m0]:i.DST_ALPHA,[p0]:i.ONE_MINUS_SRC_COLOR,[kd]:i.ONE_MINUS_SRC_ALPHA,[_0]:i.ONE_MINUS_DST_COLOR,[g0]:i.ONE_MINUS_DST_ALPHA,[v0]:i.CONSTANT_COLOR,[b0]:i.ONE_MINUS_CONSTANT_COLOR,[M0]:i.CONSTANT_ALPHA,[S0]:i.ONE_MINUS_CONSTANT_ALPHA};function fn(I,ee,K,pe,ce,de,Pe,je,le,Ue){if(I===kr){p===!0&&(Me(i.BLEND),p=!1);return}if(p===!1&&(oe(i.BLEND),p=!0),I!==a0){if(I!==m||Ue!==R){if((x!==Cr||T!==Cr)&&(i.blendEquation(i.FUNC_ADD),x=Cr,T=Cr),Ue)switch(I){case Ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Td:i.blendFunc(i.ONE,i.ONE);break;case Ad:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",I);break}else switch(I){case Ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Td:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ad:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wd:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",I);break}E=null,v=null,A=null,y=null,b.set(0,0,0),C=0,m=I,R=Ue}return}ce=ce||ee,de=de||K,Pe=Pe||pe,(ee!==x||ce!==T)&&(i.blendEquationSeparate(bt[ee],bt[ce]),x=ee,T=ce),(K!==E||pe!==v||de!==A||Pe!==y)&&(i.blendFuncSeparate(Je[K],Je[pe],Je[de],Je[Pe]),E=K,v=pe,A=de,y=Pe),(je.equals(b)===!1||le!==C)&&(i.blendColor(je.r,je.g,je.b,le),b.copy(je),C=le),m=I,R=!1}function jt(I,ee){I.side===Bn?Me(i.CULL_FACE):oe(i.CULL_FACE);let K=I.side===_n;ee&&(K=!K),Un(K),I.blending===Ca&&I.transparent===!1?fn(kr):fn(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let pe=I.stencilWrite;o.setTest(pe),pe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),on(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Un(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function Ot(I){I!==i0?(oe(i.CULL_FACE),I!==F&&(I===Ed?i.cullFace(i.BACK):I===s0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),F=I}function Ni(I){I!==U&&(B&&i.lineWidth(I),U=I)}function on(I,ee,K){I?(oe(i.POLYGON_OFFSET_FILL),(k!==ee||H!==K)&&(k=ee,H=K,a.getReversed()&&(ee=-ee,K=-K),i.polygonOffset(ee,K))):Me(i.POLYGON_OFFSET_FILL)}function ai(I){I?oe(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function oi(I){I===void 0&&(I=i.TEXTURE0+$-1),L!==I&&(i.activeTexture(I),L=I)}function li(I,ee,K){K===void 0&&(L===null?K=i.TEXTURE0+$-1:K=L);let pe=z[K];pe===void 0&&(pe={type:void 0,texture:void 0},z[K]=pe),(pe.type!==I||pe.texture!==ee)&&(L!==K&&(i.activeTexture(K),L=K),i.bindTexture(I,ee||Ee[I]),pe.type=I,pe.texture=ee)}function O(){let I=z[L];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ci(){try{i.compressedTexImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function Nt(){try{i.texSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function xe(){try{i.texSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function Qt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function We(){try{i.texStorage2D(...arguments)}catch(I){He("WebGLState:",I)}}function w(){try{i.texStorage3D(...arguments)}catch(I){He("WebGLState:",I)}}function M(){try{i.texImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function V(){try{i.texImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function ae(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function te(I,ee){h[I]!==ee&&(i.pixelStorei(I,ee),h[I]=ee)}function he(I){W.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),W.copy(I))}function ye(I){J.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),J.copy(I))}function Z(I,ee){let K=c.get(ee);K===void 0&&(K=new WeakMap,c.set(ee,K));let pe=K.get(I);pe===void 0&&(pe=i.getUniformBlockIndex(ee,I.name),i.uniformBlockBinding(ee,pe,pe),K.set(I,pe))}function j(I,ee,K){let ce=c.get(ee).get(I);l[ce]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,K),l[ce]=K)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},L=null,z={},d={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,x=null,E=null,v=null,T=null,A=null,y=null,b=new Te(0,0,0),C=0,R=!1,P=null,F=null,U=null,k=null,H=null,W.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Me,bindFramebuffer:pt,drawBuffers:Oe,useProgram:mt,setBlending:fn,setMaterial:jt,setFlipSided:Un,setCullFace:Ot,setLineWidth:Ni,setPolygonOffset:on,setScissorTest:ai,activeTexture:oi,bindTexture:li,unbindTexture:O,compressedTexImage2D:ci,compressedTexImage3D:Pt,texImage2D:M,texImage3D:V,pixelStorei:te,getParameter:ae,updateUBOMapping:Z,uniformBlockBinding:j,texStorage2D:We,texStorage3D:w,texSubImage2D:Nt,texSubImage3D:xe,compressedTexSubImage2D:Qt,compressedTexSubImage3D:Fe,scissor:he,viewport:ye,reset:fe}}function kE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap,h=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,M){return p?new OffscreenCanvas(w,M):ma("canvas")}function x(w,M,V){let ae=1,te=We(w);if((te.width>V||te.height>V)&&(ae=V/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let he=Math.floor(ae*te.width),ye=Math.floor(ae*te.height);d===void 0&&(d=m(he,ye));let Z=M?m(he,ye):d;return Z.width=he,Z.height=ye,Z.getContext("2d").drawImage(w,0,0,he,ye),Le("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+ye+")."),Z}else return"data"in w&&Le("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),w;return w}function E(w){return w.generateMipmaps}function v(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,M,V,ae,te,he=!1){if(w!==null){if(i[w]!==void 0)return i[w];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ye;ae&&(ye=e.get("EXT_texture_norm16"),ye||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8),V===i.UNSIGNED_SHORT&&ye&&(Z=ye.R16_EXT),V===i.SHORT&&ye&&(Z=ye.R16_SNORM_EXT)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),M===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8),V===i.UNSIGNED_SHORT&&ye&&(Z=ye.RG16_EXT),V===i.SHORT&&ye&&(Z=ye.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_SHORT&&ye&&(Z=ye.RGB16_EXT),V===i.SHORT&&ye&&(Z=ye.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),M===i.RGBA){let j=he?xo:qe.getTransfer(te);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=j===xt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ye&&(Z=ye.RGBA16_EXT),V===i.SHORT&&ye&&(Z=ye.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(w,M){let V;return w?M===null||M===Ci||M===Pr?V=i.DEPTH24_STENCIL8:M===ti?V=i.DEPTH32F_STENCIL8:M===Pa&&(V=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ci||M===Pr?V=i.DEPTH_COMPONENT24:M===ti?V=i.DEPTH_COMPONENT32F:M===Pa&&(V=i.DEPTH_COMPONENT16),V}function b(w,M){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ht&&w.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function C(w){let M=new WeakRef(w);n.get(w).__ref=M,g.add(M),_.register(w,M,M)}function R(w){let M=n.get(w).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function P(w){U(w.target)}function F(w){k(w.target)}function U(w){w.removeEventListener("dispose",P),R(w),$(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function k(w){w.removeEventListener("dispose",F),R(w),ie(w)}function H(){for(let w of g){let M=w.deref();M!==void 0&&(M.isRenderTarget===!0?k(M):U(M))}g.clear(),h.clear()}function $(w){let M=n.get(w);if(M.__webglInit===void 0)return;let V=w.source,ae=f.get(V);if(ae){let te=ae[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&B(w),Object.keys(ae).length===0&&f.delete(V)}n.remove(w)}function B(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let V=w.source,ae=f.get(V);delete ae[M.__cacheKey],a.memory.textures--}function ie(w){let M=n.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();let V=w.depthTexture;if(V&&V.renderTarget===w&&U(V),w.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let he=0;he<M.__webglFramebuffer[te].length;he++)i.deleteFramebuffer(M.__webglFramebuffer[te][he]);else i.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)i.deleteFramebuffer(M.__webglFramebuffer[te]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ae=w.textures;for(let te=0,he=ae.length;te<he;te++){let ye=n.get(ae[te]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(ae[te])}n.remove(w)}let q=0;function L(){q=0}function z(){return q}function Q(w){q=w}function re(){let w=q;return w>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,w}function W(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function J(w,M){let V=n.get(w);if(w.isVideoTexture&&Qt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&V.__version!==w.version){let ae=w.image;if(ae===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{jt(V,w,M);return}}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function ge(w,M){let V=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){jt(V,w,M);return}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function Ee(w,M){let V=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){jt(V,w,M);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function oe(w,M){let V=n.get(w);if(w.version>0&&V.__version!==w.version){Un(V,w,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let Me={[Xs]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},pt={[Ht]:i.NEAREST,[Bc]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[La]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},Oe={[I0]:i.NEVER,[Yd]:i.ALWAYS,[L0]:i.LESS,[Xd]:i.LEQUAL,[P0]:i.EQUAL,[$d]:i.GEQUAL,[N0]:i.GREATER,[D0]:i.NOTEQUAL};function mt(w,M){if(M.type===ti&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===en||M.magFilter===La||M.magFilter===Lr||M.magFilter===mi||M.minFilter===en||M.minFilter===La||M.minFilter===Lr||M.minFilter===mi)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Me[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Me[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Me[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,pt[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,pt[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Oe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ht||M.minFilter!==Lr&&M.minFilter!==mi||M.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function bt(w,M){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",P),C(M));let ae=M.source,te=f.get(ae);te===void 0&&(te={},f.set(ae,te));let he=W(M);if(he!==w.__cacheKey){te[he]===void 0&&(te[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),te[he].usedTimes++;let ye=te[w.__cacheKey];ye!==void 0&&(te[w.__cacheKey].usedTimes--,ye.usedTimes===0&&B(M)),w.__cacheKey=he,w.__webglTexture=te[he].texture}return V}function Je(w,M,V){return Math.floor(Math.floor(w/V)/M)}function fn(w,M,V,ae){let he=w.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,ae,M.data);else{he.sort((I,ee)=>I.start-ee.start);let ye=0;for(let I=1;I<he.length;I++){let ee=he[ye],K=he[I],pe=ee.start+ee.count,ce=Je(K.start,M.width,4),de=Je(ee.start,M.width,4);K.start<=pe+1&&ce===de&&Je(K.start+K.count-1,M.width,4)===ce?ee.count=Math.max(ee.count,K.start+K.count-ee.start):(++ye,he[ye]=K)}he.length=ye+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let I=0,ee=he.length;I<ee;I++){let K=he[I],pe=Math.floor(K.start/4),ce=Math.ceil(K.count/4),de=pe%M.width,Pe=Math.floor(pe/M.width),je=ce,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,de,Pe,je,le,V,ae,M.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function jt(w,M,V){let ae=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ae=i.TEXTURE_3D);let te=bt(w,M),he=M.source;t.bindTexture(ae,w.__webglTexture,i.TEXTURE0+V);let ye=n.get(he);if(he.version!==ye.__version||te===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let le=qe.getPrimaries(qe.workingColorSpace),Ue=M.colorSpace===Rs?null:qe.getPrimaries(M.colorSpace),Ye=M.colorSpace===Rs||le===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let j=x(M.image,!1,s.maxTextureSize);j=Fe(M,j);let fe=r.convert(M.format,M.colorSpace),I=r.convert(M.type),ee=A(M.internalFormat,fe,I,M.normalized,M.colorSpace,M.isVideoTexture);mt(ae,M);let K,pe=M.mipmaps,ce=M.isVideoTexture!==!0,de=ye.__version===void 0||te===!0,Pe=he.dataReady,je=b(M,j);if(M.isDepthTexture)ee=y(M.format===ws,M.type),de&&(ce?t.texStorage2D(i.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,ee,j.width,j.height,0,fe,I,null));else if(M.isDataTexture)if(pe.length>0){ce&&de&&t.texStorage2D(i.TEXTURE_2D,je,ee,pe[0].width,pe[0].height);for(let le=0,Ue=pe.length;le<Ue;le++)K=pe[le],ce?Pe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,fe,I,K.data):t.texImage2D(i.TEXTURE_2D,le,ee,K.width,K.height,0,fe,I,K.data);M.generateMipmaps=!1}else ce?(de&&t.texStorage2D(i.TEXTURE_2D,je,ee,j.width,j.height),Pe&&fn(M,j,fe,I)):t.texImage2D(i.TEXTURE_2D,0,ee,j.width,j.height,0,fe,I,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ce&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,ee,pe[0].width,pe[0].height,j.depth);for(let le=0,Ue=pe.length;le<Ue;le++)if(K=pe[le],M.format!==Gn)if(fe!==null)if(ce){if(Pe)if(M.layerUpdates.size>0){let Ye=sf(K.width,K.height,M.format,M.type);for(let ve of M.layerUpdates){let Mt=K.data.subarray(ve*Ye/K.data.BYTES_PER_ELEMENT,(ve+1)*Ye/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,ve,K.width,K.height,1,fe,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,j.depth,fe,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,ee,K.width,K.height,j.depth,0,K.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,j.depth,fe,I,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,ee,K.width,K.height,j.depth,0,fe,I,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ce&&de&&t.texStorage2D(i.TEXTURE_2D,je,ee,pe[0].width,pe[0].height);for(let le=0,Ue=pe.length;le<Ue;le++)K=pe[le],M.format!==Gn?fe!==null?ce?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,fe,K.data):t.compressedTexImage2D(i.TEXTURE_2D,le,ee,K.width,K.height,0,K.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Pe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,fe,I,K.data):t.texImage2D(i.TEXTURE_2D,le,ee,K.width,K.height,0,fe,I,K.data)}else if(M.isDataArrayTexture)if(ce){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,ee,j.width,j.height,j.depth),Pe)if(M.layerUpdates.size>0){let le=sf(j.width,j.height,M.format,M.type);for(let Ue of M.layerUpdates){let Ye=j.data.subarray(Ue*le/j.data.BYTES_PER_ELEMENT,(Ue+1)*le/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,j.width,j.height,1,fe,I,Ye)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,I,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,fe,I,j.data);else if(M.isData3DTexture)ce?(de&&t.texStorage3D(i.TEXTURE_3D,je,ee,j.width,j.height,j.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,I,j.data)):t.texImage3D(i.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,fe,I,j.data);else if(M.isFramebufferTexture){if(de)if(ce)t.texStorage2D(i.TEXTURE_2D,je,ee,j.width,j.height);else{let le=j.width,Ue=j.height;for(let Ye=0;Ye<je;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,ee,le,Ue,0,fe,I,null),le>>=1,Ue>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),j.parentNode!==le){le.appendChild(j),h.add(M),le.onpaint=Ue=>{let Ye=Ue.changedElements;for(let ve of h)Ye.includes(ve.image)&&(ve.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let Ye=i.RGBA,ve=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,ve,Mt,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(ce&&de){let le=We(pe[0]);t.texStorage2D(i.TEXTURE_2D,je,ee,le.width,le.height)}for(let le=0,Ue=pe.length;le<Ue;le++)K=pe[le],ce?Pe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,fe,I,K):t.texImage2D(i.TEXTURE_2D,le,ee,fe,I,K);M.generateMipmaps=!1}else if(ce){if(de){let le=We(j);t.texStorage2D(i.TEXTURE_2D,je,ee,le.width,le.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,I,j)}else t.texImage2D(i.TEXTURE_2D,0,ee,fe,I,j);E(M)&&M.mipmapsAutoUpdate===!0&&v(ae),ye.__version=he.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Un(w,M,V){if(M.image.length!==6)return;let ae=bt(w,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+V);let he=n.get(te);if(te.version!==he.__version||ae===!0){t.activeTexture(i.TEXTURE0+V);let ye=qe.getPrimaries(qe.workingColorSpace),Z=M.colorSpace===Rs?null:qe.getPrimaries(M.colorSpace),j=M.colorSpace===Rs||ye===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,I=M.image[0]&&M.image[0].isDataTexture,ee=[];for(let ve=0;ve<6;ve++)!fe&&!I?ee[ve]=x(M.image[ve],!0,s.maxCubemapSize):ee[ve]=I?M.image[ve].image:M.image[ve],ee[ve]=Fe(M,ee[ve]);let K=ee[0],pe=r.convert(M.format,M.colorSpace),ce=r.convert(M.type),de=A(M.internalFormat,pe,ce,M.normalized,M.colorSpace),Pe=M.isVideoTexture!==!0,je=he.__version===void 0||ae===!0,le=te.dataReady,Ue=b(M,K);mt(i.TEXTURE_CUBE_MAP,M);let Ye;if(M.isDepthTexture){if(de=y(M.format===ws,M.type),je)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,K.width,K.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,de,K.width,K.height,0,pe,ce,null)}else if(fe){Pe&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,de,K.width,K.height);for(let ve=0;ve<6;ve++){Ye=ee[ve].mipmaps;for(let Mt=0;Mt<Ye.length;Mt++){let ln=Ye[Mt];M.format!==Gn?pe!==null?Pe?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Mt,0,0,ln.width,ln.height,pe,ln.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Mt,de,ln.width,ln.height,0,ln.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Mt,0,0,ln.width,ln.height,pe,ce,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Mt,de,ln.width,ln.height,0,pe,ce,ln.data)}}}else{if(Ye=M.mipmaps,Pe&&je){Ye.length>0&&Ue++;let ve=We(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,de,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(I){Pe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ee[ve].width,ee[ve].height,pe,ce,ee[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,de,ee[ve].width,ee[ve].height,0,pe,ce,ee[ve].data);for(let Mt=0;Mt<Ye.length;Mt++){let Os=Ye[Mt].image[ve].image;Pe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Mt+1,0,0,Os.width,Os.height,pe,ce,Os.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Mt+1,de,Os.width,Os.height,0,pe,ce,Os.data)}}else{Pe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,pe,ce,ee[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,de,pe,ce,ee[ve]);for(let Mt=0;Mt<Ye.length;Mt++){let ln=Ye[Mt];Pe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Mt+1,0,0,pe,ce,ln.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Mt+1,de,pe,ce,ln.image[ve])}}}E(M)&&M.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),he.__version=te.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Ot(w,M,V,ae,te,he){let ye=r.convert(V.format,V.colorSpace),Z=r.convert(V.type),j=A(V.internalFormat,ye,Z,V.normalized,V.colorSpace),fe=n.get(M),I=n.get(V);if(I.__renderTarget=M,!fe.__hasExternalTextures){let ee=Math.max(1,M.width>>he),K=Math.max(1,M.height>>he);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,he,j,ee,K,M.depth,0,ye,Z,null):t.texImage2D(te,he,j,ee,K,0,ye,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,te,I.__webglTexture,0,Nt(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,te,I.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ni(w,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let ae=M.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,he=y(M.stencilBuffer,te),ye=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(M),he,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(M),he,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,he,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,w)}else{let ae=M.textures;for(let te=0;te<ae.length;te++){let he=ae[te],ye=r.convert(he.format,he.colorSpace),Z=r.convert(he.type),j=A(he.internalFormat,ye,Z,he.normalized,he.colorSpace);xe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(M),j,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(M),j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function on(w,M,V){let ae=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(M.depthTexture);te.__renderTarget=M;let he=ae?M.depthTexture.image[0]:M.depthTexture.image;(!te.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),ae?oe(M.depthTexture,0):J(M.depthTexture,0);let ye=te.__webglTexture,Z=Nt(M),j=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,fe=M.depthTexture.format===ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ps)xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,j,ye,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,fe,j,ye,0);else if(M.depthTexture.format===ws)xe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,j,ye,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,fe,j,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ai(w){let M=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let ae=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ae){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=ae}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let ae=0;ae<6;ae++)on(M.__webglFramebuffer[ae],w,ae);else w.texture.mipmaps.length>0?on(M.__webglFramebuffer[0],w,0):on(M.__webglFramebuffer,w,0);else if(V){M.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ae]),M.__webglDepthbuffer[ae]===void 0)M.__webglDepthbuffer[ae]=i.createRenderbuffer(),Ni(M.__webglDepthbuffer[ae],w,!1);else{let te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ni(M.__webglDepthbuffer,w,!1);else{let te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function oi(w,M,V){let ae=n.get(w);M!==void 0&&Ot(ae.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ai(w)}function li(w){let M=w.texture,V=n.get(w),ae=n.get(M);w.addEventListener("dispose",F),C(w);let te=w.textures,he=w.isWebGLCubeRenderTarget===!0,ye=te.length>1;if(ye||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=M.version,a.memory.textures++),he){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let j=0;j<M.mipmaps.length;j++)V.__webglFramebuffer[Z][j]=i.createFramebuffer()}else V.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(M.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)V.__webglFramebuffer[Z]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ye)for(let Z=0,j=te.length;Z<j;Z++){let fe=n.get(te[Z]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&xe(w)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){let j=te[Z];V.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);let fe=r.convert(j.format,j.colorSpace),I=r.convert(j.type),ee=A(j.internalFormat,fe,I,j.normalized,j.colorSpace,w.isXRRenderTarget===!0),K=Nt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ni(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),mt(i.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Ot(V.__webglFramebuffer[Z][j],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else Ot(V.__webglFramebuffer[Z],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(M)?v(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let Z=0,j=te.length;Z<j;Z++){let fe=te[Z],I=n.get(fe),ee=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ee=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,I.__webglTexture),mt(ee,fe),Ot(V.__webglFramebuffer,w,fe,i.COLOR_ATTACHMENT0+Z,ee,0),E(fe)&&v(ee)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Z=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,ae.__webglTexture),mt(Z,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Ot(V.__webglFramebuffer[j],w,M,i.COLOR_ATTACHMENT0,Z,j);else Ot(V.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,Z,0);E(M)?v(Z):M.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&ai(w)}function O(w){let M=w.textures;for(let V=0,ae=M.length;V<ae;V++){let te=M[V];if(E(te)&&te.mipmapsAutoUpdate===!0){let he=T(w),ye=n.get(te).__webglTexture;t.bindTexture(he,ye),v(he),t.unbindTexture()}}}let ci=[];function Pt(w){if(w.samples>0){if(xe(w)===!1){let M=w.textures,V=w.width,ae=w.height,te=i.COLOR_BUFFER_BIT,he=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(w),Z=M.length>1;if(Z)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[fe]);let I=n.get(M[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,V,ae,0,0,V,ae,te,i.NEAREST),l===!0&&(ci.length=0,ci.push(i.COLOR_ATTACHMENT0+fe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&ci.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ci))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ye.__webglColorRenderbuffer[fe]);let I=n.get(M[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Nt(w){return Math.min(s.maxSamples,w.samples)}function xe(w){let M=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Qt(w){let M=a.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function Fe(w,M){let V=w.colorSpace,ae=w.format,te=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==gn&&V!==Rs&&(qe.getTransfer(V)===xt?(ae!==Gn||te!==Hn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",V)),M}function We(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=L,this.getTextureUnits=z,this.setTextureUnits=Q,this.setTexture2D=J,this.setTexture2DArray=ge,this.setTexture3D=Ee,this.setTextureCube=oe,this.rebindTextures=oi,this.setupRenderTarget=li,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=ai,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=xe,this.dispose=H}function CE(i,e){function t(n,s=Rs){let r,a=qe.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fd)return i.BYTE;if(n===zd)return i.SHORT;if(n===Pa)return i.UNSIGNED_SHORT;if(n===Hc)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===Gd)return i.ALPHA;if(n===Vd)return i.RGB;if(n===Gn)return i.RGBA;if(n===ps)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Wc)return i.RED;if(n===Xc)return i.RED_INTEGER;if(n===Qs)return i.RG;if(n===$c)return i.RG_INTEGER;if(n===Yc)return i.RGBA_INTEGER;if(n===Xo||n===$o||n===Yo||n===qo)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qc||n===Kc||n===Zc||n===Jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Qc||n===eu||n===tu||n===nu||n===Ko||n===iu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Qc)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eu)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tu)return r.COMPRESSED_R11_EAC;if(n===nu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ko)return r.COMPRESSED_RG11_EAC;if(n===iu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===su||n===ru||n===au||n===ou||n===lu||n===cu||n===uu||n===hu||n===du||n===fu||n===pu||n===mu||n===gu||n===yu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===su)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ru)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===au)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ou)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lu)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cu)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uu)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hu)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===du)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fu)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pu)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mu)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gu)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yu)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_u||n===xu||n===vu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_u)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bu||n===Mu||n===Zo||n===Su)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var IE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LE=`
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

}`,_f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gi({vertexShader:IE,fragmentShader:LE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new _f,m={},x=t.getContextAttributes(),E=null,v=null,T=[],A=[],y=new Ne,b=null,C=null,R=new mn;R.viewport=new St;let P=new mn;P.viewport=new St;let F=[R,P],U=new Dc,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=T[W];return J===void 0&&(J=new xa,T[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=T[W];return J===void 0&&(J=new xa,T[W]=J),J.getGripSpace()},this.getHand=function(W){let J=T[W];return J===void 0&&(J=new xa,T[W]=J),J.getHandSpace()};function $(W){let J=A.indexOf(W.inputSource);if(J===-1)return;let ge=T[J];ge!==void 0&&(ge.update(W.inputSource,W.frame,c||a),ge.dispatchEvent({type:W.type,data:W.inputSource}))}function B(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ie);for(let W=0;W<T.length;W++){let J=A[W];J!==null&&(A[W]=null,T[W].disconnect(J))}k=null,H=null,p.reset();for(let W in m)delete m[W];if(e.setRenderTarget(E),f=null,d=null,h=null,s=null,v=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ie),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ee=null,oe=null;x.depth&&(oe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=x.stencil?ws:ps,Ee=x.stencil?Pr:Ci);let Me={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Me),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Jn(d.textureWidth,d.textureHeight,{format:Gn,type:Hn,depthTexture:new xs(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Jn(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ie(W){for(let J=0;J<W.removed.length;J++){let ge=W.removed[J],Ee=A.indexOf(ge);Ee>=0&&(A[Ee]=null,T[Ee].disconnect(ge))}for(let J=0;J<W.added.length;J++){let ge=W.added[J],Ee=A.indexOf(ge);if(Ee===-1){for(let Me=0;Me<T.length;Me++)if(Me>=A.length){A.push(ge),Ee=Me;break}else if(A[Me]===null){A[Me]=ge,Ee=Me;break}if(Ee===-1)break}let oe=T[Ee];oe&&oe.connect(ge)}}function q(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let J=W.near,ge=W.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),U.near=P.near=R.near=J,U.far=P.far=R.far=ge,(k!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,H=U.far),U.layers.mask=W.layers.mask|6,R.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let Ee=W.parent,oe=U.cameras;q(U,Ee);for(let Me=0;Me<oe.length;Me++)q(oe[Me],Ee);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),L(W,U,Ee)};function L(W,J,ge){ge===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(ge.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Sr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(W){return m[W]};let z=null;function Q(W,J){if(u=J.getViewerPose(c||a),g=J,u!==null){let ge=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ee=!1;ge.length!==U.cameras.length&&(U.cameras.length=0,Ee=!0);for(let Oe=0;Oe<ge.length;Oe++){let mt=ge[Oe],bt=null;if(f!==null)bt=f.getViewport(mt);else{let fn=h.getViewSubImage(d,mt);bt=fn.viewport,Oe===0&&(e.setRenderTargetTextures(v,fn.colorTexture,fn.depthStencilTexture),e.setRenderTarget(v))}let Je=F[Oe];Je===void 0&&(Je=new mn,Je.layers.enable(Oe),Je.viewport=new St,F[Oe]=Je),Je.matrix.fromArray(mt.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(mt.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(bt.x,bt.y,bt.width,bt.height),Oe===0&&(U.matrix.copy(Je.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ee===!0&&U.cameras.push(Je)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Oe=h.getDepthInformation(ge[0]);Oe&&Oe.isValid&&Oe.texture&&p.init(Oe,s.renderState)}if(oe&&oe.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Oe=0;Oe<ge.length;Oe++){let mt=ge[Oe].camera;if(mt){let bt=m[mt];bt||(bt=new Lo,m[mt]=bt);let Je=h.getCameraImage(mt);bt.sourceTexture=Je}}}}for(let ge=0;ge<T.length;ge++){let Ee=A[ge],oe=T[ge];Ee!==null&&oe!==void 0&&oe.update(Ee,J,c||a)}z&&z(W,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let re=new dg;re.setAnimationLoop(Q),this.setAnimationLoop=function(W){z=W},this.dispose=function(){}}},PE=new Be,Mg=new Ve;Mg.set(-1,0,0,0,1,0,0,0,1);function NE(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ef(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,E,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===_n&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===_n&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),E=x.envMap,v=x.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(PE.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mg),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function DE(i,e,t,n){let s={},r={};function a(x,E){let v=E.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,E){let v=s[x.id];v===void 0&&(g(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",p));let T=E.program;n.updateUBOMapping(x,T);let A=e.render.frame;r[x.id]!==A&&(c(x),r[x.id]=A)}function l(x){let E=i.createBuffer(),v=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],v=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,y=v.length;A<y;A++){let b=v[A];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)u(b[C],A,C,T);else u(b,A,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,E,v,T){if(d(x,E,v,T)===!0){let A=x.__offset,y=x.value;if(Array.isArray(y)){let b=0;for(let C=0;C<y.length;C++){let R=y[C],P=_(R,!0);h(R,x.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,x.__data)}}function h(x,E,v){typeof x=="number"||typeof x=="boolean"?E[v]=x:x.isMatrix3?(E[v]=x.elements[0],E[v+1]=x.elements[1],E[v+2]=x.elements[2],E[v+3]=0,E[v+4]=x.elements[3],E[v+5]=x.elements[4],E[v+6]=x.elements[5],E[v+7]=0,E[v+8]=x.elements[6],E[v+9]=x.elements[7],E[v+10]=x.elements[8],E[v+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-v),v):x.toArray(E,v)}function d(x,E,v,T){let A=x.value,y=E+"_"+v;if(Array.isArray(A)){T[y]===void 0&&(T[y]=[]);let b=T[y],C=!1;for(let R=0;R<A.length;R++)f(A[R],b,R)===!0&&(C=!0);return C}return f(A,T,y)}function f(x,E,v){if(E[v]===void 0)return typeof x=="number"||typeof x=="boolean"?E[v]=x:ArrayBuffer.isView(x)?E[v]=x.slice():E[v]=x.clone(),!0;{let T=E[v];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return E[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function g(x){let E=x.uniforms,v=0,T=16;for(let y=0,b=E.length;y<b;y++){let C=Array.isArray(E[y])?E[y]:[E[y]];for(let R=0,P=C.length;R<P;R++){let F=C[R],U=Array.isArray(F.value)?F.value:[F.value],k=Array.isArray(E[y])||Array.isArray(F.value),H=v;for(let B=0,ie=U.length;B<ie;B++){let q=U[B],L=_(q,k),z=v%T,Q=z%L.boundary,re=z+Q;v+=Q,re!==0&&T-re<L.storage&&(v+=T-re),B===0&&(H=v),v+=L.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((v-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let A=v%T;return A>0&&(v+=T-A),x.__size=v,x.__cache={},this}function _(x,E){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){let E=x.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var UE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function OE(){return Yi===null&&(Yi=new Ys(UE,16,16,Qs,Ii),Yi.name="DFG_LUT",Yi.minFilter=en,Yi.magFilter=en,Yi.wrapS=hi,Yi.wrapT=hi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var ku=class{constructor(e={}){let{canvas:t=U0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Hn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,p=new Set([Yc,$c,Xc]),m=new Set([Hn,Ci,Pa,Pr,Gc,Vc]),x=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,A=null,y=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,F=null,U=null,k=null,H=null;this._outputColorSpace=zt;let $=0,B=0,ie=null,q=-1,L=null,z=new St,Q=new St,re=null,W=new Te(0),J=0,ge=t.width,Ee=t.height,oe=1,Me=null,pt=null,Oe=new St(0,0,ge,Ee),mt=new St(0,0,ge,Ee),bt=!1,Je=new Ks,fn=new Mc,jt=!1,Un=!1,Ot=new Be,Ni=new D,on=new St,ai={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oi=!1;function li(){return ie===null?oe:1}let O=n;function ci(S,N){return t.getContext(S,N)}let Pt,Nt,xe,Qt,Fe,We,w,M,V,ae,te,he,ye,Z,j,fe,I,ee,K,pe,ce,de,Pe;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",ve,!1),O===null){let N="webgl2";if(O=ci(N,S),O===null)throw ci(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(S){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),He("WebGLRenderer: "+S.message),S}function je(){Pt=new qM(O),Pt.init(),ce=new CE(O,Pt),Nt=new OM(O,Pt,e,ce),xe=new RE(O,Pt),Nt.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),U=O.createFramebuffer(),k=O.createFramebuffer(),H=O.createFramebuffer(),Qt=new JM(O),Fe=new pE,We=new kE(O,Pt,xe,Fe,Nt,ce,Qt),w=new YM(R),M=new Qx(O),de=new DM(O,M),V=new KM(O,M,Qt,de),ae=new QM(O,V,M,de,Qt),ee=new jM(O,Nt,We),j=new FM(Fe),te=new fE(R,w,Pt,Nt,de,j),he=new NE(R,Fe),ye=new gE,Z=new ME(Pt),I=new NM(R,w,xe,ae,g,l),fe=new wE(R,ae,Nt),Pe=new DE(O,Qt,Nt,xe),K=new UM(O,Pt,Qt),pe=new ZM(O,Pt,Qt),Qt.programs=te.programs,R.capabilities=Nt,R.extensions=Pt,R.properties=Fe,R.renderLists=ye,R.shadowMap=fe,R.state=xe,R.info=Qt}_!==Hn&&(C=new tS(_,t.width,t.height,o,s,r));let le=new xf(R,O);this.xr=le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=Pt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Pt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(S){S!==void 0&&(oe=S,this.setSize(ge,Ee,!1))},this.getSize=function(S){return S.set(ge,Ee)},this.setSize=function(S,N,Y=!0){if(le.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=S,Ee=N,t.width=Math.floor(S*oe),t.height=Math.floor(N*oe),Y===!0&&(t.style.width=S+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(ge*oe,Ee*oe).floor()},this.setDrawingBufferSize=function(S,N,Y){ge=S,Ee=N,oe=Y,t.width=Math.floor(S*Y),t.height=Math.floor(N*Y),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(_===Hn){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(z)},this.getViewport=function(S){return S.copy(Oe)},this.setViewport=function(S,N,Y,G){S.isVector4?Oe.set(S.x,S.y,S.z,S.w):Oe.set(S,N,Y,G),xe.viewport(z.copy(Oe).multiplyScalar(li()).round())},this.getScissor=function(S){return S.copy(mt)},this.setScissor=function(S,N,Y,G){S.isVector4?mt.set(S.x,S.y,S.z,S.w):mt.set(S,N,Y,G),xe.scissor(Q.copy(mt).multiplyScalar(li()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(S){xe.setScissorTest(bt=S)},this.setOpaqueSort=function(S){Me=S},this.setTransparentSort=function(S){pt=S},this.getClearColor=function(S){return S.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,Y=!0){let G=0;if(S){let X=!1;if(ie!==null){let _e=ie.texture.format;X=p.has(_e)}if(X){let _e=ie.texture.type,we=m.has(_e),me=I.getClearColor(),Se=I.getClearAlpha(),Ce=me.r,Xe=me.g,at=me.b;we?(x[0]=Ce,x[1]=Xe,x[2]=at,x[3]=Se,O.clearBufferuiv(O.COLOR,0,x)):(E[0]=Ce,E[1]=Xe,E[2]=at,E[3]=Se,O.clearBufferiv(O.COLOR,0,E))}else G|=O.COLOR_BUFFER_BIT}N&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),I.dispose(),ye.dispose(),Z.dispose(),We.dispose(),Fe.dispose(),w.dispose(),ae.dispose(),V.dispose(),de.dispose(),Pe.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",im),le.removeEventListener("sessionend",sm),fr.stop()};function Ue(S){S.preventDefault(),vo("WebGLRenderer: Context Lost."),P=!0}function Ye(){vo("WebGLRenderer: Context Restored."),P=!1;let S=Qt.autoReset,N=fe.enabled,Y=fe.autoUpdate,G=fe.needsUpdate,X=fe.type;je(),Qt.autoReset=S,fe.enabled=N,fe.autoUpdate=Y,fe.needsUpdate=G,fe.type=X}function ve(S){He("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Mt(S){let N=S.target;N.removeEventListener("dispose",Mt),ln(N)}function ln(S){Os(S),Fe.remove(S)}function Os(S){let N=Fe.get(S).programs;N!==void 0&&(N.forEach(function(Y){te.releaseProgram(Y)}),S.isShaderMaterial&&te.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,Y,G,X,_e){N===null&&(N=ai);let we=X.isMesh&&X.matrixWorld.determinantAffine()<0,me=W_(S,N,Y,G,X);xe.setMaterial(G,we);let Se=Y.index,Ce=1;if(G.wireframe===!0){if(Se=V.getWireframeAttribute(Y),Se===void 0)return;Ce=2}let Xe=Y.drawRange,at=Y.attributes.position,Re=Xe.start*Ce,ot=(Xe.start+Xe.count)*Ce;_e!==null&&(Re=Math.max(Re,_e.start*Ce),ot=Math.min(ot,(_e.start+_e.count)*Ce)),Se!==null?(Re=Math.max(Re,0),ot=Math.min(ot,Se.count)):at!=null&&(Re=Math.max(Re,0),ot=Math.min(ot,at.count));let qt=ot-Re;if(qt<0||qt===1/0)return;de.setup(X,G,me,Y,Se);let At,Et=K;if(Se!==null&&(At=M.get(Se),Et=pe,Et.setIndex(At)),X.isMesh)G.wireframe===!0?(xe.setLineWidth(G.wireframeLinewidth*li()),Et.setMode(O.LINES)):Et.setMode(O.TRIANGLES);else if(X.isLine){let vn=G.linewidth;vn===void 0&&(vn=1),xe.setLineWidth(vn*li()),X.isLineSegments?Et.setMode(O.LINES):X.isLineLoop?Et.setMode(O.LINE_LOOP):Et.setMode(O.LINE_STRIP)}else X.isPoints?Et.setMode(O.POINTS):X.isSprite&&Et.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Et.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let vn=X._multiDrawStarts,ke=X._multiDrawCounts,Cn=X._multiDrawCount,gt=Se?M.get(Se).bytesPerElement:1,pr=Fe.get(G).currentProgram.getUniforms();for(let bn=0;bn<Cn;bn++)pr.setValue(O,"_gl_DrawID",bn),Et.render(vn[bn]/gt,ke[bn])}else if(X.isInstancedMesh)Et.renderInstances(Re,qt,X.count);else if(Y.isInstancedBufferGeometry){let vn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ke=Math.min(Y.instanceCount,vn);Et.renderInstances(Re,qt,ke)}else Et.render(Re,qt)};function nm(S,N,Y,G){F!==null&&S.isNodeMaterial&&F.setObject(G,S),jt===!0&&j.setState(S,Y,!1),S.transparent===!0&&S.side===Bn&&S.forceSinglePass===!1?(S.side=_n,S.needsUpdate=!0,no(S,N,G),S.side=Wi,S.needsUpdate=!0,no(S,N,G),S.side=Bn):no(S,N,G)}this.compile=function(S,N,Y=null){Y===null&&(Y=S),F!==null&&F.renderStart(S,N,Y),A=Z.get(Y),A.init(N),b.push(A),Y.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),S!==Y&&S.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights(),F!==null&&F.updateLights(A.state.lightsArray),Un=this.localClippingEnabled,jt=j.init(this.clippingPlanes,Un),jt===!0&&j.setGlobalState(this.clippingPlanes,N),F!==null&&fe.render(A.state.shadowsArray,Y,N);let G=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _e=X.material;if(_e)if(Array.isArray(_e))for(let we=0;we<_e.length;we++){let me=_e[we];nm(me,Y,N,X),G.add(me)}else nm(_e,Y,N,X),G.add(_e)}),A=b.pop(),F!==null&&F.renderEnd(),G},this.compileAsync=function(S,N,Y=null){let G=this.compile(S,N,Y);return new Promise(X=>{function _e(){if(G.forEach(function(we){let Se=Fe.get(we).currentProgram;(Se===void 0||Se.isReady())&&G.delete(we)}),G.size===0){X(S);return}setTimeout(_e,10)}Pt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Fh=null;function G_(S){Fh&&Fh(S)}function im(){fr.stop()}function sm(){fr.start()}let fr=new dg;fr.setAnimationLoop(G_),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(S){Fh=S,le.setAnimationLoop(S),S===null?fr.stop():fr.start()},le.addEventListener("sessionstart",im),le.addEventListener("sessionend",sm),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(S,N);let Y=le.enabled===!0&&le.isPresenting===!0,G=C!==null&&(ie===null||Y)&&C.begin(R,ie);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,N,ie),A=Z.get(S,b.length),A.init(N),A.state.textureUnits=We.getTextureUnits(),b.push(A),Ot.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?fn.setFromArrayCamera(N):Je.setFromProjectionMatrix(Ot,di,N.reversedDepth),Un=this.localClippingEnabled,jt=j.init(this.clippingPlanes,Un),T=ye.get(S,y.length),T.init(),y.push(T),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let we=R.xr.getDepthSensingMesh();we!==null&&zh(we,N,-1/0,R.sortObjects)}zh(S,N,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(A.state.lightsArray),R.sortObjects===!0&&T.sort(Me,pt),oi=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,oi&&I.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),jt===!0&&j.beginShadows();let X=A.state.shadowsArray;if(fe.render(X,S,N),jt===!0&&j.endShadows(),(G&&C.hasRenderPass())===!1){let we=T.opaque,me=T.transmissive;if(A.setupLights(),N.isArrayCamera){let Se=N.cameras;if(me.length>0)for(let Ce=0,Xe=Se.length;Ce<Xe;Ce++){let at=Se[Ce];am(we,me,S,at)}oi&&I.render(S);for(let Ce=0,Xe=Se.length;Ce<Xe;Ce++){let at=Se[Ce];rm(T,S,at,at.viewport)}}else me.length>0&&am(we,me,S,N),oi&&I.render(S),rm(T,S,N)}ie!==null&&B===0&&(We.updateMultisampleRenderTarget(ie),We.updateRenderTargetMipmap(ie)),G&&C.end(R),S.isScene===!0&&S.onAfterRender(R,S,N),de.resetDefaultState(),q=-1,L=null,b.pop(),b.length>0?(A=b[b.length-1],We.setTextureUnits(A.state.textureUnits),jt===!0&&j.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,F!==null&&F.renderEnd()};function zh(S,N,Y,G){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let we=N.isArrayCamera?fn:Je;if(!S.frustumCulled||S.intersectsFrustum(we)){G&&on.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ot);let me=ae.update(S),Se=S.material;Se.visible&&T.push(S,me,Se,Y,on.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let we=N.isArrayCamera?fn:Je;if(!S.frustumCulled||S.intersectsFrustum(we)){let me=ae.update(S),Se=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),on.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),on.copy(me.boundingSphere.center)),on.applyMatrix4(S.matrixWorld).applyMatrix4(Ot)),Array.isArray(Se)){let Ce=me.groups;for(let Xe=0,at=Ce.length;Xe<at;Xe++){let Re=Ce[Xe],ot=Se[Re.materialIndex];ot&&ot.visible&&T.push(S,me,ot,Y,on.z,Re,N)}}else Se.visible&&T.push(S,me,Se,Y,on.z,null,N)}}}let _e=S.children;for(let we=0,me=_e.length;we<me;we++)zh(_e[we],N,Y,G)}function rm(S,N,Y,G){let{opaque:X,transmissive:_e,transparent:we}=S;A.setupLightsView(Y),jt===!0&&j.setGlobalState(R.clippingPlanes,Y),G&&xe.viewport(z.copy(G)),X.length>0&&Pl(X,N,Y),_e.length>0&&Pl(_e,N,Y),we.length>0&&Pl(we,N,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function am(S,N,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){let Re=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new Jn(1,1,{generateMipmaps:!0,type:Re?Ii:Hn,minFilter:mi,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let _e=A.state.transmissionRenderTarget[G.id],we=G.viewport||z;_e.setSize(we.z*R.transmissionResolutionScale,we.w*R.transmissionResolutionScale);let me=R.getRenderTarget(),Se=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(_e),R.getClearColor(W),J=R.getClearAlpha(),J<1&&R.setClearColor(16777215,.5),R.clear(),oi&&I.render(Y);let Xe=R.toneMapping;R.toneMapping=Xi;let at=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),jt===!0&&j.setGlobalState(R.clippingPlanes,G),Pl(S,Y,G),We.updateMultisampleRenderTarget(_e),We.updateRenderTargetMipmap(_e),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let ot=0,qt=N.length;ot<qt;ot++){let At=N[ot],{object:Et,geometry:vn,material:ke,group:Cn}=At;if(ke.side===Bn&&Et.layers.test(G.layers)){let gt=ke.side;ke.side=_n,ke.needsUpdate=!0,om(Et,Y,G,vn,ke,Cn),ke.side=gt,ke.needsUpdate=!0,Re=!0}}Re===!0&&(We.updateMultisampleRenderTarget(_e),We.updateRenderTargetMipmap(_e))}R.setRenderTarget(me,Se,Ce),R.setClearColor(W,J),at!==void 0&&(G.viewport=at),R.toneMapping=Xe}function Pl(S,N,Y){let G=N.isScene===!0?N.overrideMaterial:null;for(let X=0,_e=S.length;X<_e;X++){let we=S[X],{object:me,geometry:Se,group:Ce}=we,Xe=we.material;Xe.allowOverride===!0&&G!==null&&(Xe=G),me.layers.test(Y.layers)&&om(me,N,Y,Se,Xe,Ce)}}function om(S,N,Y,G,X,_e){F!==null&&X.isNodeMaterial&&F.setObject(S,X),S.onBeforeRender(R,N,Y,G,X,_e),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(R,N,Y,G,S,_e),X.transparent===!0&&X.side===Bn&&X.forceSinglePass===!1?(X.side=_n,X.needsUpdate=!0,R.renderBufferDirect(Y,N,G,X,S,_e),X.side=Wi,X.needsUpdate=!0,R.renderBufferDirect(Y,N,G,X,S,_e),X.side=Bn):R.renderBufferDirect(Y,N,G,X,S,_e),S.onAfterRender(R,N,Y,G,X,_e)}function lm(S){let N=0;for(let Y of S)Y.texture!==null&&N++;return N}function no(S,N,Y){N.isScene!==!0&&(N=ai);let G=Fe.get(S),X=A.state.lights,_e=A.state.shadowsArray,we=X.state.version,me=te.getParameters(S,X.state,_e,N,Y,A.state.lightProbeGridArray),Se=te.getProgramCacheKey(me),Ce=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Xe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;G.envMap=w.get(S.envMap||G.environment,Xe),G.envMapRotation=G.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ce===void 0&&(S.addEventListener("dispose",Mt),Ce=new Map,G.programs=Ce,G.programVariants=new Map);let at=Ce.get(Se);if(at!==void 0){if(G.currentProgram===at&&G.lightsStateVersion===we)return um(S,me),at}else me.uniforms=te.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,Y,me),S.onBeforeCompile(me,R),at=te.acquireProgram(me,Se),Ce.set(Se,at),G.uniforms=me.uniforms;let Re=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Re.clippingPlanes=j.uniform),um(S,me),G.needsLights=$_(S),G.lightsStateVersion=we,G.needsLights&&(Re.ambientLightColor.value=X.state.ambient,Re.lightProbe.value=X.state.probe,Re.sunLights.value=X.state.sun,Re.sunLightShadows.value=X.state.sunShadow,Re.directionalLights.value=X.state.directional,Re.directionalLightShadows.value=X.state.directionalShadow,Re.spotLights.value=X.state.spot,Re.spotLightShadows.value=X.state.spotShadow,Re.rectAreaLights.value=X.state.rectArea,Re.ltc_1.value=X.state.rectAreaLTC1,Re.ltc_2.value=X.state.rectAreaLTC2,Re.pointLights.value=X.state.point,Re.pointLightShadows.value=X.state.pointShadow,Re.hemisphereLights.value=X.state.hemi,Re.sunShadowMatrix.value=X.state.sunShadowMatrix,Re.sunShadowCascade.value=X.state.sunShadowCascade,Re.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Re.spotLightMatrix.value=X.state.spotLightMatrix,Re.spotLightMap.value=X.state.spotLightMap,Re.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=lm(A.state.lightProbeGridArray),G.currentProgram=at,G.uniformsList=null,at}function V_(S,N,Y,G,X){let _e=Fe.get(S),we=_e.currentProgram.id+","+G+","+X,me=_e.programVariants.get(we);return me===void 0?(me=no(S,N,Y),_e.programVariants.set(we,me)):(_e.currentProgram=me,_e.uniformsList=null,_e.outputColorSpace=G,_e.toneMapping=X),me}function cm(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Ua.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function um(S,N){let Y=Fe.get(S);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function W_(S,N,Y,G,X){N.isScene!==!0&&(N=ai),We.resetTextureUnits();let _e=N.fog,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,me=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:qe.workingColorSpace,Se=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ce=w.get(G.envMap||we,Se),Xe=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,at=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Re=!!Y.morphAttributes.position,ot=!!Y.morphAttributes.normal,qt=!!Y.morphAttributes.color,At=Xi;G.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(At=R.toneMapping);let Et=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vn=Et!==void 0?Et.length:0,ke=Fe.get(G),Cn=A.state.lights;if(jt===!0&&(Un===!0||S!==L)){let Ft=S===L&&G.id===q;j.setState(G,S,Ft)}let gt=!1,pr=!1;G.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Cn.state.version||X.isBatchedMesh&&ke.batching===!1||!X.isBatchedMesh&&ke.batching===!0||X.isBatchedMesh&&ke.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&ke.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&ke.instancing===!1||!X.isInstancedMesh&&ke.instancing===!0||X.isSkinnedMesh&&ke.skinning===!1||!X.isSkinnedMesh&&ke.skinning===!0||X.isInstancedMesh&&ke.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ke.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ke.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ke.instancingMorph===!1&&X.morphTexture!==null||ke.envMap!==Ce||G.fog===!0&&ke.fog!==_e||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==j.numPlanes||ke.numIntersection!==j.numIntersection)||ke.vertexAlphas!==Xe||ke.vertexTangents!==at||ke.morphTargets!==Re||ke.morphNormals!==ot||ke.morphColors!==qt||ke.morphTargetsCount!==vn||ke.numLightProbeGrids!==lm(A.state.lightProbeGridArray)?gt=!0:(ke.outputColorSpace!==me||ke.toneMapping!==At)&&(pr=!0):(gt=!0,ke.__version=G.version);let bn=ke.currentProgram;(gt===!0||pr===!0)&&(bn=pr===!0?V_(G,N,X,me,At):no(G,N,X),F&&G.isNodeMaterial&&F.onUpdateProgram(G,bn,ke));let Nl=!1,Fs=!1,mr=!1,ct=bn.getUniforms(),pn=ke.uniforms;if(xe.useProgram(bn.program)&&(Nl=!0,Fs=!0,mr=!0),G.id!==q&&(q=G.id,Fs=!0),Nl||L!==S){xe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ct.setValue(O,"projectionMatrix",S.projectionMatrix),ct.setValue(O,"viewMatrix",S.matrixWorldInverse);let cn=ct.map.cameraPosition;cn!==void 0&&cn.setValue(O,Ni.setFromMatrixPosition(S.matrixWorld)),Nt.logarithmicDepthBuffer&&ct.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ct.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),L!==S&&(L=S,Fs=!0,mr=!0)}if(ke.needsLights&&(Cn.state.sunShadowMap.length>0&&ct.setValue(O,"sunShadowMap",Cn.state.sunShadowMap,We),Cn.state.directionalShadowMap.length>0&&ct.setValue(O,"directionalShadowMap",Cn.state.directionalShadowMap,We),Cn.state.spotShadowMap.length>0&&ct.setValue(O,"spotShadowMap",Cn.state.spotShadowMap,We),Cn.state.pointShadowMap.length>0&&ct.setValue(O,"pointShadowMap",Cn.state.pointShadowMap,We)),X.isSkinnedMesh){ct.setOptional(O,X,"bindMatrix"),ct.setOptional(O,X,"bindMatrixInverse");let Ft=X.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),ct.setValue(O,"boneTexture",Ft.boneTexture,We))}X.isBatchedMesh&&(ct.setOptional(O,X,"batchingTexture"),ct.setValue(O,"batchingTexture",X._matricesTexture,We),ct.setOptional(O,X,"batchingIdTexture"),ct.setValue(O,"batchingIdTexture",X._indirectTexture,We),ct.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ct.setValue(O,"batchingColorTexture",X._colorsTexture,We));let Ti=Y.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&ee.update(X,Y,bn),(Fs||ke.receiveShadow!==X.receiveShadow)&&(ke.receiveShadow=X.receiveShadow,ct.setValue(O,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(pn.envMapIntensity.value=N.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=OE()),Fs){if(ct.setValue(O,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&X_(pn,mr),_e&&G.fog===!0&&he.refreshFogUniforms(pn,_e),he.refreshMaterialUniforms(pn,G,oe,Ee,A.state.transmissionRenderTarget[S.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Ft=v,cn=0;for(let rs of A.state.lightProbeGridArray)rs.texture!==null&&(Ft.textures[cn]=rs.texture,Ft.min[cn]=rs.boundingBox.min,Ft.max[cn]=rs.boundingBox.max,Ft.resolution[cn]=rs.resolution,cn++);for(let rs in Ft)Ft[rs].length=cn;pn.probesSH.value=Ft.textures,pn.probesMin.value=Ft.min,pn.probesMax.value=Ft.max,pn.probesResolution.value=Ft.resolution}Ua.upload(O,cm(ke),pn,We)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ua.upload(O,cm(ke),pn,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ct.setValue(O,"center",X.center),ct.setValue(O,"modelViewMatrix",X.modelViewMatrix),ct.setValue(O,"normalMatrix",X.normalMatrix),ct.setValue(O,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let Ft=G.uniformsGroups;for(let cn=0,rs=Ft.length;cn<rs;cn++){let dm=Ft[cn];Pe.update(dm,bn),Pe.bind(dm,bn)}}return bn}function X_(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function $_(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(S,N,Y){let G=Fe.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Fe.get(S.texture).__webglTexture=N,Fe.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let Y=Fe.get(S);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,Y=0){ie=S,$=N,B=Y;let G=null,X=!1,_e=!1;if(S){let me=Fe.get(S);if(me.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(O.FRAMEBUFFER,me.__webglFramebuffer),z.copy(S.viewport),Q.copy(S.scissor),re=S.scissorTest,xe.viewport(z),xe.scissor(Q),xe.setScissorTest(re),q=-1;return}else if(me.__webglFramebuffer===void 0)We.setupRenderTarget(S);else if(me.__hasExternalTextures)We.rebindTextures(S,Fe.get(S.texture).__webglTexture,Fe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Xe=S.depthTexture;if(me.__boundDepthTexture!==Xe){if(Xe!==null&&Fe.has(Xe)&&(S.width!==Xe.image.width||S.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(S)}}let Se=S.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(_e=!0);let Ce=Fe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ce[N])?G=Ce[N][Y]:G=Ce[N],X=!0):S.samples>0&&We.useMultisampledRTT(S)===!1?G=Fe.get(S).__webglMultisampledFramebuffer:Array.isArray(Ce)?G=Ce[Y]:G=Ce,z.copy(S.viewport),Q.copy(S.scissor),re=S.scissorTest}else z.copy(Oe).multiplyScalar(oe).floor(),Q.copy(mt).multiplyScalar(oe).floor(),re=bt;if(Y!==0&&(G=U),xe.bindFramebuffer(O.FRAMEBUFFER,G)&&xe.drawBuffers(S,G),xe.viewport(z),xe.scissor(Q),xe.setScissorTest(re),X){let me=Fe.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,me.__webglTexture,Y)}else if(_e){let me=N;for(let Se=0;Se<S.textures.length;Se++){let Ce=Fe.get(S.textures[Se]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,Y,me)}}else if(S!==null&&Y!==0){let me=Fe.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,me.__webglTexture,Y)}q=-1};function hm(S){let N=Fe.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Nt.textureFormatReadable(S.format),N.__typeReadable=Nt.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,Y,G,X,_e,we,me=0){if(!(S&&S.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Fe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we],Array.isArray(Se)&&(Se=Se[0])),Se){xe.bindFramebuffer(O.FRAMEBUFFER,Se);try{let Ce=S.textures[me],Xe=Ce.format,at=Ce.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+me);let Re=hm(Ce);if(Re.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-G&&Y>=0&&Y<=S.height-X&&O.readPixels(N,Y,G,X,ce.convert(Xe),ce.convert(at),_e)}finally{let Ce=ie!==null?Fe.get(ie).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(S,N,Y,G,X,_e,we,me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Fe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we],Array.isArray(Se)&&(Se=Se[0])),Se)if(N>=0&&N<=S.width-G&&Y>=0&&Y<=S.height-X){xe.bindFramebuffer(O.FRAMEBUFFER,Se);let Ce=S.textures[me],Xe=Ce.format,at=Ce.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+me);let Re=hm(Ce);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ot),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(N,Y,G,X,ce.convert(Xe),ce.convert(at),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let qt=ie!==null?Fe.get(ie).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,qt);let At=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await F0(O,At,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ot),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ot),O.deleteSync(At),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,Y=0){let G=Math.pow(2,-Y),X=Math.floor(S.image.width*G),_e=Math.floor(S.image.height*G),we=N!==null?N.x:0,me=N!==null?N.y:0;We.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,we,me,X,_e),xe.unbindTexture()},this.copyTextureToTexture=function(S,N,Y=null,G=null,X=0,_e=0){let we,me,Se,Ce,Xe,at,Re,ot,qt,At=S.isCompressedTexture?S.mipmaps[_e]:S.image;if(Y!==null)we=Y.max.x-Y.min.x,me=Y.max.y-Y.min.y,Se=Y.isBox3?Y.max.z-Y.min.z:1,Ce=Y.min.x,Xe=Y.min.y,at=Y.isBox3?Y.min.z:0;else{let ct=Math.pow(2,-X);we=Math.floor(At.width*ct),me=Math.floor(At.height*ct),S.isDataArrayTexture?Se=At.depth:S.isData3DTexture?Se=Math.floor(At.depth*ct):Se=1,Ce=0,Xe=0,at=0}G!==null?(Re=G.x,ot=G.y,qt=G.z):(Re=0,ot=0,qt=0);let Et=ce.convert(N.format),vn=ce.convert(N.type),ke;N.isData3DTexture?(We.setTexture3D(N,0),ke=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(We.setTexture2DArray(N,0),ke=O.TEXTURE_2D_ARRAY):(We.setTexture2D(N,0),ke=O.TEXTURE_2D),xe.activeTexture(O.TEXTURE0),xe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),xe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),xe.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let Cn=xe.getParameter(O.UNPACK_ROW_LENGTH),gt=xe.getParameter(O.UNPACK_IMAGE_HEIGHT),pr=xe.getParameter(O.UNPACK_SKIP_PIXELS),bn=xe.getParameter(O.UNPACK_SKIP_ROWS),Nl=xe.getParameter(O.UNPACK_SKIP_IMAGES);xe.pixelStorei(O.UNPACK_ROW_LENGTH,At.width),xe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,At.height),xe.pixelStorei(O.UNPACK_SKIP_PIXELS,Ce),xe.pixelStorei(O.UNPACK_SKIP_ROWS,Xe),xe.pixelStorei(O.UNPACK_SKIP_IMAGES,at);let Fs=S.isDataArrayTexture||S.isData3DTexture,mr=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let ct=Fe.get(S),pn=Fe.get(N),Ti=Fe.get(ct.__renderTarget),Ft=Fe.get(pn.__renderTarget);xe.bindFramebuffer(O.READ_FRAMEBUFFER,Ti.__webglFramebuffer),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let cn=0;cn<Se;cn++)Fs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(S).__webglTexture,X,at+cn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(N).__webglTexture,_e,qt+cn)),O.blitFramebuffer(Ce,Xe,Ce+we,Xe+me,Re,ot,Re+we,ot+me,O.DEPTH_BUFFER_BIT,O.NEAREST);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Fe.has(S)){let ct=Fe.get(S),pn=Fe.get(N);xe.bindFramebuffer(O.READ_FRAMEBUFFER,k),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let Ti=0;Ti<Se;Ti++)Fs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ct.__webglTexture,X,at+Ti):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ct.__webglTexture,X),mr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pn.__webglTexture,_e,qt+Ti):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,pn.__webglTexture,_e),X!==0?O.blitFramebuffer(Ce,Xe,Ce+we,Xe+me,Re,ot,Re+we,ot+me,O.COLOR_BUFFER_BIT,O.NEAREST):mr?O.copyTexSubImage3D(ke,_e,Re,ot,qt+Ti,Ce,Xe,we,me):O.copyTexSubImage2D(ke,_e,Re,ot,Ce,Xe,we,me);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else mr?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(ke,_e,Re,ot,qt,we,me,Se,Et,vn,At.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(ke,_e,Re,ot,qt,we,me,Se,Et,At.data):O.texSubImage3D(ke,_e,Re,ot,qt,we,me,Se,Et,vn,At):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,Re,ot,we,me,Et,vn,At.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,Re,ot,At.width,At.height,Et,At.data):O.texSubImage2D(O.TEXTURE_2D,_e,Re,ot,we,me,Et,vn,At);xe.pixelStorei(O.UNPACK_ROW_LENGTH,Cn),xe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,gt),xe.pixelStorei(O.UNPACK_SKIP_PIXELS,pr),xe.pixelStorei(O.UNPACK_SKIP_ROWS,bn),xe.pixelStorei(O.UNPACK_SKIP_IMAGES,Nl),_e===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(ke),xe.unbindTexture()},this.initRenderTarget=function(S){Fe.get(S).__webglFramebuffer===void 0&&We.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?We.setTextureCube(S,0):S.isData3DTexture?We.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?We.setTexture2DArray(S,0):We.setTexture2D(S,0),xe.unbindTexture()},this.resetState=function(){$=0,B=0,ie=null,xe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var nl=["altin","elektrik","petrol"],Ki={altin:"Alt\u0131n",elektrik:"Elektrik",petrol:"Petrol"},Wn=20,Pu=10,FE=1,ks=60,Li=3600,An=86400;function er(i){if(i<=0)return 0;if(i<100)return Math.round(i);let e=10**(Math.floor(Math.log10(i))-1);return Math.round(i/e)*e}function Eg(i){return i<=0?0:i<ks?Math.max(5,Math.round(i/5)*5):i<Li?Math.round(i/ks)*ks:i<An?Math.round(i/(10*ks))*10*ks:Math.round(i/Li)*Li}function wn(i){if(i<=0)return"an\u0131nda";let e=Math.floor(i/An),t=Math.floor(i%An/Li),n=Math.floor(i%Li/ks),s=i%ks,r=[];return e&&r.push(`${e}g`),t&&r.push(`${t}sa`),n&&r.push(`${n}dk`),s&&!e&&!t&&r.push(`${s}sn`),r.slice(0,2).join(" ")}function Tg(i){let e=[],t=0;for(let n=1;n<=Wn;n++)i[n]!==void 0&&(t=i[n]),e.push(t);return e}function Ag(i,e,t=.8){let n=[];for(let s=1;s<=Wn;s++){if(s<i){n.push(0);continue}let r=(s-i+1)/(Wn-i+1);n.push(Math.max(1,Math.min(e,Math.round(e*r**t))))}for(let s=1;s<n.length;s++)n[s]=Math.max(n[s],n[s-1]);return n[Wn-1]=e,n}var zE=[[0,0],[1e3,10*FE],[4e3,5*ks],[2e4,30*ks],[8e4,2*Li],[2e5,6*Li],[45e4,12*Li],[8e5,1*An],[13e5,36*Li],[2e6,2*An],[28e5,3*An],[38e5,84*Li],[5e6,4*An],[63e5,5*An],[78e5,132*Li],[95e5,6*An],[115e5,7*An],[135e5,8*An],[16e6,9*An],[19e6,10*An]],BE=Tg({1:2});var wg=[250,500,1e3,2e3],Nu=500;function Zi(i){if(i<=0)return 0;let e=[[60,1],[3600,20],[86400,260],[604800,1e3]];if(i<=60)return 1;for(let t=1;t<e.length;t++)if(i<=e[t][0]){let[n,s]=e[t-1],[r,a]=e[t];return Math.ceil(s+(a-s)*Math.log(i/n)/Math.log(r/n))}return Math.ceil(1e3*(i/604800))}var HE=i=>i<=3?"Ba\u015Flang\u0131\xE7 yerle\u015Fimi":i<=6?"Geli\u015Fen yerle\u015Fim":i<=9?"G\xFC\xE7l\xFC yerle\u015Fim":i<=12?"\u0130leri teknoloji":i<=15?"Geli\u015Fmi\u015F medeniyet":i<=18?"B\xFCy\xFCk medeniyet":"En \xFCst geli\u015Fim",Ji=zE.map(([i,e],t)=>({seviye:t+1,deger:i,sure:e,isci:BE[t],asama:HE(t+1)})),vf={altin:2500,elektrik:2500,petrol:250},Rg={altin:1500,elektrik:1e3,petrol:0};function kg(i){return i>=Wn?10*An:Ji[i].sure}function tr(i){return i>=Wn?22e6:Ji[i].deger}function bf(i,e,t="altin"){let n={altin:0,elektrik:0,petrol:0};t==="altin"?i<=3?n.altin=e:i<=5?(n.altin=.7*e,n.elektrik=.3*e):(n.altin=.6*e,n.elektrik=.3*e,n.petrol=.1*e/Pu):t==="elektrik"?i<=5?n.elektrik=e:(n.elektrik=.8*e,n.petrol=.2*e/Pu):i<=5?n.altin=e:(n.altin=.5*e,n.petrol=.5*e/Pu);for(let s of nl)n[s]=er(n[s]);return n}function Cg(i){return bf(i-1,Ji[i-1].deger)}function st(i,e,t,n,s,r,a,o,l,c,u,h={}){return{id:i,ad:e,tur:t,boyut:n,acilis:s,maxSeviye:r,sayi:Tg(a),tavan:Ag(s,r),oran:o,sureOran:l,ana:"altin",asama:c,aciklama:u,...h}}var Pi=[st("ev","Ev","ev",4,1,20,{1:1},0,0,1,"Ana bina. Seviyesi her \u015Feyi a\xE7ar."),st("altin_madeni","Alt\u0131n Madeni","kaynak",3,1,15,{1:1,2:2,3:3,4:4,5:5,7:6,10:7},.05,.25,2,"Alt\u0131n \xFCretir.",{kaynak:"altin"}),st("ruzgar_turbini","R\xFCzg\xE2r T\xFCrbini","kaynak",3,1,15,{1:1,2:2,3:3,4:4,5:5,7:6,10:7},.05,.25,2,"Elektrik \xFCretir.",{kaynak:"elektrik"}),st("petrol_tesisi","Petrol \xC7\u0131karma Tesisi","kaynak",3,6,10,{6:1,8:2,11:3,15:4},.08,.35,2,"Petrol \xFCretir.",{kaynak:"petrol"}),st("altin_deposu","Alt\u0131n Deposu","depo",3,1,16,{1:1,3:2,6:3,10:4},.06,.3,2,"Alt\u0131n saklar.",{kaynak:"altin"}),st("elektrik_deposu","Elektrik Deposu","depo",3,1,16,{1:1,3:2,6:3,10:4},.06,.3,2,"Elektrik saklar (batarya).",{kaynak:"elektrik"}),st("petrol_deposu","Petrol Deposu","depo",3,6,10,{6:1,12:2},.08,.35,2,"Petrol saklar.",{kaynak:"petrol"}),st("ordu_kampi","Ordu Kamp\u0131","asker",4,1,12,{1:1,3:2,5:3,7:4},.05,.3,4,"Ordu kapasitesi sa\u011Flar."),st("elektro_fabrika","Elektro Fabrika","asker",3,1,14,{1:1,8:2},.06,.3,4,"Elektrikle asker \xFCreten makine; seviyesi yeni askerleri a\xE7ar.",{ana:"elektrik"}),st("arge_merkezi","Ar-Ge Merkezi","asker",3,3,12,{3:1},.08,.4,4,"Asker ve teknoloji geli\u015Ftirme.",{ana:"elektrik"}),st("agir_sanayi","A\u011F\u0131r Sanayi Tesisi","asker",4,7,8,{7:1},.1,.45,4,"Petrolle \xE7al\u0131\u015Fan a\u011F\u0131r/\xF6zel birlik \xFCretimi.",{ana:"petrol"}),st("yaratik_agili","Yarat\u0131k A\u011F\u0131l\u0131","asker",4,9,6,{9:1},.1,.45,8,"E\u011Fitilmi\u015F yarat\u0131klar\u0131 geli\u015Ftirir.",{ana:"petrol"}),st("gozcu_kulesi","G\xF6zc\xFC Kulesi","savunma",3,2,18,{2:1,4:2,5:3,7:4,8:5,9:6,10:7,11:8},.05,.3,4,"Menzilli; yer ve hava."),st("agir_top","A\u011F\u0131r Top","savunma",3,1,18,{1:2,5:3,7:5,10:6,11:7},.05,.3,4,"Tek hedefe y\xFCksek hasar; yaln\u0131z yer."),st("havan","Havan","savunma",3,3,14,{3:1,6:2,7:3,8:4},.07,.35,4,"Alan hasar\u0131; yaln\u0131z yer; yak\u0131n k\xF6r nokta."),st("hava_savar","Hava Savar","savunma",3,4,12,{4:1,6:2,7:3,9:4},.07,.35,4,"Yaln\u0131z hava; \xE7ok y\xFCksek hasar."),st("simsek_kulesi","\u015Eim\u015Fek Kulesi","savunma",2,5,12,{5:1,7:2,8:3,9:4,10:5},.06,.35,4,"Elektrikli; hedefler aras\u0131nda zincirlenir.",{ana:"elektrik"}),st("alev_kulesi","Alev Kulesi","savunma",2,10,10,{10:1,13:2,16:3},.09,.4,4,"Petrolle yanar; yak\u0131n alan\u0131 s\xFCrekli yakar.",{ana:"petrol"}),st("dev_mancinik","Dev Manc\u0131n\u0131k","savunma",4,11,6,{11:1,17:2},.12,.5,4,"\xD6zel savunma makinesi; \xE7ok uzun menzil, yava\u015F.",{ana:"petrol"}),st("mayin","May\u0131n","tuzak",1,3,8,{3:2,5:4,8:6,12:8},.005,.05,4,"Gizli; yer birliklerine alan hasar\u0131."),st("yay_tuzagi","Yayl\u0131 Tuzak","tuzak",1,4,5,{4:2,8:4,12:6},.006,.05,4,"\xDCst\xFCne basan hafif birlikleri f\u0131rlat\u0131r."),st("hava_mayini","Hava May\u0131n\u0131","tuzak",1,5,6,{5:2,8:4,12:6},.008,.05,4,"Hava birliklerine patlar."),st("elektrik_agi","Elektrik A\u011F\u0131","tuzak",2,8,5,{8:2,13:4},.01,.05,4,"Alandaki birlikleri yava\u015Flat\u0131r.",{ana:"elektrik"}),st("duvar","Ta\u015F Duvar","duvar",1,2,14,{2:25,3:50,4:75,5:100,6:125,7:175,8:225,9:250,11:275,13:300},.0015,0,4,"Par\xE7a par\xE7a yerle\u015Ftirilir."),st("cit","Ah\u015Fap \xC7it","duvar",1,1,8,{1:20,4:40,8:60},6e-4,0,4,"Ucuz, zay\u0131f engel; s\xFCs olarak da kullan\u0131l\u0131r."),st("belediye_merkezi","Belediye Merkezi","sosyal",3,3,10,{3:1},.04,.2,7,"Belediyeye kat\u0131lma, ba\u011F\u0131\u015F, belediye sava\u015F\u0131."),st("etkinlik_cadiri","Etkinlik \xC7ad\u0131r\u0131","sosyal",3,4,5,{4:1},.03,.2,9,"Etkinlik ve g\xF6revler."),st("kesif_limani","Ke\u015Fif Liman\u0131","kesif",4,8,8,{8:1},.08,.4,8,"Ke\u015Fif gemileri; yeni b\xF6lgeler ve yarat\u0131klar."),st("cesme","\xC7e\u015Fme","dekor",2,2,1,{2:2,8:4},0,0,1,"Dekor."),st("isci_kulubesi","\u0130\u015F\xE7i Kul\xFCbesi","dekor",2,1,1,{1:4},0,0,1,"+1 i\u015F\xE7i. Yaln\u0131z Ma\u011Faza'dan al\u0131n\u0131r.",{magaza:!0}),st("engel_agac","A\u011Fa\xE7","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),st("engel_cam","\xC7am A\u011Fac\u0131","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),st("engel_kaya","Kaya","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),st("engel_buyuk_kaya","B\xFCy\xFCk Kaya","dekor",3,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),st("engel_cali","\xC7al\u0131","dekor",1,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),st("engel_kutuk","K\xFCt\xFCk","dekor",1,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),st("palmiye","Palmiye","dekor",1,1,1,{1:6,6:12,12:20},0,0,1,"Dekor."),st("deniz_feneri","Deniz Feneri","dekor",2,5,1,{5:1},0,0,1,"Dekor.")],Ge=Object.fromEntries(Pi.map(i=>[i.id,i])),GE={cesme:5e3,palmiye:1e3,deniz_feneri:5e4};function Fa(i,e){for(let t=1;t<=Wn;t++)if(i.tavan[t-1]>=e)return t;return 99}function Mf(i,e){let t=Fa(i,e),n=0;for(let s=e-1;s>=1&&Fa(i,s)===t;s--)n++;return n}function Dr(i,e){if(i.id==="ev")return Cg(e);if(i.tur==="dekor")return{altin:GE[i.id]??1e3,elektrik:0,petrol:0};let t=Fa(i,e),n=Math.max(100,i.oran*tr(t)*(1+.2*Mf(i,e)));return bf(t,n,i.ana)}function Du(i,e){if(i.id==="ev")return Ji[e-1].sure;if(i.sureOran===0)return 0;let t=Fa(i,e);return Math.min(10*An,Eg(Math.max(10,i.sureOran*kg(t)*(1+.15*Mf(i,e)))))}var VE={altin:500,elektrik:500,petrol:200},WE=.42;function Sf(i,e){let t=Fa(i,e),n=Math.pow(tr(t)/tr(i.acilis),WE);return er(VE[i.kaynak]*n*(1+.12*Mf(i,e)))}function Ig(i,e){return er(Sf(i,e)*10)}var Sg=new Map;function il(i,e){let t=i.id+":"+e,n=Sg.get(t);if(n!==void 0)return n;let s=i.kaynak,r=l=>{let c=0;for(let u=1;u<=Wn;u++)i.tavan[u-1]===l&&(c=Math.max(c,(1.3*XE(u)[s]-vf[s])/Math.max(1,i.sayi[u-1])));return c},a=0;for(let l=e;l<=i.maxSeviye;l++)a=Math.max(a,r(l)*.55**(l-e));a=Math.max(1500,a),e>1&&(a=Math.max(a,il(i,e-1)*1.08));let o=er(a);return Sg.set(t,o),o}function XE(i){let e={altin:0,elektrik:0,petrol:0},t=n=>{for(let s of nl)e[s]=Math.max(e[s],n[s])};i<Wn&&t(Cg(i+1));for(let n of Pi)if(!(n.id==="ev"||n.tur==="dekor"))for(let s=1;s<=n.maxSeviye;s++)Fa(n,s)===i&&t(Dr(n,s));for(let n of Xn)for(let s=1;s<=Uu;s++)Tf(n,s)===i&&t(rl(n,s));return e}function Lg(i){let e=i-1,t=[];for(let n of["altin_deposu","elektrik_deposu","petrol_deposu","altin_madeni","ruzgar_turbini"]){let r=Ge[n].tavan[e-1];r>0&&t.push({bina:n,seviye:Math.max(1,r-1),asama:2})}if(e>=4)for(let n of["gozcu_kulesi","agir_top"]){let s=Ge[n].tavan[e-1];s>0&&t.push({bina:n,seviye:Math.max(1,s-2),asama:4})}return e>=3&&t.push({bina:"ordu_kampi",seviye:Math.max(1,Ge.ordu_kampi.tavan[e-1]-2),asama:4}),t}var Uu=15;function Vn(i,e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,p={}){return{id:i,ad:e,kat:t,acilis:n,fabrika:"elektro_fabrika",kapasite:s,can:r,hasar:a,vurusSn:o,hiz:l,menzil:c,alan:u,hedef:h,ucar:!1,yetenek:d,egitimDeger:f,egitimSure:g,aciklama:_,...p}}var Xn=[Vn("muhafiz","Kalkanl\u0131 Muhaf\u0131z","yakin",1,1,90,10,1,1.6,.4,0,"herhangi","Kalkan: ilk 3 sn %30 az hasar al\u0131r.",30,20,"Ucuz, dengeli yak\u0131n d\xF6v\xFC\u015F\xE7\xFC."),Vn("sapanci","Sapanc\u0131","uzak",1,1,30,9,1,1.9,3.5,0,"herhangi","Duvar\u0131n arkas\u0131ndan at\u0131\u015F yapar.",40,25,"K\u0131r\u0131lgan, menzilli."),Vn("kosucu","Ko\u015Fucu","hizli",2,1,45,14,1,3.2,.4,0,"kaynak","Kaynak binalar\u0131na 2 kat hasar.",40,25,"H\u0131zl\u0131 ya\u011Fmac\u0131."),Vn("kazmaci","Kazmac\u0131","yakin",3,2,25,6,1,2.6,.4,1.5,"duvar","Duvara 30 kat hasar, patlayarak \xF6l\xFCr.",120,60,"Duvar a\xE7\u0131c\u0131."),Vn("demir_dev","Demir Dev","agir",4,5,700,22,2,1.1,.8,0,"savunma","Yaln\u0131z savunmalar\u0131 hedefler.",450,120,"Hasar emici tank."),Vn("kivilcim","K\u0131v\u0131lc\u0131m Ustas\u0131","alan",5,4,75,50,1.5,1.5,3,1.5,"herhangi","Alan hasar\u0131 (s\u0131\xE7rama).",500,150,"Kalabal\u0131k binalara kar\u015F\u0131 g\xFC\xE7l\xFC."),Vn("sifaci","\u015Eifac\u0131","destek",6,10,400,0,1,1.3,4,2,"herhangi","Alandaki birlikleri iyile\u015Ftirir; sald\u0131rmaz.",1500,300,"Destek; kendini savunamaz.",{ucar:!0}),Vn("planorcu","Plan\xF6rc\xFC","hava",6,5,160,35,1.2,2,2.5,0,"herhangi","U\xE7ar; yer savunmalar\u0131 vuramaz.",1200,240,"Hava birli\u011Fi.",{ucar:!0}),Vn("mekanik_ari","Mekanik Ar\u0131","hava",8,3,70,18,.7,3,.6,0,"herhangi","S\xFCr\xFC; hava may\u0131n\u0131na zay\u0131f.",900,150,"H\u0131zl\u0131 hava s\xFCr\xFCs\xFC.",{ucar:!0}),Vn("volt_golem","Volt Golem","agir",9,10,1800,45,2,.9,1,0,"savunma","\xD6l\xFCnce \xE7evredeki savunmalar\u0131 4 sn sersemletir.",4e3,480,"Elektrikli a\u011F\u0131r tank.",{fabrika:"agir_sanayi"}),Vn("mancinikci","Manc\u0131n\u0131k\xE7\u0131","alan",10,8,300,120,3,.9,6,2,"savunma","\xC7ok uzun menzilli ku\u015Fatma.",5e3,480,"Ku\u015Fatma birli\u011Fi.",{fabrika:"agir_sanayi"}),Vn("kaya_kurdu","Kaya Kurdu","yaratik",9,6,380,40,.8,2.5,.5,0,"herhangi","S\xFCr\xFC halinde +%20 hasar.",3e3,300,"E\u011Fitilmi\u015F vah\u015Fi yarat\u0131k.",{fabrika:"yaratik_agili"}),Vn("firtina_kartali","Anka Ku\u015Fu","yaratik",12,15,1100,90,1.5,2.4,3,1,"hava_savunma","\xD6nce hava savunmalar\u0131n\u0131 hedefler.",9e3,900,"U\xE7an yarat\u0131k.",{fabrika:"yaratik_agili",ucar:!0}),Vn("derin_dev","Derin Dev","efsanevi",15,25,6500,260,2.5,.8,1.2,2,"herhangi","Her 10 sn dalga: alan hasar\u0131 + duvar y\u0131k\u0131m\u0131.",4e4,1800,"Efsanevi deniz devi.",{fabrika:"agir_sanayi"})],ut=Object.fromEntries(Xn.map(i=>[i.id,i])),Ef=i=>Ag(i.acilis,Uu,.85);function Tf(i,e){let t=Ef(i);for(let n=1;n<=Wn;n++)if(t[n-1]>=e)return n;return 99}function sl(i,e){return{can:Math.round(i.can*1.09**(e-1)),hasar:Math.round(i.hasar*1.085**(e-1)*10)/10}}function Pg(i,e){let t=i.egitimDeger*1.1**(e-1);return i.fabrika==="elektro_fabrika"?{altin:0,elektrik:er(t),petrol:0}:{altin:0,elektrik:er(t*.5),petrol:er(t*.5/Pu)}}function rl(i,e){if(e<=1)return{altin:0,elektrik:0,petrol:0};let t=Tf(i,e);return bf(t,.06*tr(t)*(i.kapasite>=10?1.3:1),"elektrik")}function Ou(i,e){return e<=1?0:Math.min(10*An,Eg(.4*kg(Tf(i,e))))}var Fu=i=>15+5*(i-1),Ng={gozcu_kulesi:{can:400,hasar:11,vurusSn:1,menzil:10,minMenzil:0,alan:0,hedef:"ikisi"},agir_top:{can:450,hasar:18,vurusSn:1.2,menzil:9,minMenzil:0,alan:0,hedef:"yer"},havan:{can:400,hasar:22,vurusSn:5,menzil:11,minMenzil:4,alan:1.5,hedef:"yer"},hava_savar:{can:800,hasar:80,vurusSn:1,menzil:10,minMenzil:0,alan:0,hedef:"hava"},simsek_kulesi:{can:300,hasar:30,vurusSn:.6,menzil:7,minMenzil:0,alan:0,hedef:"ikisi"},alev_kulesi:{can:1200,hasar:25,vurusSn:.25,menzil:5,minMenzil:0,alan:2,hedef:"yer"},dev_mancinik:{can:3e3,hasar:300,vurusSn:6,menzil:16,minMenzil:5,alan:2.5,hedef:"yer"},mayin:{can:1,hasar:25,vurusSn:0,menzil:1,minMenzil:0,alan:3,hedef:"yer"},yay_tuzagi:{can:1,hasar:0,vurusSn:0,menzil:1,minMenzil:0,alan:0,hedef:"yer"},hava_mayini:{can:1,hasar:200,vurusSn:0,menzil:4,minMenzil:0,alan:1,hedef:"hava"},elektrik_agi:{can:1,hasar:0,vurusSn:0,menzil:3,minMenzil:0,alan:3,hedef:"ikisi"}};function Ur(i,e){let t=Ng[i];return{...t,can:Math.round(t.can*1.12**(e-1)),hasar:Math.round(t.hasar*1.1**(e-1)*10)/10}}function Dg(i,e){if(Ng[i.id])return Ur(i.id,e).can;let t={ev:1500,kaynak:400,depo:600,asker:500,sosyal:600,kesif:600,dekor:0};return i.id==="duvar"?Math.round(300*1.3**(e-1)):i.id==="cit"?Math.round(120*1.25**(e-1)):Math.round((t[i.tur]??400)*1.12**(e-1))}var Ug=30,Or=180,zu=.5;function Og(i,e){return e||i>=100?3:i>=75?2:i>=50?1:0}var Bu=i=>er(50*i*i);function Hu(i,e,t){let n=1/(1+10**((e-i)/400)),s=Math.round(40*(t/3-n));return{saldiran:s,savunan:-s}}function zg(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new vt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Fg(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][d]);let g=Fg(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Fg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Bt(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let _=u.getComponent(d,g);o.setComponent(d+h,g,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Af(i,e){if(e===Wd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Na||e===Jo){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Na)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Bg(i){let e=new Map,t=new Map,n=i.clone();return Hg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Hg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Hg(i.children[n],e.children[n],t)}var Gu=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Vu(t,nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vu(t,nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ei.extractUrlBase(e);a=ei.resolveURL(c,this.path)}else a=ei.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ts(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===$g){try{a[nt.KHR_BINARY_GLTF]=new qf(e)}catch(h){s&&s(h);return}r=JSON.parse(a[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new tp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case nt.KHR_MATERIALS_UNLIT:a[h]=new If;break;case nt.KHR_DRACO_MESH_COMPRESSION:a[h]=new Kf(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:a[h]=new Zf;break;case nt.KHR_MESH_QUANTIZATION:a[h]=new Jf;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function $E(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Gt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cf=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Te(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],gn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new wr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ho(u),c.distance=h;break;case"spot":c=new Bo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},If=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(e,t,n){let s=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],gn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(s)}},Lf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Pf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(r,r)}return Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Uf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,zt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},zf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(r[0],r[1],r[2],gn),Promise.all(s)}},Bf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Hf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(r[0],r[1],r[2],gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,zt)),Promise.all(s)}},Gf=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Vf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Nn:null}extendMaterialParams(e,t){let n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Wf=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Xf=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},$f=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Vu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Yf=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==gi.TRIANGLES&&c.mode!==gi.TRIANGLE_STRIP&&c.mode!==gi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let _=new Be,p=new D,m=new Pn,x=new D(1,1,1),E=new qs(g.geometry,g.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,T),l.SCALE&&x.fromBufferAttribute(l.SCALE,T),E.setMatrixAt(T,_.compose(p,m,x));let v=null;for(let T in l)if(T==="_COLOR_0"){let A=l[T];E.instanceColor=new gs(A.array,A.itemSize,A.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(v===null){let y=E.geometry;v=new vt,v.name=y.name;for(let b in y.attributes)v.setAttribute(b,y.attributes[b]);for(let b in y.morphAttributes)v.morphAttributes[b]=y.morphAttributes[b];y.index!==null&&v.setIndex(y.index),v.morphTargetsRelative=y.morphTargetsRelative;for(let b of y.groups)v.addGroup(b.start,b.count,b.materialIndex);y.boundingBox!==null&&(v.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(v.boundingSphere=y.boundingSphere.clone()),v.drawRange.start=y.drawRange.start,v.drawRange.count=y.drawRange.count,v.userData=Object.assign({},y.userData),E.geometry=v}let A=l[T];v.setAttribute(T,new gs(A.array,A.itemSize,A.normalized))}kt.prototype.copy.call(E,g),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},$g="glTF",al=12,Gg={JSON:1313821514,BIN:5130562},qf=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,al),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$g)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-al,r=new DataView(e,al),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Gg.JSON){let c=new Uint8Array(e,al+a,o);this.content=n.decode(c)}else if(l===Gg.BIN){let c=al+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Kf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Qf[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Qf[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=za[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let _=f.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}h(f)},o,c,gn,d)})})}},Zf=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Jf=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},Wu=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,_=g-c,p=-2*f+3*d,m=f-d,x=1-p,E=m-d+h;for(let v=0;v!==o;v++){let T=a[_+v+o],A=a[_+v+l]*u,y=a[g+v+o],b=a[g+v]*u;r[v]=x*T+E*A+p*y+m*b}return r}},YE=new Pn,jf=class extends Wu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return YE.fromArray(r).normalize().toArray(r),r}},gi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},za={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vg={9728:Ht,9729:en,9984:Bc,9985:La,9986:Lr,9987:mi},Wg={33071:hi,33648:fa,10497:Xs},wf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},nr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qE={CUBICSPLINE:void 0,LINEAR:Mr,STEP:br},Rf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function KE(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Tr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wi})),i.DefaultMaterial}function Fr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ZE(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function JE(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jE(i){let e,t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kf(t.attributes):e=i.indices+":"+kf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+kf(i.targets[n]);return e}function kf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ep(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function QE(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var e1=new Be,tp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $E,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Oo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Go(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ts(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Fr(r,o,s),ji(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ei.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=wf[s.type],o=za[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Bt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=wf[s.type],c=za[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,p;if(f&&f!==h){let m=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,E=t.cache.get(x);E||(_=new c(o,m*f,s.count*f/u),E=new ms(_,f/u),t.cache.add(x,E)),p=new zi(E,l,d%f/u,g)}else o===null?_=new c(s.count*l):_=new c(o,d,s.count*l),p=new Bt(_,l,g);if(s.sparse!==void 0){let m=wf.SCALAR,x=za[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,T=new x(a[1],E,s.sparse.count*m),A=new c(a[2],v,s.sparse.count*l);o!==null&&(p=new Bt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let y=0,b=T.length;y<b;y++){let C=T[y];if(p.setX(C,A[y*l]),l>=2&&p.setY(C,A[y*l+1]),l>=3&&p.setZ(C,A[y*l+2]),l>=4&&p.setW(C,A[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Vg[d.magFilter]||en,u.minFilter=Vg[d.minFilter]||mi,u.wrapS=Wg[d.wrapS]||Xs,u.wrapT=Wg[d.wrapT]||Xs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ht&&u.minFilter!==en,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let _=f;t.isImageBitmapLoader===!0&&(_=function(p){let m=new hn(p);m.needsUpdate=!0,f(m)}),t.load(ei.resolveURL(d,r.path),_,void 0,g)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),ji(d,a),d.userData.mimeType=a.mimeType||QE(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Sa,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ys,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Tr}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){let h=s[nt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],gn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,zt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Bn);let u=r.alphaMode||Rf.OPAQUE;if(u===Rf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Rf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Yt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Yt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Yt){let h=r.emissiveFactor;o.emissive=new Te().setRGB(h[0],h[1],h[2],gn)}return r.emissiveTexture!==void 0&&a!==Yt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,zt)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),ji(h,r),t.associations.set(h,{materials:e}),r.extensions&&Fr(s,h,r),h})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Xg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=jE(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Xg(new vt,c,t),c.mode===gi.TRIANGLE_STRIP?d=d.then(f=>Af(f,Jo)):c.mode===gi.TRIANGLE_FAN&&(d=d.then(f=>Af(f,Na))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?KE(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let _=u[f],p=a[f],m,x=c[f];if(p.mode===gi.TRIANGLES||p.mode===gi.TRIANGLE_STRIP||p.mode===gi.TRIANGLE_FAN||p.mode===void 0){let E=r.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");E&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=E&&v?new Ao(_,x):new Ae(_,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===gi.LINES)m=new Ma(_,x);else if(p.mode===gi.LINE_STRIP)m=new _s(_,x);else if(p.mode===gi.LINE_LOOP)m=new Ro(_,x);else if(p.mode===gi.POINTS)m=new ko(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&JE(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ji(m,r),p.extensions&&Fr(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Fr(s,h[0],r),h[0];let d=new ze;r.extensions&&Fr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mn(Tu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new As(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new Be;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wo(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],_=f.target,p=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),c.push(g),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],_=h[3],p=h[4],m=[];for(let E=0,v=d.length;E<v;E++){let T=d[E],A=f[E],y=g[E],b=_[E],C=p[E];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,A,y,b,C);if(R)for(let P=0;P<R.length;P++)m.push(R[P])}let x=new Uo(r,void 0,m);return ji(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,e1)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,g=h[0];u.pivot=new D().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new ba:c.length>1?u=new ze:c.length===1?u=c[0]:u=new kt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ji(u,r),r.extensions&&Fr(n,u,r),r.matrix!==void 0){let h=new Be;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ze;n.name&&(r.name=s.createUniqueName(n.name)),ji(r,n),n.extensions&&Fr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(Bg(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof yn||d instanceof hn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}nr[r.path]===nr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(nr[r.path]){case nr.weights:u=Ms;break;case nr.rotation:u=Ss;break;case nr.translation:case nr.scale:u=js;break;default:n.itemSize===1?u=Ms:u=js;break}let h=s.interpolation!==void 0?qE[s.interpolation]:Mr,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let _=new u(l[f]+"."+nr[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ep(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ss?jf:Wu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function t1(i,e,t){let n=e.attributes,s=new Zt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){let u=ep(za[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=ep(za[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Fn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Xg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Qf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return qe.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),ji(i,e),t1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ZE(i,e.targets,t):i})}var np=new WeakMap,n1=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),i1=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),s1=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),IR={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},Xu=class extends pi{constructor(e){super(e),this.decoderPaths={js:i1,wasm:n1,dep_js:s1},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=ei.resolveURL("draco_wasm_wrapper.js",e),t.wasm=ei.resolveURL("draco_decoder.wasm",e),t.dep_js=ei.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new Ts(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,a=>{this.parse(a,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,zt,n).catch(n)}decodeDracoFile(e,t,n,s,r=gn,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(np.has(e)){let l=np.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(r,a).then(l=>(s=l,new Promise((c,u)=>{s._callbacks[r]={resolve:c,reject:u},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),np.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new vt;e.index&&t.setIndex(new Bt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:s,array:r,itemSize:a,stride:o,vertexColorSpace:l}=e.attributes[n],c;if(a===o)c=new Bt(r,a);else{let u=new ms(r,o);c=new zi(u,a,0)}s==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(r instanceof Float32Array)),t.setAttribute(s,c)}return t}_assignVertexColorSpace(e,t){if(t!==zt)return;let n=new Te;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),qe.colorSpaceToWorking(n,zt),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Ts(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(s=>{let r=s[0];e||(this.decoderConfig.wasmBinary=s[1]);let a=r1.toString(),o=["/* draco decoder */",r,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let a=r.data;switch(a.type){case"decode":s._callbacks[a.id].resolve(a);break;case"error":s._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function r1(){let i,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(i)});break;case"decode":let l=o.buffer,c=o.taskConfig;e.then(u=>{let h=u.draco,d=new h.Decoder;try{let f=t(h,d,new Int8Array(l),c),g=f.attributes.map(_=>_.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{h.destroy(d)}});break}};function t(a,o,l,c){let u=c.attributeIDs,h=c.attributeTypes,d,f,g=o.GetEncodedGeometryType(l);if(g===a.TRIANGULAR_MESH)d=new a.Mesh,f=o.DecodeArrayToMesh(l,l.byteLength,d);else if(g===a.POINT_CLOUD)d=new a.PointCloud,f=o.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let _={index:null,attributes:[]};for(let p in u){let m=self[h[p]],x,E;if(c.useUniqueIDs)E=u[p],x=o.GetAttributeByUniqueId(d,E);else{if(E=o.GetAttributeId(d,a[u[p]]),E===-1)continue;x=o.GetAttribute(d,E)}let v=s(a,o,d,p,m,x);p==="color"&&(v.vertexColorSpace=c.vertexColorSpace),_.attributes.push(v)}return g===a.TRIANGULAR_MESH&&(_.index=n(a,o,d)),a.destroy(d),_}function n(a,o,l){let u=l.num_faces()*3,h=u*4,d=a._malloc(h);o.GetTrianglesUInt32Array(l,h,d);let f=new Uint32Array(a.HEAPF32.buffer,d,u).slice();return a._free(d),{array:f,itemSize:1}}function s(a,o,l,c,u,h){let d=l.num_points(),f=h.num_components(),g=r(a,u),_=f*u.BYTES_PER_ELEMENT,p=Math.ceil(_/4)*4,m=p/u.BYTES_PER_ELEMENT,x=d*_,E=d*p,v=a._malloc(x);o.GetAttributeDataArrayForAllPoints(l,h,g,x,v);let T=new u(a.HEAPF32.buffer,v,x/u.BYTES_PER_ELEMENT),A;if(_===p)A=T.slice();else{A=new u(E/u.BYTES_PER_ELEMENT);let y=0;for(let b=0;b<d;b++){for(let C=0;C<f;C++)A[y+C]=T[b*f+C];y+=m}}return a._free(v),{name:c,count:d,itemSize:f,array:A,stride:m}}function r(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}var a1=new Set(["pervane","kol","vagon","bayrak","lamba","kristal","ates","tarete","kanat","kanat2"]),Zg=(()=>{let i=new Uint8Array([90,90,90,255,175,175,175,255,255,255,255,255]),e=new Ys(i,3,1,Gn);return e.minFilter=e.magFilter=Ht,e.needsUpdate=!0,e})(),o1=new Aa({vertexColors:!0,gradientMap:Zg}),Jg=new Yt({color:1774608,side:_n});Jg.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normal * 0.022;`)};function l1(i){let e=[];i.traverse(t=>{let n=t;n.isMesh&&!n.userData.hat&&e.push(n)});for(let t of e){let n=new Ae(t.geometry,Jg);n.userData.hat=!0,n.castShadow=!1,t.add(n)}}function c1(i){i.updateMatrixWorld(!0);let e=new Be().copy(i.matrixWorld).invert(),t=[],n=[];if(i.traverse(a=>{let o=a;if(!o.isMesh||Array.isArray(o.material))return;for(let _=o;_&&_!==i;_=_.parent)if(a1.has(_.name))return;let l=o.material;if(l.emissive&&l.emissive.getHex()!==0)return;let c=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),u=c.getAttribute("position").count,h=new Float32Array(u*3),d=l.color,f=l.vertexColors?c.getAttribute("color"):null;for(let _=0;_<u;_++){let p=f?[f.getX(_),f.getY(_),f.getZ(_)]:[1,1,1];h[_*3]=d.r*p[0],h[_*3+1]=d.g*p[1],h[_*3+2]=d.b*p[2]}let g=new vt;g.setAttribute("position",c.getAttribute("position")),c.getAttribute("normal")||c.computeVertexNormals(),g.setAttribute("normal",c.getAttribute("normal")),g.setAttribute("color",new Bt(h,3)),g.applyMatrix4(new Be().multiplyMatrices(e,o.matrixWorld)),t.push(g),n.push(o)}),t.length<2)return;let s=zg(t,!1);if(!s)return;for(let a of n)a.parent?.remove(a);let r=new Ae(s,o1);r.castShadow=r.receiveShadow=!0,r.name="govde",i.add(r)}var Yg=new Map;function lt(i,e={}){let t=`${i}:${e.isik??0}:${e.saydam??1}`,n=Yg.get(t);return n||(n=new ki({color:i,flatShading:!0,emissive:e.isik?i:0,emissiveIntensity:e.isik??0,transparent:(e.saydam??1)<1,opacity:e.saydam??1}),Yg.set(t,n)),n}function _i(i){return i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),i}function De(i,e,t,n,s,r=0,a=0,o=0,l={}){let c=new Ae(new tn(e,t,n),lt(s,l));return c.position.set(r,a+t/2,o),i.add(c),c}function yi(i,e,t,n,s=0,r=0,a=0,o=10,l=e,c={}){let u=new Ae(new jn(l,e,t,o),lt(n,c));return u.position.set(s,r+t/2,a),i.add(u),u}function ol(i,e,t,n,s=0,r=0,a=0,o=4,l=Math.PI/4){let c=new Ae(new vs(e,t,o),lt(n));return c.position.set(s,r+t/2,a),c.rotation.y=l,i.add(c),c}function Ba(i,e,t,n=0,s=0,r=0,a={},o=0){let l=new Ae(new Bi(e,o),lt(t,a));return l.position.set(n,s,r),i.add(l),l}function Cs(i,e,t=12165754){let n=new Ae(new tn(e-.3,.08,e-.3),lt(t));return n.position.y=.04,n.receiveShadow=!0,i.add(n),n}var Ie={ahsap:9067059,koyuAhsap:6175522,tas:12104358,koyuTas:8222573,krem:15852744,kiremit:12866874,altin:15909424,beyaz:16053488,gri:10133928,koyu:3356477,camgobegi:3790335,petrol:2829104,turuncu:16747050,yesil:5221962,koyuYesil:3112250,mavi:3832009,mor:8015825,mermer:16249834};function u1(i){return i<=3?1:i<=6?2:i<=9?3:i<=12?4:i<=15?5:i<=18?6:7}function h1(i){let e=new ze,t=[],n=u1(i);Cs(e,4,n>=5?14209732:n>=2?11050118:12165754);let s=n===1?Ie.ahsap:n<=3?Ie.krem:n===4?14673642:Ie.mermer,r=n===1?Ie.koyuAhsap:n<=3?Ie.kiremit:n===4?4878218:n<=6?3104138:Ie.altin,a=[2.2,2.6,2.8,2.8,3,2.4,2.4][n-1],o=[1.2,1.4,2.4,2.6,2.6,2.8,3][n-1];De(e,a,o,a,s,0,.08,0),De(e,.55,.85,.06,Ie.koyuAhsap,0,.08,a/2+.01);for(let f of[-1,1])De(e,.4,.4,.05,n>=4?Ie.camgobegi:2768213,f*a*.3,.6,a/2+.01,n>=4?{isik:.4}:{});if(n>=3)for(let f of[-1,1])De(e,.4,.4,.05,n>=4?Ie.camgobegi:2768213,f*a*.3,1.6,a/2+.01,n>=4?{isik:.4}:{});let l=.08+o;if(n<=4?ol(e,a*.82,n===1?1:1.2,r,0,l,0):De(e,a+.2,.18,a+.2,n>=7?Ie.altin:13616820,0,l,0),n===1&&(De(e,.18,.5,.18,Ie.koyuTas,.6,l+.2,-.4),De(e,.6,.35,.4,Ie.koyuAhsap,-1.3,.08,1.2)),n>=2&&n<=4&&De(e,.28,.9,.28,Ie.koyuTas,a*.28,l,-a*.2),n>=3){let f=n>=6?1.55:1.45;for(let g of n>=6?[-1,1]:[1])yi(e,.45,o+.9,n>=5?Ie.mermer:Ie.tas,g*f,.08,-1.3,8),ol(e,.6,.9,r,g*f,.08+o+.9,-1.3,8,0)}if(n>=4){for(let g of[-1,1]){let _=De(e,.7,.05,.5,1912661,g*.55,l+(n<=4?.5:.2),.6);_.rotation.x=-.4}De(e,.05,1,.05,Ie.gri,-a*.35,l+.1,-a*.3);let f=Ba(e,.09,16726843,-a*.35,l+1.15,-a*.3,{isik:1});t.push(g=>{f.visible=Math.sin(g*3)>-.2})}if(n>=5){let f=new Ae(new Qn(.9,12,8,0,Math.PI*2,0,Math.PI/2),lt(n>=6?Ie.altin:7317724));f.position.set(0,l+.18,0),e.add(f)}if(n>=6){for(let f of[-.9,-.3,.3,.9])yi(e,.09,o*.8,Ie.mermer,f,.08,a/2+.35,8);De(e,2.2,.15,.5,Ie.mermer,0,.08+o*.8,a/2+.3)}if(n>=7){De(e,.06,.9,.06,Ie.altin,0,l+1,0);let f=new Ae(new Zs(.32),lt(Ie.camgobegi,{isik:.8}));f.position.set(0,l+2.1,0),e.add(f),t.push(g=>{f.rotation.y=g,f.position.y=l+2.1+Math.sin(g*2)*.08})}let[c,u]=n>=5?[a*.38,a*.38]:[0,0],h=n>=5?l+.18:l+(n===1?.8:1);De(e,.04,.9,.04,Ie.gri,c,h,u);let d=De(e,.45,.28,.02,2074010,c+.24,h+.6,u);return t.push(f=>{d.rotation.y=Math.sin(f*2.5)*.25}),{grup:_i(e),anim:t}}function d1(){let i=[],e=new ze;Cs(e,3,10259050),Ba(e,1.05,9273197,0,.55,-.2,{},0).scale.set(1.2,.8,1);for(let[s,r,a]of[[.6,.9,.3],[-.5,1,.1],[.1,1.25,-.4],[.75,.5,.6]]){let o=new Ae(new Zs(.22),lt(Ie.altin,{isik:.35}));o.position.set(s,r,a),o.rotation.set(s,r,a),e.add(o)}De(e,.12,.8,.12,Ie.ahsap,-.45,.08,.75),De(e,.12,.8,.12,Ie.ahsap,.45,.08,.75),De(e,1.05,.14,.14,Ie.ahsap,0,.85,.75),De(e,.75,.7,.1,2236962,0,.08,.68);let n=De(e,.55,.3,.4,Ie.koyu,-.9,.16,1.05);return Ba(e,.16,Ie.altin,-.9,.5,1.05,{isik:.3}),i.push(s=>{n.position.x=-.9+Math.sin(s*.8)*.15}),{grup:_i(e),anim:i}}function f1(){let i=[],e=new ze;Cs(e,3,11120800),yi(e,.5,.25,13619924,0,.08,0,8),yi(e,.13,3,Ie.beyaz,0,.3,0,8,.08),De(e,.3,.28,.55,Ie.beyaz,0,3.2,.05);let t=new ze;t.position.set(0,3.34,.36),e.add(t);for(let n=0;n<3;n++){let s=De(t,.14,1.35,.05,Ie.beyaz,0,0,0);s.position.y=.7;let r=new ze;r.add(s),r.rotation.z=n*Math.PI*2/3,t.add(r)}return Ba(t,.1,Ie.camgobegi,0,0,.04,{isik:.6}),i.push(n=>{t.rotation.z=-n*2.2}),{grup:_i(e),anim:i}}function p1(){let i=[],e=new ze;Cs(e,3,8024678),De(e,.9,.3,.9,Ie.koyuTas,.6,.08,0),De(e,.12,1.2,.12,Ie.koyu,-.2,.08,-.15),De(e,.12,1.2,.12,Ie.koyu,-.2,.08,.15);let t=new ze;return t.position.set(-.2,1.3,0),e.add(t),De(t,2,.16,.16,Ie.turuncu,0,-.08,0),De(t,.3,.45,.22,Ie.turuncu,-1,-.35,0),De(e,.08,.8,.08,Ie.koyu,-1.2,.08,0),yi(e,.35,.7,Ie.petrol,.9,.08,.9,10),i.push(n=>{t.rotation.z=Math.sin(n*1.6)*.28}),{grup:_i(e),anim:i}}function ip(i){let e=new ze,t=[];if(Cs(e,3,10852224),i==="altin"){De(e,2,1.1,1.5,Ie.koyuAhsap,0,.08,0);for(let s of[-.7,0,.7])De(e,.12,1.14,1.54,Ie.altin,s,.08,0);let n=new Ae(new jn(.75,.75,2,10,1,!1,0,Math.PI),lt(Ie.ahsap));n.rotation.z=Math.PI/2,n.rotation.y=Math.PI/2,n.position.set(0,1.18,0),n.scale.set(1,1,1),e.add(n);for(let[s,r]of[[.9,.95],[1.1,.7],[-1,.9]])yi(e,.22,.16,Ie.altin,s,.08,r,10,.22,{isik:.2})}else if(i==="elektrik"){yi(e,.85,1.9,Ie.koyu,0,.08,0,12);for(let s of[.45,.95,1.45])yi(e,.88,.1,Ie.camgobegi,0,s,0,12,.88,{isik:.9});yi(e,.25,.25,Ie.gri,0,1.98,0,8);let n=e.children[e.children.length-2];t.push(s=>{n.material.emissiveIntensity=.6+Math.sin(s*3)*.3})}else{yi(e,.9,1.5,4013892,0,.08,0,14),yi(e,.92,.12,Ie.turuncu,0,1.2,0,14);let n=new Ae(new Qn(.9,14,6,0,Math.PI*2,0,Math.PI/2),lt(4013892));n.position.y=1.58,e.add(n),De(e,.08,1.9,.08,Ie.gri,1,.08,.3)}return{grup:_i(e),anim:t}}function m1(){let i=new ze,e=[];Cs(i,5,13218954);for(let[n,s]of[[-1.3,-1.2],[1.3,-1.2],[-1.3,1.1]])ol(i,.8,1.1,8096842,n,.08,s,4,Math.PI/4),De(i,.3,.5,.05,3949606,n,.08,s+.58);for(let n=0;n<6;n++){let s=n/6*Math.PI*2;Ba(i,.16,Ie.koyuTas,.9+Math.cos(s)*.45,.16,.9+Math.sin(s)*.45)}let t=new Ae(new vs(.28,.6,6),lt(Ie.turuncu,{isik:1}));return t.position.set(.9,.4,.9),i.add(t),e.push(n=>{t.scale.y=.8+Math.sin(n*9)*.2}),De(i,.06,1.6,.06,Ie.gri,1.9,.08,-1.9),De(i,.5,.3,.02,2074010,2.15,1.35,-1.9),{grup:_i(i),anim:e}}function g1(){let i=new ze;Cs(i,3,10852224);for(let[e,t]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]]){let n=De(i,.16,2.2,.16,Ie.ahsap,e,.08,t);n.rotation.z=e*-.05}De(i,1.8,.16,1.8,Ie.koyuAhsap,0,2.2,0);for(let[e,t,n,s]of[[0,.85,1.8,.08],[0,-.85,1.8,.08],[.85,0,.08,1.8],[-.85,0,.08,1.8]])De(i,n,.35,s,Ie.ahsap,e,2.36,t);ol(i,1.45,.8,3104138,0,2.95,0);for(let[e,t]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])De(i,.1,.6,.1,Ie.ahsap,e,2.36,t);return{grup:_i(i),anim:[]}}function y1(){let i=new ze;for(let e of[-.4,.4])De(i,.12,.55,.12,Ie.ahsap,e,0,0);return De(i,1,.08,.06,10513726,0,.18,0),De(i,1,.08,.06,10513726,0,.38,0),{grup:_i(i),anim:[]}}function _1(){let i=new ze,e=[],t=new ze;i.add(t);for(let r=0;r<5;r++){let a=yi(t,.11-r*.008,.36,10123854,r*.04,r*.34,0,6);a.rotation.z=-.05}let n=new ze;n.position.set(.2,1.75,0),t.add(n);for(let r=0;r<6;r++){let a=new Ae(new tn(.9,.04,.26),lt(r%2?Ie.yesil:Ie.koyuYesil));a.position.x=.4;let o=new ze;o.add(a),o.rotation.y=r/6*Math.PI*2,o.rotation.z=-.35,n.add(o)}Ba(n,.1,7031338,.05,-.1,.05);let s=Math.random()*6;return e.push(r=>{t.rotation.z=Math.sin(r*1.3+s)*.03}),{grup:_i(i),anim:e}}function x1(i,e){let t=new ze;return Cs(t,i,10852224),De(t,i*.7,1,i*.7,e,0,.08,0),ol(t,i*.55,.6,Ie.koyu,0,1.08,0),{grup:_i(t),anim:[]}}var v1={asker:7174730,savunma:8222573,tuzak:5592405,sosyal:3115658,kesif:3104138,dekor:Ie.yesil,kaynak:9273197,depo:9071934},b1=["isci_kulubesi","altin_madeni","ruzgar_turbini","petrol_tesisi","altin_deposu","elektrik_deposu","petrol_deposu","ordu_kampi","gozcu_kulesi","cit","palmiye",...[1,2,3,4,5].flatMap(i=>[`duvar_${i}_direk`,`duvar_${i}_bag`]),"agir_top","havan","hava_savar","simsek_kulesi","alev_kulesi","dev_mancinik","elektro_fabrika","arge_merkezi","agir_sanayi","yaratik_agili","belediye_merkezi","etkinlik_cadiri","kesif_limani","cesme","deniz_feneri","mayin","yay_tuzagi","hava_mayini","elektrik_agi","enkaz",...["muhafiz","sapanci","kosucu","kazmaci","demir_dev","kivilcim","sifaci","planorcu","mekanik_ari","volt_golem","mancinikci","kaya_kurdu","firtina_kartali","derin_dev"].map(i=>`asker_${i}`)],zr=new Map,qg=new Map;function Kg(i){let e=i.color.getHexString()+":"+i.emissive.getHexString()+":"+i.emissiveIntensity+":"+i.vertexColors,t=qg.get(e);return t||(t=new Aa({gradientMap:Zg,color:i.color,emissive:i.emissive,emissiveIntensity:Math.min(1.5,i.emissiveIntensity),vertexColors:i.vertexColors}),qg.set(e,t)),t}var $u=null,jg="./",sp=new Map;function Qg(i){if(zr.has(i))return Promise.resolve(!0);let e=sp.get(i);return e||(e=$u.loadAsync(`${jg}modeller/${i}.glb`).then(t=>(t.scene.traverse(n=>{let s=n;s.isMesh&&(s.material=Array.isArray(s.material)?s.material.map(r=>Kg(r)):Kg(s.material),s.castShadow=!0,s.receiveShadow=!0)}),c1(t.scene),zr.set(i,t.scene),!0)).catch(t=>(console.warn("model y\xFCklenemedi",i,t),sp.delete(i),!1)),sp.set(i,e)),e}async function ey(i,e,t=[1]){jg=i;let n=new Xu;n.setDecoderPath(i+"draco/"),$u=new Gu,$u.setDRACOLoader(n);let s=[...t.map(a=>`ev_${a}`),...b1],r=0;return await Promise.all(s.map(async a=>{await Qg(a),e?.(++r/s.length)})),zr.size}var ty=i=>zr.has(`ev_${i}`),cl=i=>$u?Qg(`ev_${Math.max(1,Math.min(20,i))}`):Promise.resolve(!1);function ll(i){let e=zr.get(i);if(!e)return null;let t=e.clone(!0),n=[],s=p=>t.getObjectByName(p),r=s("pervane");r&&n.push(p=>{r.rotation.z=-p*2.4});let a=s("kol");a&&n.push(p=>{a.rotation.z=Math.sin(p*1.7)*.3});let o=s("vagon");if(o){let p=o.position.x;n.push(m=>{o.position.x=p+Math.sin(m*.9)*.22})}let l=s("bayrak");l&&n.push(p=>{l.rotation.y=Math.sin(p*2.6)*.3});let c=s("lamba");c&&n.push(p=>{c.visible=Math.sin(p*3)>-.3});let u=s("kristal");if(u){let p=u.position.y;n.push(m=>{u.rotation.y=m,u.position.y=p+Math.sin(m*2)*.08})}let h=s("ates");h&&n.push(p=>{h.scale.set(1,.8+Math.sin(p*9)*.2,1)});let d=s("tarete");d&&n.push(p=>{d.rotation.y=Math.sin(p*.35+t.id)*1.3});let f=s("kanat"),g=s("kanat2");f&&n.push(p=>{f.rotation.z=Math.sin(p*14)*.5,g&&(g.rotation.z=-Math.sin(p*14)*.5)});let _=new ze;return _.add(t),{grup:_,anim:n}}var M1=i=>Math.min(5,Math.ceil(Math.max(1,i)/3));function ul(i,e,t){let n=M1(i),s=ll(`duvar_${n}_direk`);if(!s)return ny("duvar",i,1,"duvar");for(let[r,a]of[[e,0],[t,-Math.PI/2]]){if(!r)continue;let o=ll(`duvar_${n}_bag`);o&&(o.grup.rotation.y=a,s.grup.add(o.grup),s.anim.push(...o.anim))}return s}function Ha(i,e,t,n){let s=ny(i,e,t,n),r=new Zt().setFromObject(s.grup),a=Math.max(r.max.x-r.min.x,r.max.z-r.min.z,2*Math.abs(r.max.x),2*Math.abs(r.min.x),2*Math.abs(r.max.z),2*Math.abs(r.min.z)),o=t-(t>=2?.3:.12);return a>o&&s.grup.scale.setScalar(o/a),i==="gozcu_kulesi"&&w1(s,2.6),A1(s,i,e,t,n),s}var S1=new Set(["kaynak","depo","savunma","asker","sosyal","kesif"]),E1=[9071172,9276036,12104358,14208959],T1=[0,0,12174028,15251504];function A1(i,e,t,n,s){let r=Ge[e];if(!r||!S1.has(s)||r.maxSeviye<=1)return;let a=Math.min(1,(t-1)/(r.maxSeviye-1)),o=a<.25?0:a<.5?1:a<.8?2:3,l=.7+.3*a,c=new ze;for(;i.grup.children.length;)c.add(i.grup.children[0]);c.scale.set(l,l*(1+.12*a),l);let u=.05+.03*o;c.position.y=u;let h=new ze;h.add(c);let d=i.grup.scale.x||1,f=n*.9/d,g=new Ae(new tn(f,u/d,f),lt(E1[o]));if(g.position.y=u/d/2,g.receiveShadow=!0,h.add(g),o>=1){let _=new Ae(new tn(f*.97,.012/d,f*.97),lt(o>=3?15251504:7301730));_.position.y=u/d+.006/d,h.add(_)}if(o>=2)for(let[_,p]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let m=(.22+.1*o)/d,x=new Ae(new tn(.09/d,m,.09/d),lt(T1[o]));if(x.position.set(_*f*.46,m/2,p*f*.46),x.castShadow=!0,h.add(x),o>=3){let E=new Ae(new Qn(.07/d,10,8),lt(16767050,{isik:1.2}));E.position.set(_*f*.46,m+.05/d,p*f*.46),h.add(E)}}i.grup.add(h)}function w1(i,e){let t=hl("sapanci"),n=i.grup.scale.x||1,s=new ze;s.name="tarete",s.add(t.grup),t.grup.scale.setScalar(1.5),s.position.y=e,i.grup.add(s),i.anim.push(r=>{s.rotation.y=Math.sin(r*.5+i.grup.id)*1.4,t.kol&&(t.kol.rotation.x=Math.sin(r*1.3)*.15)})}function ny(i,e,t,n){if(i==="duvar"&&zr.has("duvar_1_direk"))return ul(e,!1,!1);let s=i;if(i==="ev"){s=`ev_${e}`;for(let a=e;a>=1&&!zr.has(s);a--)s=`ev_${a}`}let r=ll(s);if(r)return r;switch(i){case"ev":return h1(e);case"altin_madeni":return d1();case"ruzgar_turbini":return f1();case"petrol_tesisi":return p1();case"altin_deposu":return ip("altin");case"elektrik_deposu":return ip("elektrik");case"petrol_deposu":return ip("petrol");case"ordu_kampi":return m1();case"gozcu_kulesi":return g1();case"cit":return y1();case"palmiye":return _1();case"engel_agac":case"engel_cam":case"engel_kaya":case"engel_buyuk_kaya":case"engel_cali":case"engel_kutuk":return R1(i,e);default:return x1(t,v1[n]??8947848)}}function iy(i){let e=new Ae(new Ta(i,0),lt(9144188));return e.castShadow=!0,e}function sy(i){let e=new Ae(new Bi(i,0),lt(4165434));return e.castShadow=!0,e}function rp(i,e){let t=new ze,n=[],s=i/2-.25,r=e?1.4:Math.max(1.6,i*.75);e&&Cs(t,i,11901546);for(let[u,h]of[[-s,-s],[s,-s],[-s,s],[s,s]])De(t,.1,r,.1,13214315,u,.08,h);for(let u of[r*.45,r*.95])De(t,i-.4,.07,.07,11569232,0,u,s),De(t,i-.4,.07,.07,11569232,0,u,-s),De(t,.07,.07,i-.4,11569232,s,u,0),De(t,.07,.07,i-.4,11569232,-s,u,0);let a=De(t,.06,Math.hypot(i-.5,r),.06,10517062,0,.08,s);if(a.rotation.z=Math.atan2(i-.5,r),a.position.y=.08+r/2-Math.hypot(i-.5,r)/2+Math.hypot(i-.5,r)/2,e){De(t,.5,.4,.5,9067059,-s*.4,.08,s*.3),De(t,.4,.3,.4,9067059,-s*.4+.1,.48,s*.3);for(let u=0;u<3;u++)De(t,.9,.08,.18,12687979,s*.35,.08+u*.09,-s*.3);De(t,i*.45,.35,i*.45,10130826,.1,.08,.1)}let o=new ze;o.position.set(s,.08+r,-s),t.add(o),De(o,.08,.5,.08,15906352,0,0,0);let l=new ze;l.position.y=.5,o.add(l),De(l,1.3,.07,.07,15906352,-.55,0,0);let c=De(l,.02,.5,.02,3355443,-1.1,-.5,0);return De(l,.2,.15,.2,9067059,-1.1,-.65,0),n.push(u=>{l.rotation.y=Math.sin(u*.7)*1.1,c.scale.y=1+Math.sin(u*2.1)*.25}),{grup:_i(t),anim:n}}function hl(i){let e=ll(`asker_${i}`);if(e){e.grup.scale.setScalar(.8),l1(e.grup);let s=e.grup.getObjectByName("kol")??null;return{grup:e.grup,kol:s,anim:e.anim.filter((r,a)=>a>=0)}}let t=new ze,n=new Ae(new Po(.15,.3,3,8),lt(3104138));return n.position.y=.3,n.castShadow=!0,t.add(n),{grup:t,kol:null,anim:[]}}function ry(i){let e=ll("enkaz"),t=new ze;if(e)e.grup.scale.set(i*.95,Math.min(1.4,.6+i*.25),i*.95),t.add(e.grup);else{let n=new Ae(new tn(i*.8,.15,i*.8),lt(6971221));n.position.y=.08,t.add(n)}return t}function R1(i,e){let t=new ze,n=(e*9301+49297)%233280,s=()=>(n=(n*9301+49297)%233280)/233280,r=(a,o,l,c)=>{let u=new Ae(new jn(c*.7,c,l,7),lt(7031342));u.position.set(a,l/2,o),t.add(u)};if(i==="engel_agac"){r(0,0,.9,.16);for(let a=0;a<4;a++){let o=new Ae(new Bi(.5+s()*.2,1),lt(a%2?5216831:5941317));o.position.set((s()-.5)*.5,1.15+s()*.5,(s()-.5)*.5),t.add(o)}}else if(i==="engel_cam"){r(0,0,.6,.14);for(let a=0;a<3;a++){let o=new Ae(new vs(.75-a*.18,.9,8),lt(3111482));o.position.y=.85+a*.5,t.add(o)}}else if(i==="engel_kaya"||i==="engel_buyuk_kaya"){let a=i==="engel_kaya"?1:1.5;for(let o=0;o<3;o++){let l=new Ae(new Ta((.45-o*.1)*a,0),lt(o?9144188:10130826));l.position.set((s()-.5)*.7*a,.25*a-o*.05,(s()-.5)*.7*a),l.rotation.set(s()*3,s()*3,s()*3),l.scale.y=.75,t.add(l)}}else if(i==="engel_cali")for(let a=0;a<3;a++){let o=new Ae(new Bi(.22+s()*.1,0),lt(4165434));o.position.set((s()-.5)*.4,.2,(s()-.5)*.4),t.add(o)}else{let a=new Ae(new jn(.28,.32,.35,9),lt(8016946));a.position.y=.17,t.add(a);let o=new Ae(new jn(.24,.24,.02,9),lt(13214315));o.position.y=.355,t.add(o)}return{grup:_i(t),anim:[]}}var ap="../",Xt=null,ni=null;function ay(i){if(Xt){Xt.hidden=!1;return}Xt=document.createElement("div"),Xt.id="kesif",Xt.innerHTML=`
    <div class="k-sahne"><img alt="Ada haritas\u0131" draggable="false"><canvas class="k-villa"></canvas></div>
    <div class="k-adlar" id="k-adlar"></div>
    <div class="k-ust">
      <button class="buyuk b-kesfet" id="k-don">\u{1F3E1} Bah\xE7eme d\xF6n</button>
      <input id="k-ara" placeholder="@kullan\u0131c\u0131 ara" autocomplete="off" autocapitalize="none">
    </div>
    <div class="k-bilgi" id="k-bilgi">Ada y\xFCkleniyor\u2026</div>
    <div class="k-kart" id="k-kart" hidden></div>
    <div class="k-isaret" id="k-isaret" hidden></div>`,document.body.appendChild(Xt);let e=Xt.querySelector(".k-sahne"),t=Xt.querySelector("img"),n=Xt.querySelector("#k-bilgi"),s=Xt.querySelector("#k-kart"),r=Xt.querySelector("#k-isaret");Xt.querySelector("#k-don").onclick=()=>{Xt.hidden=!0};let a=1,o=0,l=0,c=1600,u=()=>{let U=Math.min(In(),Mn())/c*.95;a=Math.max(U,Math.min(U*14,a));let k=c*a;o=k>In()?Math.min(0,Math.max(In()-k,o)):(In()-k)/2,l=k>Mn()?Math.min(0,Math.max(Mn()-k,l)):(Mn()-k)/2,e.style.transform=`translate(${o}px, ${l}px) scale(${a})`,m&&x(),p()},h=()=>{a=Math.min(In(),Mn())/c*.95,o=(In()-c*a)/2,l=(Mn()-c*a)/2,u()},d=(U,k,H)=>{let $=a;a*=U,u();let B=a/$;o=k-(k-o)*B,l=H-(H-l)*B,u()},f=Xt.querySelector("#k-adlar"),g=[],_=!1,p=()=>{_||(_=!0,requestAnimationFrame(()=>{if(_=!1,!ni||Xt.hidden)return;let U=c/ni.boyut,k=[],H=0,$=(B,ie,q,L)=>{let z=o+ie*U*a,Q=l+q*U*a;if(z<-60||Q<-20||z>In()+60||Q>Mn()+20)return;let re=B.length*6.6+10,W=[z-re/2,Q-30,z+re/2,Q-12];for(let ge of k)if(W[0]<ge[2]&&W[2]>ge[0]&&W[1]<ge[3]&&W[3]>ge[1])return;k.push(W);let J=g[H];J||(J=document.createElement("span"),f.appendChild(J),g.push(J)),J.className=L,J.textContent=B,J.style.transform=`translate(${z}px, ${Q}px) translate(-50%, -150%)`,J.hidden=!1,H++};$("\u{1F3F0} KURUCU V\u0130LLASI \xB7 \u{1F451} "+ir.sahip,ir.x,ir.y-190,"k-ad k-ad-villa"),m&&$(m.a,m.x,m.y-18,"k-ad k-ad-sec");for(let B of ni.evler){if(H>220)break;B!==m&&$(B.a,B.x,B.y,"k-ad")}for(let B=H;B<g.length;B++)g[B].hidden=!0}))},m=null,x=()=>{if(!m||!ni)return;let U=c/ni.boyut;r.style.transform=`translate(${o+m.x*U*a}px, ${l+m.y*U*a}px) translate(-50%, -100%)`},E=()=>{m=null,r.hidden=!0,s.hidden=!1,s.innerHTML=`<b>\u{1F3F0} KURUCU V\u0130LLASI</b><br>\u{1F451} ${ir.sahip} \u2014 Ada Medeniyeti'nin kurucusu<br><small>Alt\u0131n kubbeler, sonsuzluk havuzu, alt\u0131n \xE7e\u015Fme, helikopter pisti. Adada bir benzeri yok.</small>`},v=U=>{m=U,r.hidden=!1,x(),s.hidden=!1,s.innerHTML=`<b>${U.a}</b><br>${U.m?`Meslek: ${U.m}`:""}${U.h?`<br>${U.h}`:""}`,p()},T=new Map,A={x:0,y:0,t:0},y=!1,b=0;e.parentElement.addEventListener("pointerdown",U=>{if(!U.target.closest(".k-ust, .k-kart")&&(U.target.setPointerCapture?.(U.pointerId),T.set(U.pointerId,{x:wt(U).x,y:wt(U).y}),T.size===1&&(A={x:wt(U).x,y:wt(U).y,t:performance.now()},y=!1),T.size===2)){let[k,H]=[...T.values()];b=Math.hypot(k.x-H.x,k.y-H.y)}}),Xt.addEventListener("pointermove",U=>{let k=T.get(U.pointerId);if(!k)return;let H={x:wt(U).x,y:wt(U).y};if(T.size===1)Math.hypot(H.x-A.x,H.y-A.y)>8&&(y=!0),y&&(o+=H.x-k.x,l+=H.y-k.y,u()),T.set(U.pointerId,H);else if(T.size===2){T.set(U.pointerId,H),y=!0;let[$,B]=[...T.values()],ie=Math.hypot($.x-B.x,$.y-B.y);b>0&&d(ie/b,($.x+B.x)/2,($.y+B.y)/2),b=ie}});let C=U=>{if(T.delete(U.pointerId)){if(T.size===0&&!y&&performance.now()-A.t<500&&ni){let k=c/ni.boyut,H=(wt(U).x-o)/a/k,$=(wt(U).y-l)/a/k;if(Math.abs(H-ir.x)<215&&Math.abs($-ir.y)<175){E(),p();return}let B=null,ie=60;for(let q of ni.evler){let L=Math.hypot(q.x-H,q.y-$);L<ie&&(ie=L,B=q)}B?v(B):(s.hidden=!0,r.hidden=!0,m=null)}if(T.size===1){let k=[...T.values()][0];A={x:k.x,y:k.y,t:0},y=!0}}};Xt.addEventListener("pointerup",C),Xt.addEventListener("pointercancel",C),Xt.addEventListener("wheel",U=>{U.preventDefault(),d(Math.exp(-U.deltaY*.0015),wt(U).x,wt(U).y)},{passive:!1}),addEventListener("resize",()=>{Xt.hidden||u()});let R=Xt.querySelector("#k-ara");R.addEventListener("change",()=>{if(!ni)return;let U=R.value.trim().toLocaleLowerCase("tr").replace(/^@?/,"@"),k=ni.evler.find($=>$.a.toLocaleLowerCase("tr")===U)??ni.evler.find($=>$.a.toLocaleLowerCase("tr").includes(U.slice(1)));if(!k){i("Bu adla kay\u0131tl\u0131 vatanda\u015F bulunamad\u0131");return}let H=c/ni.boyut;a=Math.min(In(),Mn())/c*6,o=In()/2-k.x*H*a,l=Mn()/2-k.y*H*a,u(),v(k),R.blur()}),t.onload=()=>{c=1600,t.style.width=t.style.height=c+"px",P(),h()};let P=()=>{let U=Xt.querySelector(".k-villa"),k=c/4e3;U.dataset.cizildi||(k1(U),U.dataset.cizildi="1"),Object.assign(U.style,{left:(ir.x-215)*k+"px",top:(ir.y-320)*k+"px",width:430*k+"px",height:500*k+"px"})};t.src=ap+"harita_kucuk.webp";let F=new Image;F.onload=()=>{t.src=F.src},F.src=ap+"harita.webp",fetch(ap+"veri.json",{cache:"no-cache"}).then(U=>U.json()).then(U=>{ni=U,p(),n.textContent=`${U.evler.length.toLocaleString("tr-TR")} vatanda\u015F evi \xB7 ${U.takipci.toLocaleString("tr-TR")} takip\xE7i \xB7 bir eve dokun`}).catch(()=>{n.textContent="Vatanda\u015F listesi y\xFCklenemedi (internet ba\u011Flant\u0131s\u0131n\u0131 kontrol et)"})}var ir={x:2785,y:1045,sahip:"@adamedeniyeti"};function k1(i){i.width=430*2,i.height=500*2;let t=i.getContext("2d");t.scale(2,2),t.translate(215,320);let n=0,s=t.createLinearGradient(-200,-170,200,170);s.addColorStop(0,"#fff3b0"),s.addColorStop(.5,"#e0a91f"),s.addColorStop(1,"#fff3b0"),t.fillStyle="rgba(0,0,0,.25)",t.fillRect(-206,-166,420,340),t.fillStyle="#f4f1ea",t.fillRect(-210,-170,420,340),t.strokeStyle=s,t.lineWidth=7,t.strokeRect(-207,-167,414,334);for(let a=-200;a<=200;a+=20)t.fillStyle="#d9b44a",t.beginPath(),t.arc(a,-170,3.5,0,7),t.arc(a,170,3.5,0,7),t.fill();t.fillStyle="#4caf50",t.fillRect(-200,40,400,120),t.fillStyle="#d8cdb8",t.fillRect(-22,40,44,130),t.fillStyle="#b3122b",t.fillRect(-12,40,24,130),t.fillStyle="#e0a91f",t.fillRect(-12,40,2,130),t.fillRect(10,40,2,130);let r=t.createLinearGradient(-190,60,-60,150);r.addColorStop(0,"#38d6ff"),r.addColorStop(1,"#0a7fc4"),t.fillStyle=r,t.fillRect(-190,60,130,90),t.strokeStyle="#fff",t.lineWidth=3,t.strokeRect(-190,60,130,90),t.strokeStyle="rgba(255,255,255,.55)",t.lineWidth=1.5;for(let a=0;a<5;a++){t.beginPath();for(let o=0;o<=130;o+=10)t.lineTo(-190+o,72+a*17+Math.sin(n*2+o*.12+a)*3);t.stroke()}t.fillStyle="#fff";for(let a=0;a<3;a++)t.fillRect(-180+a*40,155,22,9),t.fillStyle="#ff8fb1",t.fillRect(-180+a*40,155,22,3),t.fillStyle="#fff";t.fillStyle="#cfd8e3",t.beginPath(),t.arc(120,105,30,0,7),t.fill(),t.fillStyle="#4fc3f7",t.beginPath(),t.arc(120,105,24,0,7),t.fill(),t.fillStyle=s,t.beginPath(),t.arc(120,105,7,0,7),t.fill(),t.fillStyle="rgba(0,0,0,.25)",t.fillRect(-150,-140,310,185),t.fillStyle="#fffaf0",t.fillRect(-160,-150,320,190),t.fillStyle="#f1e6cf",t.fillRect(-160,-150,320,14);for(let[a,o]of[[-120,34],[0,52],[120,34]])t.fillStyle=s,t.beginPath(),t.arc(a,-150,o,Math.PI,0),t.fill(),t.strokeStyle="#b8860b",t.lineWidth=2,t.stroke(),t.fillStyle="#fff3b0",t.fillRect(a-2,-150-o-18,4,18),t.fillStyle="#e23b3b",t.beginPath(),t.moveTo(a+2,-150-o-18),t.lineTo(a+18,-150-o-12),t.lineTo(a+2,-150-o-6),t.fill();for(let a=-140;a<=140;a+=35)t.fillStyle="#ffffff",t.fillRect(a-6,-120,12,150),t.fillStyle=s,t.fillRect(a-8,-124,16,6),t.fillRect(a-8,26,16,6);for(let a=-122;a<=122;a+=35)for(let o of[-100,-45])t.fillStyle="#7fc8ff",t.fillRect(a-9,o,18,30),t.strokeStyle=s,t.lineWidth=2,t.strokeRect(a-9,o,18,30);t.fillStyle=s,t.fillRect(-20,-10,40,50),t.fillStyle="#7a4a00",t.fillRect(-1,-8,2,46),t.font="28px serif",t.textAlign="center",t.textBaseline="middle",t.fillText("\u{1F451}",0,-32),t.fillStyle=s,t.fillRect(165,20,22,8),t.beginPath(),t.arc(176,6,8,0,7),t.fill(),t.fillRect(170,12,12,10),t.fillStyle="#37474f",t.beginPath(),t.arc(165,-110,36,0,7),t.fill(),t.strokeStyle="#fff",t.lineWidth=3,t.beginPath(),t.arc(165,-110,30,0,7),t.stroke(),t.fillStyle="#fff",t.font="bold 22px sans-serif",t.fillText("H",165,-110),t.save(),t.translate(165,-110),t.fillStyle="#111",t.beginPath(),t.ellipse(0,0,14,8,0,0,7),t.fill(),t.rotate(.6),t.fillStyle="rgba(30,30,30,.6)",t.fillRect(-30,-1.5,60,3),t.fillRect(-1.5,-30,3,60),t.restore();for(let[a,o]of[[-195,30],[195,165],[-195,165],[195,30]]){t.fillStyle="#7a5230",t.fillRect(a-3,o-26,6,26);for(let l=0;l<6;l++){let c=l/6*6.283;t.fillStyle="#2e8b3d",t.beginPath(),t.ellipse(a+Math.cos(c)*12,o-28+Math.sin(c)*6,13,4,c,0,7),t.fill()}}}var oy=["engel_agac","engel_agac","engel_cam","engel_kaya","engel_cali","engel_cali","engel_kutuk","engel_buyuk_kaya"],qu={engel_agac:{maliyet:{altin:0,elektrik:120,petrol:0},sure:10},engel_cam:{maliyet:{altin:0,elektrik:200,petrol:0},sure:15},engel_kaya:{maliyet:{altin:150,elektrik:0,petrol:0},sure:10},engel_buyuk_kaya:{maliyet:{altin:800,elektrik:0,petrol:0},sure:20},engel_cali:{maliyet:{altin:0,elektrik:60,petrol:0},sure:5},engel_kutuk:{maliyet:{altin:0,elektrik:90,petrol:0},sure:5}},dl=i=>i.startsWith("engel_"),C1=40,ly=8*36e5;function cy(i){let e=(i*2654435761>>>0)/4294967296;return[0,1,1,2,2,3,3,4,5,6][Math.floor(e*10)]}function I1(i){let e=i>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}var Yu=44;function op(i,e,t,n){if(e<0||t<0||e+n>Yu||t+n>Yu)return!1;for(let s of i.yapilar){let r=Ge[s.id].boyut;if(e<s.x+r&&s.x<e+n&&t<s.z+r&&s.z<t+n)return!1}return!0}function fl(i,e){if(i.yapilar.filter(r=>dl(r.id)).length>=C1)return null;let t=I1(e*2654435761+12345);t(),t(),t();let n=oy[Math.floor(t()*oy.length)],s=Ge[n].boyut;for(let r=0;r<120;r++){let a=Math.floor(t()*(Yu-s)),o=Math.floor(t()*(Yu-s));if(Math.abs(a+s/2-20)<5&&Math.abs(o+s/2-20)<5||!op(i,a-1,o-1,s+2)&&!op(i,a,o,s)||!op(i,a,o,s))continue;let l={uid:i.sonUid+1,id:n,x:a,z:o,sv:1};return i.sonUid++,i.yapilar.push(l),l}return null}function uy(i,e){i.engelSon??(i.engelSon=e);let t=0;for(;e-i.engelSon>=ly;)i.engelSon+=ly,fl(i,i.engelSon)&&t++;return t}var L1=3,Ku=i=>i.yapilar.filter(e=>e.id==="isci_kulubesi").length,pl=i=>Ji[i.ev-1].isci+Ku(i),Zu=i=>wg[Ku(i)]??null,Ju=i=>i.yapilar.filter(e=>e.insa||e.temiz).length,P1=i=>i.sv>0&&!i.insa,sr=999999999;function Br(i,e){if(i.test)return sr;let t=vf[e];for(let n of i.yapilar){let s=Ge[n.id];s.tur==="depo"&&s.kaynak===e&&P1(n)&&(t+=il(s,n.sv))}return t}function Ga(i,e){let t=Ge[i.id];if(t.tur!=="kaynak"||i.sv<1)return null;let n=Sf(t,i.sv),s=Ig(t,i.sv),r=i.birikmis??0;return!i.insa&&i.uretimSon&&(r+=n*Math.max(0,e-i.uretimSon)/36e5),{miktar:Math.min(s,Math.floor(r)),tampon:s,saatlik:n,kaynak:t.kaynak}}function lp(i,e){for(let t of nl)if(i.kaynak[t]<e[t])return t;return null}function cp(i,e){for(let t of nl)i.kaynak[t]-=e[t]}function ml(i,e){let t=[];for(let n of i.yapilar)n.insa&&n.insa.bitis<=e&&(n.sv=n.insa.hedef,n.id==="ev"&&(i.ev=n.sv),n.uretimSon=n.insa.bitis,delete n.insa,t.push(n));return t}function hy(i,e,t){let n=Ga(e,t);if(!n||n.miktar<1)return null;let s=Math.max(0,Br(i,n.kaynak)-i.kaynak[n.kaynak]),r=Math.min(n.miktar,Math.floor(s));return i.kaynak[n.kaynak]+=r,e.birikmis=n.miktar-r,e.uretimSon=t,{alinan:r,kaynak:n.kaynak,dolu:r<n.miktar}}function up(i,e,t){let n=Ge[e.id],s=e.sv+1;if(e.insa)return"Bu yap\u0131 zaten in\u015Fa ediliyor.";if(s>n.maxSeviye)return"En y\xFCksek seviyede.";if(e.id==="ev")for(let c of Lg(s)){if(c.asama>L1)continue;if(Math.max(0,...i.yapilar.filter(h=>h.id===c.bina&&!h.insa).map(h=>h.sv))<c.seviye)return`\xD6nce ${Ge[c.bina].ad} seviye ${c.seviye} olmal\u0131.`}else if(s>(n.tavan[i.ev-1]??0)){let c=n.tavan.findIndex(u=>u>=s)+1;return`Seviye ${s} i\xE7in Ev ${c} gerekir.`}if(Ju(i)>=pl(i))return"Bo\u015F i\u015F\xE7i yok \u2014 bir in\u015Faat\u0131n bitmesini bekle.";let r=Dr(n,s),a=lp(i,r);if(a)return`Yeterli ${Ki[a]} yok (${r[a].toLocaleString("tr-TR")} gerekli).`;cp(i,r);let o=Ga(e,t);o&&(e.birikmis=o.miktar,e.uretimSon=void 0);let l=Du(n,s);return e.insa={hedef:s,bitis:t+l*1e3,sure:l},l===0&&ml(i,t),null}function dy(i,e,t,n,s){let r=Ge[e];if(i.yapilar.filter(o=>o.id===e).length>=(r.sayi[i.ev-1]??0))return{hata:"Bu Ev seviyesinde daha fazla kurulamaz."};let a={uid:i.sonUid+1,id:e,x:t,z:n,sv:0};if(r.tur==="dekor")if(e==="isci_kulubesi"){let o=Zu(i);if(o===null)return{hata:"En fazla i\u015F\xE7i say\u0131s\u0131na ula\u015Ft\u0131n."};if((i.kristal??0)<o)return{hata:`Yeterli Kristal yok (${o} gerekli).`};i.kristal=(i.kristal??0)-o,a.sv=1}else{let o=Dr(r,1),l=lp(i,o);if(l)return{hata:`Yeterli ${Ki[l]} yok.`};cp(i,o),a.sv=1}else{let o=up(i,a,s);if(o)return{hata:o}}return i.sonUid++,i.yapilar.push(a),{yapi:a}}function hp(i,e){if(!i||!Array.isArray(i.yapilar)||i.surum!==3&&i.surum!==4)return null;if(i.surum===3){for(let t of i.yapilar)t.x+=2,t.z+=2;i.surum=4}if(i.kristal===void 0){i.kristal=Nu,i.engelSon=e;for(let t=0;t<12;t++)fl(i,104729*(t+1)+e%1e5)}return i}function fy(i,e,t){if(!e.insa)return"\u0130n\u015Faat yok.";let n=Zi(Math.ceil((e.insa.bitis-t)/1e3));return(i.kristal??0)<n?`Yeterli Kristal yok (${n} gerekli).`:(i.kristal=(i.kristal??0)-n,e.insa.bitis=t,ml(i,t),null)}function py(i,e,t){let n=qu[e.id];if(!n)return"Bu bir engel de\u011Fil.";if(e.temiz)return"Zaten temizleniyor.";if(Ju(i)>=pl(i))return"Bo\u015F i\u015F\xE7i yok \u2014 bir i\u015Fin bitmesini bekle.";let s=lp(i,n.maliyet);return s?`Yeterli ${Ki[s]} yok (${n.maliyet[s]} gerekli).`:(cp(i,n.maliyet),e.temiz={bitis:t+n.sure*1e3,sure:n.sure},null)}function my(i,e){let t=[];return i.yapilar=i.yapilar.filter(n=>{if(n.temiz&&n.temiz.bitis<=e){let s=cy(n.uid);return i.kristal=(i.kristal??0)+s,t.push({yapi:n,kristal:s}),!1}return!0}),t}var ju=[{id:"ev",ad:"B\xFCy\xFCyen Yuva",aciklama:i=>`Ev'i seviye ${i}'e y\xFCkselt`,hedef:[3,6,10],odul:[10,25,60],deger:i=>i.ev},{id:"engel",ad:"Temiz Bah\xE7e",aciklama:i=>`${i} engel temizle`,hedef:[5,50,300],odul:[5,10,30],deger:i=>i.say?.engel??0},{id:"yildiz",ad:"Fatih",aciklama:i=>`Sald\u0131r\u0131larda toplam ${i} y\u0131ld\u0131z kazan`,hedef:[10,150,1e3],odul:[5,20,60],deger:i=>i.yildizToplam??0},{id:"yagma",ad:"Ya\u011Fmac\u0131",aciklama:i=>`Toplam ${i.toLocaleString("tr-TR")} kaynak ya\u011Fmala`,hedef:[2e4,2e6,1e8],odul:[5,20,60],deger:i=>i.yagmaToplam??0},{id:"kupa",ad:"Kupa Avc\u0131s\u0131",aciklama:i=>`${i} kupaya ula\u015F`,hedef:[400,1200,2600],odul:[10,30,100],deger:i=>i.kupa??0},{id:"savunma",ad:"Kale Bek\xE7isi",aciklama:i=>`${i} sald\u0131r\u0131y\u0131 y\u0131ld\u0131z vermeden savu\u015Ftur`,hedef:[3,50,500],odul:[5,20,60],deger:i=>i.say?.savunmaZafer??0},{id:"egitim",ad:"Ordu Komutan\u0131",aciklama:i=>`${i} asker e\u011Fit`,hedef:[50,2e3,2e4],odul:[5,20,60],deger:i=>i.say?.egitim??0},{id:"arge",ad:"Bilim Ustas\u0131",aciklama:i=>`Ar-Ge'de ${i} geli\u015Ftirme tamamla`,hedef:[1,15,80],odul:[5,20,60],deger:i=>i.say?.arge??0},{id:"duvar",ad:"Sur Ustas\u0131",aciklama:i=>`${i} duvar par\xE7as\u0131 kur`,hedef:[10,75,200],odul:[5,15,40],deger:i=>i.yapilar.filter(e=>e.id==="duvar"&&e.sv>0).length}],Qu=(i,e)=>i.basarim?.[e]??0;function eh(i,e){let t=Qu(i,e.id);return t<3&&e.deger(i)>=e.hedef[t]}var gy=i=>ju.filter(e=>eh(i,e)).length;function yy(i,e){let t=ju.find(r=>r.id===e);if(!t||!eh(i,t))return 0;let n=Qu(i,e);i.basarim??(i.basarim={}),i.basarim[e]=n+1;let s=t.odul[n];return i.kristal=(i.kristal??0)+s,s}function gl(i,e,t=1){i.say??(i.say={}),i.say[e]=(i.say[e]??0)+t}var N1=[5,5,10,10,15,15,30];function dp(i){return new Date(i+3*36e5).toISOString().slice(0,10)}function th(i,e){let t=dp(e),n=i.gunluk;if(!n)return{alinabilir:!0,gun:1};if(n.gun===t)return{alinabilir:!1,gun:n.seri};let s=dp(e-24*36e5);return{alinabilir:!0,gun:n.gun===s?n.seri%7+1:1}}function fp(i,e){let t=Math.max(500,tr(i.ev)*.02)*(e===7?3:1),n=s=>Math.round(s/50)*50;return{altin:n(t),elektrik:n(t),petrol:i.ev>=6?n(t/20):0,kristal:N1[e-1]}}function _y(i,e,t){let n=th(i,e);if(!n.alinabilir)return null;let s=fp(i,n.gun);for(let r of["altin","elektrik","petrol"])i.kaynak[r]=Math.min(t(r),i.kaynak[r]+s[r]);return i.kristal=(i.kristal??0)+s.kristal,i.gunluk={gun:dp(e),seri:n.gun},s}var ue=44,ii=.1,Va=class{constructor(e,t){On(this,"t",0);On(this,"tik",0);On(this,"binalar",[]);On(this,"askerler",[]);On(this,"olaylar",[]);On(this,"bitti",!1);On(this,"gecikme",[]);On(this,"sayac",0);On(this,"izgara",new Int32Array(ue*ue).fill(-1));On(this,"yolSurum",1);On(this,"birakmalar",[]);On(this,"toplamSayilir",0);On(this,"havuz");for(let n of e){let s=Ge[n.id];if(!s||n.sv<1||s.tur==="dekor")continue;let r=U1.has(n.id)?Ur(n.id,n.sv):void 0,a=s.tur==="tuzak",o=a?1:Dg(s,n.sv),l={uid:n.uid,id:n.id,tur:s.tur,x:n.x,z:n.z,boyut:s.boyut,sv:n.sv,cx:n.x+s.boyut/2,cz:n.z+s.boyut/2,can:o,maxCan:o,yikildi:!1,sayilir:s.tur!=="duvar"&&!a,sav:r,bekleme:0,hedef:null,sersem:0,tuzak:a,tetik:-1,acik:!1,yagma:{altin:0,elektrik:0,petrol:0},alinan:{altin:0,elektrik:0,petrol:0}};if(this.binalar.push(l),!a)for(let c=0;c<s.boyut;c++)for(let u=0;u<s.boyut;u++){let h=n.x+c,d=n.z+u;h>=0&&d>=0&&h<ue&&d<ue&&(this.izgara[d*ue+h]=this.binalar.length-1)}}this.toplamSayilir=this.binalar.filter(n=>n.sayilir).length,this.havuz={altin:Math.floor(t.altin*zu),elektrik:Math.floor(t.elektrik*zu),petrol:Math.floor(t.petrol*zu)};for(let n of["altin","elektrik","petrol"]){let s=this.binalar.filter(l=>Ge[l.id].kaynak===n&&(l.tur==="depo"||l.tur==="kaynak")||l.id==="ev"),r=l=>l.id==="ev"?1:l.tur==="depo"?3:1,a=s.reduce((l,c)=>l+r(c),0),o=this.havuz[n];s.forEach((l,c)=>{let u=c===s.length-1?o:Math.floor(this.havuz[n]*r(l)/a);l.yagma[n]=u,o-=u})}}birakilabilir(e,t){if(e<.3||t<.3||e>ue-.3||t>ue-.3)return!1;for(let n of this.binalar)if(!n.tuzak&&e>n.x-1&&e<n.x+n.boyut+1&&t>n.z-1&&t<n.z+n.boyut+1)return!1;return!0}birak(e,t,n,s){let r=ut[e];if(!r||this.bitti||!this.birakilabilir(n,s))return null;let a=sl(r,t),o={no:++this.sayac,id:e,sv:t,x:n,z:s,can:a.can,maxCan:a.can,hasar:a.hasar,hiz:r.hiz,menzil:Math.max(.5,r.menzil),ucar:r.ucar,hedef:null,yol:[],bekleme:0,yon:0,olu:!1,yavas:0,dogum:this.t,dalga:10,saldiriyor:!1,yolSurum:0};return this.askerler.push(o),this.birakmalar.push({tik:this.tik,id:e,sv:t,x:n,z:s}),o}get yuzde(){let e=this.binalar.filter(t=>t.sayilir&&t.yikildi).length;return this.toplamSayilir?Math.floor(e/this.toplamSayilir*100):0}get evYikildi(){return this.binalar.some(e=>e.id==="ev"&&e.yikildi)}get yildiz(){return Og(this.yuzde,this.evYikildi)}get yagma(){let e={altin:0,elektrik:0,petrol:0};for(let t of this.binalar)for(let n of["altin","elektrik","petrol"])e[n]+=t.alinan[n];return e}adim(){if(this.olaylar=[],this.bitti)return this.olaylar;this.tik++,this.t=this.tik*ii;for(let e of this.askerler)e.olu||this.askerAdim(e);for(let e of this.binalar)e.yikildi||(e.sav&&!e.tuzak?this.savunmaAdim(e):e.tuzak&&this.tuzakAdim(e));for(let e=this.gecikme.length-1;e>=0;e--){let t=this.gecikme[e];t.kalan-=ii,!(t.kalan>0)&&(this.gecikme.splice(e,1),this.alanHasar(t.x,t.z,t.r,t.hasar,t.hedef,t.tek),this.olaylar.push({tur:"patlama",x:t.x,z:t.z,r:t.r,renk:t.renk}))}return(this.t>=Or||this.yuzde>=100)&&(this.bitti=!0),this.olaylar}hepsiOlduMu(){return this.askerler.length>0&&this.askerler.every(e=>e.olu)}hedefSec(e){let t=ut[e.id],n=r=>!r.yikildi&&!r.tuzak&&r.tur!=="duvar",s=[];if(t.hedef==="savunma"&&s.push(r=>!!r.sav),t.hedef==="kaynak"&&s.push(r=>r.tur==="kaynak"||r.tur==="depo"),t.hedef==="hava_savunma"&&s.push(r=>r.id==="hava_savar",r=>!!r.sav),t.hedef==="duvar"){let r=this.enYakin(e,a=>a.tur==="duvar"&&!a.yikildi);if(r)return r}for(let r of s){let a=this.enYakin(e,o=>n(o)&&r(o));if(a)return a}return this.enYakin(e,n)}enYakin(e,t){let n=null,s=1/0;for(let r of this.binalar)if(t(r)){let a=rr(e.x,e.z,r);a<s&&(s=a,n=r)}return n}askerAdim(e){let t=ut[e.id];if(e.bekleme>0&&(e.bekleme-=ii),e.yavas>0&&(e.yavas-=ii),e.id==="sifaci"){this.sifaciAdim(e);return}let n=e.hedef!==null?this.binalar[e.hedef]:null;if(!n||n.yikildi){let h=this.hedefSec(e);if(e.hedef=h?this.binalar.indexOf(h):null,n=h,e.yol=[],!n){e.saldiriyor=!1;return}e.ucar||(e.yol=this.yolBul(e,n))}else!e.ucar&&e.yolSurum!==this.yolSurum&&!e.saldiriyor&&(e.yol=this.yolBul(e,n));if(rr(e.x,e.z,n)<=e.menzil){e.saldiriyor=!0,this.saldir(e,n,t.alan);return}e.saldiriyor=!1;let r=e.hiz*(e.yavas>0?.5:1)*ii,a=n.cx,o=n.cz;if(!e.ucar&&e.yol.length){let h=e.yol[0];a=h%ue+.5,o=Math.floor(h/ue)+.5;let d=this.izgara[h],f=d>=0?this.binalar[d]:null;if(f&&!f.yikildi&&f!==n){if(rr(e.x,e.z,f)<=Math.max(e.menzil,.6)){e.saldiriyor=!0,this.saldir(e,f,t.alan);return}}else if(Math.hypot(a-e.x,o-e.z)<.35){e.yol.shift();return}}let l=a-e.x,c=o-e.z,u=Math.hypot(l,c)||1;e.x+=l/u*Math.min(r,u),e.z+=c/u*Math.min(r,u),e.yon=Math.atan2(l,c)}saldir(e,t,n){if(e.yon=Math.atan2(t.cx-e.x,t.cz-e.z),e.bekleme>0)return;let s=ut[e.id];e.bekleme=s.vurusSn;let r=e.hasar;if(e.id==="kosucu"&&(t.tur==="kaynak"||t.tur==="depo")&&(r*=2),e.id==="kaya_kurdu"&&this.askerler.filter(a=>!a.olu&&a.id==="kaya_kurdu"&&Math.hypot(a.x-e.x,a.z-e.z)<3).length>=3&&(r*=1.2),e.id==="kazmaci"){for(let a of this.binalar)!a.yikildi&&!a.tuzak&&rr(e.x,e.z,a)<=n&&this.binaHasar(a,a.tur==="duvar"?r*30:r);this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:n,renk:"#ffb040"}),this.askerOl(e);return}if(e.menzil>1.2?this.olaylar.push({tur:"atis",kaynak:-e.no,hx:t.cx,hz:t.cz,renk:e.ucar?"#9fe3ff":"#ffe08a",sure:.25,yay:e.id==="mancinikci"}):this.olaylar.push({tur:"vurus",no:e.no,uid:t.uid}),n>0)for(let a of this.binalar)!a.yikildi&&!a.tuzak&&Math.hypot(a.cx-t.cx,a.cz-t.cz)<=n+a.boyut/2&&this.binaHasar(a,r);else this.binaHasar(t,r);if(e.id==="derin_dev"&&(e.dalga-=s.vurusSn,e.dalga<=0)){e.dalga=10,this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:3,renk:"#3fb6ff"});for(let a of this.binalar)!a.yikildi&&!a.tuzak&&rr(e.x,e.z,a)<=3&&this.binaHasar(a,r*2)}}sifaciAdim(e){let t=null,n=1/0;for(let r of this.askerler)if(!r.olu&&!r.ucar&&r!==e){let a=Math.hypot(r.x-e.x,r.z-e.z)+(r.can<r.maxCan?0:6);a<n&&(n=a,t=r)}if(!t)return;let s=Math.hypot(t.x-e.x,t.z-e.z);if(s>2){let r=e.hiz*ii;e.x+=(t.x-e.x)/s*r,e.z+=(t.z-e.z)/s*r,e.yon=Math.atan2(t.x-e.x,t.z-e.z)}if(e.bekleme<=0){e.bekleme=1;let r=35*1.08**(e.sv-1);for(let a of this.askerler)!a.olu&&!a.ucar&&Math.hypot(a.x-e.x,a.z-e.z)<=2.5&&(a.can=Math.min(a.maxCan,a.can+r));this.olaylar.push({tur:"sifa",x:e.x,z:e.z})}}askerHasar(e,t){e.olu||(e.id==="muhafiz"&&this.t-e.dogum<3&&(t*=.7),e.can-=t,e.can<=0&&this.askerOl(e))}askerOl(e){if(!e.olu&&(e.olu=!0,e.can=0,this.olaylar.push({tur:"olum",no:e.no}),e.id==="volt_golem")){this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:4,renk:"#6fe8ff"});for(let t of this.binalar)t.sav&&!t.yikildi&&rr(e.x,e.z,t)<=4&&(t.sersem=4)}}binaHasar(e,t){if(e.yikildi)return;let n=e.can;e.can=Math.max(0,e.can-t);let s=(n-e.can)/e.maxCan;for(let r of["altin","elektrik","petrol"]){if(!e.yagma[r])continue;let a=e.can<=0?e.yagma[r]-e.alinan[r]:Math.floor(e.yagma[r]*s);e.alinan[r]=Math.min(e.yagma[r],e.alinan[r]+a)}if(e.can<=0){e.yikildi=!0,this.olaylar.push({tur:"yikildi",uid:e.uid});let r=this.binalar.indexOf(e);for(let a=0;a<e.boyut;a++)for(let o=0;o<e.boyut;o++){let l=(e.z+o)*ue+e.x+a;this.izgara[l]===r&&(this.izgara[l]=-1)}this.yolSurum++}}uygunMu(e,t){if(t.olu)return!1;let n=e.sav;if(n.hedef==="yer"&&t.ucar||n.hedef==="hava"&&!t.ucar)return!1;let s=Math.hypot(t.x-e.cx,t.z-e.cz)-e.boyut/2+.5;return s<=n.menzil&&s>=n.minMenzil}savunmaAdim(e){if(e.sersem>0){e.sersem-=ii;return}e.bekleme>0&&(e.bekleme-=ii);let t=e.hedef!==null?this.askerler.find(s=>s.no===e.hedef)??null:null;if(!t||!this.uygunMu(e,t)){t=null;let s=1/0;for(let r of this.askerler)if(this.uygunMu(e,r)){let a=Math.hypot(r.x-e.cx,r.z-e.cz);a<s&&(s=a,t=r)}e.hedef=t?t.no:null}if(!t||e.bekleme>0)return;let n=e.sav;switch(e.bekleme=n.vurusSn,e.id){case"havan":case"dev_mancinik":{let r=.8+Math.hypot(t.x-e.cx,t.z-e.cz)*.08;this.gecikme.push({kalan:r,x:t.x,z:t.z,r:n.alan,hasar:n.hasar,hedef:n.hedef,renk:e.id==="havan"?"#ff9a3c":"#ff5a2a"}),this.olaylar.push({tur:"atis",kaynak:e.uid,hx:t.x,hz:t.z,renk:"#333",sure:r,yay:!0});break}case"simsek_kulesi":{let s=[t],r=t;for(;s.length<4;){let a=null,o=2.5;for(let l of this.askerler)if(!l.olu&&!s.includes(l)){let c=Math.hypot(l.x-r.x,l.z-r.z);c<o&&(o=c,a=l)}if(!a)break;s.push(a),r=a}s.forEach((a,o)=>this.askerHasar(a,n.hasar*.7**o)),this.olaylar.push({tur:"zincir",noktalar:[[e.cx,e.cz],...s.map(a=>[a.x,a.z])]});break}case"alev_kulesi":{for(let s of this.askerler)!s.olu&&!s.ucar&&Math.hypot(s.x-t.x,s.z-t.z)<=n.alan&&this.askerHasar(s,n.hasar);this.olaylar.push({tur:"alev",kaynak:e.uid,hx:t.x,hz:t.z});break}default:{this.olaylar.push({tur:"atis",kaynak:e.uid,hx:t.x,hz:t.z,renk:e.id==="hava_savar"?"#ff4040":e.id==="agir_top"?"#222":"#ffd36a",sure:.18});let s=t.no;this.gecikme.push({kalan:.18,x:t.x,z:t.z,r:0,hasar:n.hasar,hedef:n.hedef,renk:"yok",tek:s})}}}alanHasar(e,t,n,s,r,a){if(a!==void 0){let o=this.askerler.find(l=>l.no===a);o&&this.askerHasar(o,s);return}for(let o of this.askerler)o.olu||r==="yer"&&o.ucar||r==="hava"&&!o.ucar||Math.hypot(o.x-e,o.z-t)<=n&&this.askerHasar(o,s)}tuzakAdim(e){let t=Ur(e.id,e.sv);if(e.tetik>=0){if(e.tetik-=ii,e.tetik>0)return;if(e.yikildi=!0,e.acik=!0,this.olaylar.push({tur:"tuzak",uid:e.uid}),e.id==="yay_tuzagi"){let n=0;for(let s of this.askerler)!s.olu&&!s.ucar&&Math.hypot(s.x-e.cx,s.z-e.cz)<=1&&n+ut[s.id].kapasite<=10&&(n+=ut[s.id].kapasite,this.askerOl(s))}else if(e.id==="elektrik_agi"){for(let n of this.askerler)!n.olu&&Math.hypot(n.x-e.cx,n.z-e.cz)<=t.alan&&(n.yavas=8);this.olaylar.push({tur:"patlama",x:e.cx,z:e.cz,r:t.alan,renk:"#6fe8ff"})}else this.alanHasar(e.cx,e.cz,t.alan,t.hasar,t.hedef),this.olaylar.push({tur:"patlama",x:e.cx,z:e.cz,r:t.alan,renk:e.id==="hava_mayini"?"#ff6ad5":"#ffb040"});return}for(let n of this.askerler)if(!(n.olu||t.hedef==="yer"&&n.ucar||t.hedef==="hava"&&!n.ucar)&&Math.hypot(n.x-e.cx,n.z-e.cz)<=t.menzil){e.tetik=e.id==="mayin"?.5:.1;return}}yolBul(e,t){e.yolSurum=this.yolSurum;let n=Math.min(ue-1,Math.max(0,Math.floor(e.z)))*ue+Math.min(ue-1,Math.max(0,Math.floor(e.x))),s=this.binalar.indexOf(t),r=_=>rr(_%ue+.5,Math.floor(_/ue)+.5,t)<=Math.max(e.menzil,.5)&&(this.izgara[_]<0||this.izgara[_]===s||this.binalar[this.izgara[_]].yikildi),a=new Float32Array(ue*ue).fill(1/0),o=new Int32Array(ue*ue).fill(-1),l=new Uint8Array(ue*ue),c=[n];a[n]=0;let u=_=>Math.max(0,rr(_%ue+.5,Math.floor(_/ue)+.5,t)-e.menzil),h=new Float32Array(ue*ue).fill(1/0);h[n]=u(n);let d=-1,f=0;for(;c.length&&f++<4e3;){let _=0;for(let E=1;E<c.length;E++)h[c[E]]<h[c[_]]&&(_=E);let p=c.splice(_,1)[0];if(l[p])continue;if(l[p]=1,r(p)){d=p;break}let m=p%ue,x=Math.floor(p/ue);for(let[E,v,T]of D1){let A=m+E,y=x+v;if(A<0||y<0||A>=ue||y>=ue)continue;let b=y*ue+A;if(l[b])continue;let C=this.izgara[b],R=T;if(C>=0&&C!==s&&!this.binalar[C].yikildi){let F=this.binalar[C];if(R+=F.tur==="duvar"?6+F.can/400:25,E&&v)continue}let P=a[p]+R;P<a[b]&&(a[b]=P,o[b]=p,h[b]=P+u(b),c.push(b))}}if(d<0)return[];let g=[];for(let _=d;_!==n&&_>=0;_=o[_])g.push(_);return g.reverse()}},D1=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],U1=new Set(["gozcu_kulesi","agir_top","havan","hava_savar","simsek_kulesi","alev_kulesi","dev_mancinik","mayin","yay_tuzagi","hava_mayini","elektrik_agi"]);function rr(i,e,t){let n=Math.max(t.x-i,0,i-(t.x+t.boyut)),s=Math.max(t.z-e,0,e-(t.z+t.boyut));return Math.hypot(n,s)}var O1=ue,F1=2,xy=["havan","alev_kulesi","dev_mancinik","simsek_kulesi","hava_savar"],vy=["gozcu_kulesi","agir_top"];function nh(i){let e=O1,t=i.rng,n=e/2,s=F1,r=new Uint8Array(e*e),a=[],o=(L,z,Q)=>{if(L<s||z<s||L+Q>e-s||z+Q>e-s)return!1;for(let re=0;re<Q;re++)for(let W=0;W<Q;W++)if(r[(z+W)*e+L+re])return!1;return!0},l=(L,z,Q,re=1)=>{let W=Ge[L].boyut;for(let J=0;J<W;J++)for(let ge=0;ge<W;ge++)r[(Q+ge)*e+z+J]=re;a.push({id:L,x:z,z:Q,sv:i.seviye(L)})},c=L=>Ge[L]?i.adet(L):0,u=["ev",...xy,...Pi.filter(L=>L.tur==="depo").map(L=>L.id),"belediye_merkezi",...vy],h=0;for(let L of u)h+=c(L)*(Ge[L].boyut+.6)**2;for(let L of Pi.filter(z=>z.tur==="tuzak"))h+=c(L.id)*L.boyut*L.boyut;let d=0;for(let L of Pi)(L.tur==="kaynak"||L.tur==="asker"||L.id==="etkinlik_cadiri"||L.tur==="kesif")&&(d+=c(L.id)*(L.boyut+.6)**2);let f=(e-2*s)**2,g=Math.max(10,Math.ceil(Math.sqrt(h*1.12))+2);g=Math.min(g,Math.floor(Math.sqrt(Math.max(100,f-d*1.6))),e-2*s-6),g%2&&g--;let _=(e-g)/2,p=_+g-1,m=c("duvar"),x=new Set,E=(L,z,Q,re)=>{let W=[];for(let J=L;J<=Q;J++)W.push(z*e+J);for(let J=z+1;J<=re;J++)W.push(J*e+Q);for(let J=Q-1;J>=L;J--)W.push(re*e+J);for(let J=re-1;J>z;J--)W.push(J*e+L);return W},v=(L,z=!1)=>{let Q=L.filter(re=>!x.has(re));if(!Q.length)return!0;if(Q.length>m&&!z)return!1;for(let re of Q){if(m<=0)break;x.add(re),m--}return!0},T=L=>{let z=Math.floor((e-L)/2);return[z,z,z+L-1,z+L-1]};if(m>0){let L=E(_,_,p,p);if(m>=L.length){v(L);let z=Math.max(8,Math.round(g*.42)&-2),[Q,,re]=T(z),W=E(Q,Q,re,re);if(g-z>=6&&v(W)){let J=[[],[],[],[]],ge=n-1-Math.floor(t()*3),Ee=n+Math.floor(t()*3)-1;for(let Me=_+1;Me<Q;Me++)J[0].push(Me*e+ge);for(let Me=re+1;Me<p;Me++)J[1].push(Me*e+Ee);for(let Me=_+1;Me<Q;Me++)J[2].push(Ee*e+Me);for(let Me=re+1;Me<p;Me++)J[3].push(ge*e+Me);for(let Me of J)v(Me);let oe=Math.round((g+z)/2)&-2;if(g-oe>=4&&oe-z>=4){let[Me,,pt]=T(oe);v(E(Me,Me,pt,pt))}if(m>0)for(let[Me,pt]of[[_,_],[p,_],[_,p],[p,p]]){let Oe=[],mt=Me===_?1:-1,bt=pt===_?1:-1;for(let Je=1;Je<(g-z)/2-1;Je++)Oe.push((pt+bt*Je)*e+Me+mt*Math.ceil((g-z)/4));v(Oe)}}}else{let z=Math.max(7,Math.min(g,Math.floor(m/4)+1)),[Q,,re]=T(z);v(E(Q,Q,re,re),!0)}}if(m>0&&x.has(_*e+_)&&_>=2){let L=E(_-1,_-1,p+1,p+1).map(z=>{let Q=z%e,re=Math.floor(z/e);return{k:z,d:Math.min(Math.abs(Q-(_-1)),Math.abs(Q-(p+1)))+Math.min(Math.abs(re-(_-1)),Math.abs(re-(p+1)))}}).sort((z,Q)=>z.d-Q.d);for(let{k:z}of L){if(m<=0)break;x.has(z)||(x.add(z),m--)}}for(let L of x)r[L]=2;let A=(L,z=_+1,Q=p-1)=>{let re=Ge[L].boyut,W=1/0,J=-1,ge=-1;for(let Ee=z;Ee<=Q-re+1;Ee++)for(let oe=z;oe<=Q-re+1;oe++){if(!o(Ee,oe,re))continue;let Me=Math.hypot(Ee+re/2-n,oe+re/2-n)+t()*1.4;Me<W&&(W=Me,J=Ee,ge=oe)}return J<0?!1:(l(L,J,ge),!0)};l("ev",n-2,n-2);let y=L=>L.flatMap(z=>Array.from({length:c(z)},()=>z)),b=y(xy).sort(()=>t()-.5),C=y(Pi.filter(L=>L.tur==="depo").map(L=>L.id)).sort(()=>t()-.5),R=[];for(;b.length||C.length;)b.length&&R.push(b.shift()),C.length&&R.push(C.shift());let P=y(vy).sort(()=>t()-.5),F=[];for(let L of[...R,...y(["belediye_merkezi"]),...P])A(L)||F.push(L);for(let L of Pi.filter(z=>z.tur==="tuzak"))for(let z=0;z<c(L.id);z++)for(let Q=0;Q<200;Q++){let re=_+1+Math.floor(t()*(g-2-L.boyut+1)),W=_+1+Math.floor(t()*(g-2-L.boyut+1));if(o(re,W,L.boyut)){l(L.id,re,W);break}Q===199&&A(L.id,s,e-1-s)}let U=[...F,...y(Pi.filter(L=>L.tur==="kaynak"||L.tur==="asker"||L.id==="etkinlik_cadiri"||L.tur==="kesif").map(L=>L.id))];U.sort((L,z)=>Ge[z].boyut-Ge[L].boyut||t()-.5);let k=t()*Math.PI*2,H=[...U.keys()].sort(()=>t()-.5),$=(L,z,Q)=>Math.max(_-(L+Q),L-p,_-(z+Q),z-p,0),B=(L,z,Q)=>{let re=Ge[L].boyut,W=1/0,J=-1,ge=-1;for(let Ee=s;Ee<=e-s-re;Ee++)for(let oe=s;oe<=e-s-re;oe++){if(Ee+re>_-Q&&Ee<p+1+Q&&oe+re>_-Q&&oe<p+1+Q||!o(Ee,oe,re))continue;let Me=$(Ee,oe,re)*1.2+t()*.8;if(z!==null){let pt=Math.atan2(oe+re/2-n,Ee+re/2-n)-z;pt=Math.abs(Math.atan2(Math.sin(pt),Math.cos(pt))),Me+=pt*5}Me<W&&(W=Me,J=Ee,ge=oe)}return J<0?!1:(l(L,J,ge),!0)};U.forEach((L,z)=>{B(L,k+H[z]/U.length*Math.PI*2,1)||B(L,null,0)||A(L,s,e-1-s)});for(let L of["isci_kulubesi","cesme","deniz_feneri"])for(let z=0;z<c(L);z++)B(L,t()*Math.PI*2,2)||B(L,null,0);let ie=c("cit");if(ie>0){let L=E(s,s,e-1-s,e-1-s),z=Math.floor(t()*L.length);for(let Q=0;Q<L.length&&ie>0;Q++){let re=L[(z+Q)%L.length],W=re%e,J=Math.floor(re/e);!r[re]&&W>=1&&J>=1&&(l("cit",W,J),ie--)}}for(let L=0;L<c("palmiye");L++)for(let z=0;z<60;z++){let Q=s+Math.floor(t()*(e-2*s)),re=s+Math.floor(t()*(e-2*s));if($(Q,re,1)>=3&&o(Q,re,1)){l("palmiye",Q,re);break}}let q=["engel_agac","engel_agac","engel_cam","engel_kaya","engel_cali","engel_kutuk","engel_buyuk_kaya"].filter(L=>Ge[L]);for(let L=0;L<(i.engel??0)&&q.length;L++){let z=q[Math.floor(t()*q.length)],Q=Ge[z].boyut;for(let re=0;re<60;re++){let W=s+Math.floor(t()*(e-2*s-Q)),J=s+Math.floor(t()*(e-2*s-Q));if($(W,J,Q)>=3&&o(W,J,Q)){l(z,W,J);break}}}for(let L of x)r[L]=1,a.push({id:"duvar",x:L%e,z:Math.floor(L/e),sv:i.seviye("duvar")});return a}function by(i){let e=0,t=20261212,s=nh({rng:()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296),adet:h=>Ge[h].engel?0:Ge[h].sayi[Wn-1]??0,seviye:h=>h==="ev"?Wn:Ge[h].maxSeviye}).map(h=>{let d={uid:++e,...h};return Ge[h.id].tur==="kaynak"&&(d.uretimSon=i),d}),r=s.filter(h=>h.id==="ordu_kampi").reduce((h,d)=>h+Fu(d.sv),0),a={},o=r,l=[...Xn];for(;o>0;){let h=!1;for(let d of l)d.kapasite<=o&&(a[d.id]=(a[d.id]??0)+1,o-=d.kapasite,h=!0);if(!h)break}let c={};for(let h of Xn)c[h.id]=Uu;let u=999999999;return{surum:4,ev:Wn,sonUid:e,kaynak:{altin:u,elektrik:u,petrol:u},yapilar:s,ordu:a,kuyruk:[],askerSv:c,kupa:0,savaslar:0,kristal:u,test:!0,engelSon:i,sonGorulme:i,kalkan:0}}var My=44,z1=30,yl=new ze,pp=[],mp="";function Ey(i){i.add(yl)}function Ty(i){yl.visible=i}function Sy(i){i.hx=i.x0+Math.random()*(i.x1-i.x0),i.hz=i.z0+Math.random()*(i.z1-i.z0)}function Ay(i,e,t,n){let s=JSON.stringify(i)+"|"+e.map(r=>`${r.x},${r.z}`).join(";");if(s!==mp&&(mp=s,yl.clear(),pp=[],e.length)){let r=[];for(let[l,c]of Object.entries(i).sort((u,h)=>(ut[h[0]]?.kapasite??0)-(ut[u[0]]?.kapasite??0)))for(let u=0;u<c;u++)r.push(l);let a=Ge.ordu_kampi.boyut,o=e.map(()=>0);r.forEach((l,c)=>{let u=c%e.length;if(o[u]>=z1||!ut[l])return;o[u]++;let h=hl(l),d=e[u],f={g:h.grup,kol:h.kol,x:0,z:0,hx:0,hz:0,bekle:Math.random()*3,hiz:.35+ut[l].hiz*.12,faz:Math.random()*6,x0:d.x+.5,z0:d.z+.5,x1:d.x+a-.5,z1:d.z+a-.5};f.x=f.x0+Math.random()*(f.x1-f.x0),f.z=f.z0+Math.random()*(f.z1-f.z0),Sy(f),ut[l].ucar&&(f.g.position.y=.9),f.g.scale.multiplyScalar(.8),yl.add(f.g),pp.push(f)})}if(yl.visible)for(let r of pp){let a=r.hx-r.x,o=r.hz-r.z,l=Math.hypot(a,o);if(r.bekle>0)r.bekle-=t,r.kol&&(r.kol.rotation.x*=.85),r.g.rotation.y+=Math.sin(n*.8+r.faz)*.004,r.bekle<=0&&Sy(r);else if(l<.05)r.bekle=1+Math.random()*4;else{let c=Math.min(l,r.hiz*t);r.x+=a/l*c,r.z+=o/l*c;let h=Math.atan2(a,o)-r.g.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),r.g.rotation.y+=h*Math.min(1,t*8),r.kol&&(r.kol.rotation.x=Math.sin(n*8+r.faz)*.6)}r.g.position.x=r.x-My/2,r.g.position.z=r.z-My/2,r.g.position.y<.5&&(r.g.position.y=Math.abs(Math.sin(n*8+r.faz))*(r.bekle>0?0:.04))}}function wy(){mp=""}var B1=72*36e5,gp=6*36e5;function H1(i){return i>=90?16:i>=40?12:0}function ky(i){let e=i*2654435761+977>>>0||1,t=()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296);return t(),t(),t}var Ry=["DemirKral","GeceKurdu","F\u0131rt\u0131naBey","K\u0131z\u0131lKartal","\xC7elikYumruk","DalgaK\u0131ran","Y\u0131ld\u0131zAvc\u0131","KayaBa\u015F\u0131","\u015Eim\u015FekHan","G\xF6lgeUstas\u0131","Alt\u0131nPen\xE7e","VolkanEr","MaviTayfun","KurtReis"];function G1(i){return i.yapilar.filter(e=>e.sv>0&&!e.id.startsWith("engel_")).map(e=>({uid:e.uid,id:e.id,x:e.x,z:e.z,sv:e.sv}))}function V1(i,e,t){let n=ky(e),s=Math.max(1,Math.min(20,i.ev+(i.ev<=2?0:n()<.3?1:n()<.5?-1:0))),r=Ry[Math.floor(n()*Ry.length)]+(10+Math.floor(n()*89)),a=Math.max(0,i.kupa+Math.round((n()-.5)*160)),o=Xn.filter(T=>T.acilis<=s&&!T.ucar||T.acilis<=s&&n()<.4),l=s<=2?12+6*s:20+12*(s-1),c={},u=Math.max(1,Math.min(15,Math.round(s*.7))),h=0;for(;l>0&&h++<200;){let T=o[Math.floor(n()*Math.min(o.length,3+Math.floor(s/2)))]??o[0];if(T.kapasite>l){if(T.kapasite===1)break;continue}c[T.id]=(c[T.id]??0)+1,l-=T.kapasite}let d=G1(i),f={...i.kaynak},g=new Va(d,f),_=()=>{for(let T=0;T<60;T++){let A=n(),y=Math.floor(n()*4),b=1+A*(ue-2),[C,R]=y===0?[b,1]:y===1?[b,ue-2]:y===2?[1,b]:[ue-2,b];if(g.birakilabilir(C,R))return[C,R]}return[1,1]},p=Array.from({length:1+Math.floor(n()*3)},_),m=[],x=0;for(let[T,A]of Object.entries(c).sort((y,b)=>Xn.findIndex(C=>C.id===y[0])-Xn.findIndex(C=>C.id===b[0]))){for(let y=0;y<A;y++){let[b,C]=p[(y+m.length)%p.length];m.push({id:T,tik:x,x:b+(n()-.5)*1.5,z:C+(n()-.5)*1.5}),x+=2+Math.floor(n()*3)}x+=15}let E=0;for(;!g.bitti;){for(;E<m.length&&m[E].tik<=g.tik;){let T=m[E++];g.birak(T.id,u,Math.max(.2,Math.min(ue-.2,T.x)),Math.max(.2,Math.min(ue-.2,T.z)))}if(g.adim(),E>=m.length&&g.hepsiOlduMu())break}let v=Hu(a,i.kupa,g.yildiz);return{ad:r,ev:s,kupa:a,yapilar:d,kaynak:f,birakmalar:g.birakmalar,yildiz:g.yildiz,yuzde:g.yuzde,yagma:{...g.yagma},zaman:t,kupaFark:v.savunan,ordu:c}}function yp(i,e){if(i.savunmalar??(i.savunmalar=[]),i.sonGorulme===void 0)return i.sonGorulme=e,i.kalkan??(i.kalkan=e+B1),[];let t=[],n=i.sonGorulme;for(;e-n>=gp&&t.length<3;){if(n+=gp,(i.kalkan??0)>n)continue;let s=ky(Math.floor(n/1e3));if(s()>.6)continue;let r=V1(i,Math.floor(n/1e3)^i.sonUid,n+Math.floor(s()*gp*.5));for(let o of["altin","elektrik","petrol"])r.yagma[o]=Math.min(r.yagma[o],i.kaynak[o]),i.kaynak[o]-=r.yagma[o];i.kupa=Math.max(0,i.kupa+r.kupaFark);let a=H1(r.yuzde);a&&(i.kalkan=r.zaman+a*36e5),t.push(r)}return i.savunmalar=[...t.reverse(),...i.savunmalar].slice(0,10),i.sonGorulme=e,t}function _l(i){i.ordu??(i.ordu={muhafiz:8,sapanci:6}),i.kuyruk??(i.kuyruk=[]),i.askerSv??(i.askerSv={}),i.kupa??(i.kupa=0),i.savaslar??(i.savaslar=0)}var sh=(i,e)=>i.yapilar.filter(t=>t.id===e&&t.sv>0);function ih(i){return sh(i,"ordu_kampi").reduce((e,t)=>e+Fu(t.sv),0)}var xl=(i,e)=>i.askerSv[e]??1;function rh(i,e=!0){let t=0;for(let[n,s]of Object.entries(i.ordu))t+=(ut[n]?.kapasite??0)*s;if(e)for(let n of i.kuyruk)t+=ut[n.id]?.kapasite??0;return t}function vl(i,e){if(e.acilis>i.ev)return`Ev ${e.acilis}'te a\xE7\u0131l\u0131r`;let t=sh(i,e.fabrika);if(!t.length)return`${Ge[e.fabrika].ad} gerekli`;if(e.fabrika==="elektro_fabrika"){let n=Xn.filter(r=>r.fabrika==="elektro_fabrika").indexOf(e)+1;if(Math.max(...t.map(r=>r.sv))<n)return`${Ge[e.fabrika].ad} seviye ${n} gerekli`}return null}function ah(i,e){return Pg(ut[e],xl(i,e))}function Cy(i,e,t){let n=ut[e];if(!n)return"Bilinmeyen asker.";let s=vl(i,n);if(s)return s;if(rh(i)+n.kapasite>ih(i))return ih(i)?"Ordu kamplar\u0131 dolu.":"\xD6nce bir Ordu Kamp\u0131 kur.";let r=ah(i,e);for(let u of["altin","elektrik","petrol"])if(i.kaynak[u]<r[u])return`Yeterli ${Ki[u]} yok.`;for(let u of["altin","elektrik","petrol"])i.kaynak[u]-=r[u];let a=i.kuyruk.length?i.kuyruk[i.kuyruk.length-1].bitis:t,l=sh(i,n.fabrika).reduce((u,h)=>u+1+.05*(h.sv-1),0)||1,c=Math.max(1,Math.round(n.egitimSure/l));return i.kuyruk.push({id:e,bitis:Math.max(a,t)+c*1e3,sure:c}),null}function Iy(i,e,t){let n=i.kuyruk.map(o=>o.id).lastIndexOf(e);if(n<0)return!1;let[s]=i.kuyruk.splice(n,1),r=ah(i,e);for(let o of["altin","elektrik","petrol"])i.kaynak[o]+=r[o];let a=n>0?i.kuyruk[n-1].bitis:t;for(let o=n;o<i.kuyruk.length;o++)i.kuyruk[o].bitis=Math.max(a,t)+i.kuyruk[o].sure*1e3,a=i.kuyruk[o].bitis;return!0}function Ly(i,e){let t=0;for(;i.kuyruk.length&&i.kuyruk[0].bitis<=e;){let n=i.kuyruk.shift();i.ordu[n.id]=(i.ordu[n.id]??0)+1,t++}if(i.kuyruk.length&&i.kuyruk[0].bitis-i.kuyruk[0].sure*1e3>e){let n=e;for(let s of i.kuyruk)s.bitis=n+s.sure*1e3,n=s.bitis}return t}function _p(i,e){return i.kuyruk.length?Math.max(0,Math.ceil((i.kuyruk[i.kuyruk.length-1].bitis-e)/1e3)):0}function Py(i,e,t){if(!i.kuyruk.length)return"E\u011Fitimde asker yok.";if((i.kristal??0)<t)return`Yeterli Kristal yok (${t} gerekli).`;i.kristal=(i.kristal??0)-t;for(let n of i.kuyruk)n.bitis=e;return null}function Ny(i,e,t){return i.arastirma?(i.kristal??0)<t?`Yeterli Kristal yok (${t} gerekli).`:(i.kristal=(i.kristal??0)-t,i.arastirma.bitis=e,null):"Ara\u015Ft\u0131rma yok."}var xp=(i,e)=>Ef(ut[e])[i.ev-1]||0;function vp(i){return sh(i,"arge_merkezi").length>0}function bp(i,e){let t=ut[e];if(!t)return"Bilinmeyen asker.";if(!vp(i))return"\xD6nce Ar-Ge Merkezi kur (Ev 3).";if(i.arastirma)return`Ar-Ge me\u015Fgul: ${ut[i.arastirma.id].ad} geli\u015Ftiriliyor.`;if(vl(i,t))return"\xD6nce bu askeri a\xE7.";let n=xl(i,e);return n>=xp(i,e)?n>=15?"En y\xFCksek seviyede.":`Seviye ${n+1} i\xE7in Ev'i y\xFCkselt.`:null}function Dy(i,e,t){let n=bp(i,e);if(n)return n;let s=xl(i,e)+1,r=rl(ut[e],s);for(let o of["altin","elektrik","petrol"])if(i.kaynak[o]<r[o])return`Yeterli ${Ki[o]} yok.`;for(let o of["altin","elektrik","petrol"])i.kaynak[o]-=r[o];let a=Ou(ut[e],s);return i.arastirma={id:e,hedef:s,bitis:t+a*1e3,sure:a},null}function Uy(i,e){let t=i.arastirma;return!t||t.bitis>e?null:(i.askerSv[t.id]=t.hedef,i.arastirma=null,t.id)}function W1(i){let e=i>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}var Oy=["Demir","Kartal","F\u0131rt\u0131na","K\u0131z\u0131l","Y\u0131ld\u0131z","G\xF6lge","Alt\u0131n","\u015Eim\u015Fek","Kaya","Dalga","Kurt","Volkan","Mavi","Gece","\xC7elik"],Fy=["Kale","K\xF6y\xFC","Obas\u0131","Yurdu","Liman\u0131","Vadisi","Tepesi","Oca\u011F\u0131","Burcu","Diyar\u0131"];function Mp(i,e,t){let n=W1(i),s=n(),r=Math.max(1,Math.min(20,e+(e<=2?s<.5?0:-1:s<.25?1:s<.6?0:-1))),a=`${Oy[Math.floor(n()*Oy.length)]} ${Fy[Math.floor(n()*Fy.length)]}`,o=m=>{if(m==="ev")return r;let x=Ge[m];if(x.tur==="dekor")return 1;let E=x.tavan[r-1]??1;return Math.max(1,E-Math.floor(n()*Math.min(3,E)))},l=2+Math.floor(n()*2),c=o("duvar"),h=nh({rng:n,engel:6+Math.floor(n()*7),adet:m=>m==="isci_kulubesi"?l:m==="palmiye"?3+Math.floor(n()*3):m==="cit"?r<=2?16:0:Ge[m].tur==="dekor"?0:Ge[m].sayi[r-1]??0,seviye:m=>m==="duvar"?c:o(m)}).map((m,x)=>({uid:x+1,...m})),d=tr(Math.max(1,r-1)),f=.5+n()*1.3,g=.5+n()*1.3,_={altin:Math.round(d*.9*f),elektrik:Math.round(d*.7*g),petrol:r>=6?Math.round(d*.03*(.5+n())):0},p=Math.max(0,t+Math.floor(n()*120)-50);return{tohum:i,ad:a,ev:r,kupa:p,yapilar:h,kaynak:_}}var ht=null,oh,Wa,ar,ch=localStorage.getItem("ada_ses_efekt")!=="0",uh=localStorage.getItem("ada_ses_muzik")!=="0",lh,zy=new Map;function Hy(){if(ht){ht.state==="suspended"&&ht.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;ht=new i,oh=ht.createGain(),oh.gain.value=.9,oh.connect(ht.destination);let e=ht.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=6,e.connect(oh),Wa=ht.createGain(),Wa.gain.value=ch?.8:0,Wa.connect(e),ar=ht.createGain(),ar.gain.value=uh?.22:0,ar.connect(e),lh=ht.createBuffer(1,ht.sampleRate*2,ht.sampleRate);let t=lh.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;Ep&&Xa(Ep)}addEventListener("pointerdown",Hy,!0);addEventListener("touchend",Hy,!0);function Tp(i,e,t,n,s){i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+s)}function it(i,e,t,n,s,r=0,a=Wa){let o=ht.currentTime+r,l=ht.createOscillator(),c=ht.createGain();l.type=i,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+n),Tp(c,o,.005,s,n),l.connect(c),c.connect(a),l.start(o),l.stop(o+n+.05)}function Dt(i,e,t,n,s,r=0,a=1){let o=ht.currentTime+r,l=ht.createBufferSource();l.buffer=lh,l.playbackRate.value=.8+Math.random()*.4;let c=ht.createBiquadFilter();c.type=i,c.Q.value=a,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(Math.max(30,t),o+n);let u=ht.createGain();Tp(u,o,.004,s,n),l.connect(c),c.connect(u),u.connect(Wa),l.start(o,Math.random()),l.stop(o+n+.05)}var X1={ok:()=>{Dt("bandpass",2600,900,.16,.5,0,3),it("triangle",900,300,.06,.15)},top:()=>{it("sine",150,38,.45,1),Dt("lowpass",1800,120,.4,.9),Dt("highpass",3e3,2e3,.05,.35)},havan:()=>{it("sine",110,45,.35,.8),Dt("lowpass",900,100,.3,.6),it("sine",1200,300,.7,.06,.05)},hava:()=>{for(let i=0;i<3;i++)it("square",700,180,.08,.14,i*.07),Dt("highpass",4e3,1500,.05,.2,i*.07)},simsek:()=>{it("sawtooth",1400,90,.28,.35),it("square",2200,400,.12,.12,.02),Dt("highpass",6e3,2500,.3,.45)},alev:()=>{Dt("bandpass",700,400,.4,.55,0,.7),Dt("lowpass",500,200,.4,.4)},mancinik:()=>{it("triangle",180,90,.15,.3),Dt("bandpass",500,1800,.35,.35,.05,2)},patlama:()=>{it("sine",90,30,.6,1),Dt("lowpass",2500,80,.7,1)},yay:()=>{it("triangle",200,900,.25,.45),it("sine",900,400,.2,.2,.12)},yikim:()=>{Dt("lowpass",900,60,1.1,.9),it("sine",70,28,.9,.7);for(let i=0;i<4;i++)Dt("bandpass",1500-i*250,400,.12,.35,.08+i*.13,2)},duvar:()=>{Dt("bandpass",1200,300,.25,.55,0,1.5),it("sine",160,60,.2,.4)},kilic:()=>{it("triangle",2400,1900,.12,.25),it("sine",3400,3e3,.09,.12),Dt("highpass",5e3,3e3,.04,.3)},sapan:()=>{Dt("bandpass",1500,3200,.12,.35,0,4)},hancer:()=>{it("triangle",3e3,2400,.06,.18),Dt("highpass",6e3,4e3,.03,.2)},yumruk:()=>{it("sine",120,45,.22,.9),Dt("lowpass",700,120,.18,.6)},buyu:()=>{it("sawtooth",300,1200,.18,.2),Dt("bandpass",1800,600,.3,.4,.05,1.2)},sifa:()=>{[880,1108,1318].forEach((i,e)=>it("sine",i,i,.35,.12,e*.06))},bomba:()=>{it("sine",1500,400,.5,.1)},vizz:()=>{it("sawtooth",260,240,.15,.1),it("square",120,110,.15,.06)},isirik:()=>{Dt("bandpass",900,300,.1,.5,0,2),it("square",220,90,.08,.15)},nefes:()=>{Dt("bandpass",900,350,.45,.6,0,.6),it("sawtooth",160,90,.4,.12)},vurus:()=>{it("sine",210,80,.1,.35),Dt("bandpass",900,500,.06,.3,0,2)},birak:()=>{it("sine",380,900,.09,.35)},olum:()=>{it("triangle",600,140,.3,.25),Dt("bandpass",1200,400,.2,.2)},adim:()=>{Dt("lowpass",400,150,.05,.12)},para:()=>{it("sine",1320,1320,.08,.25),it("sine",1760,1760,.14,.25,.07)},insa:()=>{for(let i=0;i<3;i++)it("square",520,300,.05,.12,i*.16),Dt("bandpass",2e3,900,.04,.3,i*.16,3)},tik:()=>{it("sine",900,700,.04,.12)},yildiz:()=>{it("sine",1568,1568,.35,.3),it("sine",2093,2093,.4,.2,.05)},zafer:()=>{[523,659,784,1046].forEach((i,e)=>{it("triangle",i,i,.3,.3,e*.13),it("sine",i*2,i*2,.25,.08,e*.13)})},yenilgi:()=>{[392,349,311,262].forEach((i,e)=>it("triangle",i,i*.98,.35,.28,e*.18))}},$1={adim:.22,kilic:.07,sapan:.06,hancer:.07,vurus:.08,ok:.08,hava:.15,alev:.12,olum:.08,birak:.04,nefes:.2,vizz:.2};function Ct(i){if(!ht||!ch||ht.state!=="running")return;let e=X1[i];if(!e)return;let t=ht.currentTime;if(!(t-(zy.get(i)??-9)<($1[i]??.05))){zy.set(i,t);try{e()}catch{}}}var Gy={gozcu_kulesi:"ok",agir_top:"top",havan:"havan",hava_savar:"hava",simsek_kulesi:"simsek",alev_kulesi:"alev",dev_mancinik:"mancinik"},Ap={muhafiz:"kilic",sapanci:"sapan",kosucu:"hancer",kazmaci:"kilic",demir_dev:"yumruk",kivilcim:"buyu",sifaci:"sifa",planorcu:"bomba",mekanik_ari:"vizz",volt_golem:"yumruk",mancinikci:"mancinik",kaya_kurdu:"isirik",firtina_kartali:"nefes",derin_dev:"yumruk"},Sp=null,Ep=null,By=null,Y1={bpm:92,notalar:[0,4,7,9,7,4,2,4,0,2,4,7,9,12,9,7],bas:[0,0,-5,-5,-3,-3,-5,-5],kok:261.6},q1={bpm:132,notalar:[0,3,5,7,5,3,0,-2,0,3,7,10,7,5,3,5],bas:[0,0,0,0,-4,-4,-2,-2],kok:220};function Xa(i){if(Ep=i,!ht||By===i)return;Sp&&clearInterval(Sp),By=i;let e=i==="koy"?Y1:q1,t=60/e.bpm/2,n=0,s=ht.currentTime+.1,r=a=>e.kok*2**(a/12);Sp=setInterval(()=>{if(!(!ht||!uh))for(;s<ht.currentTime+.3;){let a=s-ht.currentTime;if((n%2===0||i==="savas")&&it("triangle",r(e.notalar[n%16]),r(e.notalar[n%16]),t*.9,.22,a,ar),n%4===0&&it("sine",r(e.bas[n/4%8]-12),r(e.bas[n/4%8]-12),t*3.5,.35,a,ar),i==="savas"&&(n%4===0&&it("sine",120,40,.15,.6,a,ar),n%4===2)){let o=ht.currentTime+a,l=ht.createBufferSource();l.buffer=lh;let c=ht.createBiquadFilter();c.type="highpass",c.frequency.value=1800;let u=ht.createGain();Tp(u,o,.003,.25,.12),l.connect(c),c.connect(u),u.connect(ar),l.start(o,Math.random()),l.stop(o+.2)}s+=t,n++}},100)}function Vy(){return{efekt:ch,muzik:uh}}function Wy(i){ch=i,localStorage.setItem("ada_ses_efekt",i?"1":"0"),ht&&(Wa.gain.value=i?.8:0)}function Xy(i){uh=i,localStorage.setItem("ada_ses_muzik",i?"1":"0"),ht&&(ar.gain.value=i?.22:0)}var Ky="ada_strateji_tekrar",yt=i=>document.getElementById(i),ft,Za=!1,Vt=!1,Zy=null,et=null,$n=null,es=null,It="inceleme",or=0,bl=0,Dn=null,vi={},Ka={},Ml=[],$a=0,Ya=1,Is=new Map,lr=new Map,Qi=0,wp=0,Sl=[],El=null,fh=0,Gr=()=>Za;function Jy(i){ft=i,j1()}var K1=new Er({color:1710618,depthTest:!1,transparent:!0,opacity:.75});function jy(i,e,t){let n=new ze;n.position.y=t,n.visible=!1;let s=new va(K1);s.scale.set(i+.06,.12,1),s.renderOrder=10;let r=new va(new Er({color:e,depthTest:!1}));return r.center.set(0,.5),r.position.x=-i/2,r.scale.set(i,.08,1),r.renderOrder=11,n.add(s,r),{kap:n,on:r,set:a=>{n.visible=a<.999&&a>0,r.scale.x=i*Math.max(0,a),r.material.color.setHex(a>.5?e:a>.25?15909424:15218255)}}}function Qy(){let i=ft.D();if(!Object.values(i.ordu).some(t=>t>0)){ft.bildir("\xD6nce asker e\u011Fit: Elektro Fabrika'ya dokun \u2192 \u{1FA96} Asker E\u011Fit");return}let e=Bu(i.ev);if(i.kaynak.altin<e){ft.bildir(`Rakip aramak i\xE7in ${ft.sayiF(e)} Alt\u0131n gerekli`);return}i.kaynak.altin-=e,(i.kalkan??0)>Date.now()&&(i.kalkan=0,ft.bildir("\u{1F6E1}\uFE0F Sald\u0131rd\u0131\u011F\u0131n i\xE7in kalkan\u0131n kalkt\u0131")),ft.kaydet(),ft.arayuzGuncelle(),Vt=!1,Za=!0,vi={...i.ordu},Ka={},yt("saldiri").hidden=!1,document.body.classList.add("savasta"),kp(Mp((Date.now()^Math.random()*1e9)>>>0,i.ev,i.kupa))}function kp(i){Zy=i,Z1(),Xa("savas"),wp=0,et=new Va(i.yapilar,i.kaynak),globalThis.__sim=et,It="inceleme",or=Ug,bl=0,ft.evGrup.visible=!1,J1(i.yapilar),ft.odakla(ue/2,ue/2,25),yt("s-ad").textContent=`${i.ad} \xB7 Ev ${i.ev} \xB7 \u{1F3C6} ${i.kupa}`;let e=t=>t>=1e6?`\u2248 ${(t/1e6).toFixed(1)} milyon`:t>=1e3?`\u2248 ${Math.round(t/1e3)} bin`:`\u2248 ${Math.round(t/10)*10}`;yt("s-yagma").innerHTML=["altin","elektrik","petrol"].filter(t=>et.havuz[t]>0).map(t=>`<span class="m-${t}">${e(et.havuz[t])}</span>`).join(" "),yt("s-sonraki").innerHTML=`Sonraki \u25B6<small><span class="m-altin">${ft.sayiF(Bu(ft.D().ev))}</span></small>`,yt("s-sonraki").hidden=Vt,yt("s-bitir").textContent=Vt?"Tekrar\u0131 kapat":"Eve d\xF6n",ph(),mh()}function Z1(){$n&&ft.sahne.remove($n),es&&ft.sahne.remove(es),$n=new ze,es=new ze,ft.sahne.add($n,es),Is.clear(),lr.clear(),Sl.length=0}function J1(i){let e=new Set(i.filter(s=>s.id==="duvar").map(s=>`${s.x},${s.z}`));for(let s of et.binalar){let r=Ge[s.id],a=new ze;a.position.set(s.cx-ue/2,0,s.cz-ue/2);let o;s.id==="duvar"?o=ul(s.sv,e.has(`${s.x+1},${s.z}`),e.has(`${s.x},${s.z+1}`)):o=Ha(s.id,s.sv,r.boyut,r.tur),a.add(o.grup),a.visible=!s.tuzak;let l=jy(Math.min(1.6,r.boyut*.5),5233754,new Zt().setFromObject(o.grup).max.y+.35);s.tur!=="duvar"&&a.add(l.kap),$n.add(a);let c=o.grup.getObjectByName("tarete")??null;Is.set(s.uid,{grup:a,tarete:c,anim:o.anim,bar:l,sb:s,geri:0,nkol:c?.getObjectByName("kol")??null})}for(let s of i)if(Ge[s.id]?.tur==="dekor"){let r=Ge[s.id],a=Ha(s.id,1,r.boyut,r.tur);a.grup.position.set(s.x+r.boyut/2-ue/2,0,s.z+r.boyut/2-ue/2),$n.add(a.grup)}let t=[];for(let s=0;s<ue;s++)for(let r=0;r<ue;r++)if(!et.birakilabilir(s+.5,r+.5)){let a=s-ue/2,o=r-ue/2;t.push(a,0,o,a,0,o+1,a+1,0,o,a+1,0,o,a,0,o+1,a+1,0,o+1)}let n=new vt;n.setAttribute("position",new tt(t,3)),El=new Ae(n,new Yt({color:16722474,transparent:!0,opacity:0,depthWrite:!1})),El.position.y=.025,$n.add(El)}function j1(){yt("s-bitir").addEventListener("click",()=>{It==="savas"&&!Vt?i_():qy()}),yt("s-sonraki").addEventListener("click",()=>{if(It!=="inceleme"||Vt)return;let i=ft.D(),e=Bu(i.ev);if(i.kaynak.altin<e){ft.bildir(`Yeterli Alt\u0131n yok (${ft.sayiF(e)})`);return}i.kaynak.altin-=e,ft.kaydet(),ft.arayuzGuncelle(),kp(Mp((Date.now()^Math.random()*1e9)>>>0,i.ev,i.kupa))}),yt("s-sonuc-don").addEventListener("click",qy),yt("s-sonuc-izle").addEventListener("click",()=>{let i=gh();i.length&&Ip(i[0])}),yt("s-hiz").addEventListener("click",()=>{Ya=Ya===1?2:Ya===2?4:1,yt("s-hiz").textContent=`${Ya}\xD7`})}function ph(){let i=yt("s-askerler");if(i.innerHTML="",Vt){i.innerHTML='<div class="s-tekrar-yazi">\u25B6 Sava\u015F tekrar\u0131</div>';return}let e=Object.keys(vi).filter(t=>vi[t]>0||Ka[t]);(!Dn||!vi[Dn])&&(Dn=e.find(t=>vi[t]>0)??null);for(let t of e){let n=document.createElement("button");n.className="s-asker"+(t===Dn?" sec":"")+(vi[t]?"":" bos"),n.innerHTML=`<img src="ikon/asker_${t}.webp" alt=""><b>\xD7${vi[t]}</b><span>${ut[t].ad}</span>`,n.onclick=()=>{vi[t]&&(Dn=t,ph())},i.appendChild(n)}}function mh(){if(!et)return;let i=Math.max(0,Math.ceil(or));yt("s-sure").textContent=`${It==="inceleme"?"Sald\u0131r\u0131 ba\u015Fl\u0131yor":"Kalan"} ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,yt("s-yuzde").textContent=`%${et.yuzde}`,et.yildiz>wp&&(wp=et.yildiz,Ct("yildiz")),yt("s-yildiz").innerHTML=[0,1,2].map(t=>`<i class="${t<et.yildiz?"dolu":""}">\u2605</i>`).join("");let e=et.yagma;yt("s-kazanc").innerHTML=["altin","elektrik","petrol"].filter(t=>et.havuz[t]>0).map(t=>`<span class="m-${t}">${ft.sayiF(e[t])}</span>`).join(" "),yt("s-inceleme").hidden=It!=="inceleme",yt("s-sonraki").hidden=It!=="inceleme"||Vt,yt("s-bitir").textContent=Vt?"Tekrar\u0131 kapat":It==="savas"?"Sava\u015F\u0131 bitir":"Eve d\xF6n",yt("s-hiz").hidden=!Vt}function Cp(i,e){if(!et||Vt||It==="bitti"||!Dn||!vi[Dn])return;if(i<0||e<0||i>ue||e>ue){if(i<-6||e<-6||i>ue+6||e>ue+6)return;i=Math.max(.35,Math.min(ue-.35,i)),e=Math.max(.35,Math.min(ue-.35,e))}if(!et.birakilabilir(i,e)){fh=1.6,ft.bildir("Buraya asker b\u0131rak\u0131lamaz \u2014 k\u0131rm\u0131z\u0131 alan\u0131n d\u0131\u015F\u0131na b\u0131rak");return}let t=et.birak(Dn,ft.D().askerSv[Dn]??1,i,e);t&&(vi[Dn]--,Ka[Dn]=(Ka[Dn]??0)+1,It==="inceleme"&&(It="savas",or=Or-et.t),e_(t),ph(),vi[Dn]||(Dn=null,ph()))}function e_(i){let e=hl(i.id),t=new ze;t.add(e.grup);let n=jy(.5,5222655,i.ucar?2.4:.95);t.add(n.kap),t.position.set(i.x-ue/2,i.ucar?1.5:0,i.z-ue/2),$n.add(t),lr.set(i.no,{grup:t,govde:e.grup,kol:e.kol,anim:e.anim,bar:n,onceX:i.x,onceZ:i.z,ucar:i.ucar,id:i.id,vur:0,ac\u0131:0,can0:i.can}),Ct("birak"),xi(Rp(16777215,.2,.7),.35,(s,r)=>{r.scale.setScalar(.3+s*1.2),r.material.opacity=.6*(1-s)},i.x,i.z,.05)}function t_(i,e){if(!Za||!et)return;if(El&&(fh=Math.max(0,fh-e),El.material.opacity=(Dn&&It!=="bitti"&&!Vt?.14:0)+Math.min(.35,fh*.3)),It==="inceleme"&&(or-=e,or<=0&&!Vt&&(It="savas",or=Or)),It==="savas"||Vt&&It!=="bitti")for(bl+=Math.min(.5,e)*(Vt?Ya:1);bl>=ii&&It!=="bitti";){if(bl-=ii,Vt){for(;$a<Ml.length&&Ml[$a].tik<=et.tik;){let o=Ml[$a++],l=et.birak(o.id,o.sv,o.x,o.z);l&&e_(l)}It==="inceleme"&&$a>0&&(It="savas")}if(It!=="savas"&&!Vt)break;for(let o of et.askerler){let l=lr.get(o.no);l&&(l.onceX=o.x,l.onceZ=o.z)}for(let o of et.adim())tT(o);or=Or-et.t;let a=Vt?$a>=Ml.length:!Object.values(vi).some(o=>o>0);if(et.bitti||a&&et.hepsiOlduMu()){i_();break}}let t=Math.min(1,bl/ii),n=0;for(let a of et.askerler){let o=lr.get(a.no);if(!o)continue;let l=o.onceX+(a.x-o.onceX)*t,c=o.onceZ+(a.z-o.onceZ)*t,u=!a.saldiriyor&&Math.hypot(a.x-o.onceX,a.z-o.onceZ)>1e-4;u&&n++;let h=Math.sin(i*12+a.no);o.grup.position.set(l-ue/2,o.ucar?1.5+Math.sin(i*3+a.no)*.1:u?Math.abs(h)*.09:0,c-ue/2);let f=a.yon-o.grup.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f)),o.grup.rotation.y+=f*Math.min(1,e*12),o.vur=Math.max(0,o.vur-e*3.2),a.can<o.can0-.5&&(o.ac\u0131=1),o.can0=a.can,o.ac\u0131=Math.max(0,o.ac\u0131-e*5);let g=Math.sin(o.vur*Math.PI);o.govde.position.set(Math.sin(o.grup.rotation.y)*0,0,0),o.govde.position.z=g*.22,o.govde.rotation.x=(u?.12:0)+g*.25-o.ac\u0131*.2;let _=u?1-Math.abs(h)*.06:1+o.ac\u0131*.12;o.govde.scale.set(.8*(2-_),.8*_,.8*(2-_)),o.kol&&(o.kol.rotation.x=o.vur>0?-2.1*g:a.saldiriyor?-.5-Math.sin(i*4+a.no)*.25:u?h*.6:o.kol.rotation.x*.9);for(let p of o.anim)p(i);o.bar.set(a.can/a.maxCan)}n&&It==="savas"&&Ct("adim"),Qi=Math.max(0,Qi-e*2.5);let s=(Math.random()-.5)*Qi*.5,r=(Math.random()-.5)*Qi*.5;$n.position.set(s,0,r),es.position.set(s,0,r);for(let a of Is.values())if(!a.sb.yikildi){if(a.geri>0&&(a.geri=Math.max(0,a.geri-e*4),a.tarete&&a.tarete.scale.set(1+a.geri*.12,1-a.geri*.1,1+a.geri*.12),a.nkol&&(a.nkol.rotation.x=-2.2*Math.sin(a.geri*Math.PI))),a.bar.set(a.sb.can/a.sb.maxCan),a.tarete&&a.sb.hedef!==null){let o=et.askerler.find(l=>l.no===a.sb.hedef);if(o&&!o.olu){let c=Math.atan2(o.x-a.sb.cx,o.z-a.sb.cz)-a.tarete.rotation.y;c=Math.atan2(Math.sin(c),Math.cos(c)),a.tarete.rotation.y+=c*Math.min(1,e*8)}}else a.tarete&&It==="inceleme"&&(a.tarete.rotation.y=Math.sin(i*.35+a.sb.uid)*1.2);for(let o of a.anim)a.tarete||o(i)}for(let a=Sl.length-1;a>=0;a--){let o=Sl[a];o.yas+=e;let l=o.yas/o.omur;if(l>=1){es.remove(o.obje),Sl.splice(a,1);continue}o.guncelle(l)}mh()}var n_=new Qn(.1,8,6);function $y(i){let e=Is.get(i);return e?new D(e.sb.cx-ue/2,e.bar.kap.position.y-.4,e.sb.cz-ue/2):null}function xi(i,e,t,n,s,r=0){n!==void 0&&s!==void 0&&i.position.set(n-ue/2,r,s-ue/2),es.add(i);let a={obje:i,omur:e,yas:0,guncelle:o=>t(o,i)};Sl.push(a),t(0,i)}function Rp(i,e,t){let n=new Ae(new Js(e,t,24),new Yt({color:i,transparent:!0,depthWrite:!1,side:Bn}));return n.rotation.x=-Math.PI/2,n}var Q1=new Qn(.2,7,5),eT=new tn(.08,.08,.08),qa=(i,e=1)=>new Yt({color:i,transparent:!0,opacity:e,depthWrite:!1});function Hr(i,e,t,n=1,s=9276813,r=.8){let a=new Ae(Q1,qa(s,.55)),o=(Math.random()-.5)*.3,l=(Math.random()-.5)*.3;xi(a,r,(c,u)=>{u.position.set(i+o*c,e+c*.8*n,t+l*c),u.scale.setScalar(n*(.6+c*1.8)),u.material.opacity=.55*(1-c)}),a.position.set(i,e,t)}function hh(i,e,t,n=1,s=16773808,r=.12){xi(new Ae(n_,qa(s)),r,(a,o)=>{o.position.set(i,e,t),o.scale.setScalar(n*3*(1-a*.6)),o.material.opacity=1-a})}function dh(i,e,t,n,s,r=1){for(let a=0;a<n;a++){let o=new Ae(eT,qa(s)),l=Math.random()*Math.PI*2,c=(1+Math.random()*2)*r,u=(.6+Math.random())*r;xi(o,.45+Math.random()*.3,(h,d)=>{d.position.set(i+Math.cos(l)*u*h,e+c*h-4*h*h,t+Math.sin(l)*u*h),d.rotation.set(h*9,h*7,0),d.material.opacity=1-h})}}function tT(i){switch(i.tur){case"atis":{let e,t="";if(i.kaynak<0){let c=lr.get(-i.kaynak);e=c?c.grup.position.clone().add(new D(0,c.ucar?0:.5,0)):null,c&&(c.vur=1,Ct(Ap[c.id]??"sapan"))}else{let c=Is.get(i.kaynak);if(e=$y(i.kaynak),t=c?.sb.id??"",c&&(c.geri=1,Ct(Gy[t]??"ok"),c.tarete)){let u=new D;c.tarete.getWorldPosition(u),e=u.add(new D(0,t==="gozcu_kulesi"?.5:.25,0))}}if(!e)return;let n=new D(i.hx-ue/2,.35,i.hz-ue/2);(i.kaynak>0?et.askerler.find(c=>Math.abs(c.x-i.hx)<.01&&Math.abs(c.z-i.hz)<.01):void 0)?.ucar&&(n.y=1.6);let r=t==="agir_top"||t==="dev_mancinik"||t==="havan",a=new Ae(n_,lt(new Te(i.renk).getHex(),{isik:i.renk==="#222"||i.renk==="#333"?0:1.2}));a.scale.setScalar(t==="dev_mancinik"?3:i.yay?2:t==="agir_top"?1.9:t==="hava_savar"?.9:1.1);let o=i.yay?3+e.distanceTo(n)*.25:0,l=0;if(xi(a,i.sure,c=>{a.position.lerpVectors(e,n,c),a.position.y+=Math.sin(c*Math.PI)*o,c-l>.08&&(r||i.yay)&&(l=c,Hr(a.position.x+ue/2,a.position.y,a.position.z+ue/2,r?.6:.4,11579568,.45)),c>.98&&!a.userData.bitti&&(a.userData.bitti=!0,hh(n.x+ue/2,n.y,n.z+ue/2,r?1.4:.7,16765056),r&&dh(n.x+ue/2,n.y,n.z+ue/2,6,16756800))}),i.kaynak>0&&(hh(e.x+ue/2,e.y,e.z+ue/2,r?1.8:.9,16773808,r?.16:.1),r)){for(let c=0;c<3;c++)Hr(e.x+ue/2,e.y,e.z+ue/2,.9);Qi=Math.max(Qi,t==="havan"?.25:.35)}break}case"patlama":{let e=new Te(i.renk).getHex(),t=Math.max(.5,i.r);Ct("patlama"),Qi=Math.max(Qi,.4+t*.15),xi(Rp(e,.05,1),.5,(n,s)=>{s.scale.setScalar(t*(.3+n*1.2)),s.material.opacity=.9*(1-n)},i.x,i.z,.06),xi(new Ae(new Qn(.5,12,10),qa(16773296)),.18,(n,s)=>{s.scale.setScalar(t*(.6+n*.8)),s.material.opacity=1-n},i.x,i.z,.4),xi(new Ae(new Qn(.5,12,10),qa(e)),.45,(n,s)=>{s.scale.setScalar(t*(.5+n)),s.material.opacity=.8*(1-n)},i.x,i.z,.35);for(let n=0;n<5;n++)Hr(i.x+(Math.random()-.5)*t,.3,i.z+(Math.random()-.5)*t,1.2,5920080,1.1);dh(i.x,.3,i.z,10,16752688,1.3);break}case"zincir":{Ct("simsek");let e=i.noktalar.map(([t,n],s)=>new D(t-ue/2,s===0?2.6:.5,n-ue/2));for(let t=0;t<3;t++){let n=[];for(let r=0;r<e.length-1;r++)for(let a=0;a<=6;a++){let o=e[r].clone().lerp(e[r+1],a/6);a%6&&o.add(new D((Math.random()-.5)*.45,(Math.random()-.5)*.45,(Math.random()-.5)*.45)),n.push(o)}let s=new _s(new vt().setFromPoints(n),new ys({color:t?10482687:16777215,transparent:!0}));xi(s,.25,(r,a)=>{a.material.opacity=(1-r)*(Math.random()>.3?1:.2)})}for(let t of e)hh(t.x+ue/2,t.y,t.z+ue/2,1.2,12581119,.2),dh(t.x+ue/2,t.y,t.z+ue/2,4,10482687,.6);break}case"alev":{let e=$y(i.kaynak);if(!e)return;Ct("alev");let t=Is.get(i.kaynak);t&&(t.geri=.6);let n=new D(i.hx-ue/2,.3,i.hz-ue/2);for(let s=0;s<6;s++){let r=new Ae(new Qn(.22,8,6),qa(16756778,.9)),a=new D((Math.random()-.5)*.6,0,(Math.random()-.5)*.6),o=s*.04;xi(r,.42+o,l=>{let c=Math.max(0,(l*(.42+o)-o)/.42);r.visible=c>0,r.position.lerpVectors(e,n.clone().add(a),c),r.position.y+=Math.sin(c*Math.PI)*.3,r.scale.setScalar(.5+c*2.4),r.material.opacity=.9*(1-c),r.material.color.setHex(c<.3?16773248:c<.6?16752672:16726544)})}Hr(i.hx,.5,i.hz,.8,3814704,.9);break}case"vurus":{let e=Is.get(i.uid);if(!e)return;let t=et.askerler.find(r=>r.no===i.no);if(!t)return;let n=lr.get(i.no);n&&(n.vur=1),Ct(e.sb.tur==="duvar"?"duvar":Ap[t.id]??"vurus");let s=new D((t.x*2+e.sb.cx)/3,.45,(t.z*2+e.sb.cz)/3);hh(s.x,.5,s.z,.8),dh(s.x,.5,s.z,3,e.sb.tur==="duvar"?11575424:16769152,.5),e.grup.position.y=.05,e.grup.rotation.z=(Math.random()-.5)*.04,setTimeout(()=>{e.grup.position.y=0,e.grup.rotation.z=0},70);break}case"yikildi":{let e=Is.get(i.uid);if(!e)return;let t=Ge[e.sb.id],n=e.sb.tur==="duvar";Ct(n?"duvar":"yikim"),n||(Qi=Math.max(Qi,.3+t.boyut*.08)),e.grup.clear(),e.grup.add(ry(n?.9:t.boyut));let s=n?2:6+t.boyut*2;for(let r=0;r<s;r++)Hr(e.sb.cx+(Math.random()-.5)*t.boyut,.3,e.sb.cz+(Math.random()-.5)*t.boyut,n?.6:1+t.boyut*.2,10129280,1.2);for(let r=0;r<(n?3:10);r++){let a=new Ae(new tn(.15,.15,.15),new ki({color:[9071172,9276036,6971221][r%3]})),o=Math.random()*Math.PI*2,l=1.5+Math.random()*2,c=.5+Math.random()*t.boyut*.5;xi(a,.9,(u,h)=>{h.position.set(e.sb.cx-ue/2+Math.cos(o)*c*u,Math.max(.05,.5+l*u-5*u*u),e.sb.cz-ue/2+Math.sin(o)*c*u),h.rotation.set(u*10,u*6,0)})}break}case"olum":{let e=lr.get(i.no);if(!e)return;$n.remove(e.grup),lr.delete(i.no),Ct("olum");let t=e.grup.position;if(Hr(t.x+ue/2,t.y+.3,t.z+ue/2,.8,15658734,.6),!e.ucar){let n=new ze,s=new Ae(new tn(.22,.28,.07),lt(10132122));s.position.y=.14,n.add(s);let r=new Ae(new tn(.12,.03,.08),lt(6974058));r.position.y=.2,n.add(r),n.position.set(t.x,0,t.z),n.rotation.y=Math.random()-.5,$n.add(n)}break}case"tuzak":{let e=Is.get(i.uid);if(!e)return;Ct(e.sb.id==="yay_tuzagi"?"yay":e.sb.id==="elektrik_agi"?"simsek":"patlama"),e.grup.visible=!0,setTimeout(()=>{e.grup.visible=!1},700);break}case"sifa":{Ct("sifa"),xi(Rp(8388512,2.2,2.5),.6,(e,t)=>{t.scale.setScalar(.4+e*.6),t.material.opacity=.6*(1-e)},i.x,i.z,.05);for(let e=0;e<4;e++)Hr(i.x+(Math.random()-.5)*2,.2,i.z+(Math.random()-.5)*2,.4,8388512,.8);break}}}function i_(){if(!et||It==="bitti")return;if(It="bitti",et.bitti=!0,Vt){mh(),setTimeout(()=>{Vt&&Za&&Yy(null)},800);return}dispatchEvent(new CustomEvent("ada-savas",{detail:{yildiz:et.yildiz}}));let i=ft.D(),e=Zy,t=et.yagma,n={altin:0,elektrik:0,petrol:0};for(let l of["altin","elektrik","petrol"]){let c=Math.max(0,Br(i,l)-i.kaynak[l]);n[l]=Math.min(t[l],c),i.kaynak[l]+=n[l]}for(let[l,c]of Object.entries(Ka))i.ordu[l]=Math.max(0,(i.ordu[l]??0)-c);let s=Hu(i.kupa,e.kupa,et.yildiz),r=i.kupa;i.kupa=Math.max(0,i.kupa+s.saldiran);let a=i.kupa-r;i.savaslar++,i.yildizToplam=(i.yildizToplam??0)+et.yildiz,i.yagmaToplam=(i.yagmaToplam??0)+n.altin+n.elektrik+n.petrol*10,ft.kaydet(),ft.arayuzGuncelle();let o={ad:e.ad,ev:e.ev,yapilar:e.yapilar,kaynak:e.kaynak,birakmalar:et.birakmalar,yildiz:et.yildiz,yuzde:et.yuzde,yagma:n,zaman:Date.now(),kupa:a};try{localStorage.setItem(Ky,JSON.stringify([o,...gh()].slice(0,5)))}catch{}setTimeout(()=>Yy({...o,tam:t}),700)}function Yy(i){let e=et;yt("s-sonuc").hidden=!1,Ct(e.yildiz>0?"zafer":"yenilgi"),yt("s-sonuc-baslik").textContent=Vt?"Tekrar bitti":e.yildiz>0?"Zafer!":"Yenilgi",yt("s-sonuc-yildiz").innerHTML=[0,1,2].map(n=>`<i class="${n<e.yildiz?"dolu":""}" style="animation-delay:${.25*n}s">\u2605</i>`).join("");let t=i?i.yagma:e.yagma;yt("s-sonuc-bilgi").innerHTML=`Y\u0131k\u0131m <b>%${e.yuzde}</b>${e.evYikildi?" \xB7 Ev y\u0131k\u0131ld\u0131!":""}<br>Ya\u011Fma: ${["altin","elektrik","petrol"].map(n=>`<span class="m-${n}">${ft.sayiF(t[n])}</span>`).join(" ")}`+(i&&["altin","elektrik","petrol"].some(n=>i.tam[n]>i.yagma[n])?"<br><small>Depolar\u0131n dolu oldu\u011Fu i\xE7in bir k\u0131sm\u0131 al\u0131namad\u0131</small>":"")+(i?`<br>Kupa: <b>${i.kupa>=0?"+":""}${i.kupa}</b> \u{1F3C6} (toplam ${ft.D().kupa})`:"")+(i?`<br><small>Kullan\u0131lan askerler: ${Object.entries(Ka).map(([n,s])=>`${ut[n].ad} \xD7${s}`).join(", ")||"\u2014"}</small>`:""),yt("s-sonuc-izle").hidden=Vt}function qy(){Za=!1,Vt=!1,It="bitti",$n&&ft.sahne.remove($n),es&&ft.sahne.remove(es),$n=es=null,et=null,yt("saldiri").hidden=!0,yt("s-sonuc").hidden=!0,document.body.classList.remove("savasta"),ft.evGrup.visible=!0,ft.evDon(),Xa("koy")}function gh(){try{return JSON.parse(localStorage.getItem(Ky)||"[]")}catch{return[]}}function Ip(i){yt("s-sonuc").hidden=!0,Za=!0,Vt=!0,Ml=i.birakmalar,$a=0,Ya=1,yt("s-hiz").textContent="1\xD7",yt("saldiri").hidden=!1,document.body.classList.add("savasta"),kp({tohum:0,ad:`${i.ad} (tekrar)`,ev:i.ev,kupa:0,yapilar:i.yapilar,kaynak:i.kaynak}),It="savas",or=Or,mh()}var Ls,bi=i=>document.getElementById(i);function Ja(i,e){let t=bi(i);t.dataset.h!==e&&(t.dataset.h=e,t.innerHTML=e)}var Lp=(i,e)=>Math.max(0,Math.ceil((i-e)/1e3)),ja="egit";function s_(i){Ls=i,bi("ordu-kapat").addEventListener("click",()=>{bi("ordu").hidden=!0}),bi("ordu").addEventListener("click",e=>{let t=e.target.closest("button");if(!t||t.disabled)return;let n=Ls.D(),s=Date.now(),r=null,a="";if(t.dataset.s){ja=t.dataset.s,Tl();return}if(t.id==="kuyruk-bitir")r=Py(n,s,Zi(_p(n,s)));else if(t.id==="arge-bitir")r=n.arastirma?Ny(n,s,Zi(Math.max(1,Lp(n.arastirma.bitis,s)))):null;else if(t.dataset.iptal)if(Iy(n,t.dataset.iptal,s))a=`${ut[t.dataset.iptal].ad} iptal edildi, kaynak iade`;else return;else if(t.dataset.egit)r=Cy(n,t.dataset.egit,s);else if(t.dataset.arge)r=Dy(n,t.dataset.arge,s),r||(a=`\u{1F52C} ${ut[t.dataset.arge].ad} geli\u015Ftirmesi ba\u015Flad\u0131`);else return;r?Ls.bildir(r):(Ls.kaydet(),Ls.arayuzGuncelle(),a&&Ls.bildir(a)),Tl()})}function Pp(i="egit"){ja=i,bi("ordu").hidden=!1,Tl()}var r_=()=>!bi("ordu").hidden;function Tl(){let i=Ls.D(),e=Date.now();for(let s of document.querySelectorAll("#ordu-sekme button"))s.classList.toggle("aktif",s.dataset.s===ja);if(bi("ordu-egit-bolum").hidden=ja!=="egit",bi("ordu-arge-bolum").hidden=ja!=="arge",ja==="arge"){nT(i,e);return}let t=ih(i),n=rh(i);if(Ja("ordu-durum",t?`Ordu: <b>${rh(i,!1)}</b> haz\u0131r \xB7 kuyrukla <b>${n}/${t}</b>`:"<b>\xD6nce bir Ordu Kamp\u0131 kur</b> (\u0130n\u015Fa Et \u2192 Ordu) \u2014 askerler kampta bekler."),Ja("ordu-hazir",Object.entries(i.ordu).filter(([,s])=>s>0).map(([s,r])=>`<span class="o-cip"><img src="ikon/asker_${s}.webp" alt="">\xD7${r}</span>`).join("")||"<small>Haz\u0131r asker yok</small>"),Ja("ordu-kuyruk",i.kuyruk.length?i.kuyruk.map((s,r)=>`<button class="o-cip q" data-iptal="${s.id}"><img src="ikon/asker_${s.id}.webp" alt="">${r===0?'<em class="q-sure"></em>':""}<i>\u2715</i></button>`).join("")+' <button class="ana o-bitir" id="kuyruk-bitir">Hemen bitir <span class="ikon i-kristal"></span><b class="q-ucret"></b></button>':"<small>E\u011Fitim kuyru\u011Fu bo\u015F</small>"),i.kuyruk.length){let s=bi("ordu-kuyruk").querySelector(".q-sure");s&&(s.textContent=wn(Lp(i.kuyruk[0].bitis,e)));let r=bi("ordu-kuyruk").querySelector(".q-ucret");r&&(r.textContent=String(Zi(_p(i,e))))}Ja("ordu-liste",Xn.map(s=>{let r=vl(i,s),a=ah(i,s.id);return`<button class="o-kart ${r?"kilitli":""}" data-egit="${s.id}" data-id="${s.id}" ${r?"disabled":""}>
      <img src="ikon/asker_${s.id}.webp" alt=""><b>${s.ad}</b>
      <span class="o-alt">${r?"\u{1F512} "+r:`${Ls.malYazi(a)} \xB7 ${wn(s.egitimSure)}`}</span>
      <span class="o-yer">\u{1F464}${s.kapasite}</span></button>`}).join(""))}function nT(i,e){let t=i.arastirma;if(Ja("arge-durum",vp(i)?t?`\u{1F52C} <b>${ut[t.id].ad}</b> \u2192 seviye ${t.hedef} \xB7 kalan <b class="a-sure"></b> <button class="ana o-bitir" id="arge-bitir">Hemen bitir <span class="ikon i-kristal"></span><b class="a-ucret"></b></button>`:"Ar-Ge bo\u015Fta \u2014 geli\u015Ftirmek i\xE7in bir asker se\xE7. Seviye askerin can\u0131n\u0131 ve hasar\u0131n\u0131 art\u0131r\u0131r.":"<b>Ar-Ge Merkezi yok</b> \u2014 Ev 3'te a\xE7\u0131l\u0131r (\u0130n\u015Fa Et \u2192 Ordu)."),t){let n=Lp(t.bitis,e),s=bi("arge-durum").querySelector(".a-sure");s&&(s.textContent=wn(n));let r=bi("arge-durum").querySelector(".a-ucret");r&&(r.textContent=String(Zi(Math.max(1,n))))}Ja("arge-liste",Xn.map(n=>{let s=xl(i,n.id),r=xp(i,n.id),a=vl(i,n),o=bp(i,n.id),l=sl(n,s),c=sl(n,s+1),u=a?"\u{1F512} "+a:s>=r?s>=15?"En y\xFCksek":"Ev'i y\xFCkselt":`${Ls.malYazi(rl(n,s+1))} \xB7 ${wn(Ou(n,s+1))}<br><small>\u2764${l.can}\u2192${c.can} \u2694${l.hasar}\u2192${c.hasar}</small>`;return`<button class="o-kart ${o?"kilitli":""}" data-arge="${n.id}" data-id="${n.id}" ${o?"disabled":""}>
      <img src="ikon/asker_${n.id}.webp" alt=""><b>${n.ad}</b><span class="o-yer">Sv ${s}/${r||"-"}</span>
      <span class="o-alt">${u}</span></button>`}).join(""))}var Np="https://zcyxeijusplncvgayhus.supabase.co",Dp="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpjeXhlaWp1c3BsbmN2Z2F5aHVzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MzI5MzIsImV4cCI6MjExMjUwODkzMn0.LVRNX0LircuqsYm7Ey9hK9ml-fgxd2l9onRba4yRf8Q";var Ke=i=>document.getElementById(i),u_="ada-oturum",rn=i=>i.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Al=4e4,iT=["\u{1F6E1}\uFE0F","\u2694\uFE0F","\u{1F985}","\u{1F43A}","\u{1F525}","\u26A1","\u{1F30A}","\u{1F451}"],sT=["#d8452e","#e8932e","#e8c52e","#47b04a","#2ea8d8","#3a5ad8","#8a3ad8","#2a2a2a"],h_={baskan:"Belediye Ba\u015Fkan\u0131",yardimci:"Ba\u015Fkan Yard\u0131mc\u0131s\u0131",kidemli:"K\u0131demli",sakin:"Sakin"},Op={acik:"Herkes kat\u0131labilir",davet:"Davetle (istek)",kapali:"Kapal\u0131"},xh=(i,e=34)=>`<span class="amblem" style="width:${e}px;height:${e}px;font-size:${e*.55}px;background:${sT[i%8]}">${iT[Math.floor(i/8)%8]}</span>`;function rT(){try{let i=JSON.parse(localStorage.getItem(u_)||"null");return i?.access_token?i:i?.currentSession??null}catch{return null}}var yh=null;async function aT(){let i=rT();return i?(i.expires_at??0)*1e3>Date.now()+6e4?i:(yh||(yh=(async()=>{try{let e=await fetch(`${Np}/auth/v1/token?grant_type=refresh_token`,{method:"POST",headers:{apikey:Dp,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:i.refresh_token})});if(!e.ok)return null;let t=await e.json();return t.expires_at=t.expires_at??Math.floor(Date.now()/1e3)+(t.expires_in??3600),localStorage.setItem(u_,JSON.stringify(t)),t}catch{return null}finally{setTimeout(()=>{yh=null},0)}})()),yh):null}async function si(i,e={}){let t=await aT();if(!t)throw new Error("giris");let n=await fetch(`${Np}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:Dp,Authorization:`Bearer ${t.access_token}`,"Content-Type":"application/json"},body:JSON.stringify(e)});if(!n.ok){let r=await n.text();throw new Error(r.includes("dogrulanmamis")?"dogrulanmamis":r.includes("yetkisiz")?"yetkisiz":"baglanti")}let s=await n.text();return s?JSON.parse(s):null}var dt=null,Ps="bld",Qa=!1,cr={},a_={},Fp=JSON.parse(localStorage.getItem("ada_sohbet_okunan")||"{}"),Jt,ur=()=>Ps==="genel"?"oyun_genel":dt?.belediye?`bld_${dt.belediye.id}`:"";function o_(i){let e=(Date.now()-new Date(i).getTime())/1e3;return e<60?"\u015Fimdi":e<3600?`${Math.floor(e/60)} dk`:e<86400?`${Math.floor(e/3600)} sa`:`${Math.floor(e/86400)} g`}async function Ns(){try{dt=await si("belediyem")}catch(i){dt={giris:!1,belediye:null},i.message==="dogrulanmamis"&&(dt.dogrulanmamis=!0)}dt?.giris&&si("oyun_profil_yaz",{p_kupa:Jt.kupa(),p_ev:Jt.ev()}).catch(()=>{})}async function Vr(i){if(!i)return[];let e=await si("mesajlar_getir",{p_grup:i,p_son:a_[i]??0});return e?.length&&((cr[i]??(cr[i]=[])).push(...e),cr[i].length>150&&cr[i].splice(0,cr[i].length-150),a_[i]=e[e.length-1].id),e??[]}function Mi(){let i=Ke("sh-govde");if(Ke("sh-sekme-bld").classList.toggle("secili",Ps==="bld"),Ke("sh-sekme-genel").classList.toggle("secili",Ps==="genel"),Ke("sh-yaz").hidden=!0,!dt){i.innerHTML='<div class="sh-bos">Y\xFCkleniyor\u2026</div>';return}if(!dt.giris){i.innerHTML=`<div class="sh-bos">${dt.dogrulanmamis?"Hesab\u0131n hen\xFCz do\u011Frulanmam\u0131\u015F.":"Sohbet ve belediye i\xE7in Ada hesab\u0131nla giri\u015F yap."}<br><br>
      <a class="ana sh-link" href="../">\u{1F511} Ada hesab\u0131yla giri\u015F</a><br><small>Giri\u015F yapt\u0131ktan sonra bu sayfaya d\xF6n.</small></div>`;return}if(Ps==="bld"&&!dt.belediye){zp(i);return}let e=ur(),t=cr[e]??[],n=Ps==="bld"&&dt.belediye?`<button class="sh-bld-bas" id="sh-bld-bilgi">${xh(dt.belediye.amblem,30)}<span><b>${rn(dt.belediye.ad)}</b><small>Seviye ${dt.belediye.seviye} \xB7 ${dt.belediye.uyeler.length}/50 sakin${dt.belediye.istekler.length?` \xB7 <i class="sh-istek">${dt.belediye.istekler.length} istek</i>`:""}</small></span><em>\u2139\uFE0F</em></button>`:'<div class="sh-genel-bas">\u{1F30D} Genel sohbet \u2014 b\xFCt\xFCn oyuncular</div>';i.innerHTML=n+`<div id="sh-liste">${t.length?t.map(oT).join(""):'<div class="sh-bos">Hen\xFCz mesaj yok. \u0130lk sen yaz!</div>'}</div>`,Ke("sh-yaz").hidden=!1;let s=Ke("sh-liste");s.scrollTop=s.scrollHeight,e&&t.length&&(Fp[e]=t[t.length-1].id,localStorage.setItem("ada_sohbet_okunan",JSON.stringify(Fp)),d_()),document.getElementById("sh-bld-bilgi")?.addEventListener("click",_h)}function oT(i){if(i.rol==="sistem")return`<div class="sh-sistem">${rn(i.metin)} <small>${o_(i.zaman)}</small></div>`;let e=dt?.belediye?.uyeler.find(n=>n.ig===i.ig),t=Ps==="bld"&&e?`<i class="sh-rol r-${e.rol}">${h_[e.rol]}</i>`:i.rol==="sahip"?'<i class="sh-rol r-baskan">Kurucu</i>':i.rol==="yonetici"?'<i class="sh-rol r-yardimci">Y\xF6netici</i>':"";return`<div class="sh-msj${i.ig===dt?.ig?" ben":""}"><div class="sh-ust"><b>${rn(i.ig)}</b>${t}<small>${o_(i.zaman)}</small></div><div class="sh-metin">${rn(i.metin)}</div></div>`}async function zp(i,e=""){i.innerHTML=`<div class="sh-bul"><p>Bir belediyeye kat\u0131l: birlikte sava\u015F, sohbet et, birlikte b\xFCy\xFC.</p>
    <div class="sh-ara"><input id="sh-ara-q" placeholder="Belediye ara\u2026" maxlength="20" value="${rn(e)}"><button id="sh-ara-b">\u{1F50D}</button></div>
    <div id="sh-bld-liste"><div class="sh-bos">Aran\u0131yor\u2026</div></div>
    <button class="ana" id="sh-kur-ac">\u{1F3DB}\uFE0F Belediye kur (${Al.toLocaleString("tr-TR")} alt\u0131n)</button></div>`,Ke("sh-ara-b").onclick=()=>zp(i,Ke("sh-ara-q").value.trim()),Ke("sh-ara-q").onkeydown=t=>{t.key==="Enter"&&Ke("sh-ara-b").click()},Ke("sh-kur-ac").onclick=()=>lT(i);try{let t=await si("belediye_ara",{p_q:e}),n=document.getElementById("sh-bld-liste");if(!n)return;n.innerHTML=t.length?t.map(s=>`<div class="sh-bld">${xh(s.amblem)}<div><b>${rn(s.ad)}</b><small>Sv ${s.seviye} \xB7 ${s.uye}/50 \xB7 \u{1F3C6} ${s.kupa} \xB7 ${Op[s.tur]}${s.min_kupa?` \xB7 en az \u{1F3C6}${s.min_kupa}`:""}</small>${s.aciklama?`<small class="ack">${rn(s.aciklama)}</small>`:""}</div>
      <button data-katil="${s.id}" data-tur="${s.tur}" ${s.tur==="kapali"||s.uye>=50?"disabled":""}>${s.tur==="davet"?"\u0130stek":"Kat\u0131l"}</button></div>`).join(""):'<div class="sh-bos">Belediye bulunamad\u0131. \u0130lkini sen kur!</div>',n.querySelectorAll("[data-katil]").forEach(s=>s.onclick=async()=>{s.disabled=!0;let r=s.dataset.tur==="davet"?"Kat\u0131lmak istiyorum!":"",a=await si("belediye_katil",{p_id:Number(s.dataset.katil),p_mesaj:r}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(!a.ok){Jt.bildir(a.neden),s.disabled=!1;return}if(a.istek){Jt.bildir("\u0130ste\u011Fin g\xF6nderildi \u2709\uFE0F"),s.textContent="G\xF6nderildi";return}Ct("zafer"),Jt.bildir("Belediyeye kat\u0131ld\u0131n! \u{1F389}"),await Ns(),await Vr(ur()),Mi()})}catch{let t=document.getElementById("sh-bld-liste");t&&(t.innerHTML='<div class="sh-bos">Ba\u011Flant\u0131 sorunu</div>')}}function lT(i){let e=Math.floor(Math.random()*64);i.innerHTML=`<div class="sh-kur"><h4>\u{1F3DB}\uFE0F Belediye kur</h4>
    <label>Ad<input id="kur-ad" maxlength="20" placeholder="3\u201320 karakter"></label>
    <label>A\xE7\u0131klama<textarea id="kur-ack" maxlength="160" rows="2" placeholder="Belediyeni anlat"></textarea></label>
    <div class="kur-amb"><span id="kur-amb-g"></span><button id="kur-sekil">\u015Eekil \u21BB</button><button id="kur-renk">Renk \u21BB</button></div>
    <label>Kat\u0131l\u0131m<select id="kur-tur"><option value="acik">Herkes kat\u0131labilir</option><option value="davet">Davetle (istek)</option><option value="kapali">Kapal\u0131</option></select></label>
    <label>En az kupa<input id="kur-kupa" type="number" min="0" max="6000" step="100" value="0"></label>
    <div class="kur-alt"><button id="kur-geri">\u25C0 Geri</button><button class="ana" id="kur-tamam">Kur \u2014 ${Al.toLocaleString("tr-TR")} alt\u0131n</button></div></div>`;let t=()=>{Ke("kur-amb-g").innerHTML=xh(e,44)};t(),Ke("kur-sekil").onclick=()=>{e=(Math.floor(e/8)+1)%8*8+e%8,t()},Ke("kur-renk").onclick=()=>{e=Math.floor(e/8)*8+(e%8+1)%8,t()},Ke("kur-geri").onclick=()=>zp(i),Ke("kur-tamam").onclick=async()=>{let n=Ke("kur-ad").value.trim();if(n.length<3){Jt.bildir("Ad en az 3 karakter olmal\u0131");return}if(!Jt.altinHarca(Al)){Jt.bildir(`Yeterli alt\u0131n yok (${Al.toLocaleString("tr-TR")} gerekli)`);return}let s=await si("belediye_kur",{p_ad:n,p_aciklama:Ke("kur-ack").value,p_amblem:e,p_tur:Ke("kur-tur").value,p_min_kupa:Number(Ke("kur-kupa").value)||0}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(!s.ok){Jt.altinHarca(-Al),Jt.bildir(s.neden);return}Ct("zafer"),Jt.bildir("Belediyen kuruldu! \u{1F3DB}\uFE0F"),await Ns(),await Vr(ur()),Mi()}}function _h(){let i=dt?.belediye;if(!i)return;let e=dt.rol,t=o=>({baskan:4,yardimci:3,kidemli:2,sakin:1})[o]??1,n=Ke("bld-bilgi");n.hidden=!1;let s=i.uyeler.map((o,l)=>{let u=o.ig!==dt.ig&&t(e)>=2&&t(o.rol)<t(e)?`<div class="u-islem">${t(o.rol)+1<t(e)?`<button data-is="terfi" data-ig="${rn(o.ig)}">\u2B06\uFE0F Terfi</button>`:""}${o.rol!=="sakin"?`<button data-is="indir" data-ig="${rn(o.ig)}">\u2B07\uFE0F \u0130ndir</button>`:""}<button data-is="cikar" data-ig="${rn(o.ig)}">\u26D4 \xC7\u0131kar</button>${e==="baskan"?`<button data-is="devret" data-ig="${rn(o.ig)}">\u{1F451} Ba\u015Fkanl\u0131\u011F\u0131 ver</button>`:""}</div>`:"";return`<div class="u-satir${o.ig===dt.ig?" ben":""}"><span class="u-no">${l+1}</span><span class="u-ev">\u{1F3E0}${o.ev}</span><div class="u-ad"><b>${rn(o.ig)}</b><small class="r-${o.rol}">${h_[o.rol]}</small></div><span class="u-kupa">\u{1F3C6} ${o.kupa}</span>${u}</div>`}).join(""),r=i.istekler.length?`<h4>\u2709\uFE0F Kat\u0131lma istekleri</h4>${i.istekler.map(o=>`<div class="u-satir"><div class="u-ad"><b>${rn(o.ig)}</b><small>${rn(o.mesaj)}</small></div><span class="u-kupa">\u{1F3C6} ${o.kupa}</span><div class="u-islem"><button data-kabul="${rn(o.ig)}">\u2705 Kabul</button><button data-red="${rn(o.ig)}">\u2716 Red</button></div></div>`).join("")}`:"",a=t(e)>=3?`<details class="bld-ayar"><summary>\u2699\uFE0F Belediye ayarlar\u0131</summary>
    <label>A\xE7\u0131klama<textarea id="ba-ack" maxlength="160" rows="2">${rn(i.aciklama)}</textarea></label>
    <label>Kat\u0131l\u0131m<select id="ba-tur">${Object.entries(Op).map(([o,l])=>`<option value="${o}" ${o===i.tur?"selected":""}>${l}</option>`).join("")}</select></label>
    <label>En az kupa<input id="ba-kupa" type="number" min="0" max="6000" step="100" value="${i.min_kupa}"></label><button class="ana" id="ba-kaydet">Kaydet</button></details>`:"";n.innerHTML=`<div class="bld-kart"><button class="kapat" id="bld-kapat">\u2715</button>
    <div class="bld-ust">${xh(i.amblem,56)}<div><h3>${rn(i.ad)}</h3><small>Seviye ${i.seviye} \xB7 ${i.uyeler.length}/50 sakin \xB7 ${Op[i.tur]}${i.min_kupa?` \xB7 en az \u{1F3C6}${i.min_kupa}`:""}</small>
    <div class="bld-xp"><i style="width:${Math.min(100,(i.xp-100*(i.seviye-1)**2)/(100*i.seviye**2-100*(i.seviye-1)**2)*100)}%"></i></div><small>Sava\u015F kazand\u0131k\xE7a belediye XP'si artar.</small></div></div>
    ${i.aciklama?`<p class="bld-ack">${rn(i.aciklama)}</p>`:""}${r}<h4>\u{1F465} Sakinler</h4><div class="u-liste">${s}</div>${a}
    <button class="tehlike" id="bld-ayril">\u{1F6AA} Belediyeden ayr\u0131l</button></div>`,Ke("bld-kapat").onclick=()=>{n.hidden=!0},n.querySelectorAll("[data-is]").forEach(o=>o.onclick=async()=>{let l=await si("belediye_uye_islem",{p_ig:o.dataset.ig,p_islem:o.dataset.is}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));l.ok||Jt.bildir(l.neden),await Ns(),_h()}),n.querySelectorAll("[data-kabul],[data-red]").forEach(o=>o.onclick=async()=>{let l=await si("belediye_istek_yanit",{p_ig:o.dataset.kabul??o.dataset.red,p_kabul:!!o.dataset.kabul}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));l.ok||Jt.bildir(l.neden),await Ns(),_h()}),document.getElementById("ba-kaydet")?.addEventListener("click",async()=>{let o=await si("belediye_ayar",{p_aciklama:Ke("ba-ack").value,p_amblem:i.amblem,p_tur:Ke("ba-tur").value,p_min_kupa:Number(Ke("ba-kupa").value)||0}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));Jt.bildir(o.ok?"Kaydedildi \u2713":o.neden),await Ns(),_h()}),Ke("bld-ayril").onclick=async()=>{let o=Ke("bld-ayril");if(!o.dataset.emin){o.dataset.emin="1",o.textContent="Emin misin? Tekrar dokun";return}let l=await si("belediye_ayril").catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(!l.ok){Jt.bildir(l.neden);return}n.hidden=!0,Jt.bildir("Belediyeden ayr\u0131ld\u0131n"),await Ns(),Mi()}}function d_(){let i=0;for(let t of["oyun_genel",dt?.belediye?`bld_${dt.belediye.id}`:""])t&&(i+=(cr[t]??[]).filter(n=>n.id>(Fp[t]??0)&&n.ig!==dt?.ig).length);let e=Ke("sohbet-sayi");e.hidden=i===0,e.textContent=i>99?"99+":String(i)}var Up=0;async function l_(){if(Up++,!(!Qa&&Up%6)&&document.visibilityState==="visible")try{if((!dt||Up%30===0)&&await Ns(),!dt?.giris){Qa&&Mi();return}let i=["oyun_genel",...dt.belediye?[`bld_${dt.belediye.id}`]:[]],e=!1;for(let t of i){let n=await Vr(t);n.length&&(e=!0,Qa&&t===ur()&&n.some(s=>s.rol==="sistem")&&await Ns())}e&&(Qa?Mi():Ct("tik"),d_())}catch{}}async function c_(){let i=ur(),e=Ke("sh-girdi"),t=e.value.trim();if(!t||!i)return;e.value="",Ke("sh-gonder").setAttribute("disabled","");let n=await si("mesaj_yaz",{p_grup:i,p_metin:t}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(Ke("sh-gonder").removeAttribute("disabled"),!n?.ok){Jt.bildir(n?.neden??"G\xF6nderilemedi"),e.value=t;return}Ct("tik"),await Vr(i),Mi()}function Bp(i){i&&(Ps=i),Qa=!0,Ke("sohbet").classList.add("acik"),Ke("sohbet-ac").classList.add("gizli"),Mi(),Ns().then(async()=>{dt?.giris&&await Vr(ur()).catch(()=>{}),Mi()})}function cT(){Qa=!1,Ke("sohbet").classList.remove("acik"),Ke("sohbet-ac").classList.remove("gizli")}function f_(i){Jt=i,Ke("sohbet-ac").addEventListener("click",()=>Bp()),Ke("sh-kapat").addEventListener("click",cT),Ke("sh-sekme-bld").addEventListener("click",()=>{Ps="bld",Mi(),Vr(ur()).then(Mi).catch(()=>{})}),Ke("sh-sekme-genel").addEventListener("click",()=>{Ps="genel",Mi(),Vr(ur()).then(Mi).catch(()=>{})}),Ke("sh-gonder").addEventListener("click",c_),Ke("sh-girdi").addEventListener("keydown",e=>{e.key==="Enter"&&c_()}),setInterval(l_,4e3),setTimeout(l_,1500),addEventListener("ada-savas",e=>{let t=e.detail?.yildiz??0;dt?.belediye&&t>0&&si("belediye_xp",{p_yildiz:t}).catch(()=>{}),dt?.giris&&si("oyun_profil_yaz",{p_kupa:Jt.kupa(),p_ev:Jt.ev()}).catch(()=>{})})}var $e=44,v_="ada_strateji_v1",uT=5,hT=62;function b_(){let i=Date.now(),e={surum:4,ev:1,sonUid:8,kaynak:{...Rg},yapilar:[{uid:1,id:"ev",x:20,z:20,sv:1},{uid:2,id:"altin_madeni",x:14,z:21,sv:1,uretimSon:i},{uid:3,id:"ruzgar_turbini",x:27,z:21,sv:1,uretimSon:i},{uid:4,id:"palmiye",x:19,z:26,sv:1},{uid:5,id:"ordu_kampi",x:24,z:27,sv:1},{uid:6,id:"elektro_fabrika",x:14,z:27,sv:1},{uid:7,id:"gozcu_kulesi",x:20,z:14,sv:1},{uid:8,id:"altin_deposu",x:25,z:15,sv:1}],ordu:{muhafiz:8,sapanci:6},kuyruk:[],askerSv:{},kupa:0,savaslar:0,kristal:Nu,engelSon:i};for(let t=0;t<28;t++)fl(e,7919*(t+1)+i%1e5);return e}var M_=!1;function dT(){try{let i=JSON.parse(localStorage.getItem(v_)||"null"),e=hp(i,Date.now());if(e)return e;i&&(M_=!0)}catch{}return b_()}var se=dT();_l(se);var Hp=yp(se,Date.now());gl(se,"savunmaZafer",Hp.filter(i=>i.yildiz===0).length);var Rt=()=>{se.sonGorulme=Date.now();try{localStorage.setItem(v_,JSON.stringify(se))}catch{}};Rt();var ri=document.getElementById("oyun"),Ds=new ku({canvas:ri,antialias:!0,powerPreference:"high-performance"});Ds.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Ds.shadowMap.enabled=!0;Ds.shadowMap.type=Rr;Ds.shadowMap.autoUpdate=!1;var Rl=!0,p_=0,an=new So;an.background=new Te(2906668);an.fog=new Mo(2906668,150,300);var Si=new As(-1,1,1,-1,.1,500),dn=new D(0,0,0),fT=new D(1,1.25,1).normalize(),Yn=9;an.add(new Fo(16777215,6982234,1.35));var ts=new wr(16773846,1.6);ts.castShadow=!0;ts.shadow.mapSize.set(2048,2048);ts.shadow.bias=-5e-4;ts.shadow.normalBias=.03;an.add(ts,ts.target);var Dh=new Ae(new Hi(700,700),new ki({color:4157237}));Dh.rotation.x=-Math.PI/2;Dh.position.y=-.03;Dh.receiveShadow=!0;an.add(Dh);var Uh=new Ae(new Hi($e+3,$e+3),new ki({color:11045468}));Uh.rotation.x=-Math.PI/2;Uh.position.y=-.015;Uh.receiveShadow=!0;an.add(Uh);{let i=new Hi($e,$e,$e,$e).toNonIndexed();i.rotateX(-Math.PI/2);let e=[],t=new Te(7845967),n=new Te(7319624),s=i.attributes.position;for(let a=0;a<s.count;a+=6){let o=Math.floor((s.getX(a)+s.getX(a+1)+s.getX(a+2))/3+$e/2),l=Math.floor((s.getZ(a)+s.getZ(a+1)+s.getZ(a+2))/3+$e/2),c=(o+l)%2?t:n;for(let u=0;u<6;u++)e.push(c.r,c.g,c.b)}i.setAttribute("color",new tt(e,3));let r=new Ae(i,new ki({vertexColors:!0}));r.position.y=.001,r.receiveShadow=!0,an.add(r)}var dr=new Wo($e,$e,16777215,16777215);dr.material.transparent=!0;dr.material.opacity=.25;dr.position.y=.01;dr.visible=!1;an.add(dr);{let i=7,e=()=>(i=i*16807%2147483647)/2147483647,t=[[],[],[]],n=[[],[],[]],s=new Be,r=new Pn,a=new fi,o=new D,l=new D,c=$e/2+2.2,u=c+26,h=150,d=(x,E,v,T)=>{let A=e()<.55?0:e()<.6?1:2;a.set(0,e()*6.28,0),r.setFromEuler(a),l.setScalar(T*(.75+e()*.5)),l.y*=.85+e()*.4,x[A].push(s.compose(o.set(E,0,v),r,l).clone())};for(let[x,E,v,T,A]of[[1.55,c,u,t,1],[2.8,u,h,n,1.6]])for(let y=-v;y<=v;y+=x)for(let b=-v;b<=v;b+=x){let C=y+(e()-.5)*x*.8,R=b+(e()-.5)*x*.8,P=Math.max(Math.abs(C),Math.abs(R));P<E||P>=v||d(T,C,R,A)}let f=new jn(.09,.13,.7,5).translate(0,.35,0),g=new vs(.62,1.7,7).translate(0,1.35,0),_=new Bi(.68,0).translate(0,1.2,0),p=[[g,3111482],[_,5216831],[g,2384698]],m=lt(7031342);for(let[x,E]of[[t,!0],[n,!1]])p.forEach(([v,T],A)=>{let y=x[A].length;if(!y)return;let b=new qs(v,lt(T),y),C=new qs(f,m,y);x[A].forEach((R,P)=>{b.setMatrixAt(P,R),C.setMatrixAt(P,R)}),b.castShadow=E,C.castShadow=!1,b.receiveShadow=E,an.add(b,C)});for(let x=0;x<50;x++){let E=Math.floor(e()*4),v=(e()-.5)*($e+2),T=$e/2+.6+e()*1.2,A=E<2?v:E===2?T:-T,y=E===0?T:E===1?-T:v,b=e()<.5?iy(.2+e()*.3):sy(.25+e()*.3);b.position.set(A,.08,y),b.rotation.y=e()*6,an.add(b)}}var hr=new ze;an.add(hr);Ey(an);globalThis.__odak=(i,e,t)=>{dn.set(i-$e/2,0,e-$e/2),Yn=t,Ei()};var $t=new Map,Ut=i=>Ge[i],S_=(i,e=new D)=>{let t=Ut(i.id).boyut;return e.set(i.x+t/2-$e/2,0,i.z+t/2-$e/2)};function Xr(i){Rl=!0;let e=$t.get(i.uid);e&&hr.remove(e.grup);let t=Ut(i.id),n=new ze,s=[],r=[];if(i.sv>0){let o=kl??se.ev;i.id==="ev"&&!ty(o)&&cl(o).then(c=>{c&&$t.get(i.uid)?.yapi===i&&Xr(i)});let l=i.id==="duvar"?ul(i.sv,m_(i.x+1,i.z,i.uid),m_(i.x,i.z+1,i.uid)):Ha(i.id,i.id==="ev"?o:i.sv,t.boyut,t.tur);n.add(l.grup),s=l.anim}if(i.sv>0&&t.tur==="kaynak"){let o=t.kaynak==="altin"?16765773:t.kaynak==="elektrik"?3790335:5592415,l=t.kaynak==="elektrik"?new Zs(.12):new jn(.13,.13,.04,10),c=new Zt().setFromObject(n).max.y;for(let u=0;u<3;u++){let h=new Ae(l,lt(o,{isik:.6}));n.add(h);let d=u/3,f=(u-1)*.35;s.push(g=>{let _=(g*.45+d)%1;h.position.set(f,c*.6+_*1.4,.2),h.rotation.y=g*4+u,h.scale.setScalar(_<.15?_/.15:1-Math.max(0,_-.7)/.3)})}}if(i.insa&&t.boyut>1){let o=rp(t.boyut,i.sv===0);n.add(o.grup),r.push(...o.anim)}else if(i.insa){let o=rp(1.2,!0);o.grup.scale.setScalar(.8),n.add(o.grup)}n.userData.uid=i.uid,S_(i,n.position),hr.add(n);let a=new Zt().setFromObject(n).max.y;$t.set(i.uid,{yapi:i,grup:n,anim:s,iskeleAnim:r,ust:a})}function m_(i,e,t){return se.yapilar.some(n=>n.id==="duvar"&&n.uid!==t&&n.sv>0&&n.x===i&&n.z===e)}function Mh(i,e){for(let t of se.yapilar)t.id==="duvar"&&(t.x===i-1&&t.z===e||t.x===i&&t.z===e-1||t.x===i&&t.z===e)&&Xr(t)}var kl=null;function ss(){Rl=!0,hr.clear(),$t.clear();for(let i of se.yapilar)Xr(i)}function kh(i,e,t,n=-1){let s=Ut(i).boyut;if(e<0||t<0||e+s>$e||t+s>$e)return!1;for(let r of se.yapilar){if(r.uid===n)continue;let a=Ut(r.id).boyut;if(e<r.x+a&&r.x<e+s&&t<r.z+a&&r.z<t+s)return!1}return!0}function pT(i,e,t,n=-1){for(let s of se.yapilar){if(s.uid===n)continue;let r=Ut(s.id).boyut;if(i<s.x+r&&s.x<i+t&&e<s.z+r&&s.z<e+t)return!1}return!0}var E_=i=>se.yapilar.filter(e=>e.id===i).length,T_=i=>Ut(i).sayi[se.ev-1]??0,Yp=new Yt({color:16777215,transparent:!0,opacity:.55,depthWrite:!1}),ns=new Ae(new Hi(1,1),Yp);ns.rotation.x=-Math.PI/2;ns.position.y=.02;ns.visible=!1;an.add(ns);function A_(i,e,t,n){let s=Ut(i).boyut;ns.scale.set(s,s,1),ns.position.set(e+s/2-$e/2,.02,t+s/2-$e/2),Yp.color.setHex(n),ns.visible=!0}function Ei(){Rl=!0;let i=ri.clientWidth||1,e=ri.clientHeight||1,t=Yn/Math.min(i,e),n=i*t/2,s=e*t/2;Si.left=-n,Si.right=n,Si.top=s,Si.bottom=-s,Si.updateProjectionMatrix();let r=$e/2+2;dn.x=Math.max(-r,Math.min(r,dn.x)),dn.z=Math.max(-r,Math.min(r,dn.z)),Si.position.copy(dn).addScaledVector(fT,120),Si.lookAt(dn),ts.position.copy(dn).add(new D(-18,40,12)),ts.target.position.copy(dn);let a=Math.min(45,Yn*.9+6);Object.assign(ts.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:200}),ts.shadow.camera.updateProjectionMatrix()}function qp(){let i=In(),e=Mn();Ds.setSize(i,e,!1),ri.style.width=i+"px",ri.style.height=e+"px",Ei()}window.addEventListener("resize",()=>{Dl(),qp()});window.addEventListener("orientationchange",()=>setTimeout(()=>{Dl(),qp()},250));var mT=new Zn(new D(0,1,0),0),Ch=new Vo,Ih=new Ne;function is(i,e){let t=io(ri);Ih.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Ch.setFromCamera(Ih,Si);let n=new D;return Ch.ray.intersectPlane(mT,n),n}function gT(i,e){let t=io(ri);Ih.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Ch.setFromCamera(Ih,Si);let s=Ch.intersectObjects(hr.children,!0)[0]?.object??null;for(;s&&s.userData.uid===void 0;)s=s.parent;return s?s.userData.uid:null}function w_(i,e,t){let n=is(e,t);Yn=Math.max(uT,Math.min(hT,i)),Ei();let s=is(e,t);dn.add(n.sub(s)),Ei()}var Ze=null,_t=null,Wr=new ze;Wr.visible=!1;an.add(Wr);function Oh(i,e,t,n){Wr.clear();let s=i?Ut(i):null;if(!s||s.tur!=="savunma"){Wr.visible=!1;return}let r=Ur(i,Math.max(1,e)),a=t+s.boyut/2-$e/2,o=n+s.boyut/2-$e/2,l=new Ae(new No(r.menzil,64),new Yt({color:16777215,transparent:!0,opacity:.13,depthWrite:!1})),c=new Ae(new Js(r.menzil-.09,r.menzil,96),new Yt({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}));for(let u of[l,c])u.rotation.x=-Math.PI/2,u.position.set(a,.04,o),u.renderOrder=5,Wr.add(u);if(r.minMenzil>0){let u=new Ae(new Js(r.minMenzil-.07,r.minMenzil,64),new Yt({color:16734794,transparent:!0,opacity:.85,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(a,.045,o),Wr.add(u)}Wr.visible=!0}function Ll(i,e){if(!Ze)return;let t=Ut(Ze.id).boyut;Ze.x=Math.max(0,Math.min($e-t,i)),Ze.z=Math.max(0,Math.min($e-t,e)),Ze.grup.position.set(Ze.x+t/2-$e/2,.15,Ze.z+t/2-$e/2);let n=kh(Ze.id,Ze.x,Ze.z,Ze.uid??-1);A_(Ze.id,Ze.x,Ze.z,n?4063086:16730955),Oh(Ze.id,Ze.uid!==null?$t.get(Ze.uid)?.yapi.sv??1:1,Ze.x,Ze.z),D_.disabled=!n}function Kp(i){kn(),Us();let e=Ut(i),t=Ha(i,1,e.boyut,e.tur);an.add(t.grup),Ze={id:i,x:0,z:0,uid:null,grup:t.grup,anim:t.anim};let n=is(In()/2,Mn()/2),s=Math.round(n.x+$e/2-e.boyut/2),r=Math.round(n.z+$e/2-e.boyut/2),a=e.tur==="duvar"||e.tur==="dekor"?0:1,o=!1;for(let l of a?[1,0]:[0]){e:for(let c=0;c<$e;c++)for(let u=-c;u<=c;u++)for(let h=-c;h<=c;h++)if(Math.max(Math.abs(u),Math.abs(h))===c&&kh(i,s+u,r+h)&&(l===0||pT(s+u-1,r+h-1,e.boyut+2))){s+=u,r+=h,o=!0;break e}if(o)break}Ll(s,r),dr.visible=!0,Jp.hidden=!1,ne("alt").hidden=!0,N_.textContent=e.ad}function R_(i){let e=$t.get(i);e&&(Ze={id:e.yapi.id,x:e.yapi.x,z:e.yapi.z,uid:i,grup:e.grup,anim:e.anim,eskiX:e.yapi.x,eskiZ:e.yapi.z},dr.visible=!0,Jp.hidden=!1,ne("alt").hidden=!0,N_.textContent=Ut(e.yapi.id).ad+" \u2014 ta\u015F\u0131",Ll(e.yapi.x,e.yapi.z))}function k_(i){if(!Ze)return;let e=Ze;if(Ze=null,dr.visible=!1,Jp.hidden=!0,ns.visible=!1,ne("alt").hidden=!1,Oh(null,0,0,0),e.uid===null){if(an.remove(e.grup),i&&kh(e.id,e.x,e.z)){let t=dy(se,e.id,e.x,e.z,Date.now());if(!t.yapi){Lt(t.hata),Wt();return}let n=t.yapi;Rt(),Xr(n),n.id==="duvar"&&Mh(n.x,n.z),Ct(n.insa?"insa":"tik"),Lt(n.insa?`${Ut(e.id).ad} in\u015Faat\u0131 ba\u015Flad\u0131 \xB7 ${wn(n.insa.sure)}`:`${Ut(e.id).ad} yerle\u015Ftirildi`),Ut(e.id).tur==="duvar"&&E_(e.id)<T_(e.id)&&(Kp(e.id),Ll(e.x+1,e.z))}}else{let t=$t.get(e.uid);if(i&&kh(e.id,e.x,e.z,e.uid)){let n=t.yapi.x,s=t.yapi.z;t.yapi.x=e.x,t.yapi.z=e.z,Rt(),e.id==="duvar"&&(Mh(n,s),Mh(e.x,e.z))}S_(t.yapi,t.grup.position),$r(e.uid)}Wt()}var xn=new Map,Sh=null,Eh=null,Cl=!1,Th={x:0,y:0},Lh=()=>{Sh&&clearTimeout(Sh),Eh&&clearInterval(Eh),Sh=Eh=null},Il={x:0,y:0,t:0},eo=!1,Ah=!1,Gp=0,C_=Yn;ri.addEventListener("pointerdown",i=>{if(ri.setPointerCapture(i.pointerId),xn.set(i.pointerId,{x:wt(i).x,y:wt(i).y}),xn.size===1){if(Il={x:wt(i).x,y:wt(i).y,t:performance.now()},eo=!1,Ah=!1,Cl=!1,Th={x:wt(i).x,y:wt(i).y},Lh(),Gr()&&(Sh=setTimeout(()=>{Cl=!0,Eh=setInterval(()=>{if(eo||xn.size!==1){Lh();return}let e=is(Th.x,Th.y);Cp(e.x+$e/2+(Math.random()-.5)*.6,e.z+$e/2+(Math.random()-.5)*.6)},140)},320)),Ze){let e=is(wt(i).x,wt(i).y),t=Ut(Ze.id).boyut,n=e.x+$e/2,s=e.z+$e/2;Ah=n>=Ze.x-.5&&n<=Ze.x+t+.5&&s>=Ze.z-.5&&s<=Ze.z+t+.5}}else if(xn.size===2){let[e,t]=[...xn.values()];Gp=Math.hypot(e.x-t.x,e.y-t.y),C_=Yn,Ah=!1}});ri.addEventListener("pointermove",i=>{let e=xn.get(i.pointerId);if(!e)return;let t={x:wt(i).x,y:wt(i).y};if(xn.size===1){if(Math.hypot(t.x-Il.x,t.y-Il.y)>8&&(eo=!0,Cl||Lh()),Th=t,Cl){xn.set(i.pointerId,t);return}if(eo)if(Ah&&Ze){let n=is(t.x,t.y),s=Ut(Ze.id).boyut;Ll(Math.round(n.x+$e/2-s/2),Math.round(n.z+$e/2-s/2))}else{let n=is(e.x,e.y),s=is(t.x,t.y);dn.add(n.sub(s)),Ei()}}else if(xn.size===2){xn.set(i.pointerId,t);let[n,s]=[...xn.values()],r=Math.hypot(n.x-s.x,n.y-s.y);Gp>0&&w_(C_*(Gp/r),(n.x+s.x)/2,(n.y+s.y)/2);return}xn.set(i.pointerId,t)});function I_(i){let e=xn.has(i.pointerId);if(xn.delete(i.pointerId),Lh(),!!e){if(xn.size===1){let t=[...xn.values()][0];Il={x:t.x,y:t.y,t:performance.now()},eo=!0;return}xn.size===0&&!eo&&performance.now()-Il.t<500&&yT(wt(i).x,wt(i).y)}}ri.addEventListener("pointerup",I_);ri.addEventListener("pointercancel",I_);ri.addEventListener("wheel",i=>{i.preventDefault(),w_(Yn*Math.exp(i.deltaY*.0015),wt(i).x,wt(i).y)},{passive:!1});for(let i of["gesturestart","gesturechange","gestureend"])document.addEventListener(i,e=>e.preventDefault(),{passive:!1});document.addEventListener("dblclick",i=>i.preventDefault());function yT(i,e){if(Gr()){if(!Cl){let n=is(i,e);Cp(n.x+$e/2,n.z+$e/2)}return}if(Ze){let n=is(i,e),s=Ut(Ze.id).boyut;Ll(Math.round(n.x+$e/2-s/2),Math.round(n.z+$e/2-s/2));return}let t=gT(i,e);if(t===null){kn();return}if(_t===t){R_(t);return}$r(t)}var ne=i=>document.getElementById(i),wh={altin:ne("k-altin"),elektrik:ne("k-elektrik"),petrol:ne("k-petrol")},_T=ne("ev-sv"),L_=ne("isci"),xT={altin:ne("c-altin"),elektrik:ne("c-elektrik"),petrol:ne("c-petrol")},Zp=ne("secim"),vT=ne("secim-ad"),bT=ne("secim-bilgi"),Vp=ne("insa"),P_=ne("insa-liste"),Jp=ne("yerlestir"),N_=ne("yerlestir-ad"),D_=ne("onay"),Rn=i=>i.toLocaleString("tr-TR"),Ph=i=>["altin","elektrik","petrol"].filter(e=>i[e]>0).map(e=>`<span class="m-${e}">${Rn(i[e])}</span>`).join(" ")||"\xDCcretsiz";function Lt(i){let e=document.createElement("div");e.className="bildirim",e.textContent=i,ne("bildirimler").appendChild(e),setTimeout(()=>e.remove(),2600)}function Wt(){for(let n of["altin","elektrik","petrol"])wh[n].textContent=Rn(se.kaynak[n]);let i=(se.kalkan??0)-Date.now();ne("kalkan-rozet").hidden=i<=0,i>0&&(ne("kalkan").textContent=wn(Math.ceil(i/1e3)).split(" ").slice(0,2).join(" "));let e=gy(se)+(th(se,Date.now()).alinabilir?1:0);ne("basarim-sayi").hidden=!e,ne("basarim-sayi").textContent=String(e);let t=(se.savunmalar??[]).filter(n=>!n.izlendi).length;ne("kayit-sayi").hidden=!t,ne("kayit-sayi").textContent=String(t),_T.textContent=String(se.ev),ne("kupa").textContent=String(se.kupa),ne("kristal").textContent=Rn(se.kristal??0),L_.textContent=`${pl(se)-Ju(se)}/${pl(se)}`;for(let n of["altin","elektrik","petrol"]){let s=Br(se,n);xT[n].style.width=`${Math.min(100,se.kaynak[n]/s*100)}%`,wh[n].parentElement.title=`${Rn(se.kaynak[n])} / ${Rn(s)}`,wh[n].parentElement.classList.toggle("dolu",se.kaynak[n]>=s)}}function $r(i){_t=i;let t=$t.get(i).yapi,n=Ut(t.id),s=Date.now();if(A_(t.id,t.x,t.z,16777215),Oh(t.id,t.sv,t.x,t.z),Ct("tik"),n.tur==="savunma"){let l=Ur(t.id,Math.max(1,t.sv));vh=`Menzil: <b>${l.menzil}</b> kare${l.minMenzil?` (en az ${l.minMenzil})`:""} \xB7 Hasar: <b>${Math.round(l.hasar/l.vurusSn)}/sn</b> \xB7 Hedef: ${l.hedef==="yer"?"kara":l.hedef==="hava"?"hava":"kara + hava"}`}else vh="";vT.textContent=`${n.ad} \xB7 Seviye ${t.sv}`;let r=[n.aciklama+(n.id==="ev"?` <b>${Ji[se.ev-1].asama}</b>`:"")];vh&&r.push(vh);let a=Ga(t,s);if(a&&r.push(`\xDCretim: <b>${Rn(a.saatlik)}/saat</b> ${Ki[a.kaynak]} \xB7 Birikmi\u015F: ${Rn(a.miktar)} / ${Rn(a.tampon)}${t.insa?" (y\xFCkseltmede \xFCretim durur)":""}`),n.tur==="depo"&&t.sv>0&&r.push(`Kapasite: <b>${Rn(il(n,t.sv))}</b>${t.insa?" (y\xFCkseltme bitene kadar devre d\u0131\u015F\u0131)":""}`),t.insa?r.push(`\u{1F528} Seviye ${t.insa.hedef} in\u015Fa ediliyor \u2014 kalan <b id="secim-kalan">${wn(Math.ceil((t.insa.bitis-s)/1e3))}</b>`):t.sv<n.maxSeviye&&n.tur!=="dekor"?r.push(`<small>Seviye ${t.sv+1}: ${Ph(Dr(n,t.sv+1))} \xB7 ${wn(Du(n,t.sv+1))}</small>`):n.tur!=="dekor"&&r.push("<small>En y\xFCksek seviyede</small>"),dl(t.id)){r.length=0;let l=qu[t.id];r.push(t.temiz?`\u{1FA93} Temizleniyor \u2014 kalan <b id="secim-kalan">${wn(Math.ceil((t.temiz.bitis-s)/1e3))}</b>`:`Temizlemek i\xE7in: ${Ph(l.maliyet)} \xB7 ${wn(l.sure)} \xB7 1 i\u015F\xE7i<br><small>Temizlenen engelden <b>Kristal</b> \xE7\u0131kabilir.</small>`)}let o=t.insa?Math.ceil((t.insa.bitis-s)/1e3):0;ne("hizlandir").hidden=!t.insa,t.insa&&(ne("hizlandir").innerHTML=`Bitir <span class="ikon i-kristal"></span>${Zi(o)}`),ne("temizle").hidden=!dl(t.id)||!!t.temiz,bT.innerHTML=r.join("<br>"),ne("kaldir").hidden=!(n.tur==="dekor"||n.tur==="duvar")||!!n.magaza,ne("yukselt").hidden=!!t.insa||n.tur==="dekor"||t.sv>=n.maxSeviye,ne("tasi").hidden=dl(t.id),ne("topla").hidden=!(a&&a.miktar>=1),ne("egit").hidden=!((t.id==="elektro_fabrika"||t.id==="ordu_kampi"||t.id==="agir_sanayi"||t.id==="yaratik_agili"||t.id==="arge_merkezi")&&t.sv>0),ne("egit").textContent=t.id==="arge_merkezi"?"\u{1F52C} Geli\u015Ftir":"\u{1FA96} Asker E\u011Fit",ne("bld-ac").hidden=!(t.id==="belediye_merkezi"&&t.sv>0),Zp.hidden=!1}var vh="";function kn(){_t=null,Ze||(ns.visible=!1,Oh(null,0,0,0)),Zp.hidden=!0}function Us(){Vp.hidden=!0}var g_=[["Kaynak",["kaynak","depo"]],["Ordu",["asker"]],["Savunma",["savunma","tuzak","duvar"]],["Di\u011Fer",["sosyal","kesif","dekor"]]],Wp=0;function U_(){ne("insa-sekmeler").innerHTML=g_.map(([e],t)=>`<button class="${t===Wp?"aktif":""}" data-k="${t}">${e}</button>`).join("");let i=g_[Wp][1];P_.innerHTML=Pi.filter(e=>i.includes(e.tur)&&!e.magaza).map(e=>{let t=T_(e.id),n=E_(e.id),s=t===0,r=!s&&n>=t;return`<button class="kart ${s||r?"kapali":""}" data-id="${e.id}" ${s||r?"disabled":""}>
      <b>${e.ad}</b><span class="adet">${s?`Ev ${e.acilis}'te a\xE7\u0131l\u0131r`:`${n}/${t}`}</span>
      <span class="fiyat">${s?"":Ph(Dr(e,1))}</span></button>`}).join("")}ne("insa-sekmeler").addEventListener("click",i=>{let e=i.target.dataset.k;e&&(Wp=+e,U_())});P_.addEventListener("click",i=>{let e=i.target.closest("button.kart");e?.dataset.id&&(Us(),Kp(e.dataset.id))});ne("insa-ac").addEventListener("click",()=>{Ze||(kn(),U_(),Vp.hidden=!Vp.hidden)});ne("insa-kapat").addEventListener("click",Us);D_.addEventListener("click",()=>k_(!0));ne("iptal").addEventListener("click",()=>k_(!1));ne("tasi").addEventListener("click",()=>{if(_t!==null){let i=_t;Zp.hidden=!0,R_(i)}});ne("yukselt").addEventListener("click",()=>{if(_t===null)return;let i=$t.get(_t),e=up(se,i.yapi,Date.now());if(e){Lt(e);return}Rt(),Xr(i.yapi),i.yapi.id==="ev"&&ss(),Lt(i.yapi.insa?`${Ut(i.yapi.id).ad} seviye ${i.yapi.insa.hedef} in\u015Faat\u0131 ba\u015Flad\u0131 \xB7 ${wn(i.yapi.insa.sure)}`:"Y\xFCkseltildi"),$r(_t),Wt()});ne("topla").addEventListener("click",()=>{_t!==null&&H_(_t)});ne("temizle").addEventListener("click",()=>{if(_t===null)return;let i=$t.get(_t),e=py(se,i.yapi,Date.now());if(e){Lt(e);return}Rt(),Lt(`\u{1FA93} ${Ut(i.yapi.id).ad} temizleniyor`),$r(_t),Wt()});ne("hizlandir").addEventListener("click",()=>{if(_t===null)return;let i=$t.get(_t),e=fy(se,i.yapi,Date.now());if(e){Lt(e);return}Rt(),ss(),Lt(`\u2705 ${Ut(i.yapi.id).ad} seviye ${i.yapi.sv} tamamland\u0131`),Wt(),$t.has(_t)&&$r(_t)});ne("kaldir").addEventListener("click",()=>{if(_t===null)return;let i=$t.get(_t);se.yapilar=se.yapilar.filter(e=>e.uid!==_t),hr.remove(i.grup),$t.delete(_t),Rt(),kn(),Wt()});ne("bld-ac").addEventListener("click",()=>{kn(),Bp("bld")});f_({kupa:()=>se.kupa??0,ev:()=>se.ev,bildir:Lt,altinHarca:i=>i<0?(se.kaynak.altin+=-i,Rt(),Wt(),!0):se.kaynak.altin<i?!1:(se.kaynak.altin-=i,Rt(),Wt(),!0)});{let i=Vy(),e=ne("ses-efekt"),t=ne("ses-muzik");e.checked=i.efekt,t.checked=i.muzik,e.addEventListener("change",()=>Wy(e.checked)),t.addEventListener("change",()=>Xy(t.checked))}Xa("koy");s_({D:()=>se,kaydet:()=>Rt(),bildir:Lt,arayuzGuncelle:()=>Wt(),malYazi:Ph});Jy({sahne:an,evGrup:hr,D:()=>se,kaydet:()=>Rt(),bildir:Lt,arayuzGuncelle:()=>Wt(),sayiF:Rn,odakla:(i,e,t)=>{dn.set(i-$e/2,0,e-$e/2),Yn=t,Ei()},evDon:()=>{dn.set(0,0,0),Yn=9,Ei(),Wt()}});ne("saldir-ac").addEventListener("click",()=>{kn(),Us(),ne("ordu").hidden=!0,Qy()});ne("ordu-ac").addEventListener("click",()=>{kn(),Us(),Pp()});ne("egit").addEventListener("click",()=>{let i=_t!==null?$t.get(_t)?.yapi:null;kn(),Pp(i?.id==="arge_merkezi"?"arge":"egit")});ne("kesfet").addEventListener("click",()=>{kn(),Us(),ay(Lt)});ne("merkez").addEventListener("click",()=>{dn.set(0,0,0),Yn=9,Ei()});var jp=()=>{kl!==null&&(kl=null,ss())};ne("ayar-ac").addEventListener("click",()=>{ne("ayar").hidden=!ne("ayar").hidden,z_(),ne("yedek-don").hidden=!localStorage.getItem(Nh),ne("ev-bak").value=String(se.ev),ne("ev-bak-deger").textContent=String(se.ev),ne("ayar").hidden&&jp()});ne("ev-bak").addEventListener("input",i=>{kl=+i.target.value,ne("ev-bak-deger").textContent=String(kl);let e=se.yapilar.find(t=>t.id==="ev");e&&(Xr(e),dn.set(0,0,0),Yn=11,Ei())});function MT(){let i=Ku(se),e=Zu(se);ne("magaza-liste").innerHTML=`<div class="kart urun"><b>\u{1F477} \u0130\u015F\xE7i Kul\xFCbesi</b>
    <span class="adet">+1 i\u015F\xE7i \xB7 ${2+i}/6 i\u015F\xE7i</span>
    <span class="fiyat">${e!==null?`<span class="ikon i-kristal"></span>${Rn(e)}`:"Tamam\u0131 al\u0131nd\u0131"}</span>
    <button class="ana" id="isci-al" ${e?"":"disabled"}>${e?"Sat\u0131n al ve yerle\u015Ftir":"En fazla i\u015F\xE7i"}</button></div>
    <div class="ipucu">\u0130\u015F\xE7i say\u0131s\u0131 Ev seviyesiyle artmaz; her yeni i\u015F\xE7i i\xE7in kul\xFCbe al\u0131n\u0131r. Kul\xFCbeler <b>Kristal</b>'le al\u0131n\u0131r. Kristal; a\u011Fa\xE7/kaya temizleyerek ve ba\u015Far\u0131mlarla kazan\u0131l\u0131r (ger\xE7ek para yok).</div>`;let t=document.getElementById("isci-al");t&&(t.onclick=()=>{let n=Zu(se);if(n!==null){if((se.kristal??0)<n){Lt(`Yeterli Kristal yok (${Rn(n)} gerekli)`);return}ne("magaza").hidden=!0,Kp("isci_kulubesi")}})}var O_=()=>{kn(),Us(),MT(),ne("magaza").hidden=!1};ne("magaza-ac").addEventListener("click",O_);L_.parentElement.addEventListener("click",O_);ne("magaza-kapat").addEventListener("click",()=>{ne("magaza").hidden=!0});ne("sifirla").addEventListener("click",()=>{se=b_(),_l(se),yp(se,Date.now()),Rt(),ss(),kn(),Wt(),ne("ayar").hidden=!0,dn.set(0,0,0),Yn=9,Ei(),Lt("Bah\xE7e s\u0131f\u0131rland\u0131")});function F_(){if(se.test){for(let i of["altin","elektrik","petrol"])se.kaynak[i]=sr;se.kristal=sr}}function z_(){ne("test-modu").textContent=se.test?"Test modunu kapat":"Test modunu a\xE7"}ne("test-modu").addEventListener("click",()=>{if(se.test=!se.test,se.test)F_();else{for(let i of["altin","elektrik","petrol"])se.kaynak[i]=Math.min(se.kaynak[i],Br(se,i));se.kristal=Math.min(se.kristal??0,5e3)}Rt(),Wt(),z_(),Lt(se.test?"\u{1F9EA} Test modu a\xE7\u0131k: s\u0131n\u0131rs\u0131z kaynak ve kristal":"Test modu kapand\u0131")});var Nh="ada_strateji_yedek";ne("tam-hesap").addEventListener("click",()=>{if(!se.tam)try{localStorage.setItem(Nh,JSON.stringify(se))}catch{}se=by(Date.now()),se.tam=!0,_l(se),Rt(),ne("ayar").hidden=!0,jp(),kn(),Lt("\u{1F451} Tam hesap y\xFCkleniyor \u2014 Ev 20, her \u015Fey a\xE7\u0131k\u2026"),cl(20).catch(()=>0).finally(()=>{ss(),Wt(),dn.set(0,0,0),Yn=22,Ei()})});ne("yedek-don").addEventListener("click",()=>{let i=localStorage.getItem(Nh);if(!i)return;let e=hp(JSON.parse(i),Date.now());e&&(se=e,_l(se),Rt(),localStorage.removeItem(Nh),ne("ayar").hidden=!0,kn(),cl(se.ev).catch(()=>0).finally(()=>{ss(),Wt(),dn.set(0,0,0),Yn=9,Ei()}),Lt("\u21A9 \xD6nceki bah\xE7ene d\xF6n\xFCld\xFC"))});ne("ayar-kapat").addEventListener("click",()=>{ne("ayar").hidden=!0,jp()});var B_=i=>"\u2605".repeat(i)+"\u2606".repeat(3-i),ST=i=>{let e=Math.floor((Date.now()-i)/6e4);return e<60?`${Math.max(1,e)} dk \xF6nce`:e<1440?`${Math.floor(e/60)} sa \xF6nce`:`${Math.floor(e/1440)} g\xFCn \xF6nce`},Qp=i=>["altin","elektrik","petrol"].filter(e=>i[e]>0).map(e=>`<span class="m-${e}">${Rn(i[e])}</span>`).join(" ")||"0",Rh="savunma";function em(){for(let t of document.querySelectorAll("#kayit-sekme button"))t.classList.toggle("aktif",t.dataset.s===Rh),t.onclick=()=>{Rh=t.dataset.s,em()};let i=Rh==="savunma",e=i?se.savunmalar??[]:gh();ne("kayit-liste").innerHTML=e.length?e.map((t,n)=>`<div class="k-satir ${i?t.yildiz?"kayip":"kazanc":t.yildiz?"kazanc":"kayip"}">
      <div><b>${t.ad}</b> \xB7 Ev ${t.ev} <small>${ST(t.zaman)}</small><br>
      <span class="k-yildiz">${B_(t.yildiz)}</span> %${t.yuzde} \xB7 ${i?"Kaybedilen":"Kazan\u0131lan"}: ${Qp(t.yagma)} \xB7 \u{1F3C6} ${(i?t.kupaFark:t.kupa)>=0?"+":""}${i?t.kupaFark:t.kupa}
      ${i?`<br><small>Ordusu: ${Object.entries(t.ordu).map(([s,r])=>`${ut[s].ad} \xD7${r}`).join(", ")}</small>`:""}</div>
      <button class="ana" data-i="${n}">\u25B6 \u0130zle</button></div>`).join(""):`<div class="ipucu">${i?"Hen\xFCz k\xF6y\xFCne sald\u0131r\u0131 olmad\u0131. Sen yokken sald\u0131rganlar gelebilir \u2014 kalkan\u0131n varken gelemezler.":"Hen\xFCz sald\u0131r\u0131 yapmad\u0131n. \u2694\uFE0F Sald\u0131r ile ba\u015Fla."}</div>`;for(let t of document.querySelectorAll("#kayit-liste button[data-i]"))t.onclick=()=>{let n=e[+t.dataset.i];i&&(n.izlendi=!0,Rt(),Wt()),ne("kayitlar").hidden=!0,Ip(n)}}ne("kayit-ac").addEventListener("click",()=>{kn(),Us(),em(),ne("kayitlar").hidden=!1});ne("kayit-kapat").addEventListener("click",()=>{ne("kayitlar").hidden=!0});function Xp(){let i=th(se,Date.now()),e=fp(se,i.gun);ne("gunluk").innerHTML=`<div class="g-gunler">${[1,2,3,4,5,6,7].map(n=>`<i class="${n<i.gun||!i.alinabilir&&n===i.gun?"alindi":n===i.gun?"bugun":""}">${n}</i>`).join("")}</div>
    <div>\u{1F381} <b>G\xFCnl\xFCk \xF6d\xFCl \xB7 G\xFCn ${i.gun}</b><br>${Qp(e)} \xB7 <span class="ikon i-kristal"></span>${e.kristal}</div>
    <button class="ana" id="gunluk-al" ${i.alinabilir?"":"disabled"}>${i.alinabilir?"Al":"Yar\u0131n gel"}</button>`;let t=document.getElementById("gunluk-al");t&&(t.onclick=()=>{let n=_y(se,Date.now(),s=>Br(se,s));n&&(Rt(),Lt(`\u{1F381} G\xFCnl\xFCk \xF6d\xFCl al\u0131nd\u0131 \xB7 +${n.kristal} Kristal`),Wt(),Xp())}),ne("basarim-liste").innerHTML=ju.map(n=>{let s=Qu(se,n.id),r=s>=3,a=n.hedef[Math.min(2,s)],o=n.deger(se),l=eh(se,n);return`<div class="b-satir ${l?"hazir":""}"><div class="b-yildiz">${"\u2605".repeat(s)}${"\u2606".repeat(3-s)}</div>
      <div class="b-orta"><b>${n.ad}</b><br><small>${r?"Tamamland\u0131!":n.aciklama(a)}</small>
      <div class="b-bar"><i style="width:${r?100:Math.min(100,o/a*100)}%"></i></div><small>${r?"":`${Rn(Math.min(o,a))} / ${Rn(a)}`}</small></div>
      ${r?"":`<button class="ana" data-b="${n.id}" ${l?"":"disabled"}><span class="ikon i-kristal"></span>${n.odul[s]}</button>`}</div>`}).join("");for(let n of document.querySelectorAll("#basarim-liste button[data-b]"))n.onclick=()=>{let s=yy(se,n.dataset.b);s&&(Rt(),Lt(`\u{1F3C5} Ba\u015Far\u0131m \xF6d\xFCl\xFC \xB7 +${s} Kristal`),Wt(),Xp())}}ne("basarim-ac").addEventListener("click",()=>{kn(),Us(),Xp(),ne("basarimlar").hidden=!1});ne("basarim-kapat").addEventListener("click",()=>{ne("basarimlar").hidden=!0});function ET(i){let e={altin:0,elektrik:0,petrol:0},t=0;for(let n of i){for(let s of["altin","elektrik","petrol"])e[s]+=n.yagma[s];t+=n.kupaFark}ne("yokken-bilgi").innerHTML=`Sen yokken k\xF6y\xFCne <b>${i.length}</b> sald\u0131r\u0131 oldu.<br>`+i.map(n=>`<div class="k-mini"><b>${n.ad}</b> <span class="k-yildiz">${B_(n.yildiz)}</span> %${n.yuzde}</div>`).join("")+`<br>Kaybedilen: ${Qp(e)} \xB7 \u{1F3C6} ${t>=0?"+":""}${t}`+((se.kalkan??0)>Date.now()?`<br>\u{1F6E1}\uFE0F Kalkan\u0131n var: ${wn(Math.ceil(((se.kalkan??0)-Date.now())/1e3))}`:""),ne("yokken").hidden=!1}ne("yokken-izle").addEventListener("click",()=>{ne("yokken").hidden=!0,Rh="savunma",em(),ne("kayitlar").hidden=!1});ne("yokken-kapat").addEventListener("click",()=>{ne("yokken").hidden=!0});qp();Wt();var to=ne("etiketler"),bh=new Map,$p={altin:"altin",elektrik:"elektrik",petrol:"petrol"},wl=new D;function H_(i,e){let t=$t.get(i);if(!t)return;let n=hy(se,t.yapi,Date.now());n&&(Ct("para"),n.alinan>0&&TT(t,n.kaynak,n.alinan),n.dolu&&Lt(`${Ki[n.kaynak]} deposu dolu \u2014 yeni depo kur ya da y\xFCkselt`),Rt(),Wt(),_t===i&&$r(i))}function tm(i,e=.3){return wl.copy(i.grup.position),wl.y=i.ust+e,wl.project(Si),{x:(wl.x*.5+.5)*In(),y:(-wl.y*.5+.5)*Mn()}}function TT(i,e,t){let n=tm(i),s=io(wh[e].parentElement),r=document.createElement("div");r.className=`artis m-${$p[e]}`,r.textContent=`+${Rn(t)}`,r.style.left=n.x+"px",r.style.top=n.y+"px",to.appendChild(r),setTimeout(()=>r.remove(),1200);for(let a=0;a<6;a++){let o=document.createElement("div");o.className=`ucan i-${$p[e]}`,o.style.left=n.x+(Math.random()-.5)*30+"px",o.style.top=n.y+(Math.random()-.5)*20+"px",to.appendChild(o),requestAnimationFrame(()=>requestAnimationFrame(()=>{o.style.transitionDelay=a*60+"ms",o.style.transform=`translate(${s.left+12-parseFloat(o.style.left)}px, ${s.top+12-parseFloat(o.style.top)}px) scale(.6)`,o.style.opacity="0.2"})),setTimeout(()=>o.remove(),1100)}}function AT(i,e){let t=tm(i),n=io(ne("kristal").parentElement),s=document.createElement("div");s.className="artis m-kristal",s.textContent=`+${e}`,s.style.left=t.x+"px",s.style.top=t.y+"px",to.appendChild(s),setTimeout(()=>s.remove(),1200);for(let r=0;r<Math.min(6,e+1);r++){let a=document.createElement("div");a.className="ucan i-kristal",a.style.left=t.x+(Math.random()-.5)*30+"px",a.style.top=t.y+(Math.random()-.5)*20+"px",to.appendChild(a),requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.transitionDelay=r*70+"ms",a.style.transform=`translate(${n.left+12-parseFloat(a.style.left)}px, ${n.top+12-parseFloat(a.style.top)}px) scale(.6)`,a.style.opacity="0.2"})),setTimeout(()=>a.remove(),1100)}}to.addEventListener("pointerdown",i=>{let e=i.target.closest(".kabarcik");e&&(i.stopPropagation(),H_(+e.dataset.uid))});function wT(i){let e=new Set;for(let t of $t.values()){let n=t.yapi,s="",r="",a=n.insa??n.temiz;if(a){let c=Math.max(0,Math.ceil((a.bitis-i)/1e3)),u=1-c/Math.max(1,a.sure);r="sayac",s=`<span>${wn(c)||"\u2026"}</span><i style="width:${Math.min(100,u*100)}%"></i>`}else{let c=Ga(n,i);c&&c.miktar>=Math.max(10,c.saatlik/60)&&(r=`kabarcik i-${$p[c.kaynak]}${c.miktar>=c.tampon?" tam":""}`,s="")}if(!r)continue;e.add(n.uid);let o=bh.get(n.uid);o||(o=document.createElement("div"),to.appendChild(o),bh.set(n.uid,o)),o.className="etiket "+r,o.dataset.uid=String(n.uid),o.innerHTML!==s&&(o.innerHTML=s);let l=tm(t);o.style.transform=`translate(${l.x}px, ${l.y}px) translate(-50%, -100%)`}for(let[t,n]of bh)e.has(t)||(n.remove(),bh.delete(t))}var y_=0,__=Date.now();ml(se,Date.now()).length&&(Rt(),ss());var x_=performance.now();Ds.setAnimationLoop(()=>{let i=performance.now()/1e3,e=Date.now(),t=Math.min(.5,(performance.now()-x_)/1e3);if(x_=performance.now(),e-y_>250){y_=e;let n=ml(se,e);if(n.length){if(Rt(),n.some(l=>l.id==="ev"))ss();else for(let l of n)Xr(l),l.id==="duvar"&&Mh(l.x,l.z);n.length&&Ct("yildiz");for(let l of n)Lt(`\u2705 ${Ut(l.id).ad} seviye ${l.sv} tamamland\u0131`);Wt(),_t!==null&&$r(_t)}se.test&&((se.kristal??0)<sr||se.kaynak.altin<sr||se.kaynak.elektrik<sr||se.kaynak.petrol<sr)&&(F_(),Wt());let s=my(se,e);s.length&&gl(se,"engel",s.length);for(let{yapi:l,kristal:c}of s){let u=$t.get(l.uid);u&&(c>0&&AT(u,c),hr.remove(u.grup),$t.delete(l.uid)),_t===l.uid&&kn(),Lt(c>0?`${Ut(l.id).ad} temizlendi \xB7 +${c} Kristal`:`${Ut(l.id).ad} temizlendi`)}s.length&&(Rt(),Wt()),uy(se,e)&&(Rt(),ss());let r=document.getElementById("secim-kalan");if(r&&_t!==null){let l=$t.get(_t)?.yapi,c=l?.insa??l?.temiz;c&&(r.textContent=wn(Math.ceil((c.bitis-e)/1e3)))}if(_t!==null&&!ne("hizlandir").hidden){let l=$t.get(_t)?.yapi;l?.insa&&(ne("hizlandir").innerHTML=`Bitir <span class="ikon i-kristal"></span>${Zi(Math.ceil((l.insa.bitis-e)/1e3))}`)}let a=Uy(se,e);a&&(gl(se,"arge"),Rt(),Lt(`\u{1F52C} ${ut[a].ad} seviye ${se.askerSv[a]} oldu!`));let o=Ly(se,e);o&&(gl(se,"egitim",o),Rt(),Gr()||Lt(`\u{1FA96} ${o} asker haz\u0131r`)),r_()&&Tl(),e-__>5e3&&(__=e,Rt())}if(p_++,Ds.shadowMap.needsUpdate=Gr()||Rl||p_%8===0,Rl=!1,Ty(!Gr()),Gr()){t_(i,t),Ds.render(an,Si);return}Ay(se.ordu,se.yapilar.filter(n=>n.id==="ordu_kampi"&&n.sv>0&&(!Ze||Ze.uid!==n.uid)).map(n=>({x:n.x,z:n.z})),t,i);for(let n of $t.values()){for(let r of n.iskeleAnim)r(i);if(n.yapi.insa)continue;let s=Ga(n.yapi,e);if(!(s&&s.miktar>=s.tampon))for(let r of n.anim)r(i)}if(Ze&&Ze.uid===null)for(let n of Ze.anim)n(i);ns.visible&&(Yp.opacity=.4+Math.sin(i*5)*.15),wT(e),Ds.render(an,Si)});Hp.length&&setTimeout(()=>ET(Hp),1200);M_&&setTimeout(()=>Lt("Yeni s\xFCr\xFCm: deneme bah\xE7esi s\u0131f\u0131rland\u0131 \u2014 Ev art\u0131k yaln\u0131z kaynakla y\xFCkselir"),1500);ey("./",i=>{let e=document.getElementById("yukleniyor");e&&(e.textContent=`Ada y\xFCkleniyor\u2026 %${Math.round(i*100)}`)},[se.ev]).catch(()=>0).finally(()=>{ss(),wy(),document.getElementById("yukleniyor")?.remove(),se.ev<20&&cl(se.ev+1)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
