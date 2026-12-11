var gx=Object.defineProperty;var yx=(i,e,t)=>e in i?gx(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Fn=(i,e,t)=>yx(i,typeof e!="symbol"?e+"":e,t);var Bi=!1,_x=matchMedia("(pointer: coarse)").matches,gn=()=>Bi?innerHeight:innerWidth,un=()=>Bi?innerWidth:innerHeight;function Rt(i){return Bi?{x:i.clientY,y:innerWidth-i.clientX}:{x:i.clientX,y:i.clientY}}function co(i){let e=i.getBoundingClientRect();return Bi?{left:e.top,top:innerWidth-e.right,width:e.height,height:e.width}:{left:e.left,top:e.top,width:e.width,height:e.height}}function Gl(){let i=Bi;Bi=_x&&innerHeight>innerWidth,document.body.classList.toggle("donuk",Bi),document.body.style.width=Bi?innerHeight+"px":"",document.body.style.height=Bi?innerWidth+"px":"";let e=document.documentElement.style;return e.setProperty("--eh",un()/100+"px"),e.setProperty("--ew",gn()/100+"px"),document.body.classList.toggle("alcak",un()<=430),i!==Bi}Gl();addEventListener("pointerdown",function i(){removeEventListener("pointerdown",i,!0);let e=document.documentElement;!matchMedia("(pointer: coarse)").matches||!e.requestFullscreen||document.fullscreenElement||e.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>0)).catch(()=>0)},!0);var b0=0,Pd=1,M0=2;var Pr=1,S0=2,Da=3,Ki=0,vn=1,bn=2,Nr=0,Ua=1,Nd=2,Dd=3,Ud=4,E0=5;var Dr=100,T0=101,A0=102,w0=103,R0=104,k0=200,C0=201,I0=202,L0=203,Od=204,zd=205,P0=206,N0=207,D0=208,U0=209,O0=210,z0=211,F0=212,B0=213,H0=214,xc=0,vc=1,bc=2,xa=3,Mc=4,Sc=5,Ec=6,Tc=7,Wc=0,G0=1,V0=2,Zi=0,Fd=1,Bd=2,Hd=3,Gd=4,Vd=5,Wd=6,Xd=7,vd="attached",W0="detached",$d=300,Ur=301,Oa=302,Xc=303,$c=304,Ks=1e3,fi=1001,va=1002,Gt=1003,Yc=1004;var Or=1005;var tn=1006,za=1007;var xi=1008;var Vn=1009,Yd=1010,qd=1011,Fa=1012,qc=1013,Ni=1014,ni=1015,Di=1016,Kc=1017,Zc=1018,zr=1020,Kd=35902,Zd=35899,Jd=1021,jd=1022,Wn=1023,_s=1026,Cs=1027,Jc=1028,jc=1029,tr=1030,Qc=1031;var eu=1033,Zo=33776,Jo=33777,jo=33778,Qo=33779,tu=35840,nu=35841,iu=35842,su=35843,ru=36196,au=37492,ou=37496,lu=37488,cu=37489,el=37490,uu=37491,hu=37808,du=37809,fu=37810,pu=37811,mu=37812,gu=37813,yu=37814,_u=37815,xu=37816,vu=37817,bu=37818,Mu=37819,Su=37820,Eu=37821,Tu=36492,Au=36494,wu=36495,Ru=36283,ku=36284,tl=36285,Cu=36286;var Er=2300,Tr=2301,yc=2302,bd=2303,Md=2400,Sd=2401,Ed=2402,X0=2500;var Qd=0,nl=1,Ba=2,$0=3200;var Ha=0,Y0=1,Is="",Ht="srgb",_n="srgb-linear",To="linear",vt="srgb";var _c=7680;var q0=519,K0=512,Z0=513,J0=514,ef=515,j0=516,Q0=517,tf=518,nf=519,sf=35044;var rf="300 es",pi=2e3,ba=2001;function xx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eg(){let i=Ma("canvas");return i.style.display="block",i}var Im={},Sa=null;function Ao(...i){let e="THREE."+i.shift();Sa?Sa("log",e,...i):console.log(e,...i)}function tg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pe(...i){i=tg(i);let e="THREE."+i.shift();if(Sa)Sa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=tg(i);let e="THREE."+i.shift();if(Sa)Sa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Sr(...i){let e=i.join(" ");e in Im||(Im[e]=!0,Pe(...i))}function ng(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ig={[xc]:xc,[bc]:Ec,[Mc]:Mc,[xa]:Sc,[vc]:vc,[Ec]:bc,[Tc]:Tc,[Sc]:xa},Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lm=1234567,So=Math.PI/180,Ar=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function af(i,e){return(i%e+e)%e}function bx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mx(i,e,t){return i!==e?(t-i)/(e-i):0}function Eo(i,e,t){return(1-t)*i+t*e}function Sx(i,e,t,n){return Eo(i,e,1-Math.exp(-t*n))}function Ex(i,e=1){return e-Math.abs(af(i,e*2)-e)}function Tx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ax(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rx(i,e){return i+Math.random()*(e-i)}function kx(i){return i*(.5-Math.random())}function Cx(i){i!==void 0&&(Lm=i);let e=Lm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ix(i){return i*So}function Lx(i){return i*Ar}function Px(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Nx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function of(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Iu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lf(i,e){if(e.constructor===Float32Array)return i;let t=Iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cf(i,e){if(e.constructor===Float32Array)return i;let t=Iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Lu={DEG2RAD:So,RAD2DEG:Ar,generateUUID:Ji,clamp:at,euclideanModulo:af,mapLinear:bx,inverseLerp:Mx,lerp:Eo,damp:Sx,pingpong:Ex,smoothstep:Tx,smootherstep:Ax,randInt:wx,randFloat:Rx,randFloatSpread:kx,seededRandom:Cx,degToRad:Ix,radToDeg:Lx,isPowerOfTwo:Px,ceilPowerOfTwo:Nx,floorPowerOfTwo:of,setQuaternionFromProperEuler:Dx,normalize:cf,denormalize:lf},pf=class pf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pf.prototype.isVector2=!0;var Ue=pf,Dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||l!==d||c!==f||u!==g){let m=l*d+c*f+u*g+h*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),T=Math.sin(x);p=Math.sin(p*x)/T,o=Math.sin(o*x)/T,l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+_*o}else{l=l*p+d*o,c=c*p+f*o,u=u*p+g*o,h=h*p+_*o;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mf=class mf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kh.copy(this).projectOnVector(e),this.sub(Kh)}reflect(e){return this.sub(Kh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mf.prototype.isVector3=!0;var P=mf,Kh=new P,Pm=new Dn,gf=class gf{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],T=s[4],v=s[7],S=s[2],A=s[5],y=s[8];return r[0]=a*_+o*x+l*S,r[3]=a*m+o*T+l*A,r[6]=a*p+o*v+l*y,r[1]=c*_+u*x+h*S,r[4]=c*m+u*T+h*A,r[7]=c*p+u*v+h*y,r[2]=d*_+f*x+g*S,r[5]=d*m+f*T+g*A,r[8]=d*p+f*v+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zh.makeScale(e,t)),this}rotate(e){return Sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zh.makeRotation(-e)),this}translate(e,t){return Sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gf.prototype.isMatrix3=!0;var We=gf,Zh=new We,Nm=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dm=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ux(){let i={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=_a(s.r),s.g=_a(s.g),s.b=_a(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?To:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_n]:{primaries:e,whitePoint:n,transfer:To,toXYZ:Nm,fromXYZ:Dm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Nm,fromXYZ:Dm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var Ze=Ux();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _a(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ea,Ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ea===void 0&&(ea=Ma("canvas")),ea.width=e.width,ea.height=e.height;let s=ea.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ea}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ys(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ys(t[n]/255)*255):t[n]=ys(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ox=0,Ea=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jh(s[a].image)):r.push(Jh(s[a]))}else r=Jh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var zx=0,jh=new P,dn=class i extends Vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=tn,a=xi,o=Wn,l=Vn,c=i.DEFAULT_ANISOTROPY,u=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Ji(),this.name="",this.source=new Ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jh).x}get height(){return this.source.getSize(jh).y}get depth(){return this.source.getSize(jh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ks:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ks:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=$d;dn.DEFAULT_ANISOTROPY=1;var yf=class yf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,v=(f+1)/2,S=(p+1)/2,A=(u+d)/4,y=(h+_)/4,b=(g+m)/4;return T>v&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=A/n,r=y/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=b/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yf.prototype.isVector4=!0;var Et=yf,wc=class extends Vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ea(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends wc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wo=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rc=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Vc=class Vc{constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,m)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ta.setFromMatrixColumn(e,0).length(),r=1/ta.setFromMatrixColumn(e,1).length(),a=1/ta.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,_=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fx,e,Bx)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Vs.crossVectors(n,Jn),Vs.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Vs.crossVectors(n,Jn)),Vs.normalize(),Vl.crossVectors(Jn,Vs),s[0]=Vs.x,s[4]=Vl.x,s[8]=Jn.x,s[1]=Vs.y,s[5]=Vl.y,s[9]=Jn.y,s[2]=Vs.z,s[6]=Vl.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],T=n[7],v=n[11],S=n[15],A=s[0],y=s[4],b=s[8],C=s[12],R=s[1],N=s[5],z=s[9],U=s[13],k=s[2],G=s[6],$=s[10],B=s[14],se=s[3],q=s[7],I=s[11],F=s[15];return r[0]=a*A+o*R+l*k+c*se,r[4]=a*y+o*N+l*G+c*q,r[8]=a*b+o*z+l*$+c*I,r[12]=a*C+o*U+l*B+c*F,r[1]=u*A+h*R+d*k+f*se,r[5]=u*y+h*N+d*G+f*q,r[9]=u*b+h*z+d*$+f*I,r[13]=u*C+h*U+d*B+f*F,r[2]=g*A+_*R+m*k+p*se,r[6]=g*y+_*N+m*G+p*q,r[10]=g*b+_*z+m*$+p*I,r[14]=g*C+_*U+m*B+p*F,r[3]=x*A+T*R+v*k+S*se,r[7]=x*y+T*N+v*G+S*q,r[11]=x*b+T*z+v*$+S*I,r[15]=x*C+T*U+v*B+S*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],x=l*f-c*d,T=o*f-c*h,v=o*d-l*h,S=a*f-c*u,A=a*d-l*u,y=a*h-o*u;return t*(_*x-m*T+p*v)-n*(g*x-m*S+p*A)+s*(g*T-_*S+p*y)-r*(g*v-_*A+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=t*o-n*a,T=t*l-s*a,v=t*c-r*a,S=n*l-s*o,A=n*c-r*o,y=s*c-r*l,b=u*_-h*g,C=u*m-d*g,R=u*p-f*g,N=h*m-d*_,z=h*p-f*_,U=d*p-f*m,k=x*U-T*z+v*N+S*R-A*C+y*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(o*U-l*z+c*N)*G,e[1]=(s*z-n*U-r*N)*G,e[2]=(_*y-m*A+p*S)*G,e[3]=(d*A-h*y-f*S)*G,e[4]=(l*R-a*U-c*C)*G,e[5]=(t*U-s*R+r*C)*G,e[6]=(m*v-g*y-p*T)*G,e[7]=(u*y-d*v+f*T)*G,e[8]=(a*z-o*R+c*b)*G,e[9]=(n*R-t*z-r*b)*G,e[10]=(g*A-_*v+p*x)*G,e[11]=(h*v-u*A-f*x)*G,e[12]=(o*C-a*N-l*b)*G,e[13]=(t*N-n*C+s*b)*G,e[14]=(_*T-g*S-m*x)*G,e[15]=(u*S-h*T+d*x)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,_=a*u,m=a*h,p=o*h,x=l*c,T=l*u,v=l*h,S=n.x,A=n.y,y=n.z;return s[0]=(1-(_+p))*S,s[1]=(f+v)*S,s[2]=(g-T)*S,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(d+p))*A,s[6]=(m+x)*A,s[7]=0,s[8]=(g+T)*y,s[9]=(m-x)*y,s[10]=(1-(d+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ta.set(s[0],s[1],s[2]).length(),o=ta.set(s[4],s[5],s[6]).length(),l=ta.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ki.copy(this);let c=1/a,u=1/o,h=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=u,ki.elements[5]*=u,ki.elements[6]*=u,ki.elements[8]*=h,ki.elements[9]*=h,ki.elements[10]*=h,t.setFromRotationMatrix(ki),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=pi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===pi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ba)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===pi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ba)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Vc.prototype.isMatrix4=!0;var Ge=Vc,ta=new P,ki=new Ge,Fx=new P(0,0,0),Bx=new P(1,1,1),Vs=new P,Vl=new P,Jn=new P,Um=new Ge,Om=new Dn,mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Um.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Um,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Om.setFromEuler(this),this.setFromQuaternion(Om,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hx=0,zm=new P,na=new Dn,us=new Ge,Wl=new P,uo=new P,Gx=new P,Vx=new Dn,Fm=new P(1,0,0),Bm=new P(0,1,0),Hm=new P(0,0,1),Gm={type:"added"},Wx={type:"removed"},ia={type:"childadded",child:null},Qh={type:"childremoved",child:null},Lt=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new mi,n=new Dn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new We}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.multiply(na),this}rotateOnWorldAxis(e,t){return na.setFromAxisAngle(e,t),this.quaternion.premultiply(na),this}rotateX(e){return this.rotateOnAxis(Fm,e)}rotateY(e){return this.rotateOnAxis(Bm,e)}rotateZ(e){return this.rotateOnAxis(Hm,e)}translateOnAxis(e,t){return zm.copy(e).applyQuaternion(this.quaternion),this.position.add(zm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fm,e)}translateY(e){return this.translateOnAxis(Bm,e)}translateZ(e){return this.translateOnAxis(Hm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wl.copy(e):Wl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(uo,Wl,this.up):us.lookAt(Wl,uo,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),na.setFromRotationMatrix(us),this.quaternion.premultiply(na.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gm),ia.child=e,this.dispatchEvent(ia),ia.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wx),Qh.child=e,this.dispatchEvent(Qh),Qh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),us.multiply(e.parent.matrixWorld)),e.applyMatrix4(us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gm),ia.child=e,this.dispatchEvent(ia),ia.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,Gx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,Vx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Lt.DEFAULT_UP=new P(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var De=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xx={type:"move"},Aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},Xl={h:0,s:0,l:0};function ed(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=af(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ed(a,r,e+1/3),this.g=ed(a,r,e),this.b=ed(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=sg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return Ze.workingToColorSpace(An.copy(this),e),Math.round(at(An.r*255,0,255))*65536+Math.round(at(An.g*255,0,255))*256+Math.round(at(An.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Ht){Ze.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ws),this.setHSL(Ws.h+e,Ws.s+t,Ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ws),e.getHSL(Xl);let n=Eo(Ws.h,Xl.h,t),s=Eo(Ws.s,Xl.s,t),r=Eo(Ws.l,Xl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new we;we.NAMES=sg;var Ro=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ko=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new P,hs=new P,td=new P,ds=new P,sa=new P,ra=new P,Vm=new P,nd=new P,id=new P,sd=new P,rd=new Et,ad=new Et,od=new Et,gs=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ci.subVectors(e,t),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ci.subVectors(s,t),hs.subVectors(n,t),td.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(hs),l=Ci.dot(td),c=hs.dot(hs),u=hs.dot(td),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ds.x),l.addScaledVector(a,ds.y),l.addScaledVector(o,ds.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return rd.setScalar(0),ad.setScalar(0),od.setScalar(0),rd.fromBufferAttribute(e,t),ad.fromBufferAttribute(e,n),od.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rd,r.x),a.addScaledVector(ad,r.y),a.addScaledVector(od,r.z),a}static isFrontFacing(e,t,n,s){return Ci.subVectors(n,t),hs.subVectors(e,t),Ci.cross(hs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Ci.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;sa.subVectors(s,n),ra.subVectors(r,n),nd.subVectors(e,n);let l=sa.dot(nd),c=ra.dot(nd);if(l<=0&&c<=0)return t.copy(n);id.subVectors(e,s);let u=sa.dot(id),h=ra.dot(id);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(sa,a);sd.subVectors(e,r);let f=sa.dot(sd),g=ra.dot(sd);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ra,o);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Vm.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Vm,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(sa,a).addScaledVector(ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$l.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$l.copy(n.boundingBox)),$l.applyMatrix4(e.matrixWorld),this.union($l)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ho),Yl.subVectors(this.max,ho),aa.subVectors(e.a,ho),oa.subVectors(e.b,ho),la.subVectors(e.c,ho),Xs.subVectors(oa,aa),$s.subVectors(la,oa),xr.subVectors(aa,la);let t=[0,-Xs.z,Xs.y,0,-$s.z,$s.y,0,-xr.z,xr.y,Xs.z,0,-Xs.x,$s.z,0,-$s.x,xr.z,0,-xr.x,-Xs.y,Xs.x,0,-$s.y,$s.x,0,-xr.y,xr.x,0];return!ld(t,aa,oa,la,Yl)||(t=[1,0,0,0,1,0,0,0,1],!ld(t,aa,oa,la,Yl))?!1:(ql.crossVectors(Xs,$s),t=[ql.x,ql.y,ql.z],ld(t,aa,oa,la,Yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new P,new P,new P,new P,new P,new P,new P,new P],Ii=new P,$l=new Jt,aa=new P,oa=new P,la=new P,Xs=new P,$s=new P,xr=new P,ho=new P,Yl=new P,ql=new P,vr=new P;function ld(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vr.fromArray(i,r);let o=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),l=e.dot(vr),c=t.dot(vr),u=n.dot(vr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Zt=new P,Kl=new Ue,$x=0,Ot=class extends Vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$x++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sf,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?Iu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kl.fromBufferAttribute(this,t),Kl.applyMatrix3(e),this.setXY(t,Kl.x,Kl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cf(e,this.array)}};var Co=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Io=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yx=new Jt,fo=new P,cd=new P,Bn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);let t=fo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(cd)),this.expandByPoint(fo.copy(e.center).sub(cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qx=0,di=new Ge,ud=new Lt,ca=new P,jn=new Jt,po=new Jt,hn=new P,bt=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xx(e)?Io:Co)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return ud.lookAt(e),ud.updateMatrix(),this.applyMatrix4(ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ca).negate(),this.translate(ca.x,ca.y,ca.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];po.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(jn.min,po.min),jn.expandByPoint(hn),hn.addVectors(jn.max,po.max),jn.expandByPoint(hn)):(jn.expandByPoint(po.min),jn.expandByPoint(po.max))}jn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)hn.fromBufferAttribute(o,c),l&&(ca.fromBufferAttribute(e,c),hn.add(ca)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;let u=new P,h=new P,d=new P,f=new Ue,g=new Ue,_=new Ue,m=new P,p=new P;function x(C,R,N){c[C]=c[R]=c[N]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),h.sub(u),d.sub(u),g.sub(f),_.sub(f);let z=1/(g.x*_.y-_.x*g.y);isFinite(z)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(z),p.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(z),o[C].add(m),o[R].add(m),o[N].add(m),l[C].add(p),l[R].add(p),l[N].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let C=0,R=T.length;C<R;++C){let N=T[C],z=N.start,U=N.count;for(let k=z,G=z+U;k<G;k+=3)x(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new P,S=new P,A=new P,y=new P;function b(C){A.fromBufferAttribute(s,C),y.copy(A);let R=o[C];v.copy(R),v.sub(A.multiplyScalar(A.dot(R))).normalize(),S.crossVectors(y,R);let z=S.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,z)}for(let C=0,R=n.count;C<R;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Ot(d,u,h)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sf,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ji()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Nn=new P,Wi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Iu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cf(e,this.data.array)}},hd=new P,Kx=new P,Zx=new We,Qn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hd.subVectors(n,t).cross(Kx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(hd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zx.getNormalMatrix(e),s=this.coplanarPoint(hd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jx=0,xn=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Ua,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Od,this.blendDst=zd,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=q0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_c,this.stencilZFail=_c,this.stencilZPass=_c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wr=class extends xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ua,mo=new P,ha=new P,da=new P,fa=new Ue,go=new Ue,rg=new Ge,Zl=new P,yo=new P,Jl=new P,Xm=new Ue,dd=new Ue,$m=new Ue,wa=class extends Lt{constructor(e=new wr){if(super(),this.isSprite=!0,this.type="Sprite",ua===void 0){ua=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xs(t,5);ua.setIndex([0,1,2,0,2,3]),ua.setAttribute("position",new Wi(n,3,0,!1)),ua.setAttribute("uv",new Wi(n,2,3,!1))}this.geometry=ua,this.material=e,this.center=new Ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ha.setFromMatrixScale(this.matrixWorld),rg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),da.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ha.multiplyScalar(-da.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;jl(Zl.set(-.5,-.5,0),da,a,ha,s,r),jl(yo.set(.5,-.5,0),da,a,ha,s,r),jl(Jl.set(.5,.5,0),da,a,ha,s,r),Xm.set(0,0),dd.set(1,0),$m.set(1,1);let o=e.ray.intersectTriangle(Zl,yo,Jl,!1,mo);if(o===null&&(jl(yo.set(-.5,.5,0),da,a,ha,s,r),dd.set(0,1),o=e.ray.intersectTriangle(Zl,Jl,yo,!1,mo),o===null))return;let l=e.ray.origin.distanceTo(mo);l<e.near||l>e.far||t.push({distance:l,point:mo.clone(),uv:gs.getInterpolation(mo,Zl,yo,Jl,Xm,dd,$m,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function jl(i,e,t,n,s,r){fa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(go.x=r*fa.x-s*fa.y,go.y=s*fa.x+r*fa.y):go.copy(fa),i.copy(e),i.x+=go.x,i.y+=go.y,i.applyMatrix4(rg)}var ps=new P,fd=new P,Ql=new P,ec=new P,Zs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ps.copy(this.origin).addScaledVector(this.direction,t),ps.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fd.copy(e).add(t).multiplyScalar(.5),Ql.copy(t).sub(e).normalize(),ec.copy(this.origin).sub(fd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ql),o=ec.dot(this.direction),l=-ec.dot(Ql),c=ec.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(fd).addScaledVector(Ql,d),f}intersectSphere(e,t){if(e.radius<0)return null;ps.subVectors(e.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ps)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=n.x-a.x,x=n.y-a.y,T=n.z-a.z,v=Math.abs(l),S=Math.abs(c),A=Math.abs(u),y,b,C,R,N,z,U,k,G,$,B,se;if(v>=S&&v>=A?(C=l,z=h,G=g,se=p,l>=0?(y=c,b=u,R=d,N=f,U=_,k=m,$=x,B=T):(y=u,b=c,R=f,N=d,U=m,k=_,$=T,B=x)):S>=A?(C=c,z=d,G=_,se=x,c>=0?(y=u,b=l,R=f,N=h,U=m,k=g,$=T,B=p):(y=l,b=u,R=h,N=f,U=g,k=m,$=p,B=T)):(C=u,z=f,G=m,se=T,u>=0?(y=l,b=c,R=h,N=d,U=g,k=_,$=p,B=x):(y=c,b=l,R=d,N=h,U=_,k=g,$=x,B=p)),C===0)return null;let q=y/C,I=b/C,F=1/C,Z=R-q*z,ne=N-I*z,H=U-q*G,j=k-I*G,le=$-q*se,he=B-I*se,ae=le*j-he*H,be=Z*he-ne*le,mt=H*ne-j*Z;if(s){if(ae<0||be<0||mt<0)return null}else if((ae<0||be<0||mt<0)&&(ae>0||be>0||mt>0))return null;let Fe=ae+be+mt;if(Fe===0)return null;let gt=F*(ae*z+be*G+mt*se);return(Fe>0?gt<0:gt>0)?null:this.at(gt/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ym=new Ge,br=new Zs,tc=new Bn,qm=new P,nc=new P,ic=new P,sc=new P,pd=new P,rc=new P,Km=new P,ac=new P,Ae=class extends Lt{constructor(e=new bt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){rc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(pd.fromBufferAttribute(h,e),a?rc.addScaledVector(pd,u):rc.addScaledVector(pd.sub(t),u))}t.add(rc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),br.copy(e.ray).recast(e.near),!(tc.containsPoint(br.origin)===!1&&(br.intersectSphere(tc,qm)===null||br.origin.distanceToSquared(qm)>(e.far-e.near)**2))&&(Ym.copy(r).invert(),br.copy(e.ray).applyMatrix4(Ym),!(n.boundingBox!==null&&br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,br)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,S=T;v<S;v+=3){let A=o.getX(v),y=o.getX(v+1),b=o.getX(v+2);s=oc(this,p,e,n,c,u,h,A,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=o.getX(m),T=o.getX(m+1),v=o.getX(m+2);s=oc(this,a,e,n,c,u,h,x,T,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,S=T;v<S;v+=3){let A=v,y=v+1,b=v+2;s=oc(this,p,e,n,c,u,h,A,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=m,T=m+1,v=m+2;s=oc(this,a,e,n,c,u,h,x,T,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function jx(i,e,t,n,s,r,a,o){let l;if(e.side===vn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ki,o),l===null)return null;ac.copy(o),ac.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ac);return c<t.near||c>t.far?null:{distance:c,point:ac.clone(),object:i}}function oc(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,nc),i.getVertexPosition(l,ic),i.getVertexPosition(c,sc);let u=jx(i,e,t,n,nc,ic,sc,Km);if(u){let h=new P;gs.getBarycoord(Km,nc,ic,sc,h),s&&(u.uv=gs.getInterpolatedAttribute(s,o,l,c,h,new Ue)),r&&(u.uv1=gs.getInterpolatedAttribute(r,o,l,c,h,new Ue)),a&&(u.normal=gs.getInterpolatedAttribute(a,o,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};gs.getNormal(nc,ic,sc,d.normal),u.face=d,u.barycoord=h}return u}var _o=new Et,Zm=new Et,Jm=new Et,Qx=new Et,jm=new Ge,lc=new P,md=new Bn,Qm=new Ge,gd=new Zs,Lo=class extends Ae{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vd,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lc),this.boundingBox.expandByPoint(lc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lc),this.boundingSphere.expandByPoint(lc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),md.copy(this.boundingSphere),md.applyMatrix4(s),e.ray.intersectsSphere(md)!==!1&&(Qm.copy(s).invert(),gd.copy(e.ray).applyMatrix4(Qm),!(this.boundingBox!==null&&gd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Et,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===W0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Zm.fromBufferAttribute(s.attributes.skinIndex,e),Jm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(_o.copy(t),t.set(0,0,0,0)):(_o.set(t.x,t.y,t.z,1),t.set(0,0,0)),_o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Jm.getComponent(r);if(a!==0){let o=Zm.getComponent(r);jm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Qx.copy(_o).applyMatrix4(jm),a)}}return t.isVector4&&(t.w=_o.w),t.applyMatrix4(this.bindMatrixInverse)}},Ra=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Js=class extends dn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Gt,u=Gt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},e0=new Ge,ev=new Ge,Po=class i{constructor(e=[],t=[]){this.uuid=Ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ev;e0.multiplyMatrices(o,t[r]),e0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Js(t,e,e,Wn,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Pe("Skeleton: No bone found with UUID:",r),a=new Ra),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},vs=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pa=new Ge,t0=new Ge,cc=[],n0=new Jt,tv=new Ge,xo=new Ae,vo=new Bn,js=class extends Ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pa),n0.copy(e.boundingBox).applyMatrix4(pa),this.boundingBox.union(n0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pa),vo.copy(e.boundingSphere).applyMatrix4(pa),this.boundingSphere.union(vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(n),e.ray.intersectsSphere(vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pa),t0.multiplyMatrices(n,pa),xo.matrixWorld=t0,xo.raycast(e,cc);for(let a=0,o=cc.length;a<o;a++){let l=cc[a];l.instanceId=r,l.object=this,t.push(l)}cc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(s*this.count),s,this.count,Jc,ni));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mr=new Bn,nv=new Ue(.5,.5),uc=new P,Qs=class{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],T=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-a,f-u,p-g,S-x).normalize(),s[1].setComponents(c+a,f+u,p+g,S+x).normalize(),s[2].setComponents(c+o,f+h,p+_,S+T).normalize(),s[3].setComponents(c-o,f-h,p-_,S-T).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,p-m,S-v).normalize();else if(s[4].setComponents(c-l,f-d,p-m,S-v).normalize(),t===pi)s[5].setComponents(c+l,f+d,p+m,S+v).normalize();else if(t===ba)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(e){Mr.center.set(0,0,0);let t=nv.distanceTo(e.center);return Mr.radius=.7071067811865476+t,Mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(uc.x=s.normal.x>0?e.max.x:e.min.x,uc.y=s.normal.y>0?e.max.y:e.min.y,uc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},i0=new Ge,kc=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];i0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qs),n[s].setFromProjectionMatrix(i0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var bs=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cc=new P,Ic=new P,s0=new Ge,bo=new Zs,hc=new Bn,yd=new P,r0=new P,Ms=class extends Lt{constructor(e=new bt,t=new bs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Cc.fromBufferAttribute(t,s-1),Ic.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Cc.distanceTo(Ic);e.setAttribute("lineDistance",new it(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(s),hc.radius+=r,e.ray.intersectsSphere(hc)===!1)return;s0.copy(s).invert(),bo.copy(e.ray).applyMatrix4(s0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){let p=u.getX(_),x=u.getX(_+1),T=dc(this,e,bo,l,p,x,_);T&&t.push(T)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(f),p=dc(this,e,bo,l,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){let p=dc(this,e,bo,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=dc(this,e,bo,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Cc.fromBufferAttribute(o,s),Ic.fromBufferAttribute(o,r),t.distanceSqToSegment(Cc,Ic,yd,r0)>n)return;yd.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yd);if(!(c<e.near||c>e.far))return{distance:c,point:r0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var a0=new P,o0=new P,ka=class extends Ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)a0.fromBufferAttribute(t,s),o0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+a0.distanceTo(o0);e.setAttribute("lineDistance",new it(n,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},No=class extends Ms{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ca=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},l0=new Ge,Td=new Zs,fc=new Bn,pc=new P,Do=class extends Lt{constructor(e=new bt,t=new Ca){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(s),fc.radius+=r,e.ray.intersectsSphere(fc)===!1)return;l0.copy(s).invert(),Td.copy(e.ray).applyMatrix4(l0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);pc.fromBufferAttribute(h,m),c0(pc,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,_=f;g<_;g++)pc.fromBufferAttribute(h,g),c0(pc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function c0(i,e,t,n,s,r,a){let o=Td.distanceSqToPoint(i);if(o<t){let l=new P;Td.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Uo=class extends dn{constructor(e=[],t=Ur,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ss=class extends dn{constructor(e,t,n=Ni,s,r,a,o=Gt,l=Gt,c,u=_s,h=1){if(u!==_s&&u!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oo=class extends Ss{constructor(e,t=Ni,n=Ur,s,r,a=Gt,o=Gt,l,c=_s){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zo=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$t=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2));function g(_,m,p,x,T,v,S,A,y,b,C){let R=v/y,N=S/b,z=v/2,U=S/2,k=A/2,G=y+1,$=b+1,B=0,se=0,q=new P;for(let I=0;I<$;I++){let F=I*N-U;for(let Z=0;Z<G;Z++){let ne=Z*R-z;q[_]=ne*x,q[m]=F*T,q[p]=k,c.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[p]=A>0?1:-1,u.push(q.x,q.y,q.z),h.push(Z/y),h.push(1-I/b),B+=1}}for(let I=0;I<b;I++)for(let F=0;F<y;F++){let Z=d+F+G*I,ne=d+F+G*(I+1),H=d+(F+1)+G*(I+1),j=d+(F+1)+G*I;l.push(Z,ne,j),l.push(ne,H,j),se+=6}o.addGroup(f,se,C),f+=se,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Fo=class i extends bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,g=n*2+r,_=s+1,m=new P,p=new P;for(let x=0;x<=g;x++){let T=0,v=0,S=0,A=0;if(x<=n){let C=x/n,R=C*Math.PI/2;v=-u-e*Math.cos(R),S=e*Math.sin(R),A=-e*Math.cos(R),T=C*h}else if(x<=n+r){let C=(x-n)/r;v=-u+C*t,S=e,A=0,T=h+C*d}else{let C=(x-n-r)/n,R=C*Math.PI/2;v=u+e*Math.sin(R),S=e*Math.cos(R),A=e*Math.sin(R),T=h+d+C*h}let y=Math.max(0,Math.min(1,T/f)),b=0;x===0?b=.5/s:x===g&&(b=-.5/s);for(let C=0;C<=s;C++){let R=C/s,N=R*Math.PI*2,z=Math.sin(N),U=Math.cos(N);p.x=-S*U,p.y=v,p.z=S*z,o.push(p.x,p.y,p.z),m.set(-S*U,A,S*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+b,y)}if(x>0){let C=(x-1)*_;for(let R=0;R<s;R++){let N=C+R,z=C+R+1,U=x*_+R,k=x*_+R+1;a.push(N,z,U),a.push(z,k,U)}}}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Rr=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,u=new Ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wn=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,_=[],m=n/2,p=0;x(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function x(){let v=new P,S=new P,A=0,y=(t-e)/n;for(let b=0;b<=r;b++){let C=[],R=b/r,N=R*(t-e)+e;for(let z=0;z<=s;z++){let U=z/s,k=U*l+o,G=Math.sin(k),$=Math.cos(k);S.x=N*G,S.y=-R*n+m,S.z=N*$,h.push(S.x,S.y,S.z),v.set(G,y,$).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-R),C.push(g++)}_.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let R=_[C][b],N=_[C+1][b],z=_[C+1][b+1],U=_[C][b+1];(e>0||C!==0)&&(u.push(R,N,U),A+=3),(t>0||C!==r-1)&&(u.push(N,z,U),A+=3)}c.addGroup(p,A,0),p+=A}function T(v){let S=g,A=new Ue,y=new P,b=0,C=v===!0?e:t,R=v===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),g++;let N=g;for(let z=0;z<=s;z++){let k=z/s*l+o,G=Math.cos(k),$=Math.sin(k);y.x=C*$,y.y=m*R,y.z=C*G,h.push(y.x,y.y,y.z),d.push(0,R,0),A.x=G*.5+.5,A.y=$*.5*R+.5,f.push(A.x,A.y),g++}for(let z=0;z<s;z++){let U=S+z,k=N+z;v===!0?u.push(k,k+1,U):u.push(k+1,k,U),b+=3}c.addGroup(p,b,v===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Li=class i extends wn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ia=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let T=new P,v=new P,S=new P;for(let A=0;A<t.length;A+=3)f(t[A+0],T),f(t[A+1],v),f(t[A+2],S),l(T,v,S,x)}function l(x,T,v,S){let A=S+1,y=[];for(let b=0;b<=A;b++){y[b]=[];let C=x.clone().lerp(v,b/A),R=T.clone().lerp(v,b/A),N=A-b;for(let z=0;z<=N;z++)z===0&&b===A?y[b][z]=C:y[b][z]=C.clone().lerp(R,z/N)}for(let b=0;b<A;b++)for(let C=0;C<2*(A-b)-1;C++){let R=Math.floor(C/2);C%2===0?(d(y[b][R+1]),d(y[b+1][R]),d(y[b][R])):(d(y[b][R+1]),d(y[b+1][R+1]),d(y[b+1][R]))}}function c(x){let T=new P;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(x),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function u(){let x=new P;for(let T=0;T<r.length;T+=3){x.x=r[T+0],x.y=r[T+1],x.z=r[T+2];let v=m(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;a.push(v,1-S)}g(),h()}function h(){for(let x=0;x<a.length;x+=6){let T=a[x+0],v=a[x+2],S=a[x+4],A=Math.max(T,v,S),y=Math.min(T,v,S);A>.9&&y<.1&&(T<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),S<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,T){let v=x*3;T.x=e[v+0],T.y=e[v+1],T.z=e[v+2]}function g(){let x=new P,T=new P,v=new P,S=new P,A=new Ue,y=new Ue,b=new Ue;for(let C=0,R=0;C<r.length;C+=9,R+=6){x.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),A.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),S.copy(x).add(T).add(v).divideScalar(3);let N=m(S);_(A,R+0,x,N),_(y,R+2,T,N),_(b,R+4,v,N)}}function _(x,T,v,S){S<0&&x.x===1&&(a[T]=x.x-1),v.x===0&&v.z===0&&(a[T]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},La=class i extends Ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Xi=class i extends Ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var $i=class i extends Ia{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},gi=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let x=p*d-a;for(let T=0;T<c;T++){let v=T*h-r;g.push(v,-x,0),_.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let T=x+c*p,v=x+c*(p+1),S=x+1+c*(p+1),A=x+1+c*p;f.push(T,v,A),f.push(v,S,A)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},yi=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new P,g=new Ue;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let x=p+m,T=x,v=x+n+1,S=x+n+2,A=x+1;o.push(T,v,A),o.push(v,S,A)}}this.setIndex(o),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Hn=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new P,d=new P,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let x=[],T=p/n,v=a+T*o,S=e*Math.cos(v),A=Math.sqrt(e*e-S*S),y=0;p===0&&a===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let C=b/t,R=s+C*r;h.x=-A*Math.cos(R),h.y=S,h.z=A*Math.sin(R),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(C+y,1-T),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let T=u[p][x+1],v=u[p][x],S=u[p+1][x],A=u[p+1][x+1];(p!==0||a>0)&&f.push(T,v,A),(p!==n-1||l<Math.PI)&&f.push(v,S,A)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(u0(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(u0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=Fr(i[t]);for(let s in n)e[s]=n[s]}return e}function u0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function iv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var ag={clone:Fr,merge:Rn},sv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yi=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sv,this.fragmentShader=rv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=iv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new we().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lc=class extends Yi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kr=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends kr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Sr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Sr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Cr=class extends xn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new we(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pi=class extends xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Wc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pc=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function av(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function h0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function ov(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dc=class extends qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Md,endingEnd:Md}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sd:r=e,o=2*t-n;break;case Ed:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sd:a=e,l=2*n-t;break;case Ed:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,T=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let S=0;S!==o;++S)r[S]=p*a[u+S]+x*a[c+S]+T*a[l+S]+v*a[h+S];return r}},Uc=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Oc=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zc=class extends qi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=f*d+g*2,x=h[p],T=h[p+1],v=e*d+g*2,S=u[v],A=u[v+1],y=cv(n,t,x,S,s);r[g]=og(y,_,T,A,m)}return r}};function og(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function lv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function cv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=og(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=lv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qs(t,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qs(e.times,Array),values:qs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Mo(e.settings)&&(n.settings={inTangents:qs(e.settings.inTangents,Array),outTangents:qs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Er:t=this.InterpolantFactoryMethodDiscrete;break;case Tr:t=this.InterpolantFactoryMethodLinear;break;case yc:t=this.InterpolantFactoryMethodSmooth;break;case bd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Tr;case this.InterpolantFactoryMethodSmooth:return yc;case this.InterpolantFactoryMethodBezier:return bd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Mo(this.settings)&&(d0(this.settings.inTangents,e),d0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Mo(this.settings)&&(f0(this.settings.inTangents,e),f0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&vx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function d0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function f0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Tr;var Es=class extends Gn{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Er;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};Bo.prototype.ValueTypeName="color";var Ts=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};Ts.prototype.ValueTypeName="number";var Fc=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},As=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}};As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Gn{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Er;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};er.prototype.ValueTypeName="vector";var Ho=class{constructor(e="",t=-1,n=[],s=X0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ji(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(hv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=av(l);l=h0(l,1,u),c=h0(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ts(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function uv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ts;case"vector":case"vector2":case"vector3":case"vector4":return er;case"color":return Bo;case"quaternion":return As;case"bool":case"boolean":return Es;case"string":return ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function hv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=uv(i.type);if(i.times===void 0){let n=[],s=[];ov(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Mo(i.settings)&&(t.settings={inTangents:qs(i.settings.inTangents,Float32Array),outTangents:qs(i.settings.outTangents,Float32Array)}),t}var Gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(p0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!p0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function p0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Bc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lg=new Bc,_i=class{constructor(e){this.manager=e!==void 0?e:lg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_i.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms={},Ad=class extends Error{constructor(e,t){super(e),this.response=t}},Rs=class extends _i{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ms[e]!==void 0){ms[e].push({onLoad:t,onProgress:n,onError:s});return}ms[e]=[],ms[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ms[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){x();function x(){h.read().then(({done:T,value:v})=>{if(T)p.close();else{_+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let A=0,y=u.length;A<y;A++){let b=u[A];b.onProgress&&b.onProgress(S)}p.enqueue(v),x()}},T=>{p.error(T)})}}});return new Response(m)}else throw new Ad(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Gi.add(`file:${e}`,c);let u=ms[e];delete ms[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=ms[e];if(u===void 0)throw this.manager.itemError(e),c;delete ms[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ma=new WeakMap,Hc=class extends _i{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=ma.get(a);h===void 0&&(h=[],ma.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Ma("img");function l(){u(),t&&t(this);let h=ma.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}ma.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Gi.remove(`image:${e}`);let d=ma.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}ma.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Go=class extends _i{constructor(e){super(e)}load(e,t,n,s){let r=new dn,a=new Hc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ir=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vo=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_d=new Ge,m0=new P,g0=new P,Pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;m0.setFromMatrixPosition(e.matrixWorld),t.position.copy(m0),g0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(g0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){_d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_d,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ba||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mc=new P,gc=new Dn,Hi=new P,Wo=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mc,gc,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(mc,gc,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,gc,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ys=new P,y0=new Ue,_0=new Ue,yn=class extends Wo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ys.x,Ys.y).multiplyScalar(-e/Ys.z)}getViewSize(e,t){return this.getViewBounds(e,y0,_0),t.subVectors(_0,y0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wd=class extends Pa{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ar*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xo=class extends Ir{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new wd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Rd=class extends Pa{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},$o=class extends Ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ks=class extends Wo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kd=class extends Pa{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lr=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new kd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ti=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xd=new WeakMap,Yo=class extends _i{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{xd.has(a)===!0?(s&&s(xd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Gi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),xd.set(l,c),Gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ga=-90,ya=1,Na=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(ga,ya,e,t);s.layers=this.layers,this.add(s);let r=new yn(ga,ya,e,t);r.layers=this.layers,this.add(r);let a=new yn(ga,ya,e,t);a.layers=this.layers,this.add(a);let o=new yn(ga,ya,e,t);o.layers=this.layers,this.add(o);let l=new yn(ga,ya,e,t);l.layers=this.layers,this.add(l);let c=new yn(ga,ya,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Gc=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var hf="\\[\\]\\.:\\/",dv=new RegExp("["+hf+"]","g"),df="[^"+hf+"]",fv="[^"+hf.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",df),mv=/(WCOD+)?/.source.replace("WCOD",fv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",df),yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",df),_v=new RegExp("^"+pv+mv+gv+yv+"$"),xv=["material","materials","bones","map"],Cd=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dv,"")}static parseTrackName(e){let t=_v.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Cd;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eA=new Float32Array(1);var x0=new Ge,qo=class{constructor(e,t,n=0,s=1/0){this.ray=new Zs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return x0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(x0),this}intersectObject(e,t=!0,n=[]){return Id(e,this,n,t),n.sort(v0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Id(e[s],this,n,t);return n.sort(v0),n}};function v0(i,e){return i.distance-e.distance}function Id(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Id(r[a],e,t,!0)}}var _f=class _f{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};_f.prototype.isMatrix2=!0;var Ld=_f;var Ko=class extends ka{constructor(e=10,t=10,n=4473924,s=8947848){n=new we(n),s=new we(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,g=-o;d<=t;d++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);let _=d===r?n:s;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}let u=new bt;u.setAttribute("position",new it(l,3)),u.setAttribute("color",new it(c,3));let h=new bs({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function ff(i,e,t,n){let s=vv(n);switch(t){case Jd:return i*e;case Jc:return i*e/s.components*s.byteLength;case jc:return i*e/s.components*s.byteLength;case tr:return i*e*2/s.components*s.byteLength;case Qc:return i*e*2/s.components*s.byteLength;case jd:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case eu:return i*e*4/s.components*s.byteLength;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nu:case su:return Math.max(i,16)*Math.max(e,8)/4;case tu:case iu:return Math.max(i,8)*Math.max(e,8)/2;case ru:case au:case lu:case cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ou:case el:case uu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case du:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _u:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Su:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Eu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tu:case Au:case wu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ru:case ku:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tl:case Cu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vv(i){switch(i){case Vn:case Yd:return{byteLength:1,components:1};case Fa:case qd:case Di:return{byteLength:2,components:1};case Kc:case Zc:return{byteLength:2,components:4};case Ni:case qc:case ni:return{byteLength:4,components:1};case Kd:case Zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mv(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ev=`#ifdef USE_ALPHAHASH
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
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Av=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kv=`#ifdef USE_AOMAP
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
#endif`,Cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iv=`#ifdef USE_BATCHING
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
#endif`,Lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uv=`#ifdef USE_IRIDESCENCE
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
#endif`,Ov=`#ifdef USE_BUMPMAP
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$v=`#define PI 3.141592653589793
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
} // validated`,Yv=`vec3 transformedNormal = objectNormal;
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
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eb=`#ifdef USE_ENVMAP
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
#endif`,tb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nb=`#ifdef USE_ENVMAP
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
#endif`,ib=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sb=`#ifdef USE_ENVMAP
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
#endif`,rb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ab=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ob=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cb=`#ifdef USE_GRADIENTMAP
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
}`,ub=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pb=`#ifdef USE_ENVMAP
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
#endif`,mb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xb=`PhysicalMaterial material;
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
#endif`,vb=`uniform sampler2D dfgLUT;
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
}`,bb=`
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
#endif`,Mb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ib=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lb=`#if defined( USE_POINTS_UV )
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
#endif`,Pb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Db=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ub=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ob=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zb=`#ifdef USE_MORPHTARGETS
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
#endif`,Fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xb=`#ifdef USE_NORMALMAP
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
#endif`,$b=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oM=`float getShadowMask() {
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
}`,lM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cM=`#ifdef USE_SKINNING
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
#endif`,uM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hM=`#ifdef USE_SKINNING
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
#endif`,dM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gM=`#ifdef USE_TRANSMISSION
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
#endif`,yM=`#ifdef USE_TRANSMISSION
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,MM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SM=`uniform sampler2D t2D;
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
}`,EM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TM=`uniform float backgroundBlurriness;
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
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RM=`#include <common>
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
}`,kM=`#if DEPTH_PACKING == 3200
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
}`,CM=`#define DISTANCE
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
}`,IM=`#define DISTANCE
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
}`,LM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NM=`uniform float scale;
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
}`,DM=`uniform vec3 diffuse;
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
}`,UM=`#include <common>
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
}`,OM=`uniform vec3 diffuse;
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
}`,zM=`#define LAMBERT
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
}`,FM=`#define LAMBERT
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
}`,BM=`#define MATCAP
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
}`,HM=`#define MATCAP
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
}`,GM=`#define NORMAL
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
}`,VM=`#define NORMAL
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
}`,WM=`#define PHONG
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
}`,XM=`#define PHONG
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
}`,$M=`#define STANDARD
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
}`,YM=`#define STANDARD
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
}`,qM=`#define TOON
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
}`,KM=`#define TOON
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
}`,ZM=`uniform float size;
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
}`,JM=`uniform vec3 diffuse;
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
}`,jM=`#include <common>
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
}`,QM=`uniform vec3 color;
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
}`,eS=`uniform float rotation;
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
}`,tS=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Sv,alphahash_pars_fragment:Ev,alphamap_fragment:Tv,alphamap_pars_fragment:Av,alphatest_fragment:wv,alphatest_pars_fragment:Rv,aomap_fragment:kv,aomap_pars_fragment:Cv,batching_pars_vertex:Iv,batching_vertex:Lv,begin_vertex:Pv,beginnormal_vertex:Nv,bsdfs:Dv,iridescence_fragment:Uv,bumpmap_pars_fragment:Ov,clipping_planes_fragment:zv,clipping_planes_pars_fragment:Fv,clipping_planes_pars_vertex:Bv,clipping_planes_vertex:Hv,color_fragment:Gv,color_pars_fragment:Vv,color_pars_vertex:Wv,color_vertex:Xv,common:$v,defaultnormal_vertex:Yv,displacementmap_pars_vertex:qv,displacementmap_vertex:Kv,emissivemap_fragment:Zv,emissivemap_pars_fragment:Jv,colorspace_fragment:jv,colorspace_pars_fragment:Qv,envmap_fragment:eb,envmap_common_pars_fragment:tb,envmap_pars_fragment:nb,envmap_pars_vertex:ib,envmap_physical_pars_fragment:pb,envmap_vertex:sb,fog_vertex:rb,fog_pars_vertex:ab,fog_fragment:ob,fog_pars_fragment:lb,gradientmap_pars_fragment:cb,lightmap_pars_fragment:ub,lights_lambert_fragment:hb,lights_lambert_pars_fragment:db,lights_pars_begin:fb,lights_toon_fragment:mb,lights_toon_pars_fragment:gb,lights_phong_fragment:yb,lights_phong_pars_fragment:_b,lights_physical_fragment:xb,lights_physical_pars_fragment:vb,lights_fragment_begin:bb,lights_fragment_maps:Mb,lights_fragment_end:Sb,lightprobes_pars_fragment:Eb,logdepthbuf_fragment:Tb,logdepthbuf_pars_fragment:Ab,logdepthbuf_pars_vertex:wb,logdepthbuf_vertex:Rb,map_fragment:kb,map_pars_fragment:Cb,map_particle_fragment:Ib,map_particle_pars_fragment:Lb,metalnessmap_fragment:Pb,metalnessmap_pars_fragment:Nb,morphinstance_vertex:Db,morphcolor_vertex:Ub,morphnormal_vertex:Ob,morphtarget_pars_vertex:zb,morphtarget_vertex:Fb,normal_fragment_begin:Bb,normal_fragment_maps:Hb,normal_pars_fragment:Gb,normal_pars_vertex:Vb,normal_vertex:Wb,normalmap_pars_fragment:Xb,clearcoat_normal_fragment_begin:$b,clearcoat_normal_fragment_maps:Yb,clearcoat_pars_fragment:qb,iridescence_pars_fragment:Kb,opaque_fragment:Zb,packing:Jb,premultiplied_alpha_fragment:jb,project_vertex:Qb,dithering_fragment:eM,dithering_pars_fragment:tM,roughnessmap_fragment:nM,roughnessmap_pars_fragment:iM,shadowmap_pars_fragment:sM,shadowmap_pars_vertex:rM,shadowmap_vertex:aM,shadowmask_pars_fragment:oM,skinbase_vertex:lM,skinning_pars_vertex:cM,skinning_vertex:uM,skinnormal_vertex:hM,specularmap_fragment:dM,specularmap_pars_fragment:fM,tonemapping_fragment:pM,tonemapping_pars_fragment:mM,transmission_fragment:gM,transmission_pars_fragment:yM,uv_pars_fragment:_M,uv_pars_vertex:xM,uv_vertex:vM,worldpos_vertex:bM,background_vert:MM,background_frag:SM,backgroundCube_vert:EM,backgroundCube_frag:TM,cube_vert:AM,cube_frag:wM,depth_vert:RM,depth_frag:kM,distance_vert:CM,distance_frag:IM,equirect_vert:LM,equirect_frag:PM,linedashed_vert:NM,linedashed_frag:DM,meshbasic_vert:UM,meshbasic_frag:OM,meshlambert_vert:zM,meshlambert_frag:FM,meshmatcap_vert:BM,meshmatcap_frag:HM,meshnormal_vert:GM,meshnormal_frag:VM,meshphong_vert:WM,meshphong_frag:XM,meshphysical_vert:$M,meshphysical_frag:YM,meshtoon_vert:qM,meshtoon_frag:KM,points_vert:ZM,points_frag:JM,shadow_vert:jM,shadow_frag:QM,sprite_vert:eS,sprite_frag:tS},Ee={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Qi={basic:{uniforms:Rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Rn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Rn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Rn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new we(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Rn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Rn([Ee.points,Ee.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Rn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Rn([Ee.common,Ee.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Rn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Rn([Ee.sprite,Ee.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Rn([Ee.common,Ee.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Rn([Ee.lights,Ee.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Qi.physical={uniforms:Rn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Pu={r:0,b:0,g:0},nS=new Ge,Ig=new We;Ig.set(-1,0,0,0,1,0,0,0,1);function iS(i,e,t,n,s,r){let a=new we(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture){let v=x.backgroundBlurriness>0;T=e.get(T,v)}return T}function g(x){let T=!1,v=f(x);v===null?m(a,o):v&&v.isColor&&(m(v,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,T){let v=f(T);v&&v.isCubeTexture?(c===void 0&&(c=new Ae(new $t(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Fr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nS.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ig),c.material.toneMapped=Ze.getTransfer(v.colorSpace)!==vt,(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ae(new gi(2,2),new Yi({name:"BackgroundMaterial",uniforms:Fr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,T){x.getRGB(Pu,uf(i)),t.buffers.color.setClear(Pu.r,Pu.g,Pu.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,T=1){a.set(x),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:g,addToRenderList:_,dispose:p}}function sS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,z,U,k,G){let $=!1,B=h(N,k,U,z);r!==B&&(r=B,c(r.object)),$=f(N,k,U,G),$&&g(N,k,U,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,v(N,z,U,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,z,U,k){let G=k.wireframe===!0,$=n[z.id];$===void 0&&($={},n[z.id]=$);let B=N.isInstancedMesh===!0?N.id:0,se=$[B];se===void 0&&(se={},$[B]=se);let q=se[U.id];q===void 0&&(q={},se[U.id]=q);let I=q[G];return I===void 0&&(I=d(l()),q[G]=I),I}function d(N){let z=[],U=[],k=[];for(let G=0;G<t;G++)z[G]=0,U[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:U,attributeDivisors:k,object:N,attributes:{},index:null}}function f(N,z,U,k){let G=r.attributes,$=z.attributes,B=0,se=U.getAttributes();for(let q in se)if(se[q].location>=0){let F=G[q],Z=$[q];if(Z===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),F===void 0||F.attribute!==Z||Z&&F.data!==Z.data)return!0;B++}return r.attributesNum!==B||r.index!==k}function g(N,z,U,k){let G={},$=z.attributes,B=0,se=U.getAttributes();for(let q in se)if(se[q].location>=0){let F=$[q];F===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(F=N.instanceColor));let Z={};Z.attribute=F,F&&F.data&&(Z.data=F.data),G[q]=Z,B++}r.attributes=G,r.attributesNum=B,r.index=k}function _(){let N=r.newAttributes;for(let z=0,U=N.length;z<U;z++)N[z]=0}function m(N){p(N,0)}function p(N,z){let U=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;U[N]=1,k[N]===0&&(i.enableVertexAttribArray(N),k[N]=1),G[N]!==z&&(i.vertexAttribDivisor(N,z),G[N]=z)}function x(){let N=r.newAttributes,z=r.enabledAttributes;for(let U=0,k=z.length;U<k;U++)z[U]!==N[U]&&(i.disableVertexAttribArray(U),z[U]=0)}function T(N,z,U,k,G,$,B){B===!0?i.vertexAttribIPointer(N,z,U,G,$):i.vertexAttribPointer(N,z,U,k,G,$)}function v(N,z,U,k){_();let G=k.attributes,$=U.getAttributes(),B=z.defaultAttributeValues;for(let se in $){let q=$[se];if(q.location>=0){let I=G[se];if(I===void 0&&(se==="instanceMatrix"&&N.instanceMatrix&&(I=N.instanceMatrix),se==="instanceColor"&&N.instanceColor&&(I=N.instanceColor)),I!==void 0){let F=I.normalized,Z=I.itemSize,ne=e.get(I);if(ne===void 0)continue;let H=ne.buffer,j=ne.type,le=ne.bytesPerElement,he=j===i.INT||j===i.UNSIGNED_INT||I.gpuType===qc;if(I.isInterleavedBufferAttribute){let ae=I.data,be=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,mt=I.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Fe=0;Fe<q.locationSize;Fe++)p(q.location+Fe,ae.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Fe=0;Fe<q.locationSize;Fe++)m(q.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Fe=0;Fe<q.locationSize;Fe++)T(q.location+Fe,Z/q.locationSize,j,F,be*le,(mt+Z/q.locationSize*Fe)*le,he)}else{if(I.isInstancedBufferAttribute){for(let ae=0;ae<q.locationSize;ae++)p(q.location+ae,I.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let ae=0;ae<q.locationSize;ae++)m(q.location+ae);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ae=0;ae<q.locationSize;ae++)T(q.location+ae,Z/q.locationSize,j,F,Z*le,Z/q.locationSize*ae*le,he)}}else if(B!==void 0){let F=B[se];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(q.location,F);break;case 3:i.vertexAttrib3fv(q.location,F);break;case 4:i.vertexAttrib4fv(q.location,F);break;default:i.vertexAttrib1fv(q.location,F)}}}}x()}function S(){C();for(let N in n){let z=n[N];for(let U in z){let k=z[U];for(let G in k){let $=k[G];for(let B in $)u($[B].object),delete $[B];delete k[G]}}delete n[N]}}function A(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let U in z){let k=z[U];for(let G in k){let $=k[G];for(let B in $)u($[B].object),delete $[B];delete k[G]}}delete n[N.id]}function y(N){for(let z in n){let U=n[z];for(let k in U){let G=U[k];if(G[N.id]===void 0)continue;let $=G[N.id];for(let B in $)u($[B].object),delete $[B];delete G[N.id]}}}function b(N){for(let z in n){let U=n[z],k=N.isInstancedMesh===!0?N.id:0,G=U[k];if(G!==void 0){for(let $ in G){let B=G[$];for(let se in B)u(B[se].object),delete B[se];delete G[$]}delete U[k],Object.keys(U).length===0&&delete n[z]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function rS(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function aS(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Wn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===Di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Vn&&y!==ni&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Pe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:v,maxSamples:S,samples:A}}function oS(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Qn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let x=r?0:n,T=x*4,v=p.clippingState||null;l.value=v,v=u(g,d,T,f);for(let S=0;S!==T;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,v=f;T!==_;++T,v+=4)a.copy(h[T]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var rl=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $t(5,5,5),r=new Yi({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Nr});r.uniforms.tEquirect.value=t;let a=new Ae(s,r),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=tn),new Na(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},cg=256,lS=3,cS=20,Lg=256,Pg=16,uS=3,hS=new P,dS=new we,Du=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Na(1,10,null),this._boxMesh=new Ae(new $t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=hS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(dS));let m=new Na(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cg,of(e))}_fromTexture(e,t){e.mapping===Ur||e.mapping===Oa?this._setSize(e.image.length===0?cg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ug(e,!1,!1),n=Math.log2(e)-lS;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ug(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ur||e.mapping===Oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=dg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fS(),this._integrationMaterial=pS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Pg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-uS)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Lg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function ug(i,e,t){return new rl(i,{minFilter:xi,generateMipmaps:e,type:Di,colorSpace:_n,depthBuffer:t})}function al(i,e,t){return new Yi({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:vn,blending:Nr,depthTest:!1,depthWrite:!1})}function fS(){return al("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lg}u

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
	`)}function pS(){return al("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pg}},`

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
	`)}function mS(){return al("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cS}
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
	`)}function hg(){return al("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dg(){return al("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Xc||f===$c)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new rl(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Xc||f===$c,_=f===Ur||f===Oa;if(g||_){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Du(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return g&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Du(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===Xc?d.mapping=Ur:f===$c&&(d.mapping=Oa),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function yS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Sr("WebGLRenderer: "+n+" extension not supported."),s}}}function _S(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function h(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=_!==null?_.array.length:m.array.length/3-1,T=m.count>=65535?Io:Co,v=new T(Math.ceil(x/3)*6,1),S=v.array;if(_!==null){let y=_.array;p=_.version;for(let b=0,C=0;b<x;b+=3){let R=y[b+0],N=y[b+1],z=y[b+2];S[C++]=R,S[C++]=N,S[C++]=N,S[C++]=z,S[C++]=z,S[C++]=R}}else{p=m.version;for(let y=0,b=0;y<x;y+=3){let C=y+0,R=y+1,N=y+2;S[b++]=C,S[b++]=R,S[b++]=R,S[b++]=N,S[b++]=N,S[b++]=C}}v.version=p;let A=r.get(g);A&&e.remove(A),r.set(g,v)}function d(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function xS(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function vS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bS(i,e,t){let n=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let C=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let v=o.attributes.position.count*T,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*S*4*h),y=new wo(A,v,S,h);y.type=ni,y.needsUpdate=!0;let b=T*4;for(let R=0;R<h;R++){let N=m[R],z=p[R],U=x[R],k=v*S*4*R;for(let G=0;G<N.count;G++){let $=G*b;f===!0&&(s.fromBufferAttribute(N,G),A[k+$+0]=s.x,A[k+$+1]=s.y,A[k+$+2]=s.z,A[k+$+3]=0),g===!0&&(s.fromBufferAttribute(z,G),A[k+$+4]=s.x,A[k+$+5]=s.y,A[k+$+6]=s.z,A[k+$+7]=0),_===!0&&(s.fromBufferAttribute(U,G),A[k+$+8]=s.x,A[k+$+9]=s.y,A[k+$+10]=s.z,A[k+$+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new Ue(v,S)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function MS(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var SS={[Fd]:"LINEAR_TONE_MAPPING",[Bd]:"REINHARD_TONE_MAPPING",[Hd]:"CINEON_TONE_MAPPING",[Gd]:"ACES_FILMIC_TONE_MAPPING",[Wd]:"AGX_TONE_MAPPING",[Xd]:"NEUTRAL_TONE_MAPPING",[Vd]:"CUSTOM_TONE_MAPPING"};function ES(i,e,t,n,s,r){let a=new ei(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new bt;u.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new it([0,2,0,0,2,0],2));let h=new Lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ae(u,h),f=new ks(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,x=null,T=[],v=!1;this.setSize=function(S,A){a.setSize(S,A),o!==null&&o.setSize(S,A),l!==null&&l.setSize(S,A);for(let y=0;y<T.length;y++){let b=T[y];b.setSize&&b.setSize(S,A)}},this.setEffects=function(S){T=S,v=T.length>0&&T[0].isRenderPass===!0;let A=a.width,y=a.height;T.length>0&&o===null&&(o=new ei(A,y,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new ei(A,y,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&T.some(C=>C.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ss(A,y),r===!0&&(c.format=Cs,c.type=zr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let C=0;C<T.length;C++){let R=T[C];R.setSize&&R.setSize(A,y),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,A){if(m||S.toneMapping===Zi&&T.length===0)return!1;if(x=A,A!==null){let y=A.width,b=A.height;(a.width!==y||a.height!==b)&&this.setSize(y,b)}return v===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=Zi,!0},this.hasRenderPass=function(){return v},this.end=function(S,A){S.toneMapping=p,m=!0;let y=a,b=o;for(let C=0;C<T.length;C++){let R=T[C];R.enabled!==!1&&(R.render(S,b,y,A),R.needsSwap!==!1&&(y=b,b=b===o?l:o))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,h.defines={},Ze.getTransfer(g)===vt&&(h.defines.SRGB_TRANSFER="");let C=SS[_];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(x),S.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Ng=new dn,Dg=new Ss(1,1),Ug=new Oo(1),Og=new wo,zg=new Rc,Fg=new Uo,fg=[],pg=[],mg=new Float32Array(16),gg=new Float32Array(9),yg=new Float32Array(4);function Va(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fg[s];if(r===void 0&&(r=new Float32Array(s),fg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ou(i,e){let t=pg[e];t===void 0&&(t=new Int32Array(e),pg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function TS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function AS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function wS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function RS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function kS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;yg.set(n),i.uniformMatrix2fv(this.addr,!1,yg),sn(t,n)}}function CS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;gg.set(n),i.uniformMatrix3fv(this.addr,!1,gg),sn(t,n)}}function IS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;mg.set(n),i.uniformMatrix4fv(this.addr,!1,mg),sn(t,n)}}function LS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function PS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function NS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function DS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function US(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function OS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function zS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function FS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function zu(i){return i.version===0&&(i.compareFunction=nf,i.needsUpdate=!0),i}function BS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zu(Dg):r=Ng,t.setTexture2D(e||r,s)}function HS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zg,s)}function GS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zu(Ug):r=Fg,t.setTextureCube(e||r,s)}function VS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Og,s)}function WS(i){switch(i){case 5126:return TS;case 35664:return AS;case 35665:return wS;case 35666:return RS;case 35674:return kS;case 35675:return CS;case 35676:return IS;case 5124:case 35670:return LS;case 35667:case 35671:return PS;case 35668:case 35672:return NS;case 35669:case 35673:return DS;case 5125:return US;case 36294:return OS;case 36295:return zS;case 36296:return FS;case 35678:case 36198:case 36298:case 36306:case 35682:return BS;case 35679:case 36299:case 36307:return HS;case 35680:case 36300:case 36308:case 36293:return GS;case 36289:case 36303:case 36311:case 36292:return VS}}function XS(i,e){i.uniform1fv(this.addr,e)}function $S(i,e){let t=Va(e,this.size,2);i.uniform2fv(this.addr,t)}function YS(i,e){let t=Va(e,this.size,3);i.uniform3fv(this.addr,t)}function qS(i,e){let t=Va(e,this.size,4);i.uniform4fv(this.addr,t)}function KS(i,e){let t=Va(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ZS(i,e){let t=Va(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function JS(i,e){let t=Va(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jS(i,e){i.uniform1iv(this.addr,e)}function QS(i,e){i.uniform2iv(this.addr,e)}function eE(i,e){i.uniform3iv(this.addr,e)}function tE(i,e){i.uniform4iv(this.addr,e)}function nE(i,e){i.uniform1uiv(this.addr,e)}function iE(i,e){i.uniform2uiv(this.addr,e)}function sE(i,e){i.uniform3uiv(this.addr,e)}function rE(i,e){i.uniform4uiv(this.addr,e)}function aE(i,e,t){let n=this.cache,s=e.length,r=Ou(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zu(Dg):a=Ng;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function oE(i,e,t){let n=this.cache,s=e.length,r=Ou(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zg,r[a])}function lE(i,e,t){let n=this.cache,s=e.length,r=Ou(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zu(Ug):a=Fg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function cE(i,e,t){let n=this.cache,s=e.length,r=Ou(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Og,r[a])}function uE(i){switch(i){case 5126:return XS;case 35664:return $S;case 35665:return YS;case 35666:return qS;case 35674:return KS;case 35675:return ZS;case 35676:return JS;case 5124:case 35670:return jS;case 35667:case 35671:return QS;case 35668:case 35672:return eE;case 35669:case 35673:return tE;case 5125:return nE;case 36294:return iE;case 36295:return sE;case 36296:return rE;case 35678:case 36198:case 36298:case 36306:case 35682:return aE;case 35679:case 36299:case 36307:return oE;case 35680:case 36300:case 36308:case 36293:return lE;case 36289:case 36303:case 36311:case 36292:return cE}}var bf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=WS(t.type)}},Mf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uE(t.type)}},Sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xf=/(\w+)(\])?(\[|\.)?/g;function _g(i,e){i.seq.push(e),i.map[e.id]=e}function hE(i,e,t){let n=i.name,s=n.length;for(xf.lastIndex=0;;){let r=xf.exec(n),a=xf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_g(t,c===void 0?new bf(o,i,e):new Mf(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Sf(o),_g(t,h)),t=h}}}var Ga=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);hE(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function xg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dE=37297,fE=0;function pE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vg=new We;function mE(i){Ze._getMatrix(vg,Ze.workingColorSpace,i);let e=`mat3( ${vg.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case To:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pE(i.getShaderSource(e),o)}else return r}function gE(i,e){let t=mE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yE={[Fd]:"Linear",[Bd]:"Reinhard",[Hd]:"Cineon",[Gd]:"ACESFilmic",[Wd]:"AgX",[Xd]:"Neutral",[Vd]:"Custom"};function _E(i,e){let t=yE[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nu=new P;function xE(){Ze.getLuminanceCoefficients(Nu);let i=Nu.x.toFixed(4),e=Nu.y.toFixed(4),t=Nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function bE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ME(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function sl(i){return i!==""}function Mg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var SE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ef(i){return i.replace(SE,EE)}function EE(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ef(t)}var TE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eg(i){return i.replace(TE,AE)}function AE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var wE={[Pr]:"SHADOWMAP_TYPE_PCF",[Da]:"SHADOWMAP_TYPE_VSM"};function RE(i){return wE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kE={[Oa]:"ENVMAP_MODE_REFRACTION"};function CE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var IE={[Wc]:"ENVMAP_BLENDING_MULTIPLY",[G0]:"ENVMAP_BLENDING_MIX",[V0]:"ENVMAP_BLENDING_ADD"};function LE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":IE[i.combine]||"ENVMAP_BLENDING_NONE"}function PE(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=RE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=CE(t),h=LE(t),d=vE(t),f=bE(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sl).join(`
`),m.length>0&&(m+=`
`)):(_=[Tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),m=[Tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?tt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?_E("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,gE("linearToOutputTexel",t.outputColorSpace),xE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sl).join(`
`)),a=Ef(a),a=Mg(a,t),a=Sg(a,t),o=Ef(o),o=Mg(o,t),o=Sg(o,t),a=Eg(a),o=Eg(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+_+a,T=p+m+o,v=xg(s,s.VERTEX_SHADER,x),S=xg(s,s.FRAGMENT_SHADER,T);s.attachShader(g,v),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(S)||"",k=N.trim(),G=z.trim(),$=U.trim(),B=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,S);else{let q=bg(s,v,"vertex"),I=bg(s,S,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+q+`
`+I)}else k!==""?Pe("WebGLProgram: Program Info Log:",k):(G===""||$==="")&&(se=!1);se&&(R.diagnostics={runnable:B,programLog:k,vertexShader:{log:G,prefix:_},fragmentShader:{log:$,prefix:m}})}s.deleteShader(v),s.deleteShader(S),y=new Ga(s,g),b=ME(s,g)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,dE)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fE++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=S,this}var NE=0,Tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Af(e),t.set(e,n)),n}},Af=class{constructor(e){this.id=NE++,this.code=e,this.usedTimes=0}};function DE(i){return i===tr||i===el||i===tl}function UE(i,e,t,n,s,r){let a=new Ta,o=new Tf,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,b,C,R,N,z){let U=R.fog,k=N.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,B=e.get(y.envMap||G,$),se=d[y.type],q=n.precision;y.precision!==null&&(q=n.getMaxPrecision(y.precision),q!==y.precision&&Pe("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let I=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,F=I!==void 0?I.length:0,Z=0;k.morphAttributes.position!==void 0&&(Z=1),k.morphAttributes.normal!==void 0&&(Z=2),k.morphAttributes.color!==void 0&&(Z=3);let ne,H,j,le;if(se){let Se=Qi[se];ne=Se.vertexShader,H=Se.fragmentShader}else{ne=y.vertexShader,H=y.fragmentShader;let Se=o.getVertexShaderStage(y),St=o.getFragmentShaderStage(y);o.update(y,Se,St),j=Se.id,le=St.id}let he=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),be=N.isInstancedMesh===!0,mt=N.isBatchedMesh===!0,Fe=!!y.map,gt=!!y.matcap,Mt=!!B,Qe=Mt&&B.isPMREMTexture===!0,pn=!!y.aoMap,Qt=!!y.lightMap,zn=!!y.bumpMap&&y.wireframe===!1,Ft=!!y.normalMap,Fi=!!y.displacementMap,on=!!y.emissiveMap,li=!!y.metalnessMap,ci=!!y.roughnessMap,ui=y.anisotropy>0,O=y.clearcoat>0,hi=y.diffuseRoughness>0,Dt=y.dispersion>0,Ut=y.retroreflectivity>0,ve=y.iridescence>0,en=y.sheen>0,He=y.transmission>0,Xe=ui&&!!y.anisotropyMap,w=O&&!!y.clearcoatMap,M=O&&!!y.clearcoatNormalMap,W=O&&!!y.clearcoatRoughnessMap,oe=hi&&!!y.diffuseRoughnessMap,te=ve&&!!y.iridescenceMap,fe=ve&&!!y.iridescenceThicknessMap,_e=en&&!!y.sheenColorMap,J=en&&!!y.sheenRoughnessMap,Q=!!y.specularMap,me=!!y.specularColorMap,L=!!y.specularIntensityMap,ee=He&&!!y.transmissionMap,K=He&&!!y.thicknessMap,ge=!!y.gradientMap,de=!!y.alphaMap,pe=y.alphaTest>0,Ne=!!y.alphaHash,et=!!y.extensions,ce=Zi;y.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(ce=i.toneMapping);let ze=Qe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ke={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:ne,fragmentShader:H,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:le,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:mt,batchingColor:mt&&N._colorsTexture!==null,instancing:be,instancingColor:be&&N.instanceColor!==null,instancingMorph:be&&N.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Fe,matcap:gt,envMap:Mt,envMapMode:Mt&&B.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?ze.length-1:null,envMapSize:Qe?ze[0].width:null,aoMap:pn,lightMap:Qt,bumpMap:zn,normalMap:Ft,displacementMap:Fi,emissiveMap:on,normalMapObjectSpace:Ft&&y.normalMapType===Y0,normalMapTangentSpace:Ft&&y.normalMapType===Ha,packedNormalMap:Ft&&y.normalMapType===Ha&&DE(y.normalMap.format),metalnessMap:li,roughnessMap:ci,anisotropy:ui,anisotropyMap:Xe,clearcoat:O,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:hi,diffuseRoughnessMap:oe,dispersion:Dt,retroreflection:Ut,iridescence:ve,iridescenceMap:te,iridescenceThicknessMap:fe,sheen:en,sheenColorMap:_e,sheenRoughnessMap:J,specularMap:Q,specularColorMap:me,specularIntensityMap:L,transmission:He,transmissionMap:ee,thicknessMap:K,gradientMap:ge,opaque:y.transparent===!1&&y.blending===Ua&&y.alphaToCoverage===!1,alphaMap:de,alphaTest:pe,alphaHash:Ne,combine:y.combine,mapUv:Fe&&f(y.map.channel),aoMapUv:pn&&f(y.aoMap.channel),lightMapUv:Qt&&f(y.lightMap.channel),bumpMapUv:zn&&f(y.bumpMap.channel),normalMapUv:Ft&&f(y.normalMap.channel),displacementMapUv:Fi&&f(y.displacementMap.channel),emissiveMapUv:on&&f(y.emissiveMap.channel),metalnessMapUv:li&&f(y.metalnessMap.channel),roughnessMapUv:ci&&f(y.roughnessMap.channel),anisotropyMapUv:Xe&&f(y.anisotropyMap.channel),clearcoatMapUv:w&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(y.sheenRoughnessMap.channel),specularMapUv:Q&&f(y.specularMap.channel),specularColorMapUv:me&&f(y.specularColorMap.channel),specularIntensityMapUv:L&&f(y.specularIntensityMap.channel),transmissionMapUv:ee&&f(y.transmissionMap.channel),thicknessMapUv:K&&f(y.thicknessMap.channel),alphaMapUv:de&&f(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ft||ui),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Fe||de),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&Ft===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Z,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Fe&&y.map.isVideoTexture===!0&&Ze.getTransfer(y.map.colorSpace)===vt,decodeVideoTextureEmissive:on&&y.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(y.emissiveMap.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===bn,flipSided:y.side===vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:et&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&y.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function _(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)b.push(C),b.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(b,y),p(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function p(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let b=d[y.type],C;if(b){let R=Qi[b];C=ag.clone(R.uniforms)}else C=y.uniforms;return C}function T(y,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new PE(i,b,y,s),c.push(C),u.set(b,C)),C}function v(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:T,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:A}}function OE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ag(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,m,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=m,x.group=p),e++,x}function l(d,f,g,_,m,p,x){x.reversedDepth===!0&&(m=-m);let T=o(d,f,g,_,m,p);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(d,f,g,_,m,p){let x=o(d,f,g,_,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||zE),n.length>1&&n.sort(f||Ag),s.length>1&&s.sort(f||Ag)}function h(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function FE(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new wg,i.set(n,[a])):s>=r.length?(a=new wg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function BE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new we};break;case"SpotLight":t={position:new P,direction:new P,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function HE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var GE=0;function VE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function WE(i){let e=new BE,t=HE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Ge,a=new Ge;function o(c){let u=0,h=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,T=0,v=0,S=0,A=0,y=0,b=0,C=0,R=0;c.sort(VE);for(let z=0,U=c.length;z<U;z++){let k=c[z],G=k.color,$=k.intensity,B=k.distance,se=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===tr?se=k.shadow.map.texture:se=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=G.r*$,h+=G.g*$,d+=G.b*$;else if(k.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(k.sh.coefficients[q],$);R++}else if(k.isSunLight){let q=e.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let I=k.shadow,F=t.get(k);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[g]=F,n.sunShadowMap[g]=se;let Z=I.getViewportCount();for(let ne=0;ne<Z;ne++)n.sunShadowMatrix[_+ne]=I.getMatrix(ne),n.sunShadowCascade[_+ne]=I._cascadeData[ne];_+=Z,g++}n.sun[f]=q,f++}else if(k.isDirectionalLight){let q=e.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let I=k.shadow,F=t.get(k);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,n.directionalShadow[m]=F,n.directionalShadowMap[m]=se,n.directionalShadowMatrix[m]=k.shadow.matrix,S++}n.directional[m]=q,m++}else if(k.isSpotLight){let q=e.get(k);q.position.setFromMatrixPosition(k.matrixWorld),q.color.copy(G).multiplyScalar($),q.distance=B,q.coneCos=Math.cos(k.angle),q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),q.decay=k.decay,n.spot[x]=q;let I=k.shadow;if(k.map&&(n.spotLightMap[b]=k.map,b++,I.updateMatrices(k),k.castShadow&&C++),n.spotLightMatrix[x]=I.matrix,k.castShadow){let F=t.get(k);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=se,y++}x++}else if(k.isRectAreaLight){let q=e.get(k);q.color.copy(G).multiplyScalar($),q.halfWidth.set(k.width*.5,0,0),q.halfHeight.set(0,k.height*.5,0),n.rectArea[T]=q,T++}else if(k.isPointLight){let q=e.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),q.distance=k.distance,q.decay=k.decay,k.castShadow){let I=k.shadow,F=t.get(k);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,F.shadowCameraNear=I.camera.near,F.shadowCameraFar=I.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=se,n.pointShadowMatrix[p]=k.shadow.matrix,A++}n.point[p]=q,p++}else if(k.isHemisphereLight){let q=e.get(k);q.skyColor.copy(k.color).multiplyScalar($),q.groundColor.copy(k.groundColor).multiplyScalar($),n.hemi[v]=q,v++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==x||N.rectAreaLength!==T||N.hemiLength!==v||N.numSunShadows!==g||N.numDirectionalShadows!==S||N.numPointShadows!==A||N.numSpotShadows!==y||N.numSpotMaps!==b||N.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=T,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=x,N.rectAreaLength=T,N.hemiLength=v,N.numSunShadows=g,N.numDirectionalShadows=S,N.numPointShadows=A,N.numSpotShadows=y,N.numSpotMaps=b,N.numLightProbes=R,n.version=GE++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let x=0,T=c.length;x<T;x++){let v=c[x];if(v.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),h++}else if(v.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),d++}else if(v.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Rg(i){let e=new WE(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function XE(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Rg(i),e.set(s,[o])):r>=a.length?(o=new Rg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var $E=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YE=`uniform sampler2D shadow_pass;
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
}`,qE=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],KE=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],kg=new Ge,il=new P,vf=new P;function ZE(i,e,t){let n=new Qs,s=new Ue,r=new Ue,a=new Et,o=new Pc,l=new Nc,c={},u=t.maxTextureSize,h={[Ki]:vn,[vn]:Ki,[bn]:bn},d=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:$E,fragmentShader:YE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let p=this.type;this.render=function(A,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===S0&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Nr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let U=p!==this.type;U&&y.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=A.length;k<G;k++){let $=A[k],B=$.shadow;if(B===void 0){Pe("WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let se=B.getFrameExtents();s.multiply(se),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,B.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||U===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Da){if($.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ei(s.x,s.y,{format:tr,type:Di,minFilter:tn,magFilter:tn,generateMipmaps:!1}),B.map.texture.name=$.name+".shadowMap",B.map.depthTexture=new Ss(s.x,s.y,ni),B.map.depthTexture.name=$.name+".shadowMapDepth",B.map.depthTexture.format=_s,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Gt,B.map.depthTexture.magFilter=Gt}else $.isPointLight?(B.map=new rl(s.x),B.map.depthTexture=new Oo(s.x,Ni)):(B.map=new ei(s.x,s.y),B.map.depthTexture=new Ss(s.x,s.y,Ni)),B.map.depthTexture.name=$.name+".shadowMap",B.map.depthTexture.format=_s,this.type===Pr?(B.map.depthTexture.compareFunction=q?tf:ef,B.map.depthTexture.minFilter=tn,B.map.depthTexture.magFilter=tn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Gt,B.map.depthTexture.magFilter=Gt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let I=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();$.isPointLight!==!0&&B.updateMatrices($,b);let F=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Z=0;Z<I;Z++){let ne=B.getCamera(Z);if($.isPointLight){let H=B.camera,j=B.matrix,le=$.distance||H.far;le!==H.far&&(H.far=le,H.updateProjectionMatrix()),il.setFromMatrixPosition($.matrixWorld),H.position.copy(il),vf.copy(H.position),vf.add(qE[Z]),H.up.copy(KE[Z]),H.lookAt(vf),H.updateMatrixWorld(),j.makeTranslation(-il.x,-il.y,-il.z),kg.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),B._frustum.setFromProjectionMatrix(kg,H.coordinateSystem,H.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(B.map),i.clear());let H=B.getViewport(Z);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),z.viewport(a)}n=B.getFrustum(Z),v(y,b,ne,$,F,this.type)}B.isPointLightShadow!==!0&&this.type===Da&&x(B,b),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,N)};function x(A,y){let b=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new ei(s.x,s.y,{format:tr,type:Di}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(y,null,b,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(y,null,b,f,_,null)}function T(A,y,b,C){let R=null,N=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let z=R.uuid,U=y.uuid,k=c[z];k===void 0&&(k={},c[z]=k);let G=k[U];G===void 0&&(G=R.clone(),k[U]=G,y.addEventListener("dispose",S)),R=G}if(R.visible=y.visible,R.wireframe=y.wireframe,C===Da?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:h[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=i.properties.get(R);z.light=b}return R}function v(A,y,b,C,R,N){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===Da)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let k=e.update(A),G=A.material;if(Array.isArray(G)){let $=k.groups;for(let B=0,se=$.length;B<se;B++){let q=$[B],I=G[q.materialIndex];if(I&&I.visible){let F=T(A,I,C,N);A.onBeforeShadow(i,A,y,b,k,F,q),i.renderBufferDirect(b,null,k,F,A,q),A.onAfterShadow(i,A,y,b,k,F,q)}}}else if(G.visible){let $=T(A,G,C,N);A.onBeforeShadow(i,A,y,b,k,$,null),i.renderBufferDirect(b,null,k,$,A,null),A.onAfterShadow(i,A,y,b,k,$,null)}}let U=A.children;for(let k=0,G=U.length;k<G;k++)v(U[k],y,b,C,R,N)}function S(A){A.target.removeEventListener("dispose",S);for(let b in c){let C=c[b],R=A.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function JE(i,e){function t(){let L=!1,ee=new Et,K=null,ge=new Et(0,0,0,0);return{setMask:function(de){K!==de&&!L&&(i.colorMask(de,de,de,de),K=de)},setLocked:function(de){L=de},setClear:function(de,pe,Ne,et,ce){ce===!0&&(de*=et,pe*=et,Ne*=et),ee.set(de,pe,Ne,et),ge.equals(ee)===!1&&(i.clearColor(de,pe,Ne,et),ge.copy(ee))},reset:function(){L=!1,K=null,ge.set(-1,0,0,0)}}}function n(){let L=!1,ee=!1,K=null,ge=null,de=null;return{setReversed:function(pe){if(ee!==pe){let Ne=e.get("EXT_clip_control");pe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ee=pe;let et=de;de=null,this.setClear(et)}},getReversed:function(){return ee},setTest:function(pe){pe?ae(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(pe){K!==pe&&!L&&(i.depthMask(pe),K=pe)},setFunc:function(pe){if(ee&&(pe=ig[pe]),ge!==pe){switch(pe){case xc:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case xa:i.depthFunc(i.LEQUAL);break;case Mc:i.depthFunc(i.EQUAL);break;case Sc:i.depthFunc(i.GEQUAL);break;case Ec:i.depthFunc(i.GREATER);break;case Tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=pe}},setLocked:function(pe){L=pe},setClear:function(pe){de!==pe&&(de=pe,ee&&(pe=1-pe),i.clearDepth(pe))},reset:function(){L=!1,K=null,ge=null,de=null,ee=!1}}}function s(){let L=!1,ee=null,K=null,ge=null,de=null,pe=null,Ne=null,et=null,ce=null;return{setTest:function(ze){L||(ze?ae(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(ze){ee!==ze&&!L&&(i.stencilMask(ze),ee=ze)},setFunc:function(ze,Ke,Se){(K!==ze||ge!==Ke||de!==Se)&&(i.stencilFunc(ze,Ke,Se),K=ze,ge=Ke,de=Se)},setOp:function(ze,Ke,Se){(pe!==ze||Ne!==Ke||et!==Se)&&(i.stencilOp(ze,Ke,Se),pe=ze,Ne=Ke,et=Se)},setLocked:function(ze){L=ze},setClear:function(ze){ce!==ze&&(i.clearStencil(ze),ce=ze)},reset:function(){L=!1,ee=null,K=null,ge=null,de=null,pe=null,Ne=null,et=null,ce=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,T=null,v=null,S=null,A=null,y=null,b=new we(0,0,0),C=0,R=!1,N=null,z=null,U=null,k=null,G=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,se=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=se>=1):q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=se>=2);let I=null,F={},Z=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),H=new Et().fromArray(Z),j=new Et().fromArray(ne);function le(L,ee,K,ge){let de=new Uint8Array(4),pe=i.createTexture();i.bindTexture(L,pe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<K;Ne++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ee+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return pe}let he={};he[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(xa),zn(!1),Ft(Pd),ae(i.CULL_FACE),pn(Nr);function ae(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function be(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function mt(L,ee){return d[L]!==ee?(i.bindFramebuffer(L,ee),d[L]=ee,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ee),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Fe(L,ee){let K=g,ge=!1;if(L){K=f.get(ee),K===void 0&&(K=[],f.set(ee,K));let de=L.textures;if(K.length!==de.length||K[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ne=de.length;pe<Ne;pe++)K[pe]=i.COLOR_ATTACHMENT0+pe;K.length=de.length,ge=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ge=!0);ge&&i.drawBuffers(K)}function gt(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let Mt={[Dr]:i.FUNC_ADD,[T0]:i.FUNC_SUBTRACT,[A0]:i.FUNC_REVERSE_SUBTRACT};Mt[w0]=i.MIN,Mt[R0]=i.MAX;let Qe={[k0]:i.ZERO,[C0]:i.ONE,[I0]:i.SRC_COLOR,[Od]:i.SRC_ALPHA,[O0]:i.SRC_ALPHA_SATURATE,[D0]:i.DST_COLOR,[P0]:i.DST_ALPHA,[L0]:i.ONE_MINUS_SRC_COLOR,[zd]:i.ONE_MINUS_SRC_ALPHA,[U0]:i.ONE_MINUS_DST_COLOR,[N0]:i.ONE_MINUS_DST_ALPHA,[z0]:i.CONSTANT_COLOR,[F0]:i.ONE_MINUS_CONSTANT_COLOR,[B0]:i.CONSTANT_ALPHA,[H0]:i.ONE_MINUS_CONSTANT_ALPHA};function pn(L,ee,K,ge,de,pe,Ne,et,ce,ze){if(L===Nr){m===!0&&(be(i.BLEND),m=!1);return}if(m===!1&&(ae(i.BLEND),m=!0),L!==E0){if(L!==p||ze!==R){if((x!==Dr||S!==Dr)&&(i.blendEquation(i.FUNC_ADD),x=Dr,S=Dr),ze)switch(L){case Ua:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nd:i.blendFunc(i.ONE,i.ONE);break;case Dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ud:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",L);break}else switch(L){case Ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dd:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ud:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",L);break}T=null,v=null,A=null,y=null,b.set(0,0,0),C=0,p=L,R=ze}return}de=de||ee,pe=pe||K,Ne=Ne||ge,(ee!==x||de!==S)&&(i.blendEquationSeparate(Mt[ee],Mt[de]),x=ee,S=de),(K!==T||ge!==v||pe!==A||Ne!==y)&&(i.blendFuncSeparate(Qe[K],Qe[ge],Qe[pe],Qe[Ne]),T=K,v=ge,A=pe,y=Ne),(et.equals(b)===!1||ce!==C)&&(i.blendColor(et.r,et.g,et.b,ce),b.copy(et),C=ce),p=L,R=!1}function Qt(L,ee){L.side===bn?be(i.CULL_FACE):ae(i.CULL_FACE);let K=L.side===vn;ee&&(K=!K),zn(K),L.blending===Ua&&L.transparent===!1?pn(Nr):pn(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ge=L.stencilWrite;o.setTest(ge),ge&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),on(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function zn(L){N!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),N=L)}function Ft(L){L!==b0?(ae(i.CULL_FACE),L!==z&&(L===Pd?i.cullFace(i.BACK):L===M0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),z=L}function Fi(L){L!==U&&(B&&i.lineWidth(L),U=L)}function on(L,ee,K){L?(ae(i.POLYGON_OFFSET_FILL),(k!==ee||G!==K)&&(k=ee,G=K,a.getReversed()&&(ee=-ee,K=-K),i.polygonOffset(ee,K))):be(i.POLYGON_OFFSET_FILL)}function li(L){L?ae(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function ci(L){L===void 0&&(L=i.TEXTURE0+$-1),I!==L&&(i.activeTexture(L),I=L)}function ui(L,ee,K){K===void 0&&(I===null?K=i.TEXTURE0+$-1:K=I);let ge=F[K];ge===void 0&&(ge={type:void 0,texture:void 0},F[K]=ge),(ge.type!==L||ge.texture!==ee)&&(I!==K&&(i.activeTexture(K),I=K),i.bindTexture(L,ee||he[L]),ge.type=L,ge.texture=ee)}function O(){let L=F[I];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function hi(){try{i.compressedTexImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Ut(){try{i.texSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function ve(){try{i.texSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function en(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Xe(){try{i.texStorage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function w(){try{i.texStorage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function M(){try{i.texImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function W(){try{i.texImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function oe(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function te(L,ee){h[L]!==ee&&(i.pixelStorei(L,ee),h[L]=ee)}function fe(L){H.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),H.copy(L))}function _e(L){j.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),j.copy(L))}function J(L,ee){let K=c.get(ee);K===void 0&&(K=new WeakMap,c.set(ee,K));let ge=K.get(L);ge===void 0&&(ge=i.getUniformBlockIndex(ee,L.name),i.uniformBlockBinding(ee,ge,ge),K.set(L,ge))}function Q(L,ee,K){let de=c.get(ee).get(L);l[de]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,K),l[de]=K)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},I=null,F={},d={},l={},f=new WeakMap,g=[],_=null,m=!1,p=null,x=null,T=null,v=null,S=null,A=null,y=null,b=new we(0,0,0),C=0,R=!1,N=null,z=null,U=null,k=null,G=null,H.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:be,bindFramebuffer:mt,drawBuffers:Fe,useProgram:gt,setBlending:pn,setMaterial:Qt,setFlipSided:zn,setCullFace:Ft,setLineWidth:Fi,setPolygonOffset:on,setScissorTest:li,activeTexture:ci,bindTexture:ui,unbindTexture:O,compressedTexImage2D:hi,compressedTexImage3D:Dt,texImage2D:M,texImage3D:W,pixelStorei:te,getParameter:oe,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Xe,texStorage3D:w,texSubImage2D:Ut,texSubImage3D:ve,compressedTexSubImage2D:en,compressedTexSubImage3D:He,scissor:fe,viewport:_e,reset:me}}function jE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap,h=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,M){return m?new OffscreenCanvas(w,M):Ma("canvas")}function x(w,M,W){let oe=1,te=Xe(w);if((te.width>W||te.height>W)&&(oe=W/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let fe=Math.floor(oe*te.width),_e=Math.floor(oe*te.height);d===void 0&&(d=p(fe,_e));let J=M?p(fe,_e):d;return J.width=fe,J.height=_e,J.getContext("2d").drawImage(w,0,0,fe,_e),Pe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+fe+"x"+_e+")."),J}else return"data"in w&&Pe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),w;return w}function T(w){return w.generateMipmaps}function v(w){i.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,M,W,oe,te,fe=!1){if(w!==null){if(i[w]!==void 0)return i[w];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let _e;oe&&(_e=e.get("EXT_texture_norm16"),_e||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8),W===i.UNSIGNED_SHORT&&_e&&(J=_e.R16_EXT),W===i.SHORT&&_e&&(J=_e.R16_SNORM_EXT)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),M===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8),W===i.UNSIGNED_SHORT&&_e&&(J=_e.RG16_EXT),W===i.SHORT&&_e&&(J=_e.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(W===i.UNSIGNED_SHORT&&_e&&(J=_e.RGB16_EXT),W===i.SHORT&&_e&&(J=_e.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){let Q=fe?To:Ze.getTransfer(te);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=Q===vt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&_e&&(J=_e.RGBA16_EXT),W===i.SHORT&&_e&&(J=_e.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(w,M){let W;return w?M===null||M===Ni||M===zr?W=i.DEPTH24_STENCIL8:M===ni?W=i.DEPTH32F_STENCIL8:M===Fa&&(W=i.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ni||M===zr?W=i.DEPTH_COMPONENT24:M===ni?W=i.DEPTH_COMPONENT32F:M===Fa&&(W=i.DEPTH_COMPONENT16),W}function b(w,M){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==Gt&&w.minFilter!==tn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function C(w){let M=new WeakRef(w);n.get(w).__ref=M,g.add(M),_.register(w,M,M)}function R(w){let M=n.get(w).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function N(w){U(w.target)}function z(w){k(w.target)}function U(w){w.removeEventListener("dispose",N),R(w),$(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function k(w){w.removeEventListener("dispose",z),R(w),se(w)}function G(){for(let w of g){let M=w.deref();M!==void 0&&(M.isRenderTarget===!0?k(M):U(M))}g.clear(),h.clear()}function $(w){let M=n.get(w);if(M.__webglInit===void 0)return;let W=w.source,oe=f.get(W);if(oe){let te=oe[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&B(w),Object.keys(oe).length===0&&f.delete(W)}n.remove(w)}function B(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let W=w.source,oe=f.get(W);delete oe[M.__cacheKey],a.memory.textures--}function se(w){let M=n.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=w.depthTexture;if(W&&W.renderTarget===w&&U(W),w.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let fe=0;fe<M.__webglFramebuffer[te].length;fe++)i.deleteFramebuffer(M.__webglFramebuffer[te][fe]);else i.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)i.deleteFramebuffer(M.__webglFramebuffer[te]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let oe=w.textures;for(let te=0,fe=oe.length;te<fe;te++){let _e=n.get(oe[te]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(oe[te])}n.remove(w)}let q=0;function I(){q=0}function F(){return q}function Z(w){q=w}function ne(){let w=q;return w>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,w}function H(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function j(w,M){let W=n.get(w);if(w.isVideoTexture&&en(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&W.__version!==w.version){let oe=w.image;if(oe===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(W,w,M);return}}else w.isExternalTexture&&(W.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function le(w,M){let W=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&W.__version!==w.version){Qt(W,w,M);return}else w.isExternalTexture&&(W.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function he(w,M){let W=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&W.__version!==w.version){Qt(W,w,M);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function ae(w,M){let W=n.get(w);if(w.version>0&&W.__version!==w.version){zn(W,w,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let be={[Ks]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},mt={[Gt]:i.NEAREST,[Yc]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},Fe={[K0]:i.NEVER,[nf]:i.ALWAYS,[Z0]:i.LESS,[ef]:i.LEQUAL,[J0]:i.EQUAL,[tf]:i.GEQUAL,[j0]:i.GREATER,[Q0]:i.NOTEQUAL};function gt(w,M){if(M.type===ni&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===tn||M.magFilter===za||M.magFilter===Or||M.magFilter===xi||M.minFilter===tn||M.minFilter===za||M.minFilter===Or||M.minFilter===xi)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,be[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,be[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,be[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,mt[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,mt[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Fe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Gt||M.minFilter!==Or&&M.minFilter!==xi||M.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Mt(w,M){let W=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",N),C(M));let oe=M.source,te=f.get(oe);te===void 0&&(te={},f.set(oe,te));let fe=H(M);if(fe!==w.__cacheKey){te[fe]===void 0&&(te[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),te[fe].usedTimes++;let _e=te[w.__cacheKey];_e!==void 0&&(te[w.__cacheKey].usedTimes--,_e.usedTimes===0&&B(M)),w.__cacheKey=fe,w.__webglTexture=te[fe].texture}return W}function Qe(w,M,W){return Math.floor(Math.floor(w/W)/M)}function pn(w,M,W,oe){let fe=w.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,W,oe,M.data);else{fe.sort((L,ee)=>L.start-ee.start);let _e=0;for(let L=1;L<fe.length;L++){let ee=fe[_e],K=fe[L],ge=ee.start+ee.count,de=Qe(K.start,M.width,4),pe=Qe(ee.start,M.width,4);K.start<=ge+1&&de===pe&&Qe(K.start+K.count-1,M.width,4)===de?ee.count=Math.max(ee.count,K.start+K.count-ee.start):(++_e,fe[_e]=K)}fe.length=_e+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let L=0,ee=fe.length;L<ee;L++){let K=fe[L],ge=Math.floor(K.start/4),de=Math.ceil(K.count/4),pe=ge%M.width,Ne=Math.floor(ge/M.width),et=de,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,pe,Ne,et,ce,W,oe,M.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function Qt(w,M,W){let oe=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(oe=i.TEXTURE_3D);let te=Mt(w,M),fe=M.source;t.bindTexture(oe,w.__webglTexture,i.TEXTURE0+W);let _e=n.get(fe);if(fe.version!==_e.__version||te===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ce=Ze.getPrimaries(Ze.workingColorSpace),ze=M.colorSpace===Is?null:Ze.getPrimaries(M.colorSpace),Ke=M.colorSpace===Is||ce===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=x(M.image,!1,s.maxTextureSize);Q=He(M,Q);let me=r.convert(M.format,M.colorSpace),L=r.convert(M.type),ee=A(M.internalFormat,me,L,M.normalized,M.colorSpace,M.isVideoTexture);gt(oe,M);let K,ge=M.mipmaps,de=M.isVideoTexture!==!0,pe=_e.__version===void 0||te===!0,Ne=fe.dataReady,et=b(M,Q);if(M.isDepthTexture)ee=y(M.format===Cs,M.type),pe&&(de?t.texStorage2D(i.TEXTURE_2D,1,ee,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,ee,Q.width,Q.height,0,me,L,null));else if(M.isDataTexture)if(ge.length>0){de&&pe&&t.texStorage2D(i.TEXTURE_2D,et,ee,ge[0].width,ge[0].height);for(let ce=0,ze=ge.length;ce<ze;ce++)K=ge[ce],de?Ne&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,K.width,K.height,me,L,K.data):t.texImage2D(i.TEXTURE_2D,ce,ee,K.width,K.height,0,me,L,K.data);M.generateMipmaps=!1}else de?(pe&&t.texStorage2D(i.TEXTURE_2D,et,ee,Q.width,Q.height),Ne&&pn(M,Q,me,L)):t.texImage2D(i.TEXTURE_2D,0,ee,Q.width,Q.height,0,me,L,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){de&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ee,ge[0].width,ge[0].height,Q.depth);for(let ce=0,ze=ge.length;ce<ze;ce++)if(K=ge[ce],M.format!==Wn)if(me!==null)if(de){if(Ne)if(M.layerUpdates.size>0){let Ke=ff(K.width,K.height,M.format,M.type);for(let Se of M.layerUpdates){let St=K.data.subarray(Se*Ke/K.data.BYTES_PER_ELEMENT,(Se+1)*Ke/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Se,K.width,K.height,1,me,St)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,K.width,K.height,Q.depth,me,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,ee,K.width,K.height,Q.depth,0,K.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,K.width,K.height,Q.depth,me,L,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,ee,K.width,K.height,Q.depth,0,me,L,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{de&&pe&&t.texStorage2D(i.TEXTURE_2D,et,ee,ge[0].width,ge[0].height);for(let ce=0,ze=ge.length;ce<ze;ce++)K=ge[ce],M.format!==Wn?me!==null?de?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,K.width,K.height,me,K.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,ee,K.width,K.height,0,K.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Ne&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,K.width,K.height,me,L,K.data):t.texImage2D(i.TEXTURE_2D,ce,ee,K.width,K.height,0,me,L,K.data)}else if(M.isDataArrayTexture)if(de){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ee,Q.width,Q.height,Q.depth),Ne)if(M.layerUpdates.size>0){let ce=ff(Q.width,Q.height,M.format,M.type);for(let ze of M.layerUpdates){let Ke=Q.data.subarray(ze*ce/Q.data.BYTES_PER_ELEMENT,(ze+1)*ce/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,Q.width,Q.height,1,me,L,Ke)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,L,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,Q.width,Q.height,Q.depth,0,me,L,Q.data);else if(M.isData3DTexture)de?(pe&&t.texStorage3D(i.TEXTURE_3D,et,ee,Q.width,Q.height,Q.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,L,Q.data)):t.texImage3D(i.TEXTURE_3D,0,ee,Q.width,Q.height,Q.depth,0,me,L,Q.data);else if(M.isFramebufferTexture){if(pe)if(de)t.texStorage2D(i.TEXTURE_2D,et,ee,Q.width,Q.height);else{let ce=Q.width,ze=Q.height;for(let Ke=0;Ke<et;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,ee,ce,ze,0,me,L,null),ce>>=1,ze>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let ce=i.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),Q.parentNode!==ce){ce.appendChild(Q),h.add(M),ce.onpaint=ze=>{let Ke=ze.changedElements;for(let Se of h)Ke.includes(Se.image)&&(Se.needsUpdate=!0)},ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let Ke=i.RGBA,Se=i.RGBA,St=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ke,Se,St,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(de&&pe){let ce=Xe(ge[0]);t.texStorage2D(i.TEXTURE_2D,et,ee,ce.width,ce.height)}for(let ce=0,ze=ge.length;ce<ze;ce++)K=ge[ce],de?Ne&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,me,L,K):t.texImage2D(i.TEXTURE_2D,ce,ee,me,L,K);M.generateMipmaps=!1}else if(de){if(pe){let ce=Xe(Q);t.texStorage2D(i.TEXTURE_2D,et,ee,ce.width,ce.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,L,Q)}else t.texImage2D(i.TEXTURE_2D,0,ee,me,L,Q);T(M)&&M.mipmapsAutoUpdate===!0&&v(oe),_e.__version=fe.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function zn(w,M,W){if(M.image.length!==6)return;let oe=Mt(w,M),te=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+W);let fe=n.get(te);if(te.version!==fe.__version||oe===!0){t.activeTexture(i.TEXTURE0+W);let _e=Ze.getPrimaries(Ze.workingColorSpace),J=M.colorSpace===Is?null:Ze.getPrimaries(M.colorSpace),Q=M.colorSpace===Is||_e===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let me=M.isCompressedTexture||M.image[0].isCompressedTexture,L=M.image[0]&&M.image[0].isDataTexture,ee=[];for(let Se=0;Se<6;Se++)!me&&!L?ee[Se]=x(M.image[Se],!0,s.maxCubemapSize):ee[Se]=L?M.image[Se].image:M.image[Se],ee[Se]=He(M,ee[Se]);let K=ee[0],ge=r.convert(M.format,M.colorSpace),de=r.convert(M.type),pe=A(M.internalFormat,ge,de,M.normalized,M.colorSpace),Ne=M.isVideoTexture!==!0,et=fe.__version===void 0||oe===!0,ce=te.dataReady,ze=b(M,K);gt(i.TEXTURE_CUBE_MAP,M);let Ke;if(M.isDepthTexture){if(pe=y(M.format===Cs,M.type),et)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,K.width,K.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,K.width,K.height,0,ge,de,null)}else if(me){Ne&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,pe,K.width,K.height);for(let Se=0;Se<6;Se++){Ke=ee[Se].mipmaps;for(let St=0;St<Ke.length;St++){let ln=Ke[St];M.format!==Wn?ge!==null?Ne?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,0,0,ln.width,ln.height,ge,ln.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,pe,ln.width,ln.height,0,ln.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,0,0,ln.width,ln.height,ge,de,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,pe,ln.width,ln.height,0,ge,de,ln.data)}}}else{if(Ke=M.mipmaps,Ne&&et){Ke.length>0&&ze++;let Se=Xe(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,pe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(L){Ne?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ee[Se].width,ee[Se].height,ge,de,ee[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,ee[Se].width,ee[Se].height,0,ge,de,ee[Se].data);for(let St=0;St<Ke.length;St++){let Hs=Ke[St].image[Se].image;Ne?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,0,0,Hs.width,Hs.height,ge,de,Hs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,pe,Hs.width,Hs.height,0,ge,de,Hs.data)}}else{Ne?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ge,de,ee[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,ge,de,ee[Se]);for(let St=0;St<Ke.length;St++){let ln=Ke[St];Ne?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,0,0,ge,de,ln.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,pe,ge,de,ln.image[Se])}}}T(M)&&M.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),fe.__version=te.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Ft(w,M,W,oe,te,fe){let _e=r.convert(W.format,W.colorSpace),J=r.convert(W.type),Q=A(W.internalFormat,_e,J,W.normalized,W.colorSpace),me=n.get(M),L=n.get(W);if(L.__renderTarget=M,!me.__hasExternalTextures){let ee=Math.max(1,M.width>>fe),K=Math.max(1,M.height>>fe);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,fe,Q,ee,K,M.depth,0,_e,J,null):t.texImage2D(te,fe,Q,ee,K,0,_e,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,te,L.__webglTexture,0,Ut(M)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,te,L.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fi(w,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let oe=M.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,fe=y(M.stencilBuffer,te),_e=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(M),fe,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(M),fe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,fe,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,w)}else{let oe=M.textures;for(let te=0;te<oe.length;te++){let fe=oe[te],_e=r.convert(fe.format,fe.colorSpace),J=r.convert(fe.type),Q=A(fe.internalFormat,_e,J,fe.normalized,fe.colorSpace);ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(M),Q,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function on(w,M,W){let oe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(M.depthTexture);te.__renderTarget=M;let fe=oe?M.depthTexture.image[0]:M.depthTexture.image;(!te.__webglTexture||fe.width!==M.width||fe.height!==M.height)&&(fe.width=M.width,fe.height=M.height,M.depthTexture.needsUpdate=!0),oe?ae(M.depthTexture,0):j(M.depthTexture,0);let _e=te.__webglTexture,J=Ut(M),Q=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,me=M.depthTexture.format===Cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===_s)ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Q,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,Q,_e,0);else if(M.depthTexture.format===Cs)ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Q,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,Q,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function li(w){let M=n.get(w),W=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let oe=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),oe){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=oe}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let oe=0;oe<6;oe++)on(M.__webglFramebuffer[oe],w,oe);else w.texture.mipmaps.length>0?on(M.__webglFramebuffer[0],w,0):on(M.__webglFramebuffer,w,0);else if(W){M.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[oe]),M.__webglDepthbuffer[oe]===void 0)M.__webglDepthbuffer[oe]=i.createRenderbuffer(),Fi(M.__webglDepthbuffer[oe],w,!1);else{let te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,fe)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Fi(M.__webglDepthbuffer,w,!1);else{let te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ci(w,M,W){let oe=n.get(w);M!==void 0&&Ft(oe.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&li(w)}function ui(w){let M=w.texture,W=n.get(w),oe=n.get(M);w.addEventListener("dispose",z),C(w);let te=w.textures,fe=w.isWebGLCubeRenderTarget===!0,_e=te.length>1;if(_e||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=M.version,a.memory.textures++),fe){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Q=0;Q<M.mipmaps.length;Q++)W.__webglFramebuffer[J][Q]=i.createFramebuffer()}else W.__webglFramebuffer[J]=i.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)W.__webglFramebuffer[J]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(_e)for(let J=0,Q=te.length;J<Q;J++){let me=n.get(te[J]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ve(w)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){let Q=te[J];W.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let me=r.convert(Q.format,Q.colorSpace),L=r.convert(Q.type),ee=A(Q.internalFormat,me,L,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),K=Ut(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,W.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Fi(W.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),gt(i.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Ft(W.__webglFramebuffer[J][Q],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else Ft(W.__webglFramebuffer[J],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(M)?v(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let J=0,Q=te.length;J<Q;J++){let me=te[J],L=n.get(me),ee=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ee=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,L.__webglTexture),gt(ee,me),Ft(W.__webglFramebuffer,w,me,i.COLOR_ATTACHMENT0+J,ee,0),T(me)&&v(ee)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,oe.__webglTexture),gt(J,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Ft(W.__webglFramebuffer[Q],w,M,i.COLOR_ATTACHMENT0,J,Q);else Ft(W.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,J,0);T(M)?v(J):M.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&li(w)}function O(w){let M=w.textures;for(let W=0,oe=M.length;W<oe;W++){let te=M[W];if(T(te)&&te.mipmapsAutoUpdate===!0){let fe=S(w),_e=n.get(te).__webglTexture;t.bindTexture(fe,_e),v(fe),t.unbindTexture()}}}let hi=[];function Dt(w){if(w.samples>0){if(ve(w)===!1){let M=w.textures,W=w.width,oe=w.height,te=i.COLOR_BUFFER_BIT,fe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(w),J=M.length>1;if(J)for(let me=0;me<M.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let me=0;me<M.length;me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);let L=n.get(M[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,W,oe,0,0,W,oe,te,i.NEAREST),l===!0&&(hi.length=0,hi.push(i.COLOR_ATTACHMENT0+me),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&hi.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,hi))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<M.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);let L=n.get(M[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ut(w){return Math.min(s.maxSamples,w.samples)}function ve(w){let M=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function en(w){let M=a.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function He(w,M){let W=w.colorSpace,oe=w.format,te=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||W!==_n&&W!==Is&&(Ze.getTransfer(W)===vt?(oe!==Wn||te!==Vn)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",W)),M}function Xe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=I,this.getTextureUnits=F,this.setTextureUnits=Z,this.setTexture2D=j,this.setTexture2DArray=le,this.setTexture3D=he,this.setTextureCube=ae,this.rebindTextures=ci,this.setupRenderTarget=ui,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=li,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=ve,this.dispose=G}function QE(i,e){function t(n,s=Is){let r,a=Ze.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yd)return i.BYTE;if(n===qd)return i.SHORT;if(n===Fa)return i.UNSIGNED_SHORT;if(n===qc)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===Di)return i.HALF_FLOAT;if(n===Jd)return i.ALPHA;if(n===jd)return i.RGB;if(n===Wn)return i.RGBA;if(n===_s)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===Jc)return i.RED;if(n===jc)return i.RED_INTEGER;if(n===tr)return i.RG;if(n===Qc)return i.RG_INTEGER;if(n===eu)return i.RGBA_INTEGER;if(n===Zo||n===Jo||n===jo||n===Qo)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tu||n===nu||n===iu||n===su)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===iu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===su)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ru||n===au||n===ou||n===lu||n===cu||n===el||n===uu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ru||n===au)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ou)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lu)return r.COMPRESSED_R11_EAC;if(n===cu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===el)return r.COMPRESSED_RG11_EAC;if(n===uu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hu||n===du||n===fu||n===pu||n===mu||n===gu||n===yu||n===_u||n===xu||n===vu||n===bu||n===Mu||n===Su||n===Eu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hu)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===du)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fu)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pu)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mu)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gu)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yu)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_u)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xu)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vu)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bu)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mu)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Su)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eu)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tu||n===Au||n===wu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tu)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Au)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ru||n===ku||n===tl||n===Cu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ru)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ku)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t1=`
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

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yi({vertexShader:e1,fragmentShader:t1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rf=class extends Vi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new wf,p={},x=t.getContextAttributes(),T=null,v=null,S=[],A=[],y=new Ue,b=null,C=null,R=new yn;R.viewport=new Et;let N=new yn;N.viewport=new Et;let z=[R,N],U=new Gc,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=S[H];return j===void 0&&(j=new Aa,S[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=S[H];return j===void 0&&(j=new Aa,S[H]=j),j.getGripSpace()},this.getHand=function(H){let j=S[H];return j===void 0&&(j=new Aa,S[H]=j),j.getHandSpace()};function $(H){let j=A.indexOf(H.inputSource);if(j===-1)return;let le=S[j];le!==void 0&&(le.update(H.inputSource,H.frame,c||a),le.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",se);for(let H=0;H<S.length;H++){let j=A[H];j!==null&&(A[H]=null,S[H].disconnect(j))}k=null,G=null,m.reset();for(let H in p)delete p[H];if(e.setRenderTarget(T),f=null,d=null,h=null,s=null,v=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),C!==null){let H=C.camera;H.fov=C.fov,H.zoom=C.zoom,H.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",B),s.addEventListener("inputsourceschange",se),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,he=null,ae=null;x.depth&&(ae=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=x.stencil?Cs:_s,he=x.stencil?zr:Ni);let be={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new ei(d.textureWidth,d.textureHeight,{format:Wn,type:Vn,depthTexture:new Ss(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let le={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ei(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(H){for(let j=0;j<H.removed.length;j++){let le=H.removed[j],he=A.indexOf(le);he>=0&&(A[he]=null,S[he].disconnect(le))}for(let j=0;j<H.added.length;j++){let le=H.added[j],he=A.indexOf(le);if(he===-1){for(let be=0;be<S.length;be++)if(be>=A.length){A.push(le),he=be;break}else if(A[be]===null){A[be]=le,he=be;break}if(he===-1)break}let ae=S[he];ae&&ae.connect(le)}}function q(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let j=H.near,le=H.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(le=m.depthFar)),U.near=N.near=R.near=j,U.far=N.far=R.far=le,(k!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,G=U.far),U.layers.mask=H.layers.mask|6,R.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let he=H.parent,ae=U.cameras;q(U,he);for(let be=0;be<ae.length;be++)q(ae[be],he);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&H.isPerspectiveCamera&&(C={camera:H,fov:H.fov,zoom:H.zoom}),I(H,U,he)};function I(H,j,le){le===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(le.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ar*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(H){return p[H]};let F=null;function Z(H,j){if(u=j.getViewerPose(c||a),g=j,u!==null){let le=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let he=!1;le.length!==U.cameras.length&&(U.cameras.length=0,he=!0);for(let Fe=0;Fe<le.length;Fe++){let gt=le[Fe],Mt=null;if(f!==null)Mt=f.getViewport(gt);else{let pn=h.getViewSubImage(d,gt);Mt=pn.viewport,Fe===0&&(e.setRenderTargetTextures(v,pn.colorTexture,pn.depthStencilTexture),e.setRenderTarget(v))}let Qe=z[Fe];Qe===void 0&&(Qe=new yn,Qe.layers.enable(Fe),Qe.viewport=new Et,z[Fe]=Qe),Qe.matrix.fromArray(gt.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(gt.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Fe===0&&(U.matrix.copy(Qe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),he===!0&&U.cameras.push(Qe)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Fe=h.getDepthInformation(le[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(ae&&ae.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Fe=0;Fe<le.length;Fe++){let gt=le[Fe].camera;if(gt){let Mt=p[gt];Mt||(Mt=new zo,p[gt]=Mt);let Qe=h.getCameraImage(gt);Mt.sourceTexture=Qe}}}}for(let le=0;le<S.length;le++){let he=A[le],ae=S[le];he!==null&&ae!==void 0&&ae.update(he,j,c||a)}F&&F(H,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let ne=new Cg;ne.setAnimationLoop(Z),this.setAnimationLoop=function(H){F=H},this.dispose=function(){}}},n1=new Ge,Bg=new We;Bg.set(-1,0,0,0,1,0,0,0,1);function i1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,uf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,T,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===vn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===vn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),T=x.envMap,v=x.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s1(i,e,t,n){let s={},r={};function a(x,T){let v=T.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,T){let v=s[x.id];v===void 0&&(g(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",m));let S=T.program;n.updateUBOMapping(x,S);let A=e.render.frame;r[x.id]!==A&&(c(x),r[x.id]=A)}function l(x){let T=i.createBuffer(),v=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(x){let T=s[x.id],v=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let A=0,y=v.length;A<y;A++){let b=v[A];if(Array.isArray(b))for(let C=0,R=b.length;C<R;C++)u(b[C],A,C,S);else u(b,A,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,T,v,S){if(d(x,T,v,S)===!0){let A=x.__offset,y=x.value;if(Array.isArray(y)){let b=0;for(let C=0;C<y.length;C++){let R=y[C],N=_(R,!0);h(R,x.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,x.__data)}}function h(x,T,v){typeof x=="number"||typeof x=="boolean"?T[v]=x:x.isMatrix3?(T[v]=x.elements[0],T[v+1]=x.elements[1],T[v+2]=x.elements[2],T[v+3]=0,T[v+4]=x.elements[3],T[v+5]=x.elements[4],T[v+6]=x.elements[5],T[v+7]=0,T[v+8]=x.elements[6],T[v+9]=x.elements[7],T[v+10]=x.elements[8],T[v+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-v),v):x.toArray(T,v)}function d(x,T,v,S){let A=x.value,y=T+"_"+v;if(Array.isArray(A)){S[y]===void 0&&(S[y]=[]);let b=S[y],C=!1;for(let R=0;R<A.length;R++)f(A[R],b,R)===!0&&(C=!0);return C}return f(A,S,y)}function f(x,T,v){if(T[v]===void 0)return typeof x=="number"||typeof x=="boolean"?T[v]=x:ArrayBuffer.isView(x)?T[v]=x.slice():T[v]=x.clone(),!0;{let S=T[v];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return T[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function g(x){let T=x.uniforms,v=0,S=16;for(let y=0,b=T.length;y<b;y++){let C=Array.isArray(T[y])?T[y]:[T[y]];for(let R=0,N=C.length;R<N;R++){let z=C[R],U=Array.isArray(z.value)?z.value:[z.value],k=Array.isArray(T[y])||Array.isArray(z.value),G=v;for(let B=0,se=U.length;B<se;B++){let q=U[B],I=_(q,k),F=v%S,Z=F%I.boundary,ne=F+Z;v+=Z,ne!==0&&S-ne<I.storage&&(v+=S-ne),B===0&&(G=v),v+=I.storage}let $=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new $((v-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let A=v%S;return A>0&&(v+=S-A),x.__size=v,x.__cache={},this}function _(x,T){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(x){let T=x.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var r1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function a1(){return ji===null&&(ji=new Js(r1,16,16,tr,Di),ji.name="DFG_LUT",ji.minFilter=tn,ji.magFilter=tn,ji.wrapS=fi,ji.wrapT=fi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var Uu=class{constructor(e={}){let{canvas:t=eg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Vn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,m=new Set([eu,Qc,jc]),p=new Set([Vn,Ni,Fa,zr,Kc,Zc]),x=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,A=null,y=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,z=null,U=null,k=null,G=null;this._outputColorSpace=Ht;let $=0,B=0,se=null,q=-1,I=null,F=new Et,Z=new Et,ne=null,H=new we(0),j=0,le=t.width,he=t.height,ae=1,be=null,mt=null,Fe=new Et(0,0,le,he),gt=new Et(0,0,le,he),Mt=!1,Qe=new Qs,pn=new kc,Qt=!1,zn=!1,Ft=new Ge,Fi=new P,on=new Et,li={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ci=!1;function ui(){return se===null?ae:1}let O=n;function hi(E,D){return t.getContext(E,D)}let Dt,Ut,ve,en,He,Xe,w,M,W,oe,te,fe,_e,J,Q,me,L,ee,K,ge,de,pe,Ne;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Se,!1),O===null){let D="webgl2";if(O=hi(D,E),O===null)throw hi(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(E){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ve("WebGLRenderer: "+E.message),E}function et(){Dt=new yS(O),Dt.init(),de=new QE(O,Dt),Ut=new aS(O,Dt,e,de),ve=new JE(O,Dt),Ut.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),U=O.createFramebuffer(),k=O.createFramebuffer(),G=O.createFramebuffer(),en=new vS(O),He=new OE,Xe=new jE(O,Dt,ve,He,Ut,de,en),w=new gS(R),M=new Mv(O),pe=new sS(O,M),W=new _S(O,M,en,pe),oe=new MS(O,W,M,pe,en),ee=new bS(O,Ut,Xe),Q=new oS(He),te=new UE(R,w,Dt,Ut,pe,Q),fe=new i1(R,He),_e=new FE,J=new XE(Dt),L=new iS(R,w,ve,oe,g,l),me=new ZE(R,oe,Ut),Ne=new s1(O,en,Ut,ve),K=new rS(O,Dt,en),ge=new xS(O,Dt,en),en.programs=te.programs,R.capabilities=Ut,R.extensions=Dt,R.properties=He,R.renderLists=_e,R.shadowMap=me,R.state=ve,R.info=en}_!==Vn&&(C=new ES(_,t.width,t.height,o,s,r));let ce=new Rf(R,O);this.xr=ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(E){E!==void 0&&(ae=E,this.setSize(le,he,!1))},this.getSize=function(E){return E.set(le,he)},this.setSize=function(E,D,Y=!0){if(ce.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}le=E,he=D,t.width=Math.floor(E*ae),t.height=Math.floor(D*ae),Y===!0&&(t.style.width=E+"px",t.style.height=D+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(le*ae,he*ae).floor()},this.setDrawingBufferSize=function(E,D,Y){le=E,he=D,ae=Y,t.width=Math.floor(E*Y),t.height=Math.floor(D*Y),this.setViewport(0,0,E,D)},this.setEffects=function(E){if(_===Vn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let D=0;D<E.length;D++)if(E[D].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(F)},this.getViewport=function(E){return E.copy(Fe)},this.setViewport=function(E,D,Y,V){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,D,Y,V),ve.viewport(F.copy(Fe).multiplyScalar(ui()).round())},this.getScissor=function(E){return E.copy(gt)},this.setScissor=function(E,D,Y,V){E.isVector4?gt.set(E.x,E.y,E.z,E.w):gt.set(E,D,Y,V),ve.scissor(Z.copy(gt).multiplyScalar(ui()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(E){ve.setScissorTest(Mt=E)},this.setOpaqueSort=function(E){be=E},this.setTransparentSort=function(E){mt=E},this.getClearColor=function(E){return E.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(E=!0,D=!0,Y=!0){let V=0;if(E){let X=!1;if(se!==null){let xe=se.texture.format;X=m.has(xe)}if(X){let xe=se.texture.type,Re=p.has(xe),ye=L.getClearColor(),Te=L.getClearAlpha(),Ie=ye.r,$e=ye.g,ot=ye.b;Re?(x[0]=Ie,x[1]=$e,x[2]=ot,x[3]=Te,O.clearBufferuiv(O.COLOR,0,x)):(T[0]=Ie,T[1]=$e,T[2]=ot,T[3]=Te,O.clearBufferiv(O.COLOR,0,T))}else V|=O.COLOR_BUFFER_BIT}D&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),L.dispose(),_e.dispose(),J.dispose(),Xe.dispose(),He.dispose(),w.dispose(),oe.dispose(),W.dispose(),pe.dispose(),Ne.dispose(),te.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",bm),ce.removeEventListener("sessionend",Mm),gr.stop()};function ze(E){E.preventDefault(),Ao("WebGLRenderer: Context Lost."),N=!0}function Ke(){Ao("WebGLRenderer: Context Restored."),N=!1;let E=en.autoReset,D=me.enabled,Y=me.autoUpdate,V=me.needsUpdate,X=me.type;et(),en.autoReset=E,me.enabled=D,me.autoUpdate=Y,me.needsUpdate=V,me.type=X}function Se(E){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function St(E){let D=E.target;D.removeEventListener("dispose",St),ln(D)}function ln(E){Hs(E),He.remove(E)}function Hs(E){let D=He.get(E).programs;D!==void 0&&(D.forEach(function(Y){te.releaseProgram(Y)}),E.isShaderMaterial&&te.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,Y,V,X,xe){D===null&&(D=li);let Re=X.isMesh&&X.matrixWorld.determinantAffine()<0,ye=fx(E,D,Y,V,X);ve.setMaterial(V,Re);let Te=Y.index,Ie=1;if(V.wireframe===!0){if(Te=W.getWireframeAttribute(Y),Te===void 0)return;Ie=2}let $e=Y.drawRange,ot=Y.attributes.position,ke=$e.start*Ie,lt=($e.start+$e.count)*Ie;xe!==null&&(ke=Math.max(ke,xe.start*Ie),lt=Math.min(lt,(xe.start+xe.count)*Ie)),Te!==null?(ke=Math.max(ke,0),lt=Math.min(lt,Te.count)):ot!=null&&(ke=Math.max(ke,0),lt=Math.min(lt,ot.count));let Kt=lt-ke;if(Kt<0||Kt===1/0)return;pe.setup(X,V,ye,Y,Te);let wt,Tt=K;if(Te!==null&&(wt=M.get(Te),Tt=ge,Tt.setIndex(wt)),X.isMesh)V.wireframe===!0?(ve.setLineWidth(V.wireframeLinewidth*ui()),Tt.setMode(O.LINES)):Tt.setMode(O.TRIANGLES);else if(X.isLine){let Sn=V.linewidth;Sn===void 0&&(Sn=1),ve.setLineWidth(Sn*ui()),X.isLineSegments?Tt.setMode(O.LINES):X.isLineLoop?Tt.setMode(O.LINE_LOOP):Tt.setMode(O.LINE_STRIP)}else X.isPoints?Tt.setMode(O.POINTS):X.isSprite&&Tt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Sn=X._multiDrawStarts,Ce=X._multiDrawCounts,Pn=X._multiDrawCount,yt=Te?M.get(Te).bytesPerElement:1,yr=He.get(V).currentProgram.getUniforms();for(let En=0;En<Pn;En++)yr.setValue(O,"_gl_DrawID",En),Tt.render(Sn[En]/yt,Ce[En])}else if(X.isInstancedMesh)Tt.renderInstances(ke,Kt,X.count);else if(Y.isInstancedBufferGeometry){let Sn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ce=Math.min(Y.instanceCount,Sn);Tt.renderInstances(ke,Kt,Ce)}else Tt.render(ke,Kt)};function vm(E,D,Y,V){z!==null&&E.isNodeMaterial&&z.setObject(V,E),Qt===!0&&Q.setState(E,Y,!1),E.transparent===!0&&E.side===bn&&E.forceSinglePass===!1?(E.side=vn,E.needsUpdate=!0,lo(E,D,V),E.side=Ki,E.needsUpdate=!0,lo(E,D,V),E.side=bn):lo(E,D,V)}this.compile=function(E,D,Y=null){Y===null&&(Y=E),z!==null&&z.renderStart(E,D,Y),A=J.get(Y),A.init(D),b.push(A),Y.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),E!==Y&&E.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights(),z!==null&&z.updateLights(A.state.lightsArray),zn=this.localClippingEnabled,Qt=Q.init(this.clippingPlanes,zn),Qt===!0&&Q.setGlobalState(this.clippingPlanes,D),z!==null&&me.render(A.state.shadowsArray,Y,D);let V=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xe=X.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){let ye=xe[Re];vm(ye,Y,D,X),V.add(ye)}else vm(xe,Y,D,X),V.add(xe)}),A=b.pop(),z!==null&&z.renderEnd(),V},this.compileAsync=function(E,D,Y=null){let V=this.compile(E,D,Y);return new Promise(X=>{function xe(){if(V.forEach(function(Re){let Te=He.get(Re).currentProgram;(Te===void 0||Te.isReady())&&V.delete(Re)}),V.size===0){X(E);return}setTimeout(xe,10)}Dt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Yh=null;function hx(E){Yh&&Yh(E)}function bm(){gr.stop()}function Mm(){gr.start()}let gr=new Cg;gr.setAnimationLoop(hx),typeof self<"u"&&gr.setContext(self),this.setAnimationLoop=function(E){Yh=E,ce.setAnimationLoop(E),E===null?gr.stop():gr.start()},ce.addEventListener("sessionstart",bm),ce.addEventListener("sessionend",Mm),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(E,D);let Y=ce.enabled===!0&&ce.isPresenting===!0,V=C!==null&&(se===null||Y)&&C.begin(R,se);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(D),D=ce.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,D,se),A=J.get(E,b.length),A.init(D),A.state.textureUnits=Xe.getTextureUnits(),b.push(A),Ft.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?pn.setFromArrayCamera(D):Qe.setFromProjectionMatrix(Ft,pi,D.reversedDepth),zn=this.localClippingEnabled,Qt=Q.init(this.clippingPlanes,zn),S=_e.get(E,y.length),S.init(),y.push(S),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();Re!==null&&qh(Re,D,-1/0,R.sortObjects)}qh(E,D,0,R.sortObjects),S.finish(),z!==null&&z.updateLights(A.state.lightsArray),R.sortObjects===!0&&S.sort(be,mt),ci=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ci&&L.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),Qt===!0&&Q.beginShadows();let X=A.state.shadowsArray;if(me.render(X,E,D),Qt===!0&&Q.endShadows(),(V&&C.hasRenderPass())===!1){let Re=S.opaque,ye=S.transmissive;if(A.setupLights(),D.isArrayCamera){let Te=D.cameras;if(ye.length>0)for(let Ie=0,$e=Te.length;Ie<$e;Ie++){let ot=Te[Ie];Em(Re,ye,E,ot)}ci&&L.render(E);for(let Ie=0,$e=Te.length;Ie<$e;Ie++){let ot=Te[Ie];Sm(S,E,ot,ot.viewport)}}else ye.length>0&&Em(Re,ye,E,D),ci&&L.render(E),Sm(S,E,D)}se!==null&&B===0&&(Xe.updateMultisampleRenderTarget(se),Xe.updateRenderTargetMipmap(se)),V&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,D),pe.resetDefaultState(),q=-1,I=null,b.pop(),b.length>0?(A=b[b.length-1],Xe.setTextureUnits(A.state.textureUnits),Qt===!0&&Q.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,z!==null&&z.renderEnd()};function qh(E,D,Y,V){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let Re=D.isArrayCamera?pn:Qe;if(!E.frustumCulled||E.intersectsFrustum(Re)){V&&on.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ft);let ye=oe.update(E),Te=E.material;Te.visible&&S.push(E,ye,Te,Y,on.z,null,D)}}else if(E.isMesh||E.isLine||E.isPoints){let Re=D.isArrayCamera?pn:Qe;if(!E.frustumCulled||E.intersectsFrustum(Re)){let ye=oe.update(E),Te=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),on.copy(E.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),on.copy(ye.boundingSphere.center)),on.applyMatrix4(E.matrixWorld).applyMatrix4(Ft)),Array.isArray(Te)){let Ie=ye.groups;for(let $e=0,ot=Ie.length;$e<ot;$e++){let ke=Ie[$e],lt=Te[ke.materialIndex];lt&&lt.visible&&S.push(E,ye,lt,Y,on.z,ke,D)}}else Te.visible&&S.push(E,ye,Te,Y,on.z,null,D)}}}let xe=E.children;for(let Re=0,ye=xe.length;Re<ye;Re++)qh(xe[Re],D,Y,V)}function Sm(E,D,Y,V){let{opaque:X,transmissive:xe,transparent:Re}=E;A.setupLightsView(Y),Qt===!0&&Q.setGlobalState(R.clippingPlanes,Y),V&&ve.viewport(F.copy(V)),X.length>0&&Bl(X,D,Y),xe.length>0&&Bl(xe,D,Y),Re.length>0&&Bl(Re,D,Y),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Em(E,D,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){let ke=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new ei(1,1,{generateMipmaps:!0,type:ke?Di:Vn,minFilter:xi,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let xe=A.state.transmissionRenderTarget[V.id],Re=V.viewport||F;xe.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let ye=R.getRenderTarget(),Te=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(H),j=R.getClearAlpha(),j<1&&R.setClearColor(16777215,.5),R.clear(),ci&&L.render(Y);let $e=R.toneMapping;R.toneMapping=Zi;let ot=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),Qt===!0&&Q.setGlobalState(R.clippingPlanes,V),Bl(E,Y,V),Xe.updateMultisampleRenderTarget(xe),Xe.updateRenderTargetMipmap(xe),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let lt=0,Kt=D.length;lt<Kt;lt++){let wt=D[lt],{object:Tt,geometry:Sn,material:Ce,group:Pn}=wt;if(Ce.side===bn&&Tt.layers.test(V.layers)){let yt=Ce.side;Ce.side=vn,Ce.needsUpdate=!0,Tm(Tt,Y,V,Sn,Ce,Pn),Ce.side=yt,Ce.needsUpdate=!0,ke=!0}}ke===!0&&(Xe.updateMultisampleRenderTarget(xe),Xe.updateRenderTargetMipmap(xe))}R.setRenderTarget(ye,Te,Ie),R.setClearColor(H,j),ot!==void 0&&(V.viewport=ot),R.toneMapping=$e}function Bl(E,D,Y){let V=D.isScene===!0?D.overrideMaterial:null;for(let X=0,xe=E.length;X<xe;X++){let Re=E[X],{object:ye,geometry:Te,group:Ie}=Re,$e=Re.material;$e.allowOverride===!0&&V!==null&&($e=V),ye.layers.test(Y.layers)&&Tm(ye,D,Y,Te,$e,Ie)}}function Tm(E,D,Y,V,X,xe){z!==null&&X.isNodeMaterial&&z.setObject(E,X),E.onBeforeRender(R,D,Y,V,X,xe),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(R,D,Y,V,E,xe),X.transparent===!0&&X.side===bn&&X.forceSinglePass===!1?(X.side=vn,X.needsUpdate=!0,R.renderBufferDirect(Y,D,V,X,E,xe),X.side=Ki,X.needsUpdate=!0,R.renderBufferDirect(Y,D,V,X,E,xe),X.side=bn):R.renderBufferDirect(Y,D,V,X,E,xe),E.onAfterRender(R,D,Y,V,X,xe)}function Am(E){let D=0;for(let Y of E)Y.texture!==null&&D++;return D}function lo(E,D,Y){D.isScene!==!0&&(D=li);let V=He.get(E),X=A.state.lights,xe=A.state.shadowsArray,Re=X.state.version,ye=te.getParameters(E,X.state,xe,D,Y,A.state.lightProbeGridArray),Te=te.getProgramCacheKey(ye),Ie=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let $e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=w.get(E.envMap||V.environment,$e),V.envMapRotation=V.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,Ie===void 0&&(E.addEventListener("dispose",St),Ie=new Map,V.programs=Ie,V.programVariants=new Map);let ot=Ie.get(Te);if(ot!==void 0){if(V.currentProgram===ot&&V.lightsStateVersion===Re)return Rm(E,ye),ot}else ye.uniforms=te.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,Y,ye),E.onBeforeCompile(ye,R),ot=te.acquireProgram(ye,Te),Ie.set(Te,ot),V.uniforms=ye.uniforms;let ke=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=Q.uniform),Rm(E,ye),V.needsLights=mx(E),V.lightsStateVersion=Re,V.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.sunLights.value=X.state.sun,ke.sunLightShadows.value=X.state.sunShadow,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.sunShadowMatrix.value=X.state.sunShadowMatrix,ke.sunShadowCascade.value=X.state.sunShadowCascade,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Am(A.state.lightProbeGridArray),V.currentProgram=ot,V.uniformsList=null,ot}function dx(E,D,Y,V,X){let xe=He.get(E),Re=xe.currentProgram.id+","+V+","+X,ye=xe.programVariants.get(Re);return ye===void 0?(ye=lo(E,D,Y),xe.programVariants.set(Re,ye)):(xe.currentProgram=ye,xe.uniformsList=null,xe.outputColorSpace=V,xe.toneMapping=X),ye}function wm(E){if(E.uniformsList===null){let D=E.currentProgram.getUniforms();E.uniformsList=Ga.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function Rm(E,D){let Y=He.get(E);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function fx(E,D,Y,V,X){D.isScene!==!0&&(D=li),Xe.resetTextureUnits();let xe=D.fog,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,ye=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ze.workingColorSpace,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ie=w.get(V.envMap||Re,Te),$e=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ot=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ke=!!Y.morphAttributes.position,lt=!!Y.morphAttributes.normal,Kt=!!Y.morphAttributes.color,wt=Zi;V.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(wt=R.toneMapping);let Tt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Sn=Tt!==void 0?Tt.length:0,Ce=He.get(V),Pn=A.state.lights;if(Qt===!0&&(zn===!0||E!==I)){let Bt=E===I&&V.id===q;Q.setState(V,E,Bt)}let yt=!1,yr=!1;V.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Pn.state.version||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==Ie||V.fog===!0&&Ce.fog!==xe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Q.numPlanes||Ce.numIntersection!==Q.numIntersection)||Ce.vertexAlphas!==$e||Ce.vertexTangents!==ot||Ce.morphTargets!==ke||Ce.morphNormals!==lt||Ce.morphColors!==Kt||Ce.morphTargetsCount!==Sn||Ce.numLightProbeGrids!==Am(A.state.lightProbeGridArray)?yt=!0:(Ce.outputColorSpace!==ye||Ce.toneMapping!==wt)&&(yr=!0):(yt=!0,Ce.__version=V.version);let En=Ce.currentProgram;(yt===!0||yr===!0)&&(En=yr===!0?dx(V,D,X,ye,wt):lo(V,D,X),z&&V.isNodeMaterial&&z.onUpdateProgram(V,En,Ce));let Hl=!1,Gs=!1,_r=!1,ut=En.getUniforms(),mn=Ce.uniforms;if(ve.useProgram(En.program)&&(Hl=!0,Gs=!0,_r=!0),V.id!==q&&(q=V.id,Gs=!0),Hl||I!==E){ve.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ut.setValue(O,"projectionMatrix",E.projectionMatrix),ut.setValue(O,"viewMatrix",E.matrixWorldInverse);let cn=ut.map.cameraPosition;cn!==void 0&&cn.setValue(O,Fi.setFromMatrixPosition(E.matrixWorld)),Ut.logarithmicDepthBuffer&&ut.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ut.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),I!==E&&(I=E,Gs=!0,_r=!0)}if(Ce.needsLights&&(Pn.state.sunShadowMap.length>0&&ut.setValue(O,"sunShadowMap",Pn.state.sunShadowMap,Xe),Pn.state.directionalShadowMap.length>0&&ut.setValue(O,"directionalShadowMap",Pn.state.directionalShadowMap,Xe),Pn.state.spotShadowMap.length>0&&ut.setValue(O,"spotShadowMap",Pn.state.spotShadowMap,Xe),Pn.state.pointShadowMap.length>0&&ut.setValue(O,"pointShadowMap",Pn.state.pointShadowMap,Xe)),X.isSkinnedMesh){ut.setOptional(O,X,"bindMatrix"),ut.setOptional(O,X,"bindMatrixInverse");let Bt=X.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),ut.setValue(O,"boneTexture",Bt.boneTexture,Xe))}X.isBatchedMesh&&(ut.setOptional(O,X,"batchingTexture"),ut.setValue(O,"batchingTexture",X._matricesTexture,Xe),ut.setOptional(O,X,"batchingIdTexture"),ut.setValue(O,"batchingIdTexture",X._indirectTexture,Xe),ut.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ut.setValue(O,"batchingColorTexture",X._colorsTexture,Xe));let Ri=Y.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&ee.update(X,Y,En),(Gs||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,ut.setValue(O,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(mn.envMapIntensity.value=D.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=a1()),Gs){if(ut.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&px(mn,_r),xe&&V.fog===!0&&fe.refreshFogUniforms(mn,xe),fe.refreshMaterialUniforms(mn,V,ae,he,A.state.transmissionRenderTarget[E.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let Bt=v,cn=0;for(let cs of A.state.lightProbeGridArray)cs.texture!==null&&(Bt.textures[cn]=cs.texture,Bt.min[cn]=cs.boundingBox.min,Bt.max[cn]=cs.boundingBox.max,Bt.resolution[cn]=cs.resolution,cn++);for(let cs in Bt)Bt[cs].length=cn;mn.probesSH.value=Bt.textures,mn.probesMin.value=Bt.min,mn.probesMax.value=Bt.max,mn.probesResolution.value=Bt.resolution}Ga.upload(O,wm(Ce),mn,Xe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ga.upload(O,wm(Ce),mn,Xe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ut.setValue(O,"center",X.center),ut.setValue(O,"modelViewMatrix",X.modelViewMatrix),ut.setValue(O,"normalMatrix",X.normalMatrix),ut.setValue(O,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Bt=V.uniformsGroups;for(let cn=0,cs=Bt.length;cn<cs;cn++){let Cm=Bt[cn];Ne.update(Cm,En),Ne.bind(Cm,En)}}return En}function px(E,D){E.ambientLightColor.needsUpdate=D,E.lightProbe.needsUpdate=D,E.sunLights.needsUpdate=D,E.sunLightShadows.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function mx(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(E,D,Y){let V=He.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),He.get(E.texture).__webglTexture=D,He.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,D){let Y=He.get(E);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,Y=0){se=E,$=D,B=Y;let V=null,X=!1,xe=!1;if(E){let ye=He.get(E);if(ye.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(O.FRAMEBUFFER,ye.__webglFramebuffer),F.copy(E.viewport),Z.copy(E.scissor),ne=E.scissorTest,ve.viewport(F),ve.scissor(Z),ve.setScissorTest(ne),q=-1;return}else if(ye.__webglFramebuffer===void 0)Xe.setupRenderTarget(E);else if(ye.__hasExternalTextures)Xe.rebindTextures(E,He.get(E.texture).__webglTexture,He.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $e=E.depthTexture;if(ye.__boundDepthTexture!==$e){if($e!==null&&He.has($e)&&(E.width!==$e.image.width||E.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(E)}}let Te=E.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(xe=!0);let Ie=He.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ie[D])?V=Ie[D][Y]:V=Ie[D],X=!0):E.samples>0&&Xe.useMultisampledRTT(E)===!1?V=He.get(E).__webglMultisampledFramebuffer:Array.isArray(Ie)?V=Ie[Y]:V=Ie,F.copy(E.viewport),Z.copy(E.scissor),ne=E.scissorTest}else F.copy(Fe).multiplyScalar(ae).floor(),Z.copy(gt).multiplyScalar(ae).floor(),ne=Mt;if(Y!==0&&(V=U),ve.bindFramebuffer(O.FRAMEBUFFER,V)&&ve.drawBuffers(E,V),ve.viewport(F),ve.scissor(Z),ve.setScissorTest(ne),X){let ye=He.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,ye.__webglTexture,Y)}else if(xe){let ye=D;for(let Te=0;Te<E.textures.length;Te++){let Ie=He.get(E.textures[Te]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Te,Ie.__webglTexture,Y,ye)}}else if(E!==null&&Y!==0){let ye=He.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ye.__webglTexture,Y)}q=-1};function km(E){let D=He.get(E);return(D.__readFormat!==E.format||D.__readType!==E.type)&&(D.__readFormat=E.format,D.__readType=E.type,D.__formatReadable=Ut.textureFormatReadable(E.format),D.__typeReadable=Ut.textureTypeReadable(E.type)),D}this.readRenderTargetPixels=function(E,D,Y,V,X,xe,Re,ye=0){if(!(E&&E.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re],Array.isArray(Te)&&(Te=Te[0])),Te){ve.bindFramebuffer(O.FRAMEBUFFER,Te);try{let Ie=E.textures[ye],$e=Ie.format,ot=Ie.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ye);let ke=km(Ie);if(ke.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-V&&Y>=0&&Y<=E.height-X&&O.readPixels(D,Y,V,X,de.convert($e),de.convert(ot),xe)}finally{let Ie=se!==null?He.get(se).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(E,D,Y,V,X,xe,Re,ye=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re],Array.isArray(Te)&&(Te=Te[0])),Te)if(D>=0&&D<=E.width-V&&Y>=0&&Y<=E.height-X){ve.bindFramebuffer(O.FRAMEBUFFER,Te);let Ie=E.textures[ye],$e=Ie.format,ot=Ie.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ye);let ke=km(Ie);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.bufferData(O.PIXEL_PACK_BUFFER,xe.byteLength,O.STREAM_READ),O.readPixels(D,Y,V,X,de.convert($e),de.convert(ot),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Kt=se!==null?He.get(se).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,Kt);let wt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ng(O,wt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(lt),O.deleteSync(wt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,D=null,Y=0){let V=Math.pow(2,-Y),X=Math.floor(E.image.width*V),xe=Math.floor(E.image.height*V),Re=D!==null?D.x:0,ye=D!==null?D.y:0;Xe.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Re,ye,X,xe),ve.unbindTexture()},this.copyTextureToTexture=function(E,D,Y=null,V=null,X=0,xe=0){let Re,ye,Te,Ie,$e,ot,ke,lt,Kt,wt=E.isCompressedTexture?E.mipmaps[xe]:E.image;if(Y!==null)Re=Y.max.x-Y.min.x,ye=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,Ie=Y.min.x,$e=Y.min.y,ot=Y.isBox3?Y.min.z:0;else{let ut=Math.pow(2,-X);Re=Math.floor(wt.width*ut),ye=Math.floor(wt.height*ut),E.isDataArrayTexture?Te=wt.depth:E.isData3DTexture?Te=Math.floor(wt.depth*ut):Te=1,Ie=0,$e=0,ot=0}V!==null?(ke=V.x,lt=V.y,Kt=V.z):(ke=0,lt=0,Kt=0);let Tt=de.convert(D.format),Sn=de.convert(D.type),Ce;D.isData3DTexture?(Xe.setTexture3D(D,0),Ce=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Xe.setTexture2DArray(D,0),Ce=O.TEXTURE_2D_ARRAY):(Xe.setTexture2D(D,0),Ce=O.TEXTURE_2D),ve.activeTexture(O.TEXTURE0),ve.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),ve.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ve.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);let Pn=ve.getParameter(O.UNPACK_ROW_LENGTH),yt=ve.getParameter(O.UNPACK_IMAGE_HEIGHT),yr=ve.getParameter(O.UNPACK_SKIP_PIXELS),En=ve.getParameter(O.UNPACK_SKIP_ROWS),Hl=ve.getParameter(O.UNPACK_SKIP_IMAGES);ve.pixelStorei(O.UNPACK_ROW_LENGTH,wt.width),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,wt.height),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,Ie),ve.pixelStorei(O.UNPACK_SKIP_ROWS,$e),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,ot);let Gs=E.isDataArrayTexture||E.isData3DTexture,_r=D.isDataArrayTexture||D.isData3DTexture;if(E.isDepthTexture){let ut=He.get(E),mn=He.get(D),Ri=He.get(ut.__renderTarget),Bt=He.get(mn.__renderTarget);ve.bindFramebuffer(O.READ_FRAMEBUFFER,Ri.__webglFramebuffer),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let cn=0;cn<Te;cn++)Gs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,He.get(E).__webglTexture,X,ot+cn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,He.get(D).__webglTexture,xe,Kt+cn)),O.blitFramebuffer(Ie,$e,Ie+Re,$e+ye,ke,lt,ke+Re,lt+ye,O.DEPTH_BUFFER_BIT,O.NEAREST);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||He.has(E)){let ut=He.get(E),mn=He.get(D);ve.bindFramebuffer(O.READ_FRAMEBUFFER,k),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,G);for(let Ri=0;Ri<Te;Ri++)Gs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ut.__webglTexture,X,ot+Ri):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ut.__webglTexture,X),_r?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mn.__webglTexture,xe,Kt+Ri):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mn.__webglTexture,xe),X!==0?O.blitFramebuffer(Ie,$e,Ie+Re,$e+ye,ke,lt,ke+Re,lt+ye,O.COLOR_BUFFER_BIT,O.NEAREST):_r?O.copyTexSubImage3D(Ce,xe,ke,lt,Kt+Ri,Ie,$e,Re,ye):O.copyTexSubImage2D(Ce,xe,ke,lt,Ie,$e,Re,ye);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _r?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Ce,xe,ke,lt,Kt,Re,ye,Te,Tt,Sn,wt.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(Ce,xe,ke,lt,Kt,Re,ye,Te,Tt,wt.data):O.texSubImage3D(Ce,xe,ke,lt,Kt,Re,ye,Te,Tt,Sn,wt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xe,ke,lt,Re,ye,Tt,Sn,wt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xe,ke,lt,wt.width,wt.height,Tt,wt.data):O.texSubImage2D(O.TEXTURE_2D,xe,ke,lt,Re,ye,Tt,Sn,wt);ve.pixelStorei(O.UNPACK_ROW_LENGTH,Pn),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,yr),ve.pixelStorei(O.UNPACK_SKIP_ROWS,En),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,Hl),xe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&O.generateMipmap(Ce),ve.unbindTexture()},this.initRenderTarget=function(E){He.get(E).__webglFramebuffer===void 0&&Xe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xe.setTextureCube(E,0):E.isData3DTexture?Xe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xe.setTexture2DArray(E,0):Xe.setTexture2D(E,0),ve.unbindTexture()},this.resetState=function(){$=0,B=0,se=null,ve.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var ll=["altin","elektrik","petrol"],es={altin:"Alt\u0131n",elektrik:"Elektrik",petrol:"Petrol"},$n=20,Fu=10,o1=1,Ls=60,Ui=3600,kn=86400;function nr(i){if(i<=0)return 0;if(i<100)return Math.round(i);let e=10**(Math.floor(Math.log10(i))-1);return Math.round(i/e)*e}function Gg(i){return i<=0?0:i<Ls?Math.max(5,Math.round(i/5)*5):i<Ui?Math.round(i/Ls)*Ls:i<kn?Math.round(i/(10*Ls))*10*Ls:Math.round(i/Ui)*Ui}function Cn(i){if(i<=0)return"an\u0131nda";let e=Math.floor(i/kn),t=Math.floor(i%kn/Ui),n=Math.floor(i%Ui/Ls),s=i%Ls,r=[];return e&&r.push(`${e}g`),t&&r.push(`${t}sa`),n&&r.push(`${n}dk`),s&&!e&&!t&&r.push(`${s}sn`),r.slice(0,2).join(" ")}function Vg(i){let e=[],t=0;for(let n=1;n<=$n;n++)i[n]!==void 0&&(t=i[n]),e.push(t);return e}function Wg(i,e,t=.8){let n=[];for(let s=1;s<=$n;s++){if(s<i){n.push(0);continue}let r=(s-i+1)/($n-i+1);n.push(Math.max(1,Math.min(e,Math.round(e*r**t))))}for(let s=1;s<n.length;s++)n[s]=Math.max(n[s],n[s-1]);return n[$n-1]=e,n}var l1=[[0,0],[1e3,10*o1],[4e3,5*Ls],[2e4,30*Ls],[8e4,2*Ui],[2e5,6*Ui],[45e4,12*Ui],[8e5,1*kn],[13e5,36*Ui],[2e6,2*kn],[28e5,3*kn],[38e5,84*Ui],[5e6,4*kn],[63e5,5*kn],[78e5,132*Ui],[95e5,6*kn],[115e5,7*kn],[135e5,8*kn],[16e6,9*kn],[19e6,10*kn]],c1=Vg({1:2});var Xg=[250,500,1e3,2e3],Bu=500;function ts(i){if(i<=0)return 0;let e=[[60,1],[3600,20],[86400,260],[604800,1e3]];if(i<=60)return 1;for(let t=1;t<e.length;t++)if(i<=e[t][0]){let[n,s]=e[t-1],[r,a]=e[t];return Math.ceil(s+(a-s)*Math.log(i/n)/Math.log(r/n))}return Math.ceil(1e3*(i/604800))}var u1=i=>i<=3?"Ba\u015Flang\u0131\xE7 yerle\u015Fimi":i<=6?"Geli\u015Fen yerle\u015Fim":i<=9?"G\xFC\xE7l\xFC yerle\u015Fim":i<=12?"\u0130leri teknoloji":i<=15?"Geli\u015Fmi\u015F medeniyet":i<=18?"B\xFCy\xFCk medeniyet":"En \xFCst geli\u015Fim",ns=l1.map(([i,e],t)=>({seviye:t+1,deger:i,sure:e,isci:c1[t],asama:u1(t+1)})),kf={altin:2500,elektrik:2500,petrol:250},$g={altin:1500,elektrik:1e3,petrol:0};function Yg(i){return i>=$n?10*kn:ns[i].sure}function ir(i){return i>=$n?22e6:ns[i].deger}function Cf(i,e,t="altin"){let n={altin:0,elektrik:0,petrol:0};t==="altin"?i<=3?n.altin=e:i<=5?(n.altin=.7*e,n.elektrik=.3*e):(n.altin=.6*e,n.elektrik=.3*e,n.petrol=.1*e/Fu):t==="elektrik"?i<=5?n.elektrik=e:(n.elektrik=.8*e,n.petrol=.2*e/Fu):i<=5?n.altin=e:(n.altin=.5*e,n.petrol=.5*e/Fu);for(let s of ll)n[s]=nr(n[s]);return n}function qg(i){return Cf(i-1,ns[i-1].deger)}function rt(i,e,t,n,s,r,a,o,l,c,u,h={}){return{id:i,ad:e,tur:t,boyut:n,acilis:s,maxSeviye:r,sayi:Vg(a),tavan:Wg(s,r),oran:o,sureOran:l,ana:"altin",asama:c,aciklama:u,...h}}var Oi=[rt("ev","Ev","ev",4,1,20,{1:1},0,0,1,"Ana bina. Seviyesi her \u015Feyi a\xE7ar."),rt("altin_madeni","Alt\u0131n Madeni","kaynak",3,1,15,{1:1,2:2,3:3,4:4,5:5,7:6,10:7},.05,.25,2,"Alt\u0131n \xFCretir.",{kaynak:"altin"}),rt("ruzgar_turbini","R\xFCzg\xE2r T\xFCrbini","kaynak",3,1,15,{1:1,2:2,3:3,4:4,5:5,7:6,10:7},.05,.25,2,"Elektrik \xFCretir.",{kaynak:"elektrik"}),rt("petrol_tesisi","Petrol \xC7\u0131karma Tesisi","kaynak",3,6,10,{6:1,8:2,11:3,15:4},.08,.35,2,"Petrol \xFCretir.",{kaynak:"petrol"}),rt("altin_deposu","Alt\u0131n Deposu","depo",3,1,16,{1:1,3:2,6:3,10:4},.06,.3,2,"Alt\u0131n saklar.",{kaynak:"altin"}),rt("elektrik_deposu","Elektrik Deposu","depo",3,1,16,{1:1,3:2,6:3,10:4},.06,.3,2,"Elektrik saklar (batarya).",{kaynak:"elektrik"}),rt("petrol_deposu","Petrol Deposu","depo",3,6,10,{6:1,12:2},.08,.35,2,"Petrol saklar.",{kaynak:"petrol"}),rt("ordu_kampi","Ordu Kamp\u0131","asker",4,1,12,{1:1,3:2,5:3,7:4},.05,.3,4,"Ordu kapasitesi sa\u011Flar."),rt("elektro_fabrika","Elektro Fabrika","asker",3,1,14,{1:1,8:2},.06,.3,4,"Elektrikle asker \xFCreten makine; seviyesi yeni askerleri a\xE7ar.",{ana:"elektrik"}),rt("arge_merkezi","Ar-Ge Merkezi","asker",3,3,12,{3:1},.08,.4,4,"Asker ve teknoloji geli\u015Ftirme.",{ana:"elektrik"}),rt("agir_sanayi","A\u011F\u0131r Sanayi Tesisi","asker",4,7,8,{7:1},.1,.45,4,"Petrolle \xE7al\u0131\u015Fan a\u011F\u0131r/\xF6zel birlik \xFCretimi.",{ana:"petrol"}),rt("yaratik_agili","Yarat\u0131k A\u011F\u0131l\u0131","asker",4,9,6,{9:1},.1,.45,8,"E\u011Fitilmi\u015F yarat\u0131klar\u0131 geli\u015Ftirir.",{ana:"petrol"}),rt("gozcu_kulesi","G\xF6zc\xFC Kulesi","savunma",3,2,18,{2:1,4:2,5:3,7:4,8:5,9:6,10:7,11:8},.05,.3,4,"Menzilli; yer ve hava."),rt("agir_top","A\u011F\u0131r Top","savunma",3,1,18,{1:2,5:3,7:5,10:6,11:7},.05,.3,4,"Tek hedefe y\xFCksek hasar; yaln\u0131z yer."),rt("havan","Havan","savunma",3,3,14,{3:1,6:2,7:3,8:4},.07,.35,4,"Alan hasar\u0131; yaln\u0131z yer; yak\u0131n k\xF6r nokta."),rt("hava_savar","Hava Savar","savunma",3,4,12,{4:1,6:2,7:3,9:4},.07,.35,4,"Yaln\u0131z hava; \xE7ok y\xFCksek hasar."),rt("simsek_kulesi","\u015Eim\u015Fek Kulesi","savunma",2,5,12,{5:1,7:2,8:3,9:4,10:5},.06,.35,4,"Elektrikli; hedefler aras\u0131nda zincirlenir.",{ana:"elektrik"}),rt("alev_kulesi","Alev Kulesi","savunma",2,10,10,{10:1,13:2,16:3},.09,.4,4,"Petrolle yanar; yak\u0131n alan\u0131 s\xFCrekli yakar.",{ana:"petrol"}),rt("dev_mancinik","Dev Manc\u0131n\u0131k","savunma",4,11,6,{11:1,17:2},.12,.5,4,"\xD6zel savunma makinesi; \xE7ok uzun menzil, yava\u015F.",{ana:"petrol"}),rt("mayin","May\u0131n","tuzak",1,3,8,{3:2,5:4,8:6,12:8},.005,.05,4,"Gizli; yer birliklerine alan hasar\u0131."),rt("yay_tuzagi","Yayl\u0131 Tuzak","tuzak",1,4,5,{4:2,8:4,12:6},.006,.05,4,"\xDCst\xFCne basan hafif birlikleri f\u0131rlat\u0131r."),rt("hava_mayini","Hava May\u0131n\u0131","tuzak",1,5,6,{5:2,8:4,12:6},.008,.05,4,"Hava birliklerine patlar."),rt("elektrik_agi","Elektrik A\u011F\u0131","tuzak",2,8,5,{8:2,13:4},.01,.05,4,"Alandaki birlikleri yava\u015Flat\u0131r.",{ana:"elektrik"}),rt("duvar","Ta\u015F Duvar","duvar",1,2,14,{2:50,3:75,4:100,5:150,6:200,7:250,8:300,9:325,10:350,11:375,13:400,16:450},.0015,0,4,"Par\xE7a par\xE7a yerle\u015Ftirilir."),rt("cit","Ah\u015Fap \xC7it","duvar",1,1,8,{1:20,4:40,8:60},6e-4,0,4,"Ucuz, zay\u0131f engel; s\xFCs olarak da kullan\u0131l\u0131r."),rt("belediye_merkezi","Belediye Merkezi","sosyal",3,3,10,{3:1},.04,.2,7,"Belediyeye kat\u0131lma, ba\u011F\u0131\u015F, belediye sava\u015F\u0131."),rt("etkinlik_cadiri","Etkinlik \xC7ad\u0131r\u0131","sosyal",3,4,5,{4:1},.03,.2,9,"Etkinlik ve g\xF6revler."),rt("kesif_limani","Ke\u015Fif Liman\u0131","kesif",4,8,8,{8:1},.08,.4,8,"Ke\u015Fif gemileri; yeni b\xF6lgeler ve yarat\u0131klar."),rt("cesme","\xC7e\u015Fme","dekor",2,2,1,{2:2,8:4},0,0,1,"Dekor."),rt("isci_kulubesi","\u0130\u015F\xE7i Kul\xFCbesi","dekor",2,1,1,{1:4},0,0,1,"+1 i\u015F\xE7i. Yaln\u0131z Ma\u011Faza'dan al\u0131n\u0131r.",{magaza:!0}),rt("engel_agac","A\u011Fa\xE7","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),rt("engel_cam","\xC7am A\u011Fac\u0131","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),rt("engel_kaya","Kaya","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),rt("engel_buyuk_kaya","B\xFCy\xFCk Kaya","dekor",3,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),rt("engel_cali","\xC7al\u0131","dekor",1,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),rt("engel_kutuk","K\xFCt\xFCk","dekor",1,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),rt("palmiye","Palmiye","dekor",1,1,1,{1:6,6:12,12:20},0,0,1,"Dekor."),rt("deniz_feneri","Deniz Feneri","dekor",2,5,1,{5:1},0,0,1,"Dekor.")],Be=Object.fromEntries(Oi.map(i=>[i.id,i])),h1={cesme:5e3,palmiye:1e3,deniz_feneri:5e4};function Wa(i,e){for(let t=1;t<=$n;t++)if(i.tavan[t-1]>=e)return t;return 99}function If(i,e){let t=Wa(i,e),n=0;for(let s=e-1;s>=1&&Wa(i,s)===t;s--)n++;return n}function Br(i,e){if(i.id==="ev")return qg(e);if(i.tur==="dekor")return{altin:h1[i.id]??1e3,elektrik:0,petrol:0};let t=Wa(i,e),n=Math.max(100,i.oran*ir(t)*(1+.2*If(i,e)));return Cf(t,n,i.ana)}function Hu(i,e){if(i.id==="ev")return ns[e-1].sure;if(i.sureOran===0)return 0;let t=Wa(i,e);return Math.min(10*kn,Gg(Math.max(10,i.sureOran*Yg(t)*(1+.15*If(i,e)))))}var d1={altin:500,elektrik:500,petrol:200},f1=.42;function Lf(i,e){let t=Wa(i,e),n=Math.pow(ir(t)/ir(i.acilis),f1);return nr(d1[i.kaynak]*n*(1+.12*If(i,e)))}function Kg(i,e){return nr(Lf(i,e)*10)}var Hg=new Map;function cl(i,e){let t=i.id+":"+e,n=Hg.get(t);if(n!==void 0)return n;let s=i.kaynak,r=l=>{let c=0;for(let u=1;u<=$n;u++)i.tavan[u-1]===l&&(c=Math.max(c,(1.3*p1(u)[s]-kf[s])/Math.max(1,i.sayi[u-1])));return c},a=0;for(let l=e;l<=i.maxSeviye;l++)a=Math.max(a,r(l)*.55**(l-e));a=Math.max(1500,a),e>1&&(a=Math.max(a,cl(i,e-1)*1.08));let o=nr(a);return Hg.set(t,o),o}function p1(i){let e={altin:0,elektrik:0,petrol:0},t=n=>{for(let s of ll)e[s]=Math.max(e[s],n[s])};i<$n&&t(qg(i+1));for(let n of Oi)if(!(n.id==="ev"||n.tur==="dekor"))for(let s=1;s<=n.maxSeviye;s++)Wa(n,s)===i&&t(Br(n,s));for(let n of Yn)for(let s=1;s<=Gu;s++)Nf(n,s)===i&&t(hl(n,s));return e}function Zg(i){let e=i-1,t=[];for(let n of["altin_deposu","elektrik_deposu","petrol_deposu","altin_madeni","ruzgar_turbini"]){let r=Be[n].tavan[e-1];r>0&&t.push({bina:n,seviye:Math.max(1,r-1),asama:2})}if(e>=4)for(let n of["gozcu_kulesi","agir_top"]){let s=Be[n].tavan[e-1];s>0&&t.push({bina:n,seviye:Math.max(1,s-2),asama:4})}return e>=3&&t.push({bina:"ordu_kampi",seviye:Math.max(1,Be.ordu_kampi.tavan[e-1]-2),asama:4}),t}var Gu=15;function Xn(i,e,t,n,s,r,a,o,l,c,u,h,d,f,g,_,m={}){return{id:i,ad:e,kat:t,acilis:n,fabrika:"elektro_fabrika",kapasite:s,can:r,hasar:a,vurusSn:o,hiz:l,menzil:c,alan:u,hedef:h,ucar:!1,yetenek:d,egitimDeger:f,egitimSure:g,aciklama:_,...m}}var Yn=[Xn("muhafiz","Kalkanl\u0131 Muhaf\u0131z","yakin",1,1,90,10,1,1.6,.4,0,"herhangi","Kalkan: ilk 3 sn %30 az hasar al\u0131r.",30,20,"Ucuz, dengeli yak\u0131n d\xF6v\xFC\u015F\xE7\xFC."),Xn("sapanci","Sapanc\u0131","uzak",1,1,30,9,1,1.9,3.5,0,"herhangi","Duvar\u0131n arkas\u0131ndan at\u0131\u015F yapar.",40,25,"K\u0131r\u0131lgan, menzilli."),Xn("kosucu","Ko\u015Fucu","hizli",2,1,45,14,1,3.2,.4,0,"kaynak","Kaynak binalar\u0131na 2 kat hasar.",40,25,"H\u0131zl\u0131 ya\u011Fmac\u0131."),Xn("kazmaci","Kazmac\u0131","yakin",3,2,25,6,1,2.6,.4,1.5,"duvar","Duvara 30 kat hasar, patlayarak \xF6l\xFCr.",120,60,"Duvar a\xE7\u0131c\u0131."),Xn("demir_dev","Demir Dev","agir",4,5,700,22,2,1.1,.8,0,"savunma","Yaln\u0131z savunmalar\u0131 hedefler.",450,120,"Hasar emici tank."),Xn("kivilcim","K\u0131v\u0131lc\u0131m Ustas\u0131","alan",5,4,75,50,1.5,1.5,3,1.5,"herhangi","Alan hasar\u0131 (s\u0131\xE7rama).",500,150,"Kalabal\u0131k binalara kar\u015F\u0131 g\xFC\xE7l\xFC."),Xn("sifaci","\u015Eifac\u0131","destek",6,10,400,0,1,1.3,4,2,"herhangi","Alandaki birlikleri iyile\u015Ftirir; sald\u0131rmaz.",1500,300,"Destek; kendini savunamaz.",{ucar:!0}),Xn("planorcu","Plan\xF6rc\xFC","hava",6,5,160,35,1.2,2,2.5,0,"herhangi","U\xE7ar; yer savunmalar\u0131 vuramaz.",1200,240,"Hava birli\u011Fi.",{ucar:!0}),Xn("mekanik_ari","Mekanik Ar\u0131","hava",8,3,70,18,.7,3,.6,0,"herhangi","S\xFCr\xFC; hava may\u0131n\u0131na zay\u0131f.",900,150,"H\u0131zl\u0131 hava s\xFCr\xFCs\xFC.",{ucar:!0}),Xn("volt_golem","Volt Golem","agir",9,10,1800,45,2,.9,1,0,"savunma","\xD6l\xFCnce \xE7evredeki savunmalar\u0131 4 sn sersemletir.",4e3,480,"Elektrikli a\u011F\u0131r tank.",{fabrika:"agir_sanayi"}),Xn("mancinikci","Manc\u0131n\u0131k\xE7\u0131","alan",10,8,300,120,3,.9,6,2,"savunma","\xC7ok uzun menzilli ku\u015Fatma.",5e3,480,"Ku\u015Fatma birli\u011Fi.",{fabrika:"agir_sanayi"}),Xn("kaya_kurdu","Kaya Kurdu","yaratik",9,6,380,40,.8,2.5,.5,0,"herhangi","S\xFCr\xFC halinde +%20 hasar.",3e3,300,"E\u011Fitilmi\u015F vah\u015Fi yarat\u0131k.",{fabrika:"yaratik_agili"}),Xn("firtina_kartali","Anka Ku\u015Fu","yaratik",12,15,1100,90,1.5,2.4,3,1,"hava_savunma","\xD6nce hava savunmalar\u0131n\u0131 hedefler.",9e3,900,"U\xE7an yarat\u0131k.",{fabrika:"yaratik_agili",ucar:!0}),Xn("derin_dev","Derin Dev","efsanevi",15,25,6500,260,2.5,.8,1.2,2,"herhangi","Her 10 sn dalga: alan hasar\u0131 + duvar y\u0131k\u0131m\u0131.",4e4,1800,"Efsanevi deniz devi.",{fabrika:"agir_sanayi"})],ht=Object.fromEntries(Yn.map(i=>[i.id,i])),Pf=i=>Wg(i.acilis,Gu,.85);function Nf(i,e){let t=Pf(i);for(let n=1;n<=$n;n++)if(t[n-1]>=e)return n;return 99}function ul(i,e){return{can:Math.round(i.can*1.09**(e-1)),hasar:Math.round(i.hasar*1.085**(e-1)*10)/10}}function Jg(i,e){let t=i.egitimDeger*1.1**(e-1);return i.fabrika==="elektro_fabrika"?{altin:0,elektrik:nr(t),petrol:0}:{altin:0,elektrik:nr(t*.5),petrol:nr(t*.5/Fu)}}function hl(i,e){if(e<=1)return{altin:0,elektrik:0,petrol:0};let t=Nf(i,e);return Cf(t,.06*ir(t)*(i.kapasite>=10?1.3:1),"elektrik")}function Vu(i,e){return e<=1?0:Math.min(10*kn,Gg(.4*Yg(Nf(i,e))))}var Wu=i=>15+5*(i-1),jg={gozcu_kulesi:{can:400,hasar:11,vurusSn:1,menzil:10,minMenzil:0,alan:0,hedef:"ikisi"},agir_top:{can:450,hasar:18,vurusSn:1.2,menzil:9,minMenzil:0,alan:0,hedef:"yer"},havan:{can:400,hasar:22,vurusSn:5,menzil:11,minMenzil:4,alan:1.5,hedef:"yer"},hava_savar:{can:800,hasar:80,vurusSn:1,menzil:10,minMenzil:0,alan:0,hedef:"hava"},simsek_kulesi:{can:300,hasar:30,vurusSn:.6,menzil:7,minMenzil:0,alan:0,hedef:"ikisi"},alev_kulesi:{can:1200,hasar:25,vurusSn:.25,menzil:5,minMenzil:0,alan:2,hedef:"yer"},dev_mancinik:{can:3e3,hasar:300,vurusSn:6,menzil:16,minMenzil:5,alan:2.5,hedef:"yer"},mayin:{can:1,hasar:25,vurusSn:0,menzil:1,minMenzil:0,alan:3,hedef:"yer"},yay_tuzagi:{can:1,hasar:0,vurusSn:0,menzil:1,minMenzil:0,alan:0,hedef:"yer"},hava_mayini:{can:1,hasar:200,vurusSn:0,menzil:4,minMenzil:0,alan:1,hedef:"hava"},elektrik_agi:{can:1,hasar:0,vurusSn:0,menzil:3,minMenzil:0,alan:3,hedef:"ikisi"}};function Ps(i,e){let t=jg[i];return{...t,can:Math.round(t.can*1.12**(e-1)),hasar:Math.round(t.hasar*1.1**(e-1)*10)/10}}function Qg(i,e){if(jg[i.id])return Ps(i.id,e).can;let t={ev:1500,kaynak:400,depo:600,asker:500,sosyal:600,kesif:600,dekor:0};return i.id==="duvar"?Math.round(300*1.3**(e-1)):i.id==="cit"?Math.round(120*1.25**(e-1)):Math.round((t[i.tur]??400)*1.12**(e-1))}var ey=30,Hr=180,Xu=.5;function ty(i,e){return e||i>=100?3:i>=75?2:i>=50?1:0}var $u=i=>nr(50*i*i);function Yu(i,e,t){let n=1/(1+10**((e-i)/400)),s=Math.round(40*(t/3-n));return{saldiran:s,savunan:-s}}function Df(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new bt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(h.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=ny(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][d]);let g=ny(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function ny(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Ot(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let _=u.getComponent(d,g);o.setComponent(d+h,g,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Uf(i,e){if(e===Qd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ba||e===nl){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ba)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function iy(i){let e=new Map,t=new Map,n=i.clone();return sy(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function sy(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)sy(i.children[n],e.children[n],t)}var qu=class extends _i{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Ku(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ku(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ip(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ti.extractUrlBase(e);a=ti.resolveURL(c,this.path)}else a=ti.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Rs(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===cy){try{a[st.KHR_BINARY_GLTF]=new sp(e)}catch(h){s&&s(h);return}r=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new hp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case st.KHR_MATERIALS_UNLIT:a[h]=new Hf;break;case st.KHR_DRACO_MESH_COMPRESSION:a[h]=new rp(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[h]=new ap;break;case st.KHR_MESH_QUANTIZATION:a[h]=new op;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function m1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Vt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bf=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new we(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],_n);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Lr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new $o(u),c.distance=h;break;case"spot":c=new Xo(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),is(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Hf=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){let s=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],_n),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(s)}},Gf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Vf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(r,r)}return Promise.all(s)}},Wf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Xf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},$f=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Yf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],_n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ht)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},qf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(r[0],r[1],r[2],_n),Promise.all(s)}},Zf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Jf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(r[0],r[1],r[2],_n),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ht)),Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Qf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Un:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},ep=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},tp=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},np=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ku=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},ip=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==vi.TRIANGLES&&c.mode!==vi.TRIANGLE_STRIP&&c.mode!==vi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let _=new Ge,m=new P,p=new Dn,x=new P(1,1,1),T=new js(g.geometry,g.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,S),l.SCALE&&x.fromBufferAttribute(l.SCALE,S),T.setMatrixAt(S,_.compose(m,p,x));let v=null;for(let S in l)if(S==="_COLOR_0"){let A=l[S];T.instanceColor=new vs(A.array,A.itemSize,A.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let y=T.geometry;v=new bt,v.name=y.name;for(let b in y.attributes)v.setAttribute(b,y.attributes[b]);for(let b in y.morphAttributes)v.morphAttributes[b]=y.morphAttributes[b];y.index!==null&&v.setIndex(y.index),v.morphTargetsRelative=y.morphTargetsRelative;for(let b of y.groups)v.addGroup(b.start,b.count,b.materialIndex);y.boundingBox!==null&&(v.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(v.boundingSphere=y.boundingSphere.clone()),v.drawRange.start=y.drawRange.start,v.drawRange.count=y.drawRange.count,v.userData=Object.assign({},y.userData),T.geometry=v}let A=l[S];v.setAttribute(S,new vs(A.array,A.itemSize,A.normalized))}Lt.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},cy="glTF",dl=12,ry={JSON:1313821514,BIN:5130562},sp=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,dl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cy)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-dl,r=new DataView(e,dl),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===ry.JSON){let c=new Uint8Array(e,dl+a,o);this.content=n.decode(c)}else if(l===ry.BIN){let c=dl+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=cp[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=cp[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Xa[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}h(f)},o,c,_n,d)})})}},ap=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},op=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},Zu=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,_=g-c,m=-2*f+3*d,p=f-d,x=1-m,T=p-d+h;for(let v=0;v!==o;v++){let S=a[_+v+o],A=a[_+v+l]*u,y=a[g+v+o],b=a[g+v]*u;r[v]=x*S+T*A+m*y+p*b}return r}},g1=new Dn,lp=class extends Zu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return g1.fromArray(r).normalize().toArray(r),r}},vi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ay={9728:Gt,9729:tn,9984:Yc,9985:za,9986:Or,9987:xi},oy={33071:fi,33648:va,10497:Ks},Of={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},sr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},y1={CUBICSPLINE:void 0,LINEAR:Tr,STEP:Er},zf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new kr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ki})),i.DefaultMaterial}function Gr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function is(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function x1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function v1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function b1(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ff(t.attributes):e=i.indices+":"+Ff(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ff(i.targets[n]);return e}function Ff(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function up(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function M1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var S1=new Ge,hp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new m1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Go(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Yo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Gr(r,o,s),is(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ti.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Of[s.type],o=Xa[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Ot(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Of[s.type],c=Xa[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==h){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,T=t.cache.get(x);T||(_=new c(o,p*f,s.count*f/u),T=new xs(_,f/u),t.cache.add(x,T)),m=new Wi(T,l,d%f/u,g)}else o===null?_=new c(s.count*l):_=new c(o,d,s.count*l),m=new Ot(_,l,g);if(s.sparse!==void 0){let p=Of.SCALAR,x=Xa[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,S=new x(a[1],T,s.sparse.count*p),A=new c(a[2],v,s.sparse.count*l);o!==null&&(m=new Ot(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,b=S.length;y<b;y++){let C=S[y];if(m.setX(C,A[y*l]),l>=2&&m.setY(C,A[y*l+1]),l>=3&&m.setZ(C,A[y*l+2]),l>=4&&m.setW(C,A[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=ay[d.magFilter]||tn,u.minFilter=ay[d.minFilter]||xi,u.wrapS=oy[d.wrapS]||Ks,u.wrapT=oy[d.wrapT]||Ks,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Gt&&u.minFilter!==tn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let _=f;t.isImageBitmapLoader===!0&&(_=function(m){let p=new dn(m);p.needsUpdate=!0,f(p)}),t.load(ti.resolveURL(d,r.path),_,void 0,g)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),is(d,a),d.userData.mimeType=a.mimeType||M1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ca,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new bs,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return kr}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let h=s[st.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new we(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],_n),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Ht)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=bn);let u=r.alphaMode||zf.OPAQUE;if(u===zf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===zf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==kt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==kt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==kt){let h=r.emissiveFactor;o.emissive=new we().setRGB(h[0],h[1],h[2],_n)}return r.emissiveTexture!==void 0&&a!==kt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),is(h,r),t.associations.set(h,{materials:e}),r.extensions&&Gr(s,h,r),h})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return ly(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=b1(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ly(new bt,c,t),c.mode===vi.TRIANGLE_STRIP?d=d.then(f=>Uf(f,nl)):c.mode===vi.TRIANGLE_FAN&&(d=d.then(f=>Uf(f,Ba))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?_1(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let _=u[f],m=a[f],p,x=c[f];if(m.mode===vi.TRIANGLES||m.mode===vi.TRIANGLE_STRIP||m.mode===vi.TRIANGLE_FAN||m.mode===void 0){let T=r.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");T&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=T&&v?new Lo(_,x):new Ae(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===vi.LINES)p=new ka(_,x);else if(m.mode===vi.LINE_STRIP)p=new Ms(_,x);else if(m.mode===vi.LINE_LOOP)p=new No(_,x);else if(m.mode===vi.POINTS)p=new Do(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&v1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),is(p,r),m.extensions&&Gr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Gr(s,h[0],r),h[0];let d=new De;r.extensions&&Gr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yn(Lu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ks(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),is(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new Ge;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Po(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let T=0,v=d.length;T<v;T++){let S=d[T],A=f[T],y=g[T],b=_[T],C=m[T];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let R=n._createAnimationTracks(S,A,y,b,C);if(R)for(let N=0;N<R.length;N++)p.push(R[N])}let x=new Ho(r,void 0,p);return is(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,S1)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,g=h[0];u.pivot=new P().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Ra:c.length>1?u=new De:c.length===1?u=c[0]:u=new Lt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),is(u,r),r.extensions&&Gr(n,u,r),r.matrix!==void 0){let h=new Ge;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new De;n.name&&(r.name=s.createUniqueName(n.name)),is(r,n),n.extensions&&Gr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(iy(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof xn||d instanceof dn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}sr[r.path]===sr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(sr[r.path]){case sr.weights:u=Ts;break;case sr.rotation:u=As;break;case sr.translation:case sr.scale:u=er;break;default:n.itemSize===1?u=Ts:u=er;break}let h=s.interpolation!==void 0?y1[s.interpolation]:Tr,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let _=new u(l[f]+"."+sr[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=up(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof As?lp:Zu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function E1(i,e,t){let n=e.attributes,s=new Jt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let u=up(Xa[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=up(Xa[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Bn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function ly(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=cp[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Ze.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),is(i,e),E1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?x1(i,e.targets,t):i})}var dp=new WeakMap,T1=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),A1=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),w1=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),tk={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},Ju=class extends _i{constructor(e){super(e),this.decoderPaths={js:A1,wasm:T1,dep_js:w1},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=ti.resolveURL("draco_wasm_wrapper.js",e),t.wasm=ti.resolveURL("draco_decoder.wasm",e),t.dep_js=ti.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new Rs(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,a=>{this.parse(a,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Ht,n).catch(n)}decodeDracoFile(e,t,n,s,r=_n,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(dp.has(e)){let l=dp.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(r,a).then(l=>(s=l,new Promise((c,u)=>{s._callbacks[r]={resolve:c,reject:u},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),dp.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new bt;e.index&&t.setIndex(new Ot(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:s,array:r,itemSize:a,stride:o,vertexColorSpace:l}=e.attributes[n],c;if(a===o)c=new Ot(r,a);else{let u=new xs(r,o);c=new Wi(u,a,0)}s==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(r instanceof Float32Array)),t.setAttribute(s,c)}return t}_assignVertexColorSpace(e,t){if(t!==Ht)return;let n=new we;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),Ze.colorSpaceToWorking(n,Ht),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Rs(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(s=>{let r=s[0];e||(this.decoderConfig.wasmBinary=s[1]);let a=R1.toString(),o=["/* draco decoder */",r,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let a=r.data;switch(a.type){case"decode":s._callbacks[a.id].resolve(a);break;case"error":s._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function R1(){let i,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(i)});break;case"decode":let l=o.buffer,c=o.taskConfig;e.then(u=>{let h=u.draco,d=new h.Decoder;try{let f=t(h,d,new Int8Array(l),c),g=f.attributes.map(_=>_.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{h.destroy(d)}});break}};function t(a,o,l,c){let u=c.attributeIDs,h=c.attributeTypes,d,f,g=o.GetEncodedGeometryType(l);if(g===a.TRIANGULAR_MESH)d=new a.Mesh,f=o.DecodeArrayToMesh(l,l.byteLength,d);else if(g===a.POINT_CLOUD)d=new a.PointCloud,f=o.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let _={index:null,attributes:[]};for(let m in u){let p=self[h[m]],x,T;if(c.useUniqueIDs)T=u[m],x=o.GetAttributeByUniqueId(d,T);else{if(T=o.GetAttributeId(d,a[u[m]]),T===-1)continue;x=o.GetAttribute(d,T)}let v=s(a,o,d,m,p,x);m==="color"&&(v.vertexColorSpace=c.vertexColorSpace),_.attributes.push(v)}return g===a.TRIANGULAR_MESH&&(_.index=n(a,o,d)),a.destroy(d),_}function n(a,o,l){let u=l.num_faces()*3,h=u*4,d=a._malloc(h);o.GetTrianglesUInt32Array(l,h,d);let f=new Uint32Array(a.HEAPF32.buffer,d,u).slice();return a._free(d),{array:f,itemSize:1}}function s(a,o,l,c,u,h){let d=l.num_points(),f=h.num_components(),g=r(a,u),_=f*u.BYTES_PER_ELEMENT,m=Math.ceil(_/4)*4,p=m/u.BYTES_PER_ELEMENT,x=d*_,T=d*m,v=a._malloc(x);o.GetAttributeDataArrayForAllPoints(l,h,g,x,v);let S=new u(a.HEAPF32.buffer,v,x/u.BYTES_PER_ELEMENT),A;if(_===m)A=S.slice();else{A=new u(T/u.BYTES_PER_ELEMENT);let y=0;for(let b=0;b<d;b++){for(let C=0;C<f;C++)A[y+C]=S[b*f+C];y+=p}}return a._free(v),{name:c,count:d,itemSize:f,array:A,stride:p}}function r(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}var k1=new Set(["pervane","kol","vagon","bayrak","lamba","kristal","ates","tarete","kanat","kanat2"]),gp=(()=>{let i=new Uint8Array([90,90,90,255,175,175,175,255,255,255,255,255]),e=new Js(i,3,1,Wn);return e.minFilter=e.magFilter=Gt,e.needsUpdate=!0,e})(),my=new Cr({vertexColors:!0,gradientMap:gp}),gy=new kt({color:1774608,side:vn});gy.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normal * 0.022;`)};function C1(i){let e=[];i.traverse(t=>{let n=t;n.isMesh&&!n.userData.hat&&e.push(n)});for(let t of e){let n=new Ae(t.geometry,gy);n.userData.hat=!0,n.castShadow=!1,t.add(n)}}function I1(i){i.updateMatrixWorld(!0);let e=new Ge().copy(i.matrixWorld).invert(),t=[],n=[];if(i.traverse(a=>{let o=a;if(!o.isMesh||Array.isArray(o.material))return;for(let _=o;_&&_!==i;_=_.parent)if(k1.has(_.name))return;let l=o.material;if(l.emissive&&l.emissive.getHex()!==0)return;let c=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),u=c.getAttribute("position").count,h=new Float32Array(u*3),d=l.color,f=l.vertexColors?c.getAttribute("color"):null;for(let _=0;_<u;_++){let m=f?[f.getX(_),f.getY(_),f.getZ(_)]:[1,1,1];h[_*3]=d.r*m[0],h[_*3+1]=d.g*m[1],h[_*3+2]=d.b*m[2]}let g=new bt;g.setAttribute("position",c.getAttribute("position")),c.getAttribute("normal")||c.computeVertexNormals(),g.setAttribute("normal",c.getAttribute("normal")),g.setAttribute("color",new Ot(h,3)),g.applyMatrix4(new Ge().multiplyMatrices(e,o.matrixWorld)),t.push(g),n.push(o)}),t.length<2)return;let s=Df(t,!1);if(!s)return;for(let a of n)a.parent?.remove(a);let r=new Ae(s,my);r.castShadow=r.receiveShadow=!0,r.name="govde",i.add(r)}var uy=new Map;function _t(i,e={}){let t=`${i}:${e.isik??0}:${e.saydam??1}`,n=uy.get(t);return n||(n=new Pi({color:i,flatShading:!0,emissive:e.isik?i:0,emissiveIntensity:e.isik??0,transparent:(e.saydam??1)<1,opacity:e.saydam??1}),uy.set(t,n)),n}function Mi(i){return i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),i}function Oe(i,e,t,n,s,r=0,a=0,o=0,l={}){let c=new Ae(new $t(e,t,n),_t(s,l));return c.position.set(r,a+t/2,o),i.add(c),c}function bi(i,e,t,n,s=0,r=0,a=0,o=10,l=e,c={}){let u=new Ae(new wn(l,e,t,o),_t(n,c));return u.position.set(s,r+t/2,a),i.add(u),u}function fl(i,e,t,n,s=0,r=0,a=0,o=4,l=Math.PI/4){let c=new Ae(new Li(e,t,o),_t(n));return c.position.set(s,r+t/2,a),c.rotation.y=l,i.add(c),c}function $a(i,e,t,n=0,s=0,r=0,a={},o=0){let l=new Ae(new Xi(e,o),_t(t,a));return l.position.set(n,s,r),i.add(l),l}function Ns(i,e,t=12165754){let n=new Ae(new $t(e-.3,.08,e-.3),_t(t));return n.position.y=.04,n.receiveShadow=!0,i.add(n),n}var Le={ahsap:9067059,koyuAhsap:6175522,tas:12104358,koyuTas:8222573,krem:15852744,kiremit:12866874,altin:15909424,beyaz:16053488,gri:10133928,koyu:3356477,camgobegi:3790335,petrol:2829104,turuncu:16747050,yesil:5221962,koyuYesil:3112250,mavi:3832009,mor:8015825,mermer:16249834};function L1(i){return i<=3?1:i<=6?2:i<=9?3:i<=12?4:i<=15?5:i<=18?6:7}function P1(i){let e=new De,t=[],n=L1(i);Ns(e,4,n>=5?14209732:n>=2?11050118:12165754);let s=n===1?Le.ahsap:n<=3?Le.krem:n===4?14673642:Le.mermer,r=n===1?Le.koyuAhsap:n<=3?Le.kiremit:n===4?4878218:n<=6?3104138:Le.altin,a=[2.2,2.6,2.8,2.8,3,2.4,2.4][n-1],o=[1.2,1.4,2.4,2.6,2.6,2.8,3][n-1];Oe(e,a,o,a,s,0,.08,0),Oe(e,.55,.85,.06,Le.koyuAhsap,0,.08,a/2+.01);for(let f of[-1,1])Oe(e,.4,.4,.05,n>=4?Le.camgobegi:2768213,f*a*.3,.6,a/2+.01,n>=4?{isik:.4}:{});if(n>=3)for(let f of[-1,1])Oe(e,.4,.4,.05,n>=4?Le.camgobegi:2768213,f*a*.3,1.6,a/2+.01,n>=4?{isik:.4}:{});let l=.08+o;if(n<=4?fl(e,a*.82,n===1?1:1.2,r,0,l,0):Oe(e,a+.2,.18,a+.2,n>=7?Le.altin:13616820,0,l,0),n===1&&(Oe(e,.18,.5,.18,Le.koyuTas,.6,l+.2,-.4),Oe(e,.6,.35,.4,Le.koyuAhsap,-1.3,.08,1.2)),n>=2&&n<=4&&Oe(e,.28,.9,.28,Le.koyuTas,a*.28,l,-a*.2),n>=3){let f=n>=6?1.55:1.45;for(let g of n>=6?[-1,1]:[1])bi(e,.45,o+.9,n>=5?Le.mermer:Le.tas,g*f,.08,-1.3,8),fl(e,.6,.9,r,g*f,.08+o+.9,-1.3,8,0)}if(n>=4){for(let g of[-1,1]){let _=Oe(e,.7,.05,.5,1912661,g*.55,l+(n<=4?.5:.2),.6);_.rotation.x=-.4}Oe(e,.05,1,.05,Le.gri,-a*.35,l+.1,-a*.3);let f=$a(e,.09,16726843,-a*.35,l+1.15,-a*.3,{isik:1});t.push(g=>{f.visible=Math.sin(g*3)>-.2})}if(n>=5){let f=new Ae(new Hn(.9,12,8,0,Math.PI*2,0,Math.PI/2),_t(n>=6?Le.altin:7317724));f.position.set(0,l+.18,0),e.add(f)}if(n>=6){for(let f of[-.9,-.3,.3,.9])bi(e,.09,o*.8,Le.mermer,f,.08,a/2+.35,8);Oe(e,2.2,.15,.5,Le.mermer,0,.08+o*.8,a/2+.3)}if(n>=7){Oe(e,.06,.9,.06,Le.altin,0,l+1,0);let f=new Ae(new $i(.32),_t(Le.camgobegi,{isik:.8}));f.position.set(0,l+2.1,0),e.add(f),t.push(g=>{f.rotation.y=g,f.position.y=l+2.1+Math.sin(g*2)*.08})}let[c,u]=n>=5?[a*.38,a*.38]:[0,0],h=n>=5?l+.18:l+(n===1?.8:1);Oe(e,.04,.9,.04,Le.gri,c,h,u);let d=Oe(e,.45,.28,.02,2074010,c+.24,h+.6,u);return t.push(f=>{d.rotation.y=Math.sin(f*2.5)*.25}),{grup:Mi(e),anim:t}}function N1(){let i=[],e=new De;Ns(e,3,10259050),$a(e,1.05,9273197,0,.55,-.2,{},0).scale.set(1.2,.8,1);for(let[s,r,a]of[[.6,.9,.3],[-.5,1,.1],[.1,1.25,-.4],[.75,.5,.6]]){let o=new Ae(new $i(.22),_t(Le.altin,{isik:.35}));o.position.set(s,r,a),o.rotation.set(s,r,a),e.add(o)}Oe(e,.12,.8,.12,Le.ahsap,-.45,.08,.75),Oe(e,.12,.8,.12,Le.ahsap,.45,.08,.75),Oe(e,1.05,.14,.14,Le.ahsap,0,.85,.75),Oe(e,.75,.7,.1,2236962,0,.08,.68);let n=Oe(e,.55,.3,.4,Le.koyu,-.9,.16,1.05);return $a(e,.16,Le.altin,-.9,.5,1.05,{isik:.3}),i.push(s=>{n.position.x=-.9+Math.sin(s*.8)*.15}),{grup:Mi(e),anim:i}}function D1(){let i=[],e=new De;Ns(e,3,11120800),bi(e,.5,.25,13619924,0,.08,0,8),bi(e,.13,3,Le.beyaz,0,.3,0,8,.08),Oe(e,.3,.28,.55,Le.beyaz,0,3.2,.05);let t=new De;t.position.set(0,3.34,.36),e.add(t);for(let n=0;n<3;n++){let s=Oe(t,.14,1.35,.05,Le.beyaz,0,0,0);s.position.y=.7;let r=new De;r.add(s),r.rotation.z=n*Math.PI*2/3,t.add(r)}return $a(t,.1,Le.camgobegi,0,0,.04,{isik:.6}),i.push(n=>{t.rotation.z=-n*2.2}),{grup:Mi(e),anim:i}}function U1(){let i=[],e=new De;Ns(e,3,8024678),Oe(e,.9,.3,.9,Le.koyuTas,.6,.08,0),Oe(e,.12,1.2,.12,Le.koyu,-.2,.08,-.15),Oe(e,.12,1.2,.12,Le.koyu,-.2,.08,.15);let t=new De;return t.position.set(-.2,1.3,0),e.add(t),Oe(t,2,.16,.16,Le.turuncu,0,-.08,0),Oe(t,.3,.45,.22,Le.turuncu,-1,-.35,0),Oe(e,.08,.8,.08,Le.koyu,-1.2,.08,0),bi(e,.35,.7,Le.petrol,.9,.08,.9,10),i.push(n=>{t.rotation.z=Math.sin(n*1.6)*.28}),{grup:Mi(e),anim:i}}function fp(i){let e=new De,t=[];if(Ns(e,3,10852224),i==="altin"){Oe(e,2,1.1,1.5,Le.koyuAhsap,0,.08,0);for(let s of[-.7,0,.7])Oe(e,.12,1.14,1.54,Le.altin,s,.08,0);let n=new Ae(new wn(.75,.75,2,10,1,!1,0,Math.PI),_t(Le.ahsap));n.rotation.z=Math.PI/2,n.rotation.y=Math.PI/2,n.position.set(0,1.18,0),n.scale.set(1,1,1),e.add(n);for(let[s,r]of[[.9,.95],[1.1,.7],[-1,.9]])bi(e,.22,.16,Le.altin,s,.08,r,10,.22,{isik:.2})}else if(i==="elektrik"){bi(e,.85,1.9,Le.koyu,0,.08,0,12);for(let s of[.45,.95,1.45])bi(e,.88,.1,Le.camgobegi,0,s,0,12,.88,{isik:.9});bi(e,.25,.25,Le.gri,0,1.98,0,8);let n=e.children[e.children.length-2];t.push(s=>{n.material.emissiveIntensity=.6+Math.sin(s*3)*.3})}else{bi(e,.9,1.5,4013892,0,.08,0,14),bi(e,.92,.12,Le.turuncu,0,1.2,0,14);let n=new Ae(new Hn(.9,14,6,0,Math.PI*2,0,Math.PI/2),_t(4013892));n.position.y=1.58,e.add(n),Oe(e,.08,1.9,.08,Le.gri,1,.08,.3)}return{grup:Mi(e),anim:t}}function O1(){let i=new De,e=[];Ns(i,5,13218954);for(let[n,s]of[[-1.3,-1.2],[1.3,-1.2],[-1.3,1.1]])fl(i,.8,1.1,8096842,n,.08,s,4,Math.PI/4),Oe(i,.3,.5,.05,3949606,n,.08,s+.58);for(let n=0;n<6;n++){let s=n/6*Math.PI*2;$a(i,.16,Le.koyuTas,.9+Math.cos(s)*.45,.16,.9+Math.sin(s)*.45)}let t=new Ae(new Li(.28,.6,6),_t(Le.turuncu,{isik:1}));return t.position.set(.9,.4,.9),i.add(t),e.push(n=>{t.scale.y=.8+Math.sin(n*9)*.2}),Oe(i,.06,1.6,.06,Le.gri,1.9,.08,-1.9),Oe(i,.5,.3,.02,2074010,2.15,1.35,-1.9),{grup:Mi(i),anim:e}}function z1(){let i=new De;Ns(i,3,10852224);for(let[e,t]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]]){let n=Oe(i,.16,2.2,.16,Le.ahsap,e,.08,t);n.rotation.z=e*-.05}Oe(i,1.8,.16,1.8,Le.koyuAhsap,0,2.2,0);for(let[e,t,n,s]of[[0,.85,1.8,.08],[0,-.85,1.8,.08],[.85,0,.08,1.8],[-.85,0,.08,1.8]])Oe(i,n,.35,s,Le.ahsap,e,2.36,t);fl(i,1.45,.8,3104138,0,2.95,0);for(let[e,t]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])Oe(i,.1,.6,.1,Le.ahsap,e,2.36,t);return{grup:Mi(i),anim:[]}}function F1(){let i=new De;for(let e of[-.4,.4])Oe(i,.12,.55,.12,Le.ahsap,e,0,0);return Oe(i,1,.08,.06,10513726,0,.18,0),Oe(i,1,.08,.06,10513726,0,.38,0),{grup:Mi(i),anim:[]}}function B1(){let i=new De,e=[],t=new De;i.add(t);for(let r=0;r<5;r++){let a=bi(t,.11-r*.008,.36,10123854,r*.04,r*.34,0,6);a.rotation.z=-.05}let n=new De;n.position.set(.2,1.75,0),t.add(n);for(let r=0;r<6;r++){let a=new Ae(new $t(.9,.04,.26),_t(r%2?Le.yesil:Le.koyuYesil));a.position.x=.4;let o=new De;o.add(a),o.rotation.y=r/6*Math.PI*2,o.rotation.z=-.35,n.add(o)}$a(n,.1,7031338,.05,-.1,.05);let s=Math.random()*6;return e.push(r=>{t.rotation.z=Math.sin(r*1.3+s)*.03}),{grup:Mi(i),anim:e}}function H1(i,e){let t=new De;return Ns(t,i,10852224),Oe(t,i*.7,1,i*.7,e,0,.08,0),fl(t,i*.55,.6,Le.koyu,0,1.08,0),{grup:Mi(t),anim:[]}}var G1={asker:7174730,savunma:8222573,tuzak:5592405,sosyal:3115658,kesif:3104138,dekor:Le.yesil,kaynak:9273197,depo:9071934},V1=["isci_kulubesi","altin_madeni","ruzgar_turbini","petrol_tesisi","altin_deposu","elektrik_deposu","petrol_deposu","ordu_kampi","gozcu_kulesi","cit","palmiye",...[1,2,3,4,5].flatMap(i=>[`duvar_${i}_direk`,`duvar_${i}_bag`]),"agir_top","havan","hava_savar","simsek_kulesi","alev_kulesi","dev_mancinik","elektro_fabrika","arge_merkezi","agir_sanayi","yaratik_agili","belediye_merkezi","etkinlik_cadiri","kesif_limani","cesme","deniz_feneri","mayin","yay_tuzagi","hava_mayini","elektrik_agi","enkaz",...["muhafiz","sapanci","kosucu","kazmaci","demir_dev","kivilcim","sifaci","planorcu","mekanik_ari","volt_golem","mancinikci","kaya_kurdu","firtina_kartali","derin_dev"].map(i=>`asker_${i}`)],Vr=new Map,hy=new Map;function dy(i){let e=i.color.getHexString()+":"+i.emissive.getHexString()+":"+i.emissiveIntensity+":"+i.vertexColors,t=hy.get(e);return t||(t=new Cr({gradientMap:gp,color:i.color,emissive:i.emissive,emissiveIntensity:Math.min(1.5,i.emissiveIntensity),vertexColors:i.vertexColors}),hy.set(e,t)),t}var ju=null,yy="./",pp=new Map;function _y(i){if(Vr.has(i))return Promise.resolve(!0);let e=pp.get(i);return e||(e=ju.loadAsync(`${yy}modeller/${i}.glb`).then(t=>(t.scene.traverse(n=>{let s=n;s.isMesh&&(s.material=Array.isArray(s.material)?s.material.map(r=>dy(r)):dy(s.material),s.castShadow=!0,s.receiveShadow=!0)}),I1(t.scene),Vr.set(i,t.scene),!0)).catch(t=>(console.warn("model y\xFCklenemedi",i,t),pp.delete(i),!1)),pp.set(i,e)),e}async function xy(i,e,t=[1]){yy=i;let n=new Ju;n.setDecoderPath(i+"draco/"),ju=new qu,ju.setDRACOLoader(n);let s=[...t.map(a=>`ev_${a}`),...V1],r=0;return await Promise.all(s.map(async a=>{await _y(a),e?.(++r/s.length)})),Vr.size}var vy=i=>Vr.has(`ev_${i}`),ml=i=>ju?_y(`ev_${Math.max(1,Math.min(20,i))}`):Promise.resolve(!1);function pl(i){let e=Vr.get(i);if(!e)return null;let t=e.clone(!0),n=[],s=m=>t.getObjectByName(m),r=s("pervane");r&&n.push(m=>{r.rotation.z=-m*2.4});let a=s("kol");a&&n.push(m=>{a.rotation.z=Math.sin(m*1.7)*.3});let o=s("vagon");if(o){let m=o.position.x;n.push(p=>{o.position.x=m+Math.sin(p*.9)*.22})}let l=s("bayrak");l&&n.push(m=>{l.rotation.y=Math.sin(m*2.6)*.3});let c=s("lamba");c&&n.push(m=>{c.visible=Math.sin(m*3)>-.3});let u=s("kristal");if(u){let m=u.position.y;n.push(p=>{u.rotation.y=p,u.position.y=m+Math.sin(p*2)*.08})}let h=s("ates");h&&n.push(m=>{h.scale.set(1,.8+Math.sin(m*9)*.2,1)});let d=s("tarete");d&&n.push(m=>{d.rotation.y=Math.sin(m*.35+t.id)*1.3});let f=s("kanat"),g=s("kanat2");f&&n.push(m=>{f.rotation.z=Math.sin(m*14)*.5,g&&(g.rotation.z=-Math.sin(m*14)*.5)});let _=new De;return _.add(t),{grup:_,anim:n}}var W1=i=>Math.min(5,Math.ceil(Math.max(1,i)/3));function gl(i,e,t){let n=W1(i),s=pl(`duvar_${n}_direk`);if(!s)return My("duvar",i,1,"duvar");for(let[r,a]of[[e,0],[t,-Math.PI/2]]){if(!r)continue;let o=pl(`duvar_${n}_bag`);o&&(o.grup.rotation.y=a,s.grup.add(o.grup),s.anim.push(...o.anim))}return s}function Ya(i,e,t,n){let s=My(i,e,t,n),r=new Jt().setFromObject(s.grup),a=Math.max(r.max.x-r.min.x,r.max.z-r.min.z,2*Math.abs(r.max.x),2*Math.abs(r.min.x),2*Math.abs(r.max.z),2*Math.abs(r.min.z)),o=t-(t>=2?.3:.12);return a>o&&s.grup.scale.setScalar(o/a),i==="gozcu_kulesi"&&q1(s,2.6),Y1(s,i,e,t,n),s}var X1=new Set(["kaynak","depo","savunma","asker","sosyal","kesif"]),by=[{kaide:9071172,kenar:6966832,direk:0,kap:0,sancak:0},{kaide:9276036,kenar:6249301,direk:9276036,kap:7301730,sancak:0},{kaide:12104358,kenar:7301730,direk:13222580,kap:12174028,sancak:12597547},{kaide:14867661,kenar:15251504,direk:15394006,kap:15251504,sancak:2777801},{kaide:16052454,kenar:16763194,direk:16765786,kap:16769658,sancak:8073151}],fy=new Map;function ss(i,e,t,n,s){i=i.index?i.toNonIndexed():i,i.translate(t,n,s);let r=new we(e),a=i.attributes.position.count,o=new Float32Array(a*3);for(let l=0;l<a;l++)o[l*3]=r.r,o[l*3+1]=r.g,o[l*3+2]=r.b;i.setAttribute("color",new Ot(o,3));for(let l of Object.keys(i.attributes))l!=="position"&&l!=="normal"&&l!=="color"&&i.deleteAttribute(l);return i}function $1(i,e){let t=`${i}:${e}`,n=fy.get(t);if(n)return n;let s=by[i],r=e*.92,a=[],o=.05+.025*i;if(a.push(ss(new $t(r,o,r),s.kaide,0,o/2,0)),a.push(ss(new $t(r+.04,.03,r+.04),s.kenar,0,.015,0)),i>=1&&a.push(ss(new $t(r*.98,.014,r*.98),s.kenar,0,o+.007,0)),i>=2)for(let c=0;c<3;c++)a.push(ss(new $t(r*.3,.02,.18),s.kenar,0,.01+c*.02,-r/2-.09-c*0));if(i>=1)for(let[c,u]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let h=.16+.13*i,d=c*r*.45,f=u*r*.45;a.push(ss(new $t(.13,.05,.13),s.kenar,d,o+.025,f)),a.push(ss(i>=3?new wn(.045,.055,h,8):new $t(.08,h,.08),s.direk,d,o+h/2,f)),a.push(ss(i>=3?new Hn(.06,8,6):new Li(.07,.1,4),s.kap,d,o+h+.04,f))}if(i>=2)for(let c of[-1,1]){let u=c*r*.45,h=r*.45,d=.9+.15*i;a.push(ss(new wn(.018,.018,d,5),4864554,u,o+d/2,h)),a.push(ss(new Hn(.03,6,4),s.kap,u,o+d,h))}if(i>=3)for(let c of[-1,1]){let u=c*r*.45,h=-r*.45;a.push(ss(new wn(.035,.025,.08,6),3811866,u,o+.16+.13*i+.12,h))}let l=Df(a,!1);return fy.set(t,l),l}var py=new Map,mp=i=>{let e=py.get(i);return e||(e=new kt({color:i,transparent:!0,opacity:.95}),py.set(i,e)),e};function Y1(i,e,t,n,s){let r=Be[e];if(!r||!X1.has(s)||r.maxSeviye<=1)return;let a=Math.min(1,(t-1)/(r.maxSeviye-1)),o=a<.2?0:a<.45?1:a<.7?2:a<.95?3:4,l=by[o],c=i.grup.scale.x||1,u=.62+.38*a,h=new De;for(;i.grup.children.length;)h.add(i.grup.children[0]);let d=.05+.025*o;h.scale.set(u,u*(1+.15*a),u),h.position.y=d/c;let f=new De;f.add(h);let g=new De;g.scale.setScalar(1/c),f.add(g);let _=new Ae($1(o,n),my);_.receiveShadow=!0,_.castShadow=o>=1,g.add(_);let m=n*.92,p=i.grup.id%17*.37;if(o>=2)for(let x of[-1,1]){let T=.9+.15*o,v=new Ae(new gi(.32,.22+.04*o),new Cr({color:l.sancak,side:bn,gradientMap:gp}));v.geometry.translate(.16,0,0);let S=new De;S.position.set(x*m*.45,d+T-.14,m*.45),S.add(v),g.add(S),i.anim.push(A=>{S.rotation.y=-.6*x+Math.sin(A*2.6+p+x)*.35,v.rotation.x=Math.sin(A*3.1+p)*.12})}if(o>=3)for(let x of[-1,1]){let T=new Ae(new Li(.045,.14,6),mp(16753178)),v=d+.16+.13*o+.22;T.position.set(x*m*.45,v,-m*.45),g.add(T),i.anim.push(S=>{let A=.85+Math.sin(S*17+x*3+p)*.12+Math.sin(S*29+p)*.06;T.scale.set(A,1.1*A+.1,A)})}if(o>=4){let x=new De;g.add(x);for(let[S,A]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let y=new Ae(new $i(.075),mp(8382719));y.position.set(S*m*.45,d+.16+.13*o+.2,A*m*.45),x.add(y)}let T=new Ae(new yi(m*.56,m*.6,48),new kt({color:16767050,transparent:!0,opacity:.55,side:bn,depthWrite:!1}));T.rotation.x=-Math.PI/2,T.position.y=.03,g.add(T);let v=[];for(let S=0;S<5;S++){let A=new Ae(new $i(.035),mp(16773792));g.add(A),v.push(A)}i.anim.push(S=>{x.position.y=Math.sin(S*1.8+p)*.05;for(let A of x.children)A.rotation.y=S*1.5;T.rotation.z=S*.4,T.material.opacity=.4+Math.sin(S*2+p)*.15,v.forEach((A,y)=>{let b=(S*.35+y/5+p)%1,C=y*1.26+p;A.position.set(Math.cos(C)*m*.38,d+b*1.6,Math.sin(C)*m*.38),A.scale.setScalar(1-b),A.rotation.y=S*3})})}i.grup.add(f)}function q1(i,e){let t=yl("sapanci"),n=i.grup.scale.x||1,s=new De;s.name="tarete",s.add(t.grup),t.grup.scale.setScalar(1.5),s.position.y=e,i.grup.add(s),i.anim.push(r=>{s.rotation.y=Math.sin(r*.5+i.grup.id)*1.4,t.kol&&(t.kol.rotation.x=Math.sin(r*1.3)*.15)})}function My(i,e,t,n){if(i==="duvar"&&Vr.has("duvar_1_direk"))return gl(e,!1,!1);let s=i;if(i==="ev"){s=`ev_${e}`;for(let a=e;a>=1&&!Vr.has(s);a--)s=`ev_${a}`}let r=pl(s);if(r)return r;switch(i){case"ev":return P1(e);case"altin_madeni":return N1();case"ruzgar_turbini":return D1();case"petrol_tesisi":return U1();case"altin_deposu":return fp("altin");case"elektrik_deposu":return fp("elektrik");case"petrol_deposu":return fp("petrol");case"ordu_kampi":return O1();case"gozcu_kulesi":return z1();case"cit":return F1();case"palmiye":return B1();case"engel_agac":case"engel_cam":case"engel_kaya":case"engel_buyuk_kaya":case"engel_cali":case"engel_kutuk":return K1(i,e);default:return H1(t,G1[n]??8947848)}}function Sy(i){let e=new Ae(new La(i,0),_t(9144188));return e.castShadow=!0,e}function Ey(i){let e=new Ae(new Xi(i,0),_t(4165434));return e.castShadow=!0,e}function yp(i,e){let t=new De,n=[],s=i/2-.25,r=e?1.4:Math.max(1.6,i*.75);e&&Ns(t,i,11901546);for(let[u,h]of[[-s,-s],[s,-s],[-s,s],[s,s]])Oe(t,.1,r,.1,13214315,u,.08,h);for(let u of[r*.45,r*.95])Oe(t,i-.4,.07,.07,11569232,0,u,s),Oe(t,i-.4,.07,.07,11569232,0,u,-s),Oe(t,.07,.07,i-.4,11569232,s,u,0),Oe(t,.07,.07,i-.4,11569232,-s,u,0);let a=Oe(t,.06,Math.hypot(i-.5,r),.06,10517062,0,.08,s);if(a.rotation.z=Math.atan2(i-.5,r),a.position.y=.08+r/2-Math.hypot(i-.5,r)/2+Math.hypot(i-.5,r)/2,e){Oe(t,.5,.4,.5,9067059,-s*.4,.08,s*.3),Oe(t,.4,.3,.4,9067059,-s*.4+.1,.48,s*.3);for(let u=0;u<3;u++)Oe(t,.9,.08,.18,12687979,s*.35,.08+u*.09,-s*.3);Oe(t,i*.45,.35,i*.45,10130826,.1,.08,.1)}let o=new De;o.position.set(s,.08+r,-s),t.add(o),Oe(o,.08,.5,.08,15906352,0,0,0);let l=new De;l.position.y=.5,o.add(l),Oe(l,1.3,.07,.07,15906352,-.55,0,0);let c=Oe(l,.02,.5,.02,3355443,-1.1,-.5,0);return Oe(l,.2,.15,.2,9067059,-1.1,-.65,0),n.push(u=>{l.rotation.y=Math.sin(u*.7)*1.1,c.scale.y=1+Math.sin(u*2.1)*.25}),{grup:Mi(t),anim:n}}function yl(i){let e=pl(`asker_${i}`);if(e){e.grup.scale.setScalar(.8),C1(e.grup);let s=e.grup.getObjectByName("kol")??null;return{grup:e.grup,kol:s,anim:e.anim.filter((r,a)=>a>=0)}}let t=new De,n=new Ae(new Fo(.15,.3,3,8),_t(3104138));return n.position.y=.3,n.castShadow=!0,t.add(n),{grup:t,kol:null,anim:[]}}function Ty(i){let e=pl("enkaz"),t=new De;if(e)e.grup.scale.set(i*.95,Math.min(1.4,.6+i*.25),i*.95),t.add(e.grup);else{let n=new Ae(new $t(i*.8,.15,i*.8),_t(6971221));n.position.y=.08,t.add(n)}return t}function K1(i,e){let t=new De,n=(e*9301+49297)%233280,s=()=>(n=(n*9301+49297)%233280)/233280,r=(a,o,l,c)=>{let u=new Ae(new wn(c*.7,c,l,7),_t(7031342));u.position.set(a,l/2,o),t.add(u)};if(i==="engel_agac"){r(0,0,.9,.16);for(let a=0;a<4;a++){let o=new Ae(new Xi(.5+s()*.2,1),_t(a%2?5216831:5941317));o.position.set((s()-.5)*.5,1.15+s()*.5,(s()-.5)*.5),t.add(o)}}else if(i==="engel_cam"){r(0,0,.6,.14);for(let a=0;a<3;a++){let o=new Ae(new Li(.75-a*.18,.9,8),_t(3111482));o.position.y=.85+a*.5,t.add(o)}}else if(i==="engel_kaya"||i==="engel_buyuk_kaya"){let a=i==="engel_kaya"?1:1.5;for(let o=0;o<3;o++){let l=new Ae(new La((.45-o*.1)*a,0),_t(o?9144188:10130826));l.position.set((s()-.5)*.7*a,.25*a-o*.05,(s()-.5)*.7*a),l.rotation.set(s()*3,s()*3,s()*3),l.scale.y=.75,t.add(l)}}else if(i==="engel_cali")for(let a=0;a<3;a++){let o=new Ae(new Xi(.22+s()*.1,0),_t(4165434));o.position.set((s()-.5)*.4,.2,(s()-.5)*.4),t.add(o)}else{let a=new Ae(new wn(.28,.32,.35,9),_t(8016946));a.position.y=.17,t.add(a);let o=new Ae(new wn(.24,.24,.02,9),_t(13214315));o.position.y=.355,t.add(o)}return{grup:Mi(t),anim:[]}}var _p="../",Yt=null,ii=null;function Ay(i){if(Yt){Yt.hidden=!1;return}Yt=document.createElement("div"),Yt.id="kesif",Yt.innerHTML=`
    <div class="k-sahne"><img alt="Ada haritas\u0131" draggable="false"><canvas class="k-villa"></canvas></div>
    <div class="k-adlar" id="k-adlar"></div>
    <div class="k-ust">
      <button class="buyuk b-kesfet" id="k-don">\u{1F3E1} Bah\xE7eme d\xF6n</button>
      <input id="k-ara" placeholder="@kullan\u0131c\u0131 ara" autocomplete="off" autocapitalize="none">
    </div>
    <div class="k-bilgi" id="k-bilgi">Ada y\xFCkleniyor\u2026</div>
    <div class="k-kart" id="k-kart" hidden></div>
    <div class="k-isaret" id="k-isaret" hidden></div>`,document.body.appendChild(Yt);let e=Yt.querySelector(".k-sahne"),t=Yt.querySelector("img"),n=Yt.querySelector("#k-bilgi"),s=Yt.querySelector("#k-kart"),r=Yt.querySelector("#k-isaret");Yt.querySelector("#k-don").onclick=()=>{Yt.hidden=!0};let a=1,o=0,l=0,c=1600,u=()=>{let U=Math.min(gn(),un())/c*.95;a=Math.max(U,Math.min(U*14,a));let k=c*a;o=k>gn()?Math.min(0,Math.max(gn()-k,o)):(gn()-k)/2,l=k>un()?Math.min(0,Math.max(un()-k,l)):(un()-k)/2,e.style.transform=`translate(${o}px, ${l}px) scale(${a})`,p&&x(),m()},h=()=>{a=Math.min(gn(),un())/c*.95,o=(gn()-c*a)/2,l=(un()-c*a)/2,u()},d=(U,k,G)=>{let $=a;a*=U,u();let B=a/$;o=k-(k-o)*B,l=G-(G-l)*B,u()},f=Yt.querySelector("#k-adlar"),g=[],_=!1,m=()=>{_||(_=!0,requestAnimationFrame(()=>{if(_=!1,!ii||Yt.hidden)return;let U=c/ii.boyut,k=[],G=0,$=(B,se,q,I)=>{let F=o+se*U*a,Z=l+q*U*a;if(F<-60||Z<-20||F>gn()+60||Z>un()+20)return;let ne=B.length*6.6+10,H=[F-ne/2,Z-30,F+ne/2,Z-12];for(let le of k)if(H[0]<le[2]&&H[2]>le[0]&&H[1]<le[3]&&H[3]>le[1])return;k.push(H);let j=g[G];j||(j=document.createElement("span"),f.appendChild(j),g.push(j)),j.className=I,j.textContent=B,j.style.transform=`translate(${F}px, ${Z}px) translate(-50%, -150%)`,j.hidden=!1,G++};$("\u{1F3F0} KURUCU V\u0130LLASI \xB7 \u{1F451} "+rr.sahip,rr.x,rr.y-190,"k-ad k-ad-villa"),p&&$(p.a,p.x,p.y-18,"k-ad k-ad-sec");for(let B of ii.evler){if(G>220)break;B!==p&&$(B.a,B.x,B.y,"k-ad")}for(let B=G;B<g.length;B++)g[B].hidden=!0}))},p=null,x=()=>{if(!p||!ii)return;let U=c/ii.boyut;r.style.transform=`translate(${o+p.x*U*a}px, ${l+p.y*U*a}px) translate(-50%, -100%)`},T=()=>{p=null,r.hidden=!0,s.hidden=!1,s.innerHTML=`<b>\u{1F3F0} KURUCU V\u0130LLASI</b><br>\u{1F451} ${rr.sahip} \u2014 Ada Medeniyeti'nin kurucusu<br><small>Alt\u0131n kubbeler, sonsuzluk havuzu, alt\u0131n \xE7e\u015Fme, helikopter pisti. Adada bir benzeri yok.</small>`},v=U=>{p=U,r.hidden=!1,x(),s.hidden=!1,s.innerHTML=`<b>${U.a}</b><br>${U.m?`Meslek: ${U.m}`:""}${U.h?`<br>${U.h}`:""}`,m()},S=new Map,A={x:0,y:0,t:0},y=!1,b=0;e.parentElement.addEventListener("pointerdown",U=>{if(!U.target.closest(".k-ust, .k-kart")&&(U.target.setPointerCapture?.(U.pointerId),S.set(U.pointerId,{x:Rt(U).x,y:Rt(U).y}),S.size===1&&(A={x:Rt(U).x,y:Rt(U).y,t:performance.now()},y=!1),S.size===2)){let[k,G]=[...S.values()];b=Math.hypot(k.x-G.x,k.y-G.y)}}),Yt.addEventListener("pointermove",U=>{let k=S.get(U.pointerId);if(!k)return;let G={x:Rt(U).x,y:Rt(U).y};if(S.size===1)Math.hypot(G.x-A.x,G.y-A.y)>8&&(y=!0),y&&(o+=G.x-k.x,l+=G.y-k.y,u()),S.set(U.pointerId,G);else if(S.size===2){S.set(U.pointerId,G),y=!0;let[$,B]=[...S.values()],se=Math.hypot($.x-B.x,$.y-B.y);b>0&&d(se/b,($.x+B.x)/2,($.y+B.y)/2),b=se}});let C=U=>{if(S.delete(U.pointerId)){if(S.size===0&&!y&&performance.now()-A.t<500&&ii){let k=c/ii.boyut,G=(Rt(U).x-o)/a/k,$=(Rt(U).y-l)/a/k;if(Math.abs(G-rr.x)<215&&Math.abs($-rr.y)<175){T(),m();return}let B=null,se=60;for(let q of ii.evler){let I=Math.hypot(q.x-G,q.y-$);I<se&&(se=I,B=q)}B?v(B):(s.hidden=!0,r.hidden=!0,p=null)}if(S.size===1){let k=[...S.values()][0];A={x:k.x,y:k.y,t:0},y=!0}}};Yt.addEventListener("pointerup",C),Yt.addEventListener("pointercancel",C),Yt.addEventListener("wheel",U=>{U.preventDefault(),d(Math.exp(-U.deltaY*.0015),Rt(U).x,Rt(U).y)},{passive:!1}),addEventListener("resize",()=>{Yt.hidden||u()});let R=Yt.querySelector("#k-ara");R.addEventListener("change",()=>{if(!ii)return;let U=R.value.trim().toLocaleLowerCase("tr").replace(/^@?/,"@"),k=ii.evler.find($=>$.a.toLocaleLowerCase("tr")===U)??ii.evler.find($=>$.a.toLocaleLowerCase("tr").includes(U.slice(1)));if(!k){i("Bu adla kay\u0131tl\u0131 vatanda\u015F bulunamad\u0131");return}let G=c/ii.boyut;a=Math.min(gn(),un())/c*6,o=gn()/2-k.x*G*a,l=un()/2-k.y*G*a,u(),v(k),R.blur()}),t.onload=()=>{c=1600,t.style.width=t.style.height=c+"px",N(),h()};let N=()=>{let U=Yt.querySelector(".k-villa"),k=c/4e3;U.dataset.cizildi||(Z1(U),U.dataset.cizildi="1"),Object.assign(U.style,{left:(rr.x-215)*k+"px",top:(rr.y-320)*k+"px",width:430*k+"px",height:500*k+"px"})};t.src=_p+"harita_kucuk.webp";let z=new Image;z.onload=()=>{t.src=z.src},z.src=_p+"harita.webp",fetch(_p+"veri.json",{cache:"no-cache"}).then(U=>U.json()).then(U=>{ii=U,m(),n.textContent=`${U.evler.length.toLocaleString("tr-TR")} vatanda\u015F evi \xB7 ${U.takipci.toLocaleString("tr-TR")} takip\xE7i \xB7 bir eve dokun`}).catch(()=>{n.textContent="Vatanda\u015F listesi y\xFCklenemedi (internet ba\u011Flant\u0131s\u0131n\u0131 kontrol et)"})}var rr={x:2785,y:1045,sahip:"@adamedeniyeti"};function Z1(i){i.width=430*2,i.height=500*2;let t=i.getContext("2d");t.scale(2,2),t.translate(215,320);let n=0,s=t.createLinearGradient(-200,-170,200,170);s.addColorStop(0,"#fff3b0"),s.addColorStop(.5,"#e0a91f"),s.addColorStop(1,"#fff3b0"),t.fillStyle="rgba(0,0,0,.25)",t.fillRect(-206,-166,420,340),t.fillStyle="#f4f1ea",t.fillRect(-210,-170,420,340),t.strokeStyle=s,t.lineWidth=7,t.strokeRect(-207,-167,414,334);for(let a=-200;a<=200;a+=20)t.fillStyle="#d9b44a",t.beginPath(),t.arc(a,-170,3.5,0,7),t.arc(a,170,3.5,0,7),t.fill();t.fillStyle="#4caf50",t.fillRect(-200,40,400,120),t.fillStyle="#d8cdb8",t.fillRect(-22,40,44,130),t.fillStyle="#b3122b",t.fillRect(-12,40,24,130),t.fillStyle="#e0a91f",t.fillRect(-12,40,2,130),t.fillRect(10,40,2,130);let r=t.createLinearGradient(-190,60,-60,150);r.addColorStop(0,"#38d6ff"),r.addColorStop(1,"#0a7fc4"),t.fillStyle=r,t.fillRect(-190,60,130,90),t.strokeStyle="#fff",t.lineWidth=3,t.strokeRect(-190,60,130,90),t.strokeStyle="rgba(255,255,255,.55)",t.lineWidth=1.5;for(let a=0;a<5;a++){t.beginPath();for(let o=0;o<=130;o+=10)t.lineTo(-190+o,72+a*17+Math.sin(n*2+o*.12+a)*3);t.stroke()}t.fillStyle="#fff";for(let a=0;a<3;a++)t.fillRect(-180+a*40,155,22,9),t.fillStyle="#ff8fb1",t.fillRect(-180+a*40,155,22,3),t.fillStyle="#fff";t.fillStyle="#cfd8e3",t.beginPath(),t.arc(120,105,30,0,7),t.fill(),t.fillStyle="#4fc3f7",t.beginPath(),t.arc(120,105,24,0,7),t.fill(),t.fillStyle=s,t.beginPath(),t.arc(120,105,7,0,7),t.fill(),t.fillStyle="rgba(0,0,0,.25)",t.fillRect(-150,-140,310,185),t.fillStyle="#fffaf0",t.fillRect(-160,-150,320,190),t.fillStyle="#f1e6cf",t.fillRect(-160,-150,320,14);for(let[a,o]of[[-120,34],[0,52],[120,34]])t.fillStyle=s,t.beginPath(),t.arc(a,-150,o,Math.PI,0),t.fill(),t.strokeStyle="#b8860b",t.lineWidth=2,t.stroke(),t.fillStyle="#fff3b0",t.fillRect(a-2,-150-o-18,4,18),t.fillStyle="#e23b3b",t.beginPath(),t.moveTo(a+2,-150-o-18),t.lineTo(a+18,-150-o-12),t.lineTo(a+2,-150-o-6),t.fill();for(let a=-140;a<=140;a+=35)t.fillStyle="#ffffff",t.fillRect(a-6,-120,12,150),t.fillStyle=s,t.fillRect(a-8,-124,16,6),t.fillRect(a-8,26,16,6);for(let a=-122;a<=122;a+=35)for(let o of[-100,-45])t.fillStyle="#7fc8ff",t.fillRect(a-9,o,18,30),t.strokeStyle=s,t.lineWidth=2,t.strokeRect(a-9,o,18,30);t.fillStyle=s,t.fillRect(-20,-10,40,50),t.fillStyle="#7a4a00",t.fillRect(-1,-8,2,46),t.font="28px serif",t.textAlign="center",t.textBaseline="middle",t.fillText("\u{1F451}",0,-32),t.fillStyle=s,t.fillRect(165,20,22,8),t.beginPath(),t.arc(176,6,8,0,7),t.fill(),t.fillRect(170,12,12,10),t.fillStyle="#37474f",t.beginPath(),t.arc(165,-110,36,0,7),t.fill(),t.strokeStyle="#fff",t.lineWidth=3,t.beginPath(),t.arc(165,-110,30,0,7),t.stroke(),t.fillStyle="#fff",t.font="bold 22px sans-serif",t.fillText("H",165,-110),t.save(),t.translate(165,-110),t.fillStyle="#111",t.beginPath(),t.ellipse(0,0,14,8,0,0,7),t.fill(),t.rotate(.6),t.fillStyle="rgba(30,30,30,.6)",t.fillRect(-30,-1.5,60,3),t.fillRect(-1.5,-30,3,60),t.restore();for(let[a,o]of[[-195,30],[195,165],[-195,165],[195,30]]){t.fillStyle="#7a5230",t.fillRect(a-3,o-26,6,26);for(let l=0;l<6;l++){let c=l/6*6.283;t.fillStyle="#2e8b3d",t.beginPath(),t.ellipse(a+Math.cos(c)*12,o-28+Math.sin(c)*6,13,4,c,0,7),t.fill()}}}var wy=["engel_agac","engel_agac","engel_cam","engel_kaya","engel_cali","engel_cali","engel_kutuk","engel_buyuk_kaya"],eh={engel_agac:{maliyet:{altin:0,elektrik:120,petrol:0},sure:10},engel_cam:{maliyet:{altin:0,elektrik:200,petrol:0},sure:15},engel_kaya:{maliyet:{altin:150,elektrik:0,petrol:0},sure:10},engel_buyuk_kaya:{maliyet:{altin:800,elektrik:0,petrol:0},sure:20},engel_cali:{maliyet:{altin:0,elektrik:60,petrol:0},sure:5},engel_kutuk:{maliyet:{altin:0,elektrik:90,petrol:0},sure:5}},_l=i=>i.startsWith("engel_"),J1=40,Ry=8*36e5;function ky(i){let e=(i*2654435761>>>0)/4294967296;return[0,1,1,2,2,3,3,4,5,6][Math.floor(e*10)]}function j1(i){let e=i>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}var Qu=44;function xp(i,e,t,n){if(e<0||t<0||e+n>Qu||t+n>Qu)return!1;for(let s of i.yapilar){let r=Be[s.id].boyut;if(e<s.x+r&&s.x<e+n&&t<s.z+r&&s.z<t+n)return!1}return!0}function xl(i,e){if(i.yapilar.filter(r=>_l(r.id)).length>=J1)return null;let t=j1(e*2654435761+12345);t(),t(),t();let n=wy[Math.floor(t()*wy.length)],s=Be[n].boyut;for(let r=0;r<120;r++){let a=Math.floor(t()*(Qu-s)),o=Math.floor(t()*(Qu-s));if(Math.abs(a+s/2-20)<5&&Math.abs(o+s/2-20)<5||!xp(i,a-1,o-1,s+2)&&!xp(i,a,o,s)||!xp(i,a,o,s))continue;let l={uid:i.sonUid+1,id:n,x:a,z:o,sv:1};return i.sonUid++,i.yapilar.push(l),l}return null}function Cy(i,e){i.engelSon??(i.engelSon=e);let t=0;for(;e-i.engelSon>=Ry;)i.engelSon+=Ry,xl(i,i.engelSon)&&t++;return t}var Q1=3,th=i=>i.yapilar.filter(e=>e.id==="isci_kulubesi").length,vl=i=>ns[i.ev-1].isci+th(i),nh=i=>Xg[th(i)]??null,ih=i=>i.yapilar.filter(e=>e.insa||e.temiz).length,eT=i=>i.sv>0&&!i.insa,ar=999999999;function Wr(i,e){if(i.test)return ar;let t=kf[e];for(let n of i.yapilar){let s=Be[n.id];s.tur==="depo"&&s.kaynak===e&&eT(n)&&(t+=cl(s,n.sv))}return t}function qa(i,e){let t=Be[i.id];if(t.tur!=="kaynak"||i.sv<1)return null;let n=Lf(t,i.sv),s=Kg(t,i.sv),r=i.birikmis??0;return!i.insa&&i.uretimSon&&(r+=n*Math.max(0,e-i.uretimSon)/36e5),{miktar:Math.min(s,Math.floor(r)),tampon:s,saatlik:n,kaynak:t.kaynak}}function vp(i,e){for(let t of ll)if(i.kaynak[t]<e[t])return t;return null}function bp(i,e){for(let t of ll)i.kaynak[t]-=e[t]}function bl(i,e){let t=[];for(let n of i.yapilar)n.insa&&n.insa.bitis<=e&&(n.sv=n.insa.hedef,n.id==="ev"&&(i.ev=n.sv),n.uretimSon=n.insa.bitis,delete n.insa,t.push(n));return t}function Iy(i,e,t){let n=qa(e,t);if(!n||n.miktar<1)return null;let s=Math.max(0,Wr(i,n.kaynak)-i.kaynak[n.kaynak]),r=Math.min(n.miktar,Math.floor(s));return i.kaynak[n.kaynak]+=r,e.birikmis=n.miktar-r,e.uretimSon=t,{alinan:r,kaynak:n.kaynak,dolu:r<n.miktar}}function Mp(i,e,t){let n=Be[e.id],s=e.sv+1;if(e.insa)return"Bu yap\u0131 zaten in\u015Fa ediliyor.";if(s>n.maxSeviye)return"En y\xFCksek seviyede.";if(e.id==="ev")for(let c of Zg(s)){if(c.asama>Q1)continue;if(Math.max(0,...i.yapilar.filter(h=>h.id===c.bina&&!h.insa).map(h=>h.sv))<c.seviye)return`\xD6nce ${Be[c.bina].ad} seviye ${c.seviye} olmal\u0131.`}else if(s>(n.tavan[i.ev-1]??0)){let c=n.tavan.findIndex(u=>u>=s)+1;return`Seviye ${s} i\xE7in Ev ${c} gerekir.`}if(ih(i)>=vl(i))return"Bo\u015F i\u015F\xE7i yok \u2014 bir in\u015Faat\u0131n bitmesini bekle.";let r=Br(n,s),a=vp(i,r);if(a)return`Yeterli ${es[a]} yok (${r[a].toLocaleString("tr-TR")} gerekli).`;bp(i,r);let o=qa(e,t);o&&(e.birikmis=o.miktar,e.uretimSon=void 0);let l=Hu(n,s);return e.insa={hedef:s,bitis:t+l*1e3,sure:l},l===0&&bl(i,t),null}function Ly(i,e,t,n,s){let r=Be[e];if(i.yapilar.filter(o=>o.id===e).length>=(r.sayi[i.ev-1]??0))return{hata:"Bu Ev seviyesinde daha fazla kurulamaz."};let a={uid:i.sonUid+1,id:e,x:t,z:n,sv:0};if(r.tur==="dekor")if(e==="isci_kulubesi"){let o=nh(i);if(o===null)return{hata:"En fazla i\u015F\xE7i say\u0131s\u0131na ula\u015Ft\u0131n."};if((i.kristal??0)<o)return{hata:`Yeterli Kristal yok (${o} gerekli).`};i.kristal=(i.kristal??0)-o,a.sv=1}else{let o=Br(r,1),l=vp(i,o);if(l)return{hata:`Yeterli ${es[l]} yok.`};bp(i,o),a.sv=1}else{let o=Mp(i,a,s);if(o)return{hata:o}}return i.sonUid++,i.yapilar.push(a),{yapi:a}}function Sp(i,e){if(!i||!Array.isArray(i.yapilar)||i.surum!==3&&i.surum!==4)return null;if(i.surum===3){for(let t of i.yapilar)t.x+=2,t.z+=2;i.surum=4}if(i.kristal===void 0){i.kristal=Bu,i.engelSon=e;for(let t=0;t<12;t++)xl(i,104729*(t+1)+e%1e5)}return i}function Py(i,e,t){if(!e.insa)return"\u0130n\u015Faat yok.";let n=ts(Math.ceil((e.insa.bitis-t)/1e3));return(i.kristal??0)<n?`Yeterli Kristal yok (${n} gerekli).`:(i.kristal=(i.kristal??0)-n,e.insa.bitis=t,bl(i,t),null)}function Ny(i,e,t){let n=eh[e.id];if(!n)return"Bu bir engel de\u011Fil.";if(e.temiz)return"Zaten temizleniyor.";if(ih(i)>=vl(i))return"Bo\u015F i\u015F\xE7i yok \u2014 bir i\u015Fin bitmesini bekle.";let s=vp(i,n.maliyet);return s?`Yeterli ${es[s]} yok (${n.maliyet[s]} gerekli).`:(bp(i,n.maliyet),e.temiz={bitis:t+n.sure*1e3,sure:n.sure},null)}function Dy(i,e){let t=[];return i.yapilar=i.yapilar.filter(n=>{if(n.temiz&&n.temiz.bitis<=e){let s=ky(n.uid);return i.kristal=(i.kristal??0)+s,t.push({yapi:n,kristal:s}),!1}return!0}),t}var sh=[{id:"ev",ad:"B\xFCy\xFCyen Yuva",aciklama:i=>`Ev'i seviye ${i}'e y\xFCkselt`,hedef:[3,6,10],odul:[10,25,60],deger:i=>i.ev},{id:"engel",ad:"Temiz Bah\xE7e",aciklama:i=>`${i} engel temizle`,hedef:[5,50,300],odul:[5,10,30],deger:i=>i.say?.engel??0},{id:"yildiz",ad:"Fatih",aciklama:i=>`Sald\u0131r\u0131larda toplam ${i} y\u0131ld\u0131z kazan`,hedef:[10,150,1e3],odul:[5,20,60],deger:i=>i.yildizToplam??0},{id:"yagma",ad:"Ya\u011Fmac\u0131",aciklama:i=>`Toplam ${i.toLocaleString("tr-TR")} kaynak ya\u011Fmala`,hedef:[2e4,2e6,1e8],odul:[5,20,60],deger:i=>i.yagmaToplam??0},{id:"kupa",ad:"Kupa Avc\u0131s\u0131",aciklama:i=>`${i} kupaya ula\u015F`,hedef:[400,1200,2600],odul:[10,30,100],deger:i=>i.kupa??0},{id:"savunma",ad:"Kale Bek\xE7isi",aciklama:i=>`${i} sald\u0131r\u0131y\u0131 y\u0131ld\u0131z vermeden savu\u015Ftur`,hedef:[3,50,500],odul:[5,20,60],deger:i=>i.say?.savunmaZafer??0},{id:"egitim",ad:"Ordu Komutan\u0131",aciklama:i=>`${i} asker e\u011Fit`,hedef:[50,2e3,2e4],odul:[5,20,60],deger:i=>i.say?.egitim??0},{id:"arge",ad:"Bilim Ustas\u0131",aciklama:i=>`Ar-Ge'de ${i} geli\u015Ftirme tamamla`,hedef:[1,15,80],odul:[5,20,60],deger:i=>i.say?.arge??0},{id:"duvar",ad:"Sur Ustas\u0131",aciklama:i=>`${i} duvar par\xE7as\u0131 kur`,hedef:[10,75,200],odul:[5,15,40],deger:i=>i.yapilar.filter(e=>e.id==="duvar"&&e.sv>0).length}],rh=(i,e)=>i.basarim?.[e]??0;function ah(i,e){let t=rh(i,e.id);return t<3&&e.deger(i)>=e.hedef[t]}var Uy=i=>sh.filter(e=>ah(i,e)).length;function Oy(i,e){let t=sh.find(r=>r.id===e);if(!t||!ah(i,t))return 0;let n=rh(i,e);i.basarim??(i.basarim={}),i.basarim[e]=n+1;let s=t.odul[n];return i.kristal=(i.kristal??0)+s,s}function Ml(i,e,t=1){i.say??(i.say={}),i.say[e]=(i.say[e]??0)+t}var tT=[5,5,10,10,15,15,30];function Ep(i){return new Date(i+3*36e5).toISOString().slice(0,10)}function oh(i,e){let t=Ep(e),n=i.gunluk;if(!n)return{alinabilir:!0,gun:1};if(n.gun===t)return{alinabilir:!1,gun:n.seri};let s=Ep(e-24*36e5);return{alinabilir:!0,gun:n.gun===s?n.seri%7+1:1}}function Tp(i,e){let t=Math.max(500,ir(i.ev)*.02)*(e===7?3:1),n=s=>Math.round(s/50)*50;return{altin:n(t),elektrik:n(t),petrol:i.ev>=6?n(t/20):0,kristal:tT[e-1]}}function zy(i,e,t){let n=oh(i,e);if(!n.alinabilir)return null;let s=Tp(i,n.gun);for(let r of["altin","elektrik","petrol"])i.kaynak[r]=Math.min(t(r),i.kaynak[r]+s[r]);return i.kristal=(i.kristal??0)+s.kristal,i.gunluk={gun:Ep(e),seri:n.gun},s}var ue=44,si=.1,Ka=class{constructor(e,t){Fn(this,"t",0);Fn(this,"tik",0);Fn(this,"binalar",[]);Fn(this,"askerler",[]);Fn(this,"olaylar",[]);Fn(this,"bitti",!1);Fn(this,"gecikme",[]);Fn(this,"sayac",0);Fn(this,"izgara",new Int32Array(ue*ue).fill(-1));Fn(this,"yolSurum",1);Fn(this,"birakmalar",[]);Fn(this,"toplamSayilir",0);Fn(this,"havuz");for(let n of e){let s=Be[n.id];if(!s||n.sv<1||s.tur==="dekor")continue;let r=iT.has(n.id)?Ps(n.id,n.sv):void 0,a=s.tur==="tuzak",o=a?1:Qg(s,n.sv),l={uid:n.uid,id:n.id,tur:s.tur,x:n.x,z:n.z,boyut:s.boyut,sv:n.sv,cx:n.x+s.boyut/2,cz:n.z+s.boyut/2,can:o,maxCan:o,yikildi:!1,sayilir:s.tur!=="duvar"&&!a,sav:r,bekleme:0,hedef:null,sersem:0,tuzak:a,tetik:-1,acik:!1,yagma:{altin:0,elektrik:0,petrol:0},alinan:{altin:0,elektrik:0,petrol:0}};if(this.binalar.push(l),!a)for(let c=0;c<s.boyut;c++)for(let u=0;u<s.boyut;u++){let h=n.x+c,d=n.z+u;h>=0&&d>=0&&h<ue&&d<ue&&(this.izgara[d*ue+h]=this.binalar.length-1)}}this.toplamSayilir=this.binalar.filter(n=>n.sayilir).length,this.havuz={altin:Math.floor(t.altin*Xu),elektrik:Math.floor(t.elektrik*Xu),petrol:Math.floor(t.petrol*Xu)};for(let n of["altin","elektrik","petrol"]){let s=this.binalar.filter(l=>Be[l.id].kaynak===n&&(l.tur==="depo"||l.tur==="kaynak")||l.id==="ev"),r=l=>l.id==="ev"?1:l.tur==="depo"?3:1,a=s.reduce((l,c)=>l+r(c),0),o=this.havuz[n];s.forEach((l,c)=>{let u=c===s.length-1?o:Math.floor(this.havuz[n]*r(l)/a);l.yagma[n]=u,o-=u})}}birakilabilir(e,t){if(e<.3||t<.3||e>ue-.3||t>ue-.3)return!1;for(let n of this.binalar)if(!n.tuzak&&e>n.x-1&&e<n.x+n.boyut+1&&t>n.z-1&&t<n.z+n.boyut+1)return!1;return!0}birak(e,t,n,s){let r=ht[e];if(!r||this.bitti||!this.birakilabilir(n,s))return null;let a=ul(r,t),o={no:++this.sayac,id:e,sv:t,x:n,z:s,can:a.can,maxCan:a.can,hasar:a.hasar,hiz:r.hiz,menzil:Math.max(.5,r.menzil),ucar:r.ucar,hedef:null,yol:[],bekleme:0,yon:0,olu:!1,yavas:0,dogum:this.t,dalga:10,saldiriyor:!1,yolSurum:0};return this.askerler.push(o),this.birakmalar.push({tik:this.tik,id:e,sv:t,x:n,z:s}),o}get yuzde(){let e=this.binalar.filter(t=>t.sayilir&&t.yikildi).length;return this.toplamSayilir?Math.floor(e/this.toplamSayilir*100):0}get evYikildi(){return this.binalar.some(e=>e.id==="ev"&&e.yikildi)}get yildiz(){return ty(this.yuzde,this.evYikildi)}get yagma(){let e={altin:0,elektrik:0,petrol:0};for(let t of this.binalar)for(let n of["altin","elektrik","petrol"])e[n]+=t.alinan[n];return e}adim(){if(this.olaylar=[],this.bitti)return this.olaylar;this.tik++,this.t=this.tik*si;for(let e of this.askerler)e.olu||this.askerAdim(e);for(let e of this.binalar)e.yikildi||(e.sav&&!e.tuzak?this.savunmaAdim(e):e.tuzak&&this.tuzakAdim(e));for(let e=this.gecikme.length-1;e>=0;e--){let t=this.gecikme[e];t.kalan-=si,!(t.kalan>0)&&(this.gecikme.splice(e,1),this.alanHasar(t.x,t.z,t.r,t.hasar,t.hedef,t.tek),this.olaylar.push({tur:"patlama",x:t.x,z:t.z,r:t.r,renk:t.renk}))}return(this.t>=Hr||this.yuzde>=100)&&(this.bitti=!0),this.olaylar}hepsiOlduMu(){return this.askerler.length>0&&this.askerler.every(e=>e.olu)}hedefSec(e){let t=ht[e.id],n=r=>!r.yikildi&&!r.tuzak&&r.tur!=="duvar",s=[];if(t.hedef==="savunma"&&s.push(r=>!!r.sav),t.hedef==="kaynak"&&s.push(r=>r.tur==="kaynak"||r.tur==="depo"),t.hedef==="hava_savunma"&&s.push(r=>r.id==="hava_savar",r=>!!r.sav),t.hedef==="duvar"){let r=this.enYakin(e,a=>a.tur==="duvar"&&!a.yikildi);if(r)return r}for(let r of s){let a=this.enYakin(e,o=>n(o)&&r(o));if(a)return a}return this.enYakin(e,n)}enYakin(e,t){let n=null,s=1/0;for(let r of this.binalar)if(t(r)){let a=or(e.x,e.z,r);a<s&&(s=a,n=r)}return n}askerAdim(e){let t=ht[e.id];if(e.bekleme>0&&(e.bekleme-=si),e.yavas>0&&(e.yavas-=si),e.id==="sifaci"){this.sifaciAdim(e);return}let n=e.hedef!==null?this.binalar[e.hedef]:null;if(!n||n.yikildi){let h=this.hedefSec(e);if(e.hedef=h?this.binalar.indexOf(h):null,n=h,e.yol=[],!n){e.saldiriyor=!1;return}e.ucar||(e.yol=this.yolBul(e,n))}else!e.ucar&&e.yolSurum!==this.yolSurum&&!e.saldiriyor&&(e.yol=this.yolBul(e,n));if(or(e.x,e.z,n)<=e.menzil){e.saldiriyor=!0,this.saldir(e,n,t.alan);return}e.saldiriyor=!1;let r=e.hiz*(e.yavas>0?.5:1)*si,a=n.cx,o=n.cz;if(!e.ucar&&e.yol.length){let h=e.yol[0];a=h%ue+.5,o=Math.floor(h/ue)+.5;let d=this.izgara[h],f=d>=0?this.binalar[d]:null;if(f&&!f.yikildi&&f!==n){if(or(e.x,e.z,f)<=Math.max(e.menzil,.6)){e.saldiriyor=!0,this.saldir(e,f,t.alan);return}}else if(Math.hypot(a-e.x,o-e.z)<.35){e.yol.shift();return}}let l=a-e.x,c=o-e.z,u=Math.hypot(l,c)||1;e.x+=l/u*Math.min(r,u),e.z+=c/u*Math.min(r,u),e.yon=Math.atan2(l,c)}saldir(e,t,n){if(e.yon=Math.atan2(t.cx-e.x,t.cz-e.z),e.bekleme>0)return;let s=ht[e.id];e.bekleme=s.vurusSn;let r=e.hasar;if(e.id==="kosucu"&&(t.tur==="kaynak"||t.tur==="depo")&&(r*=2),e.id==="kaya_kurdu"&&this.askerler.filter(a=>!a.olu&&a.id==="kaya_kurdu"&&Math.hypot(a.x-e.x,a.z-e.z)<3).length>=3&&(r*=1.2),e.id==="kazmaci"){for(let a of this.binalar)!a.yikildi&&!a.tuzak&&or(e.x,e.z,a)<=n&&this.binaHasar(a,a.tur==="duvar"?r*30:r);this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:n,renk:"#ffb040"}),this.askerOl(e);return}if(e.menzil>1.2?this.olaylar.push({tur:"atis",kaynak:-e.no,hx:t.cx,hz:t.cz,renk:e.ucar?"#9fe3ff":"#ffe08a",sure:.25,yay:e.id==="mancinikci"}):this.olaylar.push({tur:"vurus",no:e.no,uid:t.uid}),n>0)for(let a of this.binalar)!a.yikildi&&!a.tuzak&&Math.hypot(a.cx-t.cx,a.cz-t.cz)<=n+a.boyut/2&&this.binaHasar(a,r);else this.binaHasar(t,r);if(e.id==="derin_dev"&&(e.dalga-=s.vurusSn,e.dalga<=0)){e.dalga=10,this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:3,renk:"#3fb6ff"});for(let a of this.binalar)!a.yikildi&&!a.tuzak&&or(e.x,e.z,a)<=3&&this.binaHasar(a,r*2)}}sifaciAdim(e){let t=null,n=1/0;for(let r of this.askerler)if(!r.olu&&!r.ucar&&r!==e){let a=Math.hypot(r.x-e.x,r.z-e.z)+(r.can<r.maxCan?0:6);a<n&&(n=a,t=r)}if(!t)return;let s=Math.hypot(t.x-e.x,t.z-e.z);if(s>2){let r=e.hiz*si;e.x+=(t.x-e.x)/s*r,e.z+=(t.z-e.z)/s*r,e.yon=Math.atan2(t.x-e.x,t.z-e.z)}if(e.bekleme<=0){e.bekleme=1;let r=35*1.08**(e.sv-1);for(let a of this.askerler)!a.olu&&!a.ucar&&Math.hypot(a.x-e.x,a.z-e.z)<=2.5&&(a.can=Math.min(a.maxCan,a.can+r));this.olaylar.push({tur:"sifa",x:e.x,z:e.z})}}askerHasar(e,t){e.olu||(e.id==="muhafiz"&&this.t-e.dogum<3&&(t*=.7),e.can-=t,e.can<=0&&this.askerOl(e))}askerOl(e){if(!e.olu&&(e.olu=!0,e.can=0,this.olaylar.push({tur:"olum",no:e.no}),e.id==="volt_golem")){this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:4,renk:"#6fe8ff"});for(let t of this.binalar)t.sav&&!t.yikildi&&or(e.x,e.z,t)<=4&&(t.sersem=4)}}binaHasar(e,t){if(e.yikildi)return;let n=e.can;e.can=Math.max(0,e.can-t);let s=(n-e.can)/e.maxCan;for(let r of["altin","elektrik","petrol"]){if(!e.yagma[r])continue;let a=e.can<=0?e.yagma[r]-e.alinan[r]:Math.floor(e.yagma[r]*s);e.alinan[r]=Math.min(e.yagma[r],e.alinan[r]+a)}if(e.can<=0){e.yikildi=!0,this.olaylar.push({tur:"yikildi",uid:e.uid});let r=this.binalar.indexOf(e);for(let a=0;a<e.boyut;a++)for(let o=0;o<e.boyut;o++){let l=(e.z+o)*ue+e.x+a;this.izgara[l]===r&&(this.izgara[l]=-1)}this.yolSurum++}}uygunMu(e,t){if(t.olu)return!1;let n=e.sav;if(n.hedef==="yer"&&t.ucar||n.hedef==="hava"&&!t.ucar)return!1;let s=Math.hypot(t.x-e.cx,t.z-e.cz)-e.boyut/2+.5;return s<=n.menzil&&s>=n.minMenzil}savunmaAdim(e){if(e.sersem>0){e.sersem-=si;return}e.bekleme>0&&(e.bekleme-=si);let t=e.hedef!==null?this.askerler.find(s=>s.no===e.hedef)??null:null;if(!t||!this.uygunMu(e,t)){t=null;let s=1/0;for(let r of this.askerler)if(this.uygunMu(e,r)){let a=Math.hypot(r.x-e.cx,r.z-e.cz);a<s&&(s=a,t=r)}e.hedef=t?t.no:null}if(!t||e.bekleme>0)return;let n=e.sav;switch(e.bekleme=n.vurusSn,e.id){case"havan":case"dev_mancinik":{let r=.8+Math.hypot(t.x-e.cx,t.z-e.cz)*.08;this.gecikme.push({kalan:r,x:t.x,z:t.z,r:n.alan,hasar:n.hasar,hedef:n.hedef,renk:e.id==="havan"?"#ff9a3c":"#ff5a2a"}),this.olaylar.push({tur:"atis",kaynak:e.uid,hx:t.x,hz:t.z,renk:"#333",sure:r,yay:!0});break}case"simsek_kulesi":{let s=[t],r=t;for(;s.length<4;){let a=null,o=2.5;for(let l of this.askerler)if(!l.olu&&!s.includes(l)){let c=Math.hypot(l.x-r.x,l.z-r.z);c<o&&(o=c,a=l)}if(!a)break;s.push(a),r=a}s.forEach((a,o)=>this.askerHasar(a,n.hasar*.7**o)),this.olaylar.push({tur:"zincir",noktalar:[[e.cx,e.cz],...s.map(a=>[a.x,a.z])]});break}case"alev_kulesi":{for(let s of this.askerler)!s.olu&&!s.ucar&&Math.hypot(s.x-t.x,s.z-t.z)<=n.alan&&this.askerHasar(s,n.hasar);this.olaylar.push({tur:"alev",kaynak:e.uid,hx:t.x,hz:t.z});break}default:{this.olaylar.push({tur:"atis",kaynak:e.uid,hx:t.x,hz:t.z,renk:e.id==="hava_savar"?"#ff4040":e.id==="agir_top"?"#222":"#ffd36a",sure:.18});let s=t.no;this.gecikme.push({kalan:.18,x:t.x,z:t.z,r:0,hasar:n.hasar,hedef:n.hedef,renk:"yok",tek:s})}}}alanHasar(e,t,n,s,r,a){if(a!==void 0){let o=this.askerler.find(l=>l.no===a);o&&this.askerHasar(o,s);return}for(let o of this.askerler)o.olu||r==="yer"&&o.ucar||r==="hava"&&!o.ucar||Math.hypot(o.x-e,o.z-t)<=n&&this.askerHasar(o,s)}tuzakAdim(e){let t=Ps(e.id,e.sv);if(e.tetik>=0){if(e.tetik-=si,e.tetik>0)return;if(e.yikildi=!0,e.acik=!0,this.olaylar.push({tur:"tuzak",uid:e.uid}),e.id==="yay_tuzagi"){let n=0;for(let s of this.askerler)!s.olu&&!s.ucar&&Math.hypot(s.x-e.cx,s.z-e.cz)<=1&&n+ht[s.id].kapasite<=10&&(n+=ht[s.id].kapasite,this.askerOl(s))}else if(e.id==="elektrik_agi"){for(let n of this.askerler)!n.olu&&Math.hypot(n.x-e.cx,n.z-e.cz)<=t.alan&&(n.yavas=8);this.olaylar.push({tur:"patlama",x:e.cx,z:e.cz,r:t.alan,renk:"#6fe8ff"})}else this.alanHasar(e.cx,e.cz,t.alan,t.hasar,t.hedef),this.olaylar.push({tur:"patlama",x:e.cx,z:e.cz,r:t.alan,renk:e.id==="hava_mayini"?"#ff6ad5":"#ffb040"});return}for(let n of this.askerler)if(!(n.olu||t.hedef==="yer"&&n.ucar||t.hedef==="hava"&&!n.ucar)&&Math.hypot(n.x-e.cx,n.z-e.cz)<=t.menzil){e.tetik=e.id==="mayin"?.5:.1;return}}yolBul(e,t){e.yolSurum=this.yolSurum;let n=Math.min(ue-1,Math.max(0,Math.floor(e.z)))*ue+Math.min(ue-1,Math.max(0,Math.floor(e.x))),s=this.binalar.indexOf(t),r=_=>or(_%ue+.5,Math.floor(_/ue)+.5,t)<=Math.max(e.menzil,.5)&&(this.izgara[_]<0||this.izgara[_]===s||this.binalar[this.izgara[_]].yikildi),a=new Float32Array(ue*ue).fill(1/0),o=new Int32Array(ue*ue).fill(-1),l=new Uint8Array(ue*ue),c=[n];a[n]=0;let u=_=>Math.max(0,or(_%ue+.5,Math.floor(_/ue)+.5,t)-e.menzil),h=new Float32Array(ue*ue).fill(1/0);h[n]=u(n);let d=-1,f=0;for(;c.length&&f++<4e3;){let _=0;for(let T=1;T<c.length;T++)h[c[T]]<h[c[_]]&&(_=T);let m=c.splice(_,1)[0];if(l[m])continue;if(l[m]=1,r(m)){d=m;break}let p=m%ue,x=Math.floor(m/ue);for(let[T,v,S]of nT){let A=p+T,y=x+v;if(A<0||y<0||A>=ue||y>=ue)continue;let b=y*ue+A;if(l[b])continue;let C=this.izgara[b],R=S;if(C>=0&&C!==s&&!this.binalar[C].yikildi){let z=this.binalar[C];if(R+=z.tur==="duvar"?6+z.can/400:25,T&&v)continue}let N=a[m]+R;N<a[b]&&(a[b]=N,o[b]=m,h[b]=N+u(b),c.push(b))}}if(d<0)return[];let g=[];for(let _=d;_!==n&&_>=0;_=o[_])g.push(_);return g.reverse()}},nT=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],iT=new Set(["gozcu_kulesi","agir_top","havan","hava_savar","simsek_kulesi","alev_kulesi","dev_mancinik","mayin","yay_tuzagi","hava_mayini","elektrik_agi"]);function or(i,e,t){let n=Math.max(t.x-i,0,i-(t.x+t.boyut)),s=Math.max(t.z-e,0,e-(t.z+t.boyut));return Math.hypot(n,s)}var sT=ue,rT=2,Fy=["havan","alev_kulesi","dev_mancinik","simsek_kulesi","hava_savar"],By=["gozcu_kulesi","agir_top"];function lh(i){let e=sT,t=i.rng,n=e/2,s=rT,r=new Uint8Array(e*e),a=[],o=(I,F,Z)=>{if(I<s||F<s||I+Z>e-s||F+Z>e-s)return!1;for(let ne=0;ne<Z;ne++)for(let H=0;H<Z;H++)if(r[(F+H)*e+I+ne])return!1;return!0},l=(I,F,Z,ne=1)=>{let H=Be[I].boyut;for(let j=0;j<H;j++)for(let le=0;le<H;le++)r[(Z+le)*e+F+j]=ne;a.push({id:I,x:F,z:Z,sv:i.seviye(I)})},c=I=>Be[I]?i.adet(I):0,u=["ev",...Fy,...Oi.filter(I=>I.tur==="depo").map(I=>I.id),"belediye_merkezi",...By],h=0;for(let I of u)h+=c(I)*(Be[I].boyut+.6)**2;for(let I of Oi.filter(F=>F.tur==="tuzak"))h+=c(I.id)*I.boyut*I.boyut;let d=0;for(let I of Oi)(I.tur==="kaynak"||I.tur==="asker"||I.id==="etkinlik_cadiri"||I.tur==="kesif")&&(d+=c(I.id)*(I.boyut+.6)**2);let f=(e-2*s)**2,g=Math.max(10,Math.ceil(Math.sqrt(h*1.12))+2);g=Math.min(g,Math.floor(Math.sqrt(Math.max(100,f-d*1.6))),e-2*s-6),g%2&&g--;let _=(e-g)/2,m=_+g-1,p=c("duvar"),x=new Set,T=(I,F,Z,ne)=>{let H=[];for(let j=I;j<=Z;j++)H.push(F*e+j);for(let j=F+1;j<=ne;j++)H.push(j*e+Z);for(let j=Z-1;j>=I;j--)H.push(ne*e+j);for(let j=ne-1;j>F;j--)H.push(j*e+I);return H},v=(I,F=!1)=>{let Z=I.filter(ne=>!x.has(ne));if(!Z.length)return!0;if(Z.length>p&&!F)return!1;for(let ne of Z){if(p<=0)break;x.add(ne),p--}return!0},S=I=>{let F=Math.floor((e-I)/2);return[F,F,F+I-1,F+I-1]};if(p>0){let I=T(_,_,m,m);if(p>=I.length){v(I);let F=Math.max(8,Math.round(g*.42)&-2),[Z,,ne]=S(F),H=T(Z,Z,ne,ne);if(g-F>=6&&v(H)){let j=[[],[],[],[]],le=n-1-Math.floor(t()*3),he=n+Math.floor(t()*3)-1;for(let be=_+1;be<Z;be++)j[0].push(be*e+le);for(let be=ne+1;be<m;be++)j[1].push(be*e+he);for(let be=_+1;be<Z;be++)j[2].push(he*e+be);for(let be=ne+1;be<m;be++)j[3].push(le*e+be);for(let be of j)v(be);let ae=Math.round((g+F)/2)&-2;if(g-ae>=4&&ae-F>=4){let[be,,mt]=S(ae);v(T(be,be,mt,mt))}if(p>0)for(let[be,mt]of[[_,_],[m,_],[_,m],[m,m]]){let Fe=[],gt=be===_?1:-1,Mt=mt===_?1:-1;for(let Qe=1;Qe<(g-F)/2-1;Qe++)Fe.push((mt+Mt*Qe)*e+be+gt*Math.ceil((g-F)/4));v(Fe)}}}else{let F=Math.max(7,Math.min(g,Math.floor(p/4)+1)),[Z,,ne]=S(F);v(T(Z,Z,ne,ne),!0)}}if(p>0&&x.has(_*e+_)&&_>=2){let I=T(_-1,_-1,m+1,m+1).map(F=>{let Z=F%e,ne=Math.floor(F/e);return{k:F,d:Math.min(Math.abs(Z-(_-1)),Math.abs(Z-(m+1)))+Math.min(Math.abs(ne-(_-1)),Math.abs(ne-(m+1)))}}).sort((F,Z)=>F.d-Z.d);for(let{k:F}of I){if(p<=0)break;x.has(F)||(x.add(F),p--)}}for(let I of x)r[I]=2;let A=(I,F=_+1,Z=m-1)=>{let ne=Be[I].boyut,H=1/0,j=-1,le=-1;for(let he=F;he<=Z-ne+1;he++)for(let ae=F;ae<=Z-ne+1;ae++){if(!o(he,ae,ne))continue;let be=Math.hypot(he+ne/2-n,ae+ne/2-n)+t()*1.4;be<H&&(H=be,j=he,le=ae)}return j<0?!1:(l(I,j,le),!0)};l("ev",n-2,n-2);let y=I=>I.flatMap(F=>Array.from({length:c(F)},()=>F)),b=y(Fy).sort(()=>t()-.5),C=y(Oi.filter(I=>I.tur==="depo").map(I=>I.id)).sort(()=>t()-.5),R=[];for(;b.length||C.length;)b.length&&R.push(b.shift()),C.length&&R.push(C.shift());let N=y(By).sort(()=>t()-.5),z=[];for(let I of[...R,...y(["belediye_merkezi"]),...N])A(I)||z.push(I);for(let I of Oi.filter(F=>F.tur==="tuzak"))for(let F=0;F<c(I.id);F++)for(let Z=0;Z<200;Z++){let ne=_+1+Math.floor(t()*(g-2-I.boyut+1)),H=_+1+Math.floor(t()*(g-2-I.boyut+1));if(o(ne,H,I.boyut)){l(I.id,ne,H);break}Z===199&&A(I.id,s,e-1-s)}let U=[...z,...y(Oi.filter(I=>I.tur==="kaynak"||I.tur==="asker"||I.id==="etkinlik_cadiri"||I.tur==="kesif").map(I=>I.id))];U.sort((I,F)=>Be[F].boyut-Be[I].boyut||t()-.5);let k=t()*Math.PI*2,G=[...U.keys()].sort(()=>t()-.5),$=(I,F,Z)=>Math.max(_-(I+Z),I-m,_-(F+Z),F-m,0),B=(I,F,Z)=>{let ne=Be[I].boyut,H=1/0,j=-1,le=-1;for(let he=s;he<=e-s-ne;he++)for(let ae=s;ae<=e-s-ne;ae++){if(he+ne>_-Z&&he<m+1+Z&&ae+ne>_-Z&&ae<m+1+Z||!o(he,ae,ne))continue;let be=$(he,ae,ne)*1.2+t()*.8;if(F!==null){let mt=Math.atan2(ae+ne/2-n,he+ne/2-n)-F;mt=Math.abs(Math.atan2(Math.sin(mt),Math.cos(mt))),be+=mt*5}be<H&&(H=be,j=he,le=ae)}return j<0?!1:(l(I,j,le),!0)};if(U.forEach((I,F)=>{B(I,k+G[F]/U.length*Math.PI*2,1)||B(I,null,0)||A(I,s,e-1-s)}),p>0){let I=e,F=e,Z=0,ne=0;for(let le of a){let he=Be[le.id];he.tur!=="dekor"&&(I=Math.min(I,le.x),F=Math.min(F,le.z),Z=Math.max(Z,le.x+he.boyut-1),ne=Math.max(ne,le.z+he.boyut-1))}I=Math.max(s,I-1),F=Math.max(s,F-1),Z=Math.min(e-1-s,Z+1),ne=Math.min(e-1-s,ne+1);let H=T(I,F,Z,ne),j=Math.floor(t()*H.length);for(let le=0;le<H.length&&p>0;le++){let he=H[(j+le)%H.length];!r[he]&&!x.has(he)&&(x.add(he),r[he]=2,p--)}for(let le=0;le<3&&p>0;le++)for(let he=0;he<e*e&&p>0;he++){let ae=he%e,be=Math.floor(he/e);if(!(r[he]||ae<s||be<s||ae>e-1-s||be>e-1-s)&&(x.has(he-1)||x.has(he+1)||x.has(he-e)||x.has(he+e))){if(t()<.5)continue;x.add(he),r[he]=2,p--}}}for(let I of["isci_kulubesi","cesme","deniz_feneri"])for(let F=0;F<c(I);F++)B(I,t()*Math.PI*2,2)||B(I,null,0);let se=c("cit");if(se>0){let I=T(s,s,e-1-s,e-1-s),F=Math.floor(t()*I.length);for(let Z=0;Z<I.length&&se>0;Z++){let ne=I[(F+Z)%I.length],H=ne%e,j=Math.floor(ne/e);!r[ne]&&H>=1&&j>=1&&(l("cit",H,j),se--)}}for(let I=0;I<c("palmiye");I++)for(let F=0;F<60;F++){let Z=s+Math.floor(t()*(e-2*s)),ne=s+Math.floor(t()*(e-2*s));if($(Z,ne,1)>=3&&o(Z,ne,1)){l("palmiye",Z,ne);break}}let q=["engel_agac","engel_agac","engel_cam","engel_kaya","engel_cali","engel_kutuk","engel_buyuk_kaya"].filter(I=>Be[I]);for(let I=0;I<(i.engel??0)&&q.length;I++){let F=q[Math.floor(t()*q.length)],Z=Be[F].boyut;for(let ne=0;ne<60;ne++){let H=s+Math.floor(t()*(e-2*s-Z)),j=s+Math.floor(t()*(e-2*s-Z));if($(H,j,Z)>=3&&o(H,j,Z)){l(F,H,j);break}}}for(let I of x)r[I]=1,a.push({id:"duvar",x:I%e,z:Math.floor(I/e),sv:i.seviye("duvar")});return a}function Hy(i){let e=0,t=20261212,s=lh({rng:()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296),adet:h=>Be[h].engel?0:Be[h].sayi[$n-1]??0,seviye:h=>h==="ev"?$n:Be[h].maxSeviye}).map(h=>{let d={uid:++e,...h};return Be[h.id].tur==="kaynak"&&(d.uretimSon=i),d}),r=s.filter(h=>h.id==="ordu_kampi").reduce((h,d)=>h+Wu(d.sv),0),a={},o=r,l=[...Yn];for(;o>0;){let h=!1;for(let d of l)d.kapasite<=o&&(a[d.id]=(a[d.id]??0)+1,o-=d.kapasite,h=!0);if(!h)break}let c={};for(let h of Yn)c[h.id]=Gu;let u=999999999;return{surum:4,ev:$n,sonUid:e,kaynak:{altin:u,elektrik:u,petrol:u},yapilar:s,ordu:a,kuyruk:[],askerSv:c,kupa:0,savaslar:0,kristal:u,test:!0,engelSon:i,sonGorulme:i,kalkan:0}}var Gy=44,aT=30,Sl=new De,Ap=[],wp="";function Wy(i){i.add(Sl)}function Xy(i){Sl.visible=i}function Vy(i){i.hx=i.x0+Math.random()*(i.x1-i.x0),i.hz=i.z0+Math.random()*(i.z1-i.z0)}function $y(i,e,t,n){let s=JSON.stringify(i)+"|"+e.map(r=>`${r.x},${r.z}`).join(";");if(s!==wp&&(wp=s,Sl.clear(),Ap=[],e.length)){let r=[];for(let[l,c]of Object.entries(i).sort((u,h)=>(ht[h[0]]?.kapasite??0)-(ht[u[0]]?.kapasite??0)))for(let u=0;u<c;u++)r.push(l);let a=Be.ordu_kampi.boyut,o=e.map(()=>0);r.forEach((l,c)=>{let u=c%e.length;if(o[u]>=aT||!ht[l])return;o[u]++;let h=yl(l),d=e[u],f={g:h.grup,kol:h.kol,x:0,z:0,hx:0,hz:0,bekle:Math.random()*3,hiz:.35+ht[l].hiz*.12,faz:Math.random()*6,x0:d.x+.5,z0:d.z+.5,x1:d.x+a-.5,z1:d.z+a-.5};f.x=f.x0+Math.random()*(f.x1-f.x0),f.z=f.z0+Math.random()*(f.z1-f.z0),Vy(f),ht[l].ucar&&(f.g.position.y=.9),f.g.scale.multiplyScalar(.8),Sl.add(f.g),Ap.push(f)})}if(Sl.visible)for(let r of Ap){let a=r.hx-r.x,o=r.hz-r.z,l=Math.hypot(a,o);if(r.bekle>0)r.bekle-=t,r.kol&&(r.kol.rotation.x*=.85),r.g.rotation.y+=Math.sin(n*.8+r.faz)*.004,r.bekle<=0&&Vy(r);else if(l<.05)r.bekle=1+Math.random()*4;else{let c=Math.min(l,r.hiz*t);r.x+=a/l*c,r.z+=o/l*c;let h=Math.atan2(a,o)-r.g.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),r.g.rotation.y+=h*Math.min(1,t*8),r.kol&&(r.kol.rotation.x=Math.sin(n*8+r.faz)*.6)}r.g.position.x=r.x-Gy/2,r.g.position.z=r.z-Gy/2,r.g.position.y<.5&&(r.g.position.y=Math.abs(Math.sin(n*8+r.faz))*(r.bekle>0?0:.04))}}function Yy(){wp=""}var oT=72*36e5,Rp=6*36e5;function lT(i){return i>=90?16:i>=40?12:0}function Ky(i){let e=i*2654435761+977>>>0||1,t=()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296);return t(),t(),t}var qy=["DemirKral","GeceKurdu","F\u0131rt\u0131naBey","K\u0131z\u0131lKartal","\xC7elikYumruk","DalgaK\u0131ran","Y\u0131ld\u0131zAvc\u0131","KayaBa\u015F\u0131","\u015Eim\u015FekHan","G\xF6lgeUstas\u0131","Alt\u0131nPen\xE7e","VolkanEr","MaviTayfun","KurtReis"];function cT(i){return i.yapilar.filter(e=>e.sv>0&&!e.id.startsWith("engel_")).map(e=>({uid:e.uid,id:e.id,x:e.x,z:e.z,sv:e.sv}))}function uT(i,e,t){let n=Ky(e),s=Math.max(1,Math.min(20,i.ev+(i.ev<=2?0:n()<.3?1:n()<.5?-1:0))),r=qy[Math.floor(n()*qy.length)]+(10+Math.floor(n()*89)),a=Math.max(0,i.kupa+Math.round((n()-.5)*160)),o=Yn.filter(S=>S.acilis<=s&&!S.ucar||S.acilis<=s&&n()<.4),l=s<=2?12+6*s:20+12*(s-1),c={},u=Math.max(1,Math.min(15,Math.round(s*.7))),h=0;for(;l>0&&h++<200;){let S=o[Math.floor(n()*Math.min(o.length,3+Math.floor(s/2)))]??o[0];if(S.kapasite>l){if(S.kapasite===1)break;continue}c[S.id]=(c[S.id]??0)+1,l-=S.kapasite}let d=cT(i),f={...i.kaynak},g=new Ka(d,f),_=()=>{for(let S=0;S<60;S++){let A=n(),y=Math.floor(n()*4),b=1+A*(ue-2),[C,R]=y===0?[b,1]:y===1?[b,ue-2]:y===2?[1,b]:[ue-2,b];if(g.birakilabilir(C,R))return[C,R]}return[1,1]},m=Array.from({length:1+Math.floor(n()*3)},_),p=[],x=0;for(let[S,A]of Object.entries(c).sort((y,b)=>Yn.findIndex(C=>C.id===y[0])-Yn.findIndex(C=>C.id===b[0]))){for(let y=0;y<A;y++){let[b,C]=m[(y+p.length)%m.length];p.push({id:S,tik:x,x:b+(n()-.5)*1.5,z:C+(n()-.5)*1.5}),x+=2+Math.floor(n()*3)}x+=15}let T=0;for(;!g.bitti;){for(;T<p.length&&p[T].tik<=g.tik;){let S=p[T++];g.birak(S.id,u,Math.max(.2,Math.min(ue-.2,S.x)),Math.max(.2,Math.min(ue-.2,S.z)))}if(g.adim(),T>=p.length&&g.hepsiOlduMu())break}let v=Yu(a,i.kupa,g.yildiz);return{ad:r,ev:s,kupa:a,yapilar:d,kaynak:f,birakmalar:g.birakmalar,yildiz:g.yildiz,yuzde:g.yuzde,yagma:{...g.yagma},zaman:t,kupaFark:v.savunan,ordu:c}}function kp(i,e){if(i.savunmalar??(i.savunmalar=[]),i.sonGorulme===void 0)return i.sonGorulme=e,i.kalkan??(i.kalkan=e+oT),[];let t=[],n=i.sonGorulme;for(;e-n>=Rp&&t.length<3;){if(n+=Rp,(i.kalkan??0)>n)continue;let s=Ky(Math.floor(n/1e3));if(s()>.6)continue;let r=uT(i,Math.floor(n/1e3)^i.sonUid,n+Math.floor(s()*Rp*.5));for(let o of["altin","elektrik","petrol"])r.yagma[o]=Math.min(r.yagma[o],i.kaynak[o]),i.kaynak[o]-=r.yagma[o];i.kupa=Math.max(0,i.kupa+r.kupaFark);let a=lT(r.yuzde);a&&(i.kalkan=r.zaman+a*36e5),t.push(r)}return i.savunmalar=[...t.reverse(),...i.savunmalar].slice(0,10),i.sonGorulme=e,t}function El(i){i.ordu??(i.ordu={muhafiz:8,sapanci:6}),i.kuyruk??(i.kuyruk=[]),i.askerSv??(i.askerSv={}),i.kupa??(i.kupa=0),i.savaslar??(i.savaslar=0)}var uh=(i,e)=>i.yapilar.filter(t=>t.id===e&&t.sv>0);function ch(i){return uh(i,"ordu_kampi").reduce((e,t)=>e+Wu(t.sv),0)}var Tl=(i,e)=>i.askerSv[e]??1;function hh(i,e=!0){let t=0;for(let[n,s]of Object.entries(i.ordu))t+=(ht[n]?.kapasite??0)*s;if(e)for(let n of i.kuyruk)t+=ht[n.id]?.kapasite??0;return t}function Al(i,e){if(e.acilis>i.ev)return`Ev ${e.acilis}'te a\xE7\u0131l\u0131r`;let t=uh(i,e.fabrika);if(!t.length)return`${Be[e.fabrika].ad} gerekli`;if(e.fabrika==="elektro_fabrika"){let n=Yn.filter(r=>r.fabrika==="elektro_fabrika").indexOf(e)+1;if(Math.max(...t.map(r=>r.sv))<n)return`${Be[e.fabrika].ad} seviye ${n} gerekli`}return null}function dh(i,e){return Jg(ht[e],Tl(i,e))}function Zy(i,e,t){let n=ht[e];if(!n)return"Bilinmeyen asker.";let s=Al(i,n);if(s)return s;if(hh(i)+n.kapasite>ch(i))return ch(i)?"Ordu kamplar\u0131 dolu.":"\xD6nce bir Ordu Kamp\u0131 kur.";let r=dh(i,e);for(let u of["altin","elektrik","petrol"])if(i.kaynak[u]<r[u])return`Yeterli ${es[u]} yok.`;for(let u of["altin","elektrik","petrol"])i.kaynak[u]-=r[u];let a=i.kuyruk.length?i.kuyruk[i.kuyruk.length-1].bitis:t,l=uh(i,n.fabrika).reduce((u,h)=>u+1+.05*(h.sv-1),0)||1,c=Math.max(1,Math.round(n.egitimSure/l));return i.kuyruk.push({id:e,bitis:Math.max(a,t)+c*1e3,sure:c}),null}function Jy(i,e,t){let n=i.kuyruk.map(o=>o.id).lastIndexOf(e);if(n<0)return!1;let[s]=i.kuyruk.splice(n,1),r=dh(i,e);for(let o of["altin","elektrik","petrol"])i.kaynak[o]+=r[o];let a=n>0?i.kuyruk[n-1].bitis:t;for(let o=n;o<i.kuyruk.length;o++)i.kuyruk[o].bitis=Math.max(a,t)+i.kuyruk[o].sure*1e3,a=i.kuyruk[o].bitis;return!0}function jy(i,e){let t=0;for(;i.kuyruk.length&&i.kuyruk[0].bitis<=e;){let n=i.kuyruk.shift();i.ordu[n.id]=(i.ordu[n.id]??0)+1,t++}if(i.kuyruk.length&&i.kuyruk[0].bitis-i.kuyruk[0].sure*1e3>e){let n=e;for(let s of i.kuyruk)s.bitis=n+s.sure*1e3,n=s.bitis}return t}function Cp(i,e){return i.kuyruk.length?Math.max(0,Math.ceil((i.kuyruk[i.kuyruk.length-1].bitis-e)/1e3)):0}function Qy(i,e,t){if(!i.kuyruk.length)return"E\u011Fitimde asker yok.";if((i.kristal??0)<t)return`Yeterli Kristal yok (${t} gerekli).`;i.kristal=(i.kristal??0)-t;for(let n of i.kuyruk)n.bitis=e;return null}function e_(i,e,t){return i.arastirma?(i.kristal??0)<t?`Yeterli Kristal yok (${t} gerekli).`:(i.kristal=(i.kristal??0)-t,i.arastirma.bitis=e,null):"Ara\u015Ft\u0131rma yok."}var Ip=(i,e)=>Pf(ht[e])[i.ev-1]||0;function Lp(i){return uh(i,"arge_merkezi").length>0}function Pp(i,e){let t=ht[e];if(!t)return"Bilinmeyen asker.";if(!Lp(i))return"\xD6nce Ar-Ge Merkezi kur (Ev 3).";if(i.arastirma)return`Ar-Ge me\u015Fgul: ${ht[i.arastirma.id].ad} geli\u015Ftiriliyor.`;if(Al(i,t))return"\xD6nce bu askeri a\xE7.";let n=Tl(i,e);return n>=Ip(i,e)?n>=15?"En y\xFCksek seviyede.":`Seviye ${n+1} i\xE7in Ev'i y\xFCkselt.`:null}function t_(i,e,t){let n=Pp(i,e);if(n)return n;let s=Tl(i,e)+1,r=hl(ht[e],s);for(let o of["altin","elektrik","petrol"])if(i.kaynak[o]<r[o])return`Yeterli ${es[o]} yok.`;for(let o of["altin","elektrik","petrol"])i.kaynak[o]-=r[o];let a=Vu(ht[e],s);return i.arastirma={id:e,hedef:s,bitis:t+a*1e3,sure:a},null}function n_(i,e){let t=i.arastirma;return!t||t.bitis>e?null:(i.askerSv[t.id]=t.hedef,i.arastirma=null,t.id)}function hT(i){let e=i>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}var i_=["Demir","Kartal","F\u0131rt\u0131na","K\u0131z\u0131l","Y\u0131ld\u0131z","G\xF6lge","Alt\u0131n","\u015Eim\u015Fek","Kaya","Dalga","Kurt","Volkan","Mavi","Gece","\xC7elik"],s_=["Kale","K\xF6y\xFC","Obas\u0131","Yurdu","Liman\u0131","Vadisi","Tepesi","Oca\u011F\u0131","Burcu","Diyar\u0131"];function Np(i,e,t){let n=hT(i),s=n(),r=Math.max(1,Math.min(20,e+(e<=2?s<.5?0:-1:s<.25?1:s<.6?0:-1))),a=`${i_[Math.floor(n()*i_.length)]} ${s_[Math.floor(n()*s_.length)]}`,o=p=>{if(p==="ev")return r;let x=Be[p];if(x.tur==="dekor")return 1;let T=x.tavan[r-1]??1;return Math.max(1,T-Math.floor(n()*Math.min(3,T)))},l=2+Math.floor(n()*2),c=o("duvar"),h=lh({rng:n,engel:6+Math.floor(n()*7),adet:p=>p==="isci_kulubesi"?l:p==="palmiye"?3+Math.floor(n()*3):p==="cit"?r<=2?16:0:Be[p].tur==="dekor"?0:Be[p].sayi[r-1]??0,seviye:p=>p==="duvar"?c:o(p)}).map((p,x)=>({uid:x+1,...p})),d=ir(Math.max(1,r-1)),f=.5+n()*1.3,g=.5+n()*1.3,_={altin:Math.round(d*.9*f),elektrik:Math.round(d*.7*g),petrol:r>=6?Math.round(d*.03*(.5+n())):0},m=Math.max(0,t+Math.floor(n()*120)-50);return{tohum:i,ad:a,ev:r,kupa:m,yapilar:h,kaynak:_}}var dt=null,fh,Za,lr,mh=localStorage.getItem("ada_ses_efekt")!=="0",gh=localStorage.getItem("ada_ses_muzik")!=="0",ph,r_=new Map;function o_(){if(dt){dt.state==="suspended"&&dt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;dt=new i,fh=dt.createGain(),fh.gain.value=.9,fh.connect(dt.destination);let e=dt.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=6,e.connect(fh),Za=dt.createGain(),Za.gain.value=mh?.8:0,Za.connect(e),lr=dt.createGain(),lr.gain.value=gh?.22:0,lr.connect(e),ph=dt.createBuffer(1,dt.sampleRate*2,dt.sampleRate);let t=ph.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;Up&&Ja(Up)}addEventListener("pointerdown",o_,!0);addEventListener("touchend",o_,!0);function Op(i,e,t,n,s){i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+s)}function Me(i,e,t,n,s,r=0,a=Za){let o=dt.currentTime+r,l=dt.createOscillator(),c=dt.createGain();l.type=i,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+n),Op(c,o,.005,s,n),l.connect(c),c.connect(a),l.start(o),l.stop(o+n+.05)}function nt(i,e,t,n,s,r=0,a=1){let o=dt.currentTime+r,l=dt.createBufferSource();l.buffer=ph,l.playbackRate.value=.8+Math.random()*.4;let c=dt.createBiquadFilter();c.type=i,c.Q.value=a,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(Math.max(30,t),o+n);let u=dt.createGain();Op(u,o,.004,s,n),l.connect(c),c.connect(u),u.connect(Za),l.start(o,Math.random()),l.stop(o+n+.05)}var dT={ok:()=>{nt("bandpass",2600,900,.16,.5,0,3),Me("triangle",900,300,.06,.15)},top:()=>{Me("sine",150,38,.45,1),nt("lowpass",1800,120,.4,.9),nt("highpass",3e3,2e3,.05,.35)},havan:()=>{Me("sine",110,45,.35,.8),nt("lowpass",900,100,.3,.6),Me("sine",1200,300,.7,.06,.05)},hava:()=>{for(let i=0;i<3;i++)Me("square",700,180,.08,.14,i*.07),nt("highpass",4e3,1500,.05,.2,i*.07)},simsek:()=>{Me("sawtooth",1400,90,.28,.35),Me("square",2200,400,.12,.12,.02),nt("highpass",6e3,2500,.3,.45)},alev:()=>{nt("bandpass",700,400,.4,.55,0,.7),nt("lowpass",500,200,.4,.4)},mancinik:()=>{Me("triangle",180,90,.15,.3),nt("bandpass",500,1800,.35,.35,.05,2)},patlama:()=>{Me("sine",90,30,.6,1),nt("lowpass",2500,80,.7,1)},yay:()=>{Me("triangle",200,900,.25,.45),Me("sine",900,400,.2,.2,.12)},yikim:()=>{nt("lowpass",900,60,1.1,.9),Me("sine",70,28,.9,.7);for(let i=0;i<4;i++)nt("bandpass",1500-i*250,400,.12,.35,.08+i*.13,2)},duvar:()=>{nt("bandpass",1200,300,.25,.55,0,1.5),Me("sine",160,60,.2,.4)},kilic:()=>{Me("triangle",2400,1900,.12,.25),Me("sine",3400,3e3,.09,.12),nt("highpass",5e3,3e3,.04,.3)},sapan:()=>{nt("bandpass",1500,3200,.12,.35,0,4)},hancer:()=>{Me("triangle",3e3,2400,.06,.18),nt("highpass",6e3,4e3,.03,.2)},yumruk:()=>{Me("sine",120,45,.22,.9),nt("lowpass",700,120,.18,.6)},buyu:()=>{Me("sawtooth",300,1200,.18,.2),nt("bandpass",1800,600,.3,.4,.05,1.2)},sifa:()=>{[880,1108,1318].forEach((i,e)=>Me("sine",i,i,.35,.12,e*.06))},bomba:()=>{Me("sine",1500,400,.5,.1)},vizz:()=>{Me("sawtooth",260,240,.15,.1),Me("square",120,110,.15,.06)},isirik:()=>{nt("bandpass",900,300,.1,.5,0,2),Me("square",220,90,.08,.15)},nefes:()=>{nt("bandpass",900,350,.45,.6,0,.6),Me("sawtooth",160,90,.4,.12)},vurus:()=>{Me("sine",210,80,.1,.35),nt("bandpass",900,500,.06,.3,0,2)},birak:()=>{Me("sine",380,900,.09,.35)},olum:()=>{Me("triangle",600,140,.3,.25),nt("bandpass",1200,400,.2,.2)},adim:()=>{nt("lowpass",400,150,.05,.12)},para:()=>{Me("sine",1320,1320,.08,.25),Me("sine",1760,1760,.14,.25,.07)},insa:()=>{for(let i=0;i<3;i++)Me("square",520,300,.05,.12,i*.16),nt("bandpass",2e3,900,.04,.3,i*.16,3)},tik:()=>{Me("sine",900,700,.04,.12)},yildiz:()=>{Me("sine",1568,1568,.35,.3),Me("sine",2093,2093,.4,.2,.05)},zafer:()=>{[523,659,784,1046].forEach((i,e)=>{Me("triangle",i,i,.3,.3,e*.13),Me("sine",i*2,i*2,.25,.08,e*.13)})},yenilgi:()=>{[392,349,311,262].forEach((i,e)=>Me("triangle",i,i*.98,.35,.28,e*.18))},s_ev:()=>{[392,494,587].forEach((i,e)=>Me("triangle",i,i,.5,.18,e*.05)),nt("lowpass",600,200,.15,.25)},s_altin:()=>{for(let i=0;i<4;i++){let e=2200+Math.random()*900;Me("sine",e,e*.98,.09,.16,i*.055)}},s_turbin:()=>{nt("bandpass",300,900,.5,.4,0,1.5),Me("sine",140,170,.5,.08)},s_petrol:()=>{for(let i=0;i<3;i++)Me("sine",260-i*40,120-i*20,.12,.3,i*.11)},s_depo:()=>{Me("triangle",180,120,.12,.35),nt("bandpass",1400,700,.1,.3,.04,2),Me("sine",1800,1700,.15,.08,.08)},s_elektrik_depo:()=>{Me("sawtooth",110,112,.5,.08),Me("sine",880,1320,.25,.1)},s_kamp:()=>{Me("sawtooth",233,233,.35,.12),Me("sawtooth",311,311,.35,.1,.18),Me("sawtooth",349,349,.4,.1,.36)},s_fabrika:()=>{Me("sawtooth",90,90,.4,.12),Me("square",1200,600,.12,.06,.1),nt("highpass",5e3,3e3,.15,.15,.2)},s_arge:()=>{for(let i=0;i<5;i++){let e=500+Math.random()*700;Me("sine",e,e*1.6,.07,.14,i*.06)}},s_sanayi:()=>{for(let i=0;i<2;i++)Me("square",160,80,.12,.25,i*.2),nt("bandpass",2500,900,.08,.35,i*.2,3)},s_agil:()=>{Me("sawtooth",160,90,.4,.2),nt("bandpass",700,300,.35,.3,0,1.2)},s_gozcu:()=>{Me("triangle",330,300,.25,.25),nt("bandpass",2600,1200,.1,.25,0,3)},s_top:()=>{Me("triangle",140,110,.18,.4),nt("bandpass",1800,900,.1,.3,.03,2)},s_havan:()=>{Me("sine",90,60,.25,.5),nt("lowpass",600,200,.15,.3)},s_hava:()=>{Me("sine",1400,1400,.08,.18),Me("sine",1400,1400,.08,.18,.16)},s_simsek:()=>{Me("sawtooth",2400,300,.18,.18),nt("highpass",7e3,3e3,.2,.3)},s_alev:()=>{nt("bandpass",500,900,.5,.45,0,.8)},s_mancinik:()=>{Me("triangle",120,90,.35,.3),nt("bandpass",400,250,.3,.3,.05,3)},s_duvar:()=>{Me("sine",220,150,.08,.3),nt("bandpass",1600,900,.06,.3,0,2)},s_cit:()=>{Me("triangle",420,380,.08,.25)},s_tuzak:()=>{Me("square",1800,1800,.03,.12),Me("square",1500,1500,.03,.12,.06)},s_belediye:()=>{[523,784].forEach((i,e)=>{Me("sine",i,i,1,.18,e*.25),Me("sine",i*2.01,i*2,.8,.05,e*.25)})},s_cadir:()=>{[659,784,988].forEach((i,e)=>Me("triangle",i,i,.15,.18,e*.08))},s_liman:()=>{Me("sawtooth",110,105,.9,.15),Me("sawtooth",165,160,.9,.08),nt("lowpass",500,300,.9,.15)},s_su:()=>{for(let i=0;i<4;i++){let e=600+Math.random()*600;Me("sine",e,e*1.8,.06,.12,i*.07)}},s_isci:()=>{Me("square",520,300,.05,.12),Me("square",520,300,.05,.12,.2)},s_agac:()=>{nt("bandpass",3e3,1500,.35,.3,0,.8)},s_kaya:()=>{Me("sine",130,90,.15,.4),nt("lowpass",800,300,.1,.3)},s_fener:()=>{Me("sine",196,196,1,.18),Me("sine",294,294,1,.1)}},fT={ev:"s_ev",altin_madeni:"s_altin",altin_deposu:"s_depo",ruzgar_turbini:"s_turbin",elektrik_deposu:"s_elektrik_depo",petrol_tesisi:"s_petrol",petrol_deposu:"s_petrol",ordu_kampi:"s_kamp",elektro_fabrika:"s_fabrika",arge_merkezi:"s_arge",agir_sanayi:"s_sanayi",yaratik_agili:"s_agil",gozcu_kulesi:"s_gozcu",agir_top:"s_top",havan:"s_havan",hava_savar:"s_hava",simsek_kulesi:"s_simsek",alev_kulesi:"s_alev",dev_mancinik:"s_mancinik",mayin:"s_tuzak",yay_tuzagi:"s_tuzak",hava_mayini:"s_tuzak",elektrik_agi:"s_tuzak",duvar:"s_duvar",cit:"s_cit",belediye_merkezi:"s_belediye",etkinlik_cadiri:"s_cadir",kesif_limani:"s_liman",cesme:"s_su",isci_kulubesi:"s_isci",palmiye:"s_agac",deniz_feneri:"s_fener",engel_agac:"s_agac",engel_cam:"s_agac",engel_cali:"s_agac",engel_kutuk:"s_kaya",engel_kaya:"s_kaya",engel_buyuk_kaya:"s_kaya"};function yh(i){Ct(fT[i]??"tik")}var pT={adim:.22,kilic:.07,sapan:.06,hancer:.07,vurus:.08,ok:.08,hava:.15,alev:.12,olum:.08,birak:.04,nefes:.2,vizz:.2};function Ct(i){if(!dt||!mh||dt.state!=="running")return;let e=dT[i];if(!e)return;let t=dt.currentTime;if(!(t-(r_.get(i)??-9)<(pT[i]??.05))){r_.set(i,t);try{e()}catch{}}}var l_={gozcu_kulesi:"ok",agir_top:"top",havan:"havan",hava_savar:"hava",simsek_kulesi:"simsek",alev_kulesi:"alev",dev_mancinik:"mancinik"},zp={muhafiz:"kilic",sapanci:"sapan",kosucu:"hancer",kazmaci:"kilic",demir_dev:"yumruk",kivilcim:"buyu",sifaci:"sifa",planorcu:"bomba",mekanik_ari:"vizz",volt_golem:"yumruk",mancinikci:"mancinik",kaya_kurdu:"isirik",firtina_kartali:"nefes",derin_dev:"yumruk"},Dp=null,Up=null,a_=null,mT={bpm:92,notalar:[0,4,7,9,7,4,2,4,0,2,4,7,9,12,9,7],bas:[0,0,-5,-5,-3,-3,-5,-5],kok:261.6},gT={bpm:132,notalar:[0,3,5,7,5,3,0,-2,0,3,7,10,7,5,3,5],bas:[0,0,0,0,-4,-4,-2,-2],kok:220};function Ja(i){if(Up=i,!dt||a_===i)return;Dp&&clearInterval(Dp),a_=i;let e=i==="koy"?mT:gT,t=60/e.bpm/2,n=0,s=dt.currentTime+.1,r=a=>e.kok*2**(a/12);Dp=setInterval(()=>{if(!(!dt||!gh))for(;s<dt.currentTime+.3;){let a=s-dt.currentTime;if((n%2===0||i==="savas")&&Me("triangle",r(e.notalar[n%16]),r(e.notalar[n%16]),t*.9,.22,a,lr),n%4===0&&Me("sine",r(e.bas[n/4%8]-12),r(e.bas[n/4%8]-12),t*3.5,.35,a,lr),i==="savas"&&(n%4===0&&Me("sine",120,40,.15,.6,a,lr),n%4===2)){let o=dt.currentTime+a,l=dt.createBufferSource();l.buffer=ph;let c=dt.createBiquadFilter();c.type="highpass",c.frequency.value=1800;let u=dt.createGain();Op(u,o,.003,.25,.12),l.connect(c),c.connect(u),u.connect(lr),l.start(o,Math.random()),l.stop(o+.2)}s+=t,n++}},100)}function c_(){return{efekt:mh,muzik:gh}}function u_(i){mh=i,localStorage.setItem("ada_ses_efekt",i?"1":"0"),dt&&(Za.gain.value=i?.8:0)}function h_(i){gh=i,localStorage.setItem("ada_ses_muzik",i?"1":"0"),dt&&(lr.gain.value=i?.22:0)}var zi=null,Bp=null,d_=new P,Gp=!1,Hp=0,Fp=new P;function f_(i){Bp=i,zi=document.createElement("div"),zi.id="ad-etiket",zi.hidden=!0,document.body.appendChild(zi)}function _h(i,e,t=1,n=0){if(!zi)return;let[s,...r]=i.split(`
`);zi.innerHTML=`<b>${s}</b>${r.length?`<small>${r.join("<br>")}</small>`:""}`,d_.set(e.x,t+.35,e.z),Gp=!0,zi.hidden=!1,Hp=n?performance.now()+n:0,xh()}function wl(){Gp=!1,zi&&(zi.hidden=!0)}function xh(){if(!(!Gp||!zi||!Bp)){if(Hp&&performance.now()>Hp){wl();return}Fp.copy(d_).project(Bp),zi.style.transform=`translate(${(Fp.x*.5+.5)*gn()}px, ${(-Fp.y*.5+.5)*un()}px) translate(-50%, -100%)`}}var y_="ada_strateji_tekrar",ct=i=>document.getElementById(i),pt,no=!1,Wt=!1,__=null,Ye=null,ri=null,qn=null,Pt="inceleme",ur=0,Rl=0,On=null,Ei={},to={},kl=[],ja=0,Qa=1,Ds=new Map,hr=new Map,cr=0,Wp=0,Cl=[],Il=null,Mh=0,Kr=()=>no;function x_(i){pt=i,MT()}var yT=new wr({color:1710618,depthTest:!1,transparent:!0,opacity:.75});function v_(i,e,t){let n=new De;n.position.y=t,n.visible=!1;let s=new wa(yT);s.scale.set(i+.06,.12,1),s.renderOrder=10;let r=new wa(new wr({color:e,depthTest:!1}));return r.center.set(0,.5),r.position.x=-i/2,r.scale.set(i,.08,1),r.renderOrder=11,n.add(s,r),{kap:n,on:r,set:a=>{n.visible=a<.999&&a>0,r.scale.x=i*Math.max(0,a),r.material.color.setHex(a>.5?e:a>.25?15909424:15218255)}}}function b_(){let i=pt.D();if(!Object.values(i.ordu).some(t=>t>0)){pt.bildir("\xD6nce asker e\u011Fit: Elektro Fabrika'ya dokun \u2192 \u{1FA96} Asker E\u011Fit");return}let e=$u(i.ev);if(i.kaynak.altin<e){pt.bildir(`Rakip aramak i\xE7in ${pt.sayiF(e)} Alt\u0131n gerekli`);return}i.kaynak.altin-=e,(i.kalkan??0)>Date.now()&&(i.kalkan=0,pt.bildir("\u{1F6E1}\uFE0F Sald\u0131rd\u0131\u011F\u0131n i\xE7in kalkan\u0131n kalkt\u0131")),pt.kaydet(),pt.arayuzGuncelle(),Wt=!1,no=!0,Ei={...i.ordu},to={},ct("saldiri").hidden=!1,document.body.classList.add("savasta"),$p(Np((Date.now()^Math.random()*1e9)>>>0,i.ev,i.kupa))}function $p(i){__=i,vT(),Ja("savas"),Wp=0,Ye=new Ka(i.yapilar,i.kaynak),globalThis.__sim=Ye,Pt="inceleme",ur=ey,Rl=0,pt.evGrup.visible=!1,bT(i.yapilar),Yp(),ct("s-menzil").classList.toggle("kapali",!qr),pt.odakla(ue/2,ue/2,27),ct("s-ad").textContent=`${i.ad} \xB7 Ev ${i.ev} \xB7 \u{1F3C6} ${i.kupa}`;let e=t=>t>=1e6?`\u2248 ${(t/1e6).toFixed(1)} milyon`:t>=1e3?`\u2248 ${Math.round(t/1e3)} bin`:`\u2248 ${Math.round(t/10)*10}`;ct("s-yagma").innerHTML=["altin","elektrik","petrol"].filter(t=>Ye.havuz[t]>0).map(t=>`<span class="m-${t}">${e(Ye.havuz[t])}</span>`).join(" "),ct("s-sonraki").innerHTML=`Sonraki \u25B6<small><span class="m-altin">${pt.sayiF($u(pt.D().ev))}</span></small>`,ct("s-sonraki").hidden=Wt,ct("s-bitir").textContent=Wt?"Tekrar\u0131 kapat":"Eve d\xF6n",Sh(),Eh()}var $r=null,Yr=null,qr=localStorage.getItem("ada_menzil")!=="0",Vp={uid:-1,t:0};function M_(i,e){if(!i.sav&&Be[i.id].tur!=="savunma")return null;let t=i.sav??Ps(i.id,Math.max(1,i.sv)),n=new De;n.position.set(i.cx-ue/2,.05,i.cz-ue/2);let s=t.hedef==="hava"?9427199:t.hedef==="yer"?16777215:16773280,r=new Ae(new Rr(t.menzil,64),new kt({color:s,transparent:!0,opacity:e?.16:.07,depthWrite:!1})),a=new Ae(new yi(t.menzil-(e?.1:.06),t.menzil,96),new kt({color:s,transparent:!0,opacity:e?.95:.75,depthWrite:!1}));for(let o of[r,a])o.rotation.x=-Math.PI/2,n.add(o);if(t.minMenzil>0){let o=new Ae(new yi(t.minMenzil-.07,t.minMenzil,64),new kt({color:16734794,transparent:!0,opacity:.85,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=.005,n.add(o)}return n}function Yp(){if(Yr&&(qn?.remove(Yr),Yr=null),!(!qr||!Ye)){Yr=new De;for(let i of Ye.binalar)if(!i.yikildi&&!i.tuzak&&Be[i.id].tur==="savunma"){let e=M_(i,!1);e&&Yr.add(e)}qn?.add(Yr)}}function _T(i){let e=performance.now();if(Vp.uid===i.uid&&e-Vp.t<1200)return;Vp={uid:i.uid,t:e};let t=Be[i.id];$r&&(qn?.remove($r),$r=null);let n=M_(i,!0);n&&($r=n,qn?.add(n)),yh(i.id);let s=[`Seviye ${i.sv}`];i.sav&&s.push(`Menzil ${i.sav.menzil}${i.sav.minMenzil?` (en az ${i.sav.minMenzil})`:""} \xB7 ${i.sav.hedef==="yer"?"kara":i.sav.hedef==="hava"?"hava":"kara+hava"}`),i.yikildi?s.push("Y\u0131k\u0131ld\u0131"):s.push(`Can ${Math.ceil(i.can)}/${i.maxCan}`),_h(`${t.ad}
${s.join(" \xB7 ")}`,new P(i.cx-ue/2,0,i.cz-ue/2),t.boyut>=3?2.2:t.boyut===2?1.5:.8,3500),setTimeout(()=>{$r===n&&n&&(qn?.remove(n),$r=null)},3500)}function xT(i,e){if(!Ye)return null;for(let t of Ye.binalar)if(!(t.tuzak&&!t.acik)&&i>=t.x&&i<t.x+t.boyut&&e>=t.z&&e<t.z+t.boyut)return t;return null}function vT(){$r=null,Yr=null,wl(),ri&&pt.sahne.remove(ri),qn&&pt.sahne.remove(qn),ri=new De,qn=new De,pt.sahne.add(ri,qn),Ds.clear(),hr.clear(),Cl.length=0}function bT(i){let e=new Set(i.filter(s=>s.id==="duvar").map(s=>`${s.x},${s.z}`));for(let s of Ye.binalar){let r=Be[s.id],a=new De;a.position.set(s.cx-ue/2,0,s.cz-ue/2);let o;s.id==="duvar"?o=gl(s.sv,e.has(`${s.x+1},${s.z}`),e.has(`${s.x},${s.z+1}`)):o=Ya(s.id,s.sv,r.boyut,r.tur),a.add(o.grup),a.visible=!s.tuzak;let l=v_(Math.min(1.6,r.boyut*.5),5233754,new Jt().setFromObject(o.grup).max.y+.35);s.tur!=="duvar"&&a.add(l.kap),ri.add(a);let c=o.grup.getObjectByName("tarete")??null;Ds.set(s.uid,{grup:a,tarete:c,anim:o.anim,bar:l,sb:s,geri:0,nkol:c?.getObjectByName("kol")??null})}for(let s of i)if(Be[s.id]?.tur==="dekor"){let r=Be[s.id],a=Ya(s.id,1,r.boyut,r.tur);a.grup.position.set(s.x+r.boyut/2-ue/2,0,s.z+r.boyut/2-ue/2),ri.add(a.grup)}let t=[];for(let s=0;s<ue;s++)for(let r=0;r<ue;r++)if(!Ye.birakilabilir(s+.5,r+.5)){let a=s-ue/2,o=r-ue/2;t.push(a,0,o,a,0,o+1,a+1,0,o,a+1,0,o,a,0,o+1,a+1,0,o+1)}let n=new bt;n.setAttribute("position",new it(t,3)),Il=new Ae(n,new kt({color:16722474,transparent:!0,opacity:0,depthWrite:!1})),Il.position.y=.025,ri.add(Il)}function MT(){ct("s-menzil").addEventListener("click",()=>{qr=!qr,localStorage.setItem("ada_menzil",qr?"1":"0"),ct("s-menzil").classList.toggle("kapali",!qr),Yp(),Ct("tik")}),ct("s-bitir").addEventListener("click",()=>{Pt==="savas"&&!Wt?A_():g_()}),ct("s-sonraki").addEventListener("click",()=>{if(Pt!=="inceleme"||Wt)return;let i=pt.D(),e=$u(i.ev);if(i.kaynak.altin<e){pt.bildir(`Yeterli Alt\u0131n yok (${pt.sayiF(e)})`);return}i.kaynak.altin-=e,pt.kaydet(),pt.arayuzGuncelle(),$p(Np((Date.now()^Math.random()*1e9)>>>0,i.ev,i.kupa))}),ct("s-sonuc-don").addEventListener("click",g_),ct("s-sonuc-izle").addEventListener("click",()=>{let i=Th();i.length&&Kp(i[0])}),ct("s-hiz").addEventListener("click",()=>{Qa=Qa===1?2:Qa===2?4:1,ct("s-hiz").textContent=`${Qa}\xD7`})}function Sh(){let i=ct("s-askerler");if(i.innerHTML="",Wt){i.innerHTML='<div class="s-tekrar-yazi">\u25B6 Sava\u015F tekrar\u0131</div>';return}let e=Object.keys(Ei).filter(t=>Ei[t]>0||to[t]);(!On||!Ei[On])&&(On=e.find(t=>Ei[t]>0)??null);for(let t of e){let n=document.createElement("button");n.className="s-asker"+(t===On?" sec":"")+(Ei[t]?"":" bos"),n.innerHTML=`<img src="ikon/asker_${t}.webp" alt=""><b>\xD7${Ei[t]}</b><span>${ht[t].ad}</span>`,n.onclick=()=>{Ei[t]&&(On=t,Sh())},i.appendChild(n)}}function Eh(){if(!Ye)return;let i=Math.max(0,Math.ceil(ur));ct("s-sure").textContent=`${Pt==="inceleme"?"Sald\u0131r\u0131 ba\u015Fl\u0131yor":"Kalan"} ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,ct("s-yuzde").textContent=`%${Ye.yuzde}`,Ye.yildiz>Wp&&(Wp=Ye.yildiz,Ct("yildiz")),ct("s-yildiz").innerHTML=[0,1,2].map(t=>`<i class="${t<Ye.yildiz?"dolu":""}">\u2605</i>`).join("");let e=Ye.yagma;ct("s-kazanc").innerHTML=["altin","elektrik","petrol"].filter(t=>Ye.havuz[t]>0).map(t=>`<span class="m-${t}">${pt.sayiF(e[t])}</span>`).join(" "),ct("s-inceleme").hidden=Pt!=="inceleme",ct("s-sonraki").hidden=Pt!=="inceleme"||Wt,ct("s-bitir").textContent=Wt?"Tekrar\u0131 kapat":Pt==="savas"?"Sava\u015F\u0131 bitir":"Eve d\xF6n",ct("s-hiz").hidden=!Wt}function qp(i,e){if(!Ye)return;let t=xT(i,e);if(t){_T(t);return}if(Wt||Pt==="bitti"||!On||!Ei[On])return;if(i<0||e<0||i>ue||e>ue){if(i<-6||e<-6||i>ue+6||e>ue+6)return;i=Math.max(.35,Math.min(ue-.35,i)),e=Math.max(.35,Math.min(ue-.35,e))}if(!Ye.birakilabilir(i,e)){Mh=1.6,pt.bildir("Buraya asker b\u0131rak\u0131lamaz \u2014 k\u0131rm\u0131z\u0131 alan\u0131n d\u0131\u015F\u0131na b\u0131rak");return}let n=Ye.birak(On,pt.D().askerSv[On]??1,i,e);n&&(Ei[On]--,to[On]=(to[On]??0)+1,Pt==="inceleme"&&(Pt="savas",ur=Hr-Ye.t),S_(n),Sh(),Ei[On]||(On=null,Sh()))}function S_(i){let e=yl(i.id),t=new De;t.add(e.grup);let n=v_(.5,5222655,i.ucar?2.4:.95);t.add(n.kap),t.position.set(i.x-ue/2,i.ucar?1.5:0,i.z-ue/2),ri.add(t),hr.set(i.no,{grup:t,govde:e.grup,kol:e.kol,anim:e.anim,bar:n,onceX:i.x,onceZ:i.z,ucar:i.ucar,id:i.id,vur:0,ac\u0131:0,can0:i.can}),Ct("birak"),Si(Xp(16777215,.2,.7),.35,(s,r)=>{r.scale.setScalar(.3+s*1.2),r.material.opacity=.6*(1-s)},i.x,i.z,.05)}function E_(i,e){if(!no||!Ye)return;if(Il&&(Mh=Math.max(0,Mh-e),Il.material.opacity=(On&&Pt!=="bitti"&&!Wt?.14:0)+Math.min(.35,Mh*.3)),Pt==="inceleme"&&(ur-=e,ur<=0&&!Wt&&(Pt="savas",ur=Hr)),Pt==="savas"||Wt&&Pt!=="bitti")for(Rl+=Math.min(.5,e)*(Wt?Qa:1);Rl>=si&&Pt!=="bitti";){if(Rl-=si,Wt){for(;ja<kl.length&&kl[ja].tik<=Ye.tik;){let r=kl[ja++],a=Ye.birak(r.id,r.sv,r.x,r.z);a&&S_(a)}Pt==="inceleme"&&ja>0&&(Pt="savas")}if(Pt!=="savas"&&!Wt)break;for(let r of Ye.askerler){let a=hr.get(r.no);a&&(a.onceX=r.x,a.onceZ=r.z)}for(let r of Ye.adim())TT(r);ur=Hr-Ye.t;let s=Wt?ja>=kl.length:!Object.values(Ei).some(r=>r>0);if(Ye.bitti||s&&Ye.hepsiOlduMu()){A_();break}}let t=Math.min(1,Rl/si),n=0;for(let s of Ye.askerler){let r=hr.get(s.no);if(!r)continue;let a=r.onceX+(s.x-r.onceX)*t,o=r.onceZ+(s.z-r.onceZ)*t,l=!s.saldiriyor&&Math.hypot(s.x-r.onceX,s.z-r.onceZ)>1e-4;l&&n++;let c=Math.sin(i*12+s.no);r.grup.position.set(a-ue/2,r.ucar?1.5+Math.sin(i*3+s.no)*.1:l?Math.abs(c)*.09:0,o-ue/2);let h=s.yon-r.grup.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),r.grup.rotation.y+=h*Math.min(1,e*12),r.vur=Math.max(0,r.vur-e*3.2),s.can<r.can0-.5&&(r.ac\u0131=1),r.can0=s.can,r.ac\u0131=Math.max(0,r.ac\u0131-e*5);let d=Math.sin(r.vur*Math.PI);r.govde.position.set(Math.sin(r.grup.rotation.y)*0,0,0),r.govde.position.z=d*.22,r.govde.rotation.x=(l?.12:0)+d*.25-r.ac\u0131*.2;let f=l?1-Math.abs(c)*.06:1+r.ac\u0131*.12;r.govde.scale.set(.8*(2-f),.8*f,.8*(2-f)),r.kol&&(r.kol.rotation.x=r.vur>0?-2.1*d:s.saldiriyor?-.5-Math.sin(i*4+s.no)*.25:l?c*.6:r.kol.rotation.x*.9);for(let g of r.anim)g(i);r.bar.set(s.can/s.maxCan)}n&&Pt==="savas"&&Ct("adim"),cr=Math.max(0,cr-e*2.5);for(let s of Ds.values())if(!s.sb.yikildi){if(s.geri>0&&(s.geri=Math.max(0,s.geri-e*4),s.tarete&&s.tarete.scale.set(1+s.geri*.12,1-s.geri*.1,1+s.geri*.12),s.nkol&&(s.nkol.rotation.x=-2.2*Math.sin(s.geri*Math.PI))),s.bar.set(s.sb.can/s.sb.maxCan),s.tarete&&s.sb.hedef!==null){let r=Ye.askerler.find(a=>a.no===s.sb.hedef);if(r&&!r.olu){let o=Math.atan2(r.x-s.sb.cx,r.z-s.sb.cz)-s.tarete.rotation.y;o=Math.atan2(Math.sin(o),Math.cos(o)),s.tarete.rotation.y+=o*Math.min(1,e*8)}}else s.tarete&&Pt==="inceleme"&&(s.tarete.rotation.y=Math.sin(i*.35+s.sb.uid)*1.2);for(let r of s.anim)s.tarete||r(i)}for(let s=Cl.length-1;s>=0;s--){let r=Cl[s];r.yas+=e;let a=r.yas/r.omur;if(a>=1){qn.remove(r.obje),Cl.splice(s,1);continue}r.guncelle(a)}Eh()}var T_=new Hn(.1,8,6);function p_(i){let e=Ds.get(i);return e?new P(e.sb.cx-ue/2,e.bar.kap.position.y-.4,e.sb.cz-ue/2):null}function Si(i,e,t,n,s,r=0){n!==void 0&&s!==void 0&&i.position.set(n-ue/2,r,s-ue/2),qn.add(i);let a={obje:i,omur:e,yas:0,guncelle:o=>t(o,i)};Cl.push(a),t(0,i)}function Xp(i,e,t){let n=new Ae(new yi(e,t,24),new kt({color:i,transparent:!0,depthWrite:!1,side:bn}));return n.rotation.x=-Math.PI/2,n}var ST=new Hn(.2,7,5),ET=new $t(.08,.08,.08),eo=(i,e=1)=>new kt({color:i,transparent:!0,opacity:e,depthWrite:!1});function Xr(i,e,t,n=1,s=9276813,r=.8){let a=new Ae(ST,eo(s,.55)),o=(Math.random()-.5)*.3,l=(Math.random()-.5)*.3;Si(a,r,(c,u)=>{u.position.set(i+o*c,e+c*.8*n,t+l*c),u.scale.setScalar(n*(.6+c*1.8)),u.material.opacity=.55*(1-c)}),a.position.set(i,e,t)}function vh(i,e,t,n=1,s=16773808,r=.12){Si(new Ae(T_,eo(s)),r,(a,o)=>{o.position.set(i,e,t),o.scale.setScalar(n*3*(1-a*.6)),o.material.opacity=1-a})}function bh(i,e,t,n,s,r=1){for(let a=0;a<n;a++){let o=new Ae(ET,eo(s)),l=Math.random()*Math.PI*2,c=(1+Math.random()*2)*r,u=(.6+Math.random())*r;Si(o,.45+Math.random()*.3,(h,d)=>{d.position.set(i+Math.cos(l)*u*h,e+c*h-4*h*h,t+Math.sin(l)*u*h),d.rotation.set(h*9,h*7,0),d.material.opacity=1-h})}}function TT(i){switch(i.tur){case"atis":{let e,t="";if(i.kaynak<0){let c=hr.get(-i.kaynak);e=c?c.grup.position.clone().add(new P(0,c.ucar?0:.5,0)):null,c&&(c.vur=1,Ct(zp[c.id]??"sapan"))}else{let c=Ds.get(i.kaynak);if(e=p_(i.kaynak),t=c?.sb.id??"",c&&(c.geri=1,Ct(l_[t]??"ok"),c.tarete)){let u=new P;c.tarete.getWorldPosition(u),e=u.add(new P(0,t==="gozcu_kulesi"?.5:.25,0))}}if(!e)return;let n=new P(i.hx-ue/2,.35,i.hz-ue/2);(i.kaynak>0?Ye.askerler.find(c=>Math.abs(c.x-i.hx)<.01&&Math.abs(c.z-i.hz)<.01):void 0)?.ucar&&(n.y=1.6);let r=t==="agir_top"||t==="dev_mancinik"||t==="havan",a=new Ae(T_,_t(new we(i.renk).getHex(),{isik:i.renk==="#222"||i.renk==="#333"?0:1.2}));a.scale.setScalar(t==="dev_mancinik"?3:i.yay?2:t==="agir_top"?1.9:t==="hava_savar"?.9:1.1);let o=i.yay?3+e.distanceTo(n)*.25:0,l=0;if(Si(a,i.sure,c=>{a.position.lerpVectors(e,n,c),a.position.y+=Math.sin(c*Math.PI)*o,c-l>.08&&(r||i.yay)&&(l=c,Xr(a.position.x+ue/2,a.position.y,a.position.z+ue/2,r?.6:.4,11579568,.45)),c>.98&&!a.userData.bitti&&(a.userData.bitti=!0,vh(n.x+ue/2,n.y,n.z+ue/2,r?1.4:.7,16765056),r&&bh(n.x+ue/2,n.y,n.z+ue/2,6,16756800))}),i.kaynak>0&&(vh(e.x+ue/2,e.y,e.z+ue/2,r?1.8:.9,16773808,r?.16:.1),r)){for(let c=0;c<3;c++)Xr(e.x+ue/2,e.y,e.z+ue/2,.9);cr=Math.max(cr,t==="havan"?.25:.35)}break}case"patlama":{let e=new we(i.renk).getHex(),t=Math.max(.5,i.r);Ct("patlama"),cr=Math.max(cr,.4+t*.15),Si(Xp(e,.05,1),.5,(n,s)=>{s.scale.setScalar(t*(.3+n*1.2)),s.material.opacity=.9*(1-n)},i.x,i.z,.06),Si(new Ae(new Hn(.5,12,10),eo(16773296)),.18,(n,s)=>{s.scale.setScalar(t*(.6+n*.8)),s.material.opacity=1-n},i.x,i.z,.4),Si(new Ae(new Hn(.5,12,10),eo(e)),.45,(n,s)=>{s.scale.setScalar(t*(.5+n)),s.material.opacity=.8*(1-n)},i.x,i.z,.35);for(let n=0;n<5;n++)Xr(i.x+(Math.random()-.5)*t,.3,i.z+(Math.random()-.5)*t,1.2,5920080,1.1);bh(i.x,.3,i.z,10,16752688,1.3);break}case"zincir":{Ct("simsek");let e=i.noktalar.map(([t,n],s)=>new P(t-ue/2,s===0?2.6:.5,n-ue/2));for(let t=0;t<3;t++){let n=[];for(let r=0;r<e.length-1;r++)for(let a=0;a<=6;a++){let o=e[r].clone().lerp(e[r+1],a/6);a%6&&o.add(new P((Math.random()-.5)*.45,(Math.random()-.5)*.45,(Math.random()-.5)*.45)),n.push(o)}let s=new Ms(new bt().setFromPoints(n),new bs({color:t?10482687:16777215,transparent:!0}));Si(s,.25,(r,a)=>{a.material.opacity=(1-r)*(Math.random()>.3?1:.2)})}for(let t of e)vh(t.x+ue/2,t.y,t.z+ue/2,1.2,12581119,.2),bh(t.x+ue/2,t.y,t.z+ue/2,4,10482687,.6);break}case"alev":{let e=p_(i.kaynak);if(!e)return;Ct("alev");let t=Ds.get(i.kaynak);t&&(t.geri=.6);let n=new P(i.hx-ue/2,.3,i.hz-ue/2);for(let s=0;s<6;s++){let r=new Ae(new Hn(.22,8,6),eo(16756778,.9)),a=new P((Math.random()-.5)*.6,0,(Math.random()-.5)*.6),o=s*.04;Si(r,.42+o,l=>{let c=Math.max(0,(l*(.42+o)-o)/.42);r.visible=c>0,r.position.lerpVectors(e,n.clone().add(a),c),r.position.y+=Math.sin(c*Math.PI)*.3,r.scale.setScalar(.5+c*2.4),r.material.opacity=.9*(1-c),r.material.color.setHex(c<.3?16773248:c<.6?16752672:16726544)})}Xr(i.hx,.5,i.hz,.8,3814704,.9);break}case"vurus":{let e=Ds.get(i.uid);if(!e)return;let t=Ye.askerler.find(r=>r.no===i.no);if(!t)return;let n=hr.get(i.no);n&&(n.vur=1),Ct(e.sb.tur==="duvar"?"duvar":zp[t.id]??"vurus");let s=new P((t.x*2+e.sb.cx)/3,.45,(t.z*2+e.sb.cz)/3);vh(s.x,.5,s.z,.8),bh(s.x,.5,s.z,3,e.sb.tur==="duvar"?11575424:16769152,.5),e.grup.position.y=.05,e.grup.rotation.z=(Math.random()-.5)*.04,setTimeout(()=>{e.grup.position.y=0,e.grup.rotation.z=0},70);break}case"yikildi":{let e=Ds.get(i.uid);if(!e)return;let t=Be[e.sb.id],n=e.sb.tur==="duvar";qr&&t.tur==="savunma"&&Yp(),Ct(n?"duvar":"yikim"),n||(cr=Math.max(cr,.3+t.boyut*.08)),e.grup.clear(),e.grup.add(Ty(n?.9:t.boyut));let s=n?2:6+t.boyut*2;for(let r=0;r<s;r++)Xr(e.sb.cx+(Math.random()-.5)*t.boyut,.3,e.sb.cz+(Math.random()-.5)*t.boyut,n?.6:1+t.boyut*.2,10129280,1.2);for(let r=0;r<(n?3:10);r++){let a=new Ae(new $t(.15,.15,.15),new Pi({color:[9071172,9276036,6971221][r%3]})),o=Math.random()*Math.PI*2,l=1.5+Math.random()*2,c=.5+Math.random()*t.boyut*.5;Si(a,.9,(u,h)=>{h.position.set(e.sb.cx-ue/2+Math.cos(o)*c*u,Math.max(.05,.5+l*u-5*u*u),e.sb.cz-ue/2+Math.sin(o)*c*u),h.rotation.set(u*10,u*6,0)})}break}case"olum":{let e=hr.get(i.no);if(!e)return;ri.remove(e.grup),hr.delete(i.no),Ct("olum");let t=e.grup.position;if(Xr(t.x+ue/2,t.y+.3,t.z+ue/2,.8,15658734,.6),!e.ucar){let n=new De,s=new Ae(new $t(.22,.28,.07),_t(10132122));s.position.y=.14,n.add(s);let r=new Ae(new $t(.12,.03,.08),_t(6974058));r.position.y=.2,n.add(r),n.position.set(t.x,0,t.z),n.rotation.y=Math.random()-.5,ri.add(n)}break}case"tuzak":{let e=Ds.get(i.uid);if(!e)return;Ct(e.sb.id==="yay_tuzagi"?"yay":e.sb.id==="elektrik_agi"?"simsek":"patlama"),e.grup.visible=!0,setTimeout(()=>{e.grup.visible=!1},700);break}case"sifa":{Ct("sifa"),Si(Xp(8388512,2.2,2.5),.6,(e,t)=>{t.scale.setScalar(.4+e*.6),t.material.opacity=.6*(1-e)},i.x,i.z,.05);for(let e=0;e<4;e++)Xr(i.x+(Math.random()-.5)*2,.2,i.z+(Math.random()-.5)*2,.4,8388512,.8);break}}}function A_(){if(!Ye||Pt==="bitti")return;if(Pt="bitti",Ye.bitti=!0,Wt){Eh(),setTimeout(()=>{Wt&&no&&m_(null)},800);return}dispatchEvent(new CustomEvent("ada-savas",{detail:{yildiz:Ye.yildiz}}));let i=pt.D(),e=__,t=Ye.yagma,n={altin:0,elektrik:0,petrol:0};for(let l of["altin","elektrik","petrol"]){let c=Math.max(0,Wr(i,l)-i.kaynak[l]);n[l]=Math.min(t[l],c),i.kaynak[l]+=n[l]}for(let[l,c]of Object.entries(to))i.ordu[l]=Math.max(0,(i.ordu[l]??0)-c);let s=Yu(i.kupa,e.kupa,Ye.yildiz),r=i.kupa;i.kupa=Math.max(0,i.kupa+s.saldiran);let a=i.kupa-r;i.savaslar++,i.yildizToplam=(i.yildizToplam??0)+Ye.yildiz,i.yagmaToplam=(i.yagmaToplam??0)+n.altin+n.elektrik+n.petrol*10,pt.kaydet(),pt.arayuzGuncelle();let o={ad:e.ad,ev:e.ev,yapilar:e.yapilar,kaynak:e.kaynak,birakmalar:Ye.birakmalar,yildiz:Ye.yildiz,yuzde:Ye.yuzde,yagma:n,zaman:Date.now(),kupa:a};try{localStorage.setItem(y_,JSON.stringify([o,...Th()].slice(0,5)))}catch{}setTimeout(()=>m_({...o,tam:t}),700)}function m_(i){let e=Ye;ct("s-sonuc").hidden=!1,Ct(e.yildiz>0?"zafer":"yenilgi"),ct("s-sonuc-baslik").textContent=Wt?"Tekrar bitti":e.yildiz>0?"Zafer!":"Yenilgi",ct("s-sonuc-yildiz").innerHTML=[0,1,2].map(n=>`<i class="${n<e.yildiz?"dolu":""}" style="animation-delay:${.25*n}s">\u2605</i>`).join("");let t=i?i.yagma:e.yagma;ct("s-sonuc-bilgi").innerHTML=`Y\u0131k\u0131m <b>%${e.yuzde}</b>${e.evYikildi?" \xB7 Ev y\u0131k\u0131ld\u0131!":""}<br>Ya\u011Fma: ${["altin","elektrik","petrol"].map(n=>`<span class="m-${n}">${pt.sayiF(t[n])}</span>`).join(" ")}`+(i&&["altin","elektrik","petrol"].some(n=>i.tam[n]>i.yagma[n])?"<br><small>Depolar\u0131n dolu oldu\u011Fu i\xE7in bir k\u0131sm\u0131 al\u0131namad\u0131</small>":"")+(i?`<br>Kupa: <b>${i.kupa>=0?"+":""}${i.kupa}</b> \u{1F3C6} (toplam ${pt.D().kupa})`:"")+(i?`<br><small>Kullan\u0131lan askerler: ${Object.entries(to).map(([n,s])=>`${ht[n].ad} \xD7${s}`).join(", ")||"\u2014"}</small>`:""),ct("s-sonuc-izle").hidden=Wt}function g_(){no=!1,Wt=!1,Pt="bitti",ri&&pt.sahne.remove(ri),qn&&pt.sahne.remove(qn),ri=qn=null,Ye=null,ct("saldiri").hidden=!0,ct("s-sonuc").hidden=!0,document.body.classList.remove("savasta"),pt.evGrup.visible=!0,pt.evDon(),Ja("koy")}function Th(){try{return JSON.parse(localStorage.getItem(y_)||"[]")}catch{return[]}}function Kp(i){ct("s-sonuc").hidden=!0,no=!0,Wt=!0,kl=i.birakmalar,ja=0,Qa=1,ct("s-hiz").textContent="1\xD7",ct("saldiri").hidden=!1,document.body.classList.add("savasta"),$p({tohum:0,ad:`${i.ad} (tekrar)`,ev:i.ev,kupa:0,yapilar:i.yapilar,kaynak:i.kaynak}),Pt="savas",ur=Hr,Eh()}var Us,Ti=i=>document.getElementById(i);function io(i,e){let t=Ti(i);t.dataset.h!==e&&(t.dataset.h=e,t.innerHTML=e)}var Zp=(i,e)=>Math.max(0,Math.ceil((i-e)/1e3)),so="egit";function w_(i){Us=i,Ti("ordu-kapat").addEventListener("click",()=>{Ti("ordu").hidden=!0}),Ti("ordu").addEventListener("click",e=>{let t=e.target.closest("button");if(!t||t.disabled)return;let n=Us.D(),s=Date.now(),r=null,a="";if(t.dataset.s){so=t.dataset.s,Ll();return}if(t.id==="kuyruk-bitir")r=Qy(n,s,ts(Cp(n,s)));else if(t.id==="arge-bitir")r=n.arastirma?e_(n,s,ts(Math.max(1,Zp(n.arastirma.bitis,s)))):null;else if(t.dataset.iptal)if(Jy(n,t.dataset.iptal,s))a=`${ht[t.dataset.iptal].ad} iptal edildi, kaynak iade`;else return;else if(t.dataset.egit)r=Zy(n,t.dataset.egit,s);else if(t.dataset.arge)r=t_(n,t.dataset.arge,s),r||(a=`\u{1F52C} ${ht[t.dataset.arge].ad} geli\u015Ftirmesi ba\u015Flad\u0131`);else return;r?Us.bildir(r):(Us.kaydet(),Us.arayuzGuncelle(),a&&Us.bildir(a)),Ll()})}function Jp(i="egit"){so=i,Ti("ordu").hidden=!1,Ll()}var R_=()=>!Ti("ordu").hidden;function Ll(){let i=Us.D(),e=Date.now();for(let s of document.querySelectorAll("#ordu-sekme button"))s.classList.toggle("aktif",s.dataset.s===so);if(Ti("ordu-egit-bolum").hidden=so!=="egit",Ti("ordu-arge-bolum").hidden=so!=="arge",so==="arge"){AT(i,e);return}let t=ch(i),n=hh(i);if(io("ordu-durum",t?`Ordu: <b>${hh(i,!1)}</b> haz\u0131r \xB7 kuyrukla <b>${n}/${t}</b>`:"<b>\xD6nce bir Ordu Kamp\u0131 kur</b> (\u0130n\u015Fa Et \u2192 Ordu) \u2014 askerler kampta bekler."),io("ordu-hazir",Object.entries(i.ordu).filter(([,s])=>s>0).map(([s,r])=>`<span class="o-cip"><img src="ikon/asker_${s}.webp" alt="">\xD7${r}</span>`).join("")||"<small>Haz\u0131r asker yok</small>"),io("ordu-kuyruk",i.kuyruk.length?i.kuyruk.map((s,r)=>`<button class="o-cip q" data-iptal="${s.id}"><img src="ikon/asker_${s.id}.webp" alt="">${r===0?'<em class="q-sure"></em>':""}<i>\u2715</i></button>`).join("")+' <button class="ana o-bitir" id="kuyruk-bitir">Hemen bitir <span class="ikon i-kristal"></span><b class="q-ucret"></b></button>':"<small>E\u011Fitim kuyru\u011Fu bo\u015F</small>"),i.kuyruk.length){let s=Ti("ordu-kuyruk").querySelector(".q-sure");s&&(s.textContent=Cn(Zp(i.kuyruk[0].bitis,e)));let r=Ti("ordu-kuyruk").querySelector(".q-ucret");r&&(r.textContent=String(ts(Cp(i,e))))}io("ordu-liste",Yn.map(s=>{let r=Al(i,s),a=dh(i,s.id);return`<button class="o-kart ${r?"kilitli":""}" data-egit="${s.id}" data-id="${s.id}" ${r?"disabled":""}>
      <img src="ikon/asker_${s.id}.webp" alt=""><b>${s.ad}</b>
      <span class="o-alt">${r?"\u{1F512} "+r:`${Us.malYazi(a)} \xB7 ${Cn(s.egitimSure)}`}</span>
      <span class="o-yer">\u{1F464}${s.kapasite}</span></button>`}).join(""))}function AT(i,e){let t=i.arastirma;if(io("arge-durum",Lp(i)?t?`\u{1F52C} <b>${ht[t.id].ad}</b> \u2192 seviye ${t.hedef} \xB7 kalan <b class="a-sure"></b> <button class="ana o-bitir" id="arge-bitir">Hemen bitir <span class="ikon i-kristal"></span><b class="a-ucret"></b></button>`:"Ar-Ge bo\u015Fta \u2014 geli\u015Ftirmek i\xE7in bir asker se\xE7. Seviye askerin can\u0131n\u0131 ve hasar\u0131n\u0131 art\u0131r\u0131r.":"<b>Ar-Ge Merkezi yok</b> \u2014 Ev 3'te a\xE7\u0131l\u0131r (\u0130n\u015Fa Et \u2192 Ordu)."),t){let n=Zp(t.bitis,e),s=Ti("arge-durum").querySelector(".a-sure");s&&(s.textContent=Cn(n));let r=Ti("arge-durum").querySelector(".a-ucret");r&&(r.textContent=String(ts(Math.max(1,n))))}io("arge-liste",Yn.map(n=>{let s=Tl(i,n.id),r=Ip(i,n.id),a=Al(i,n),o=Pp(i,n.id),l=ul(n,s),c=ul(n,s+1),u=a?"\u{1F512} "+a:s>=r?s>=15?"En y\xFCksek":"Ev'i y\xFCkselt":`${Us.malYazi(hl(n,s+1))} \xB7 ${Cn(Vu(n,s+1))}<br><small>\u2764${l.can}\u2192${c.can} \u2694${l.hasar}\u2192${c.hasar}</small>`;return`<button class="o-kart ${o?"kilitli":""}" data-arge="${n.id}" data-id="${n.id}" ${o?"disabled":""}>
      <img src="ikon/asker_${n.id}.webp" alt=""><b>${n.ad}</b><span class="o-yer">Sv ${s}/${r||"-"}</span>
      <span class="o-alt">${u}</span></button>`}).join(""))}var jp="https://zcyxeijusplncvgayhus.supabase.co",Qp="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpjeXhlaWp1c3BsbmN2Z2F5aHVzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MzI5MzIsImV4cCI6MjExMjUwODkzMn0.LVRNX0LircuqsYm7Ey9hK9ml-fgxd2l9onRba4yRf8Q";var Je=i=>document.getElementById(i),P_="ada-oturum",rn=i=>i.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Pl=4e4,wT=["\u{1F6E1}\uFE0F","\u2694\uFE0F","\u{1F985}","\u{1F43A}","\u{1F525}","\u26A1","\u{1F30A}","\u{1F451}"],RT=["#d8452e","#e8932e","#e8c52e","#47b04a","#2ea8d8","#3a5ad8","#8a3ad8","#2a2a2a"],N_={baskan:"Belediye Ba\u015Fkan\u0131",yardimci:"Ba\u015Fkan Yard\u0131mc\u0131s\u0131",kidemli:"K\u0131demli",sakin:"Sakin"},tm={acik:"Herkes kat\u0131labilir",davet:"Davetle (istek)",kapali:"Kapal\u0131"},Rh=(i,e=34)=>`<span class="amblem" style="width:${e}px;height:${e}px;font-size:${e*.55}px;background:${RT[i%8]}">${wT[Math.floor(i/8)%8]}</span>`;function kT(){try{let i=JSON.parse(localStorage.getItem(P_)||"null");return i?.access_token?i:i?.currentSession??null}catch{return null}}var Ah=null;async function CT(){let i=kT();return i?(i.expires_at??0)*1e3>Date.now()+6e4?i:(Ah||(Ah=(async()=>{try{let e=await fetch(`${jp}/auth/v1/token?grant_type=refresh_token`,{method:"POST",headers:{apikey:Qp,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:i.refresh_token})});if(!e.ok)return null;let t=await e.json();return t.expires_at=t.expires_at??Math.floor(Date.now()/1e3)+(t.expires_in??3600),localStorage.setItem(P_,JSON.stringify(t)),t}catch{return null}finally{setTimeout(()=>{Ah=null},0)}})()),Ah):null}async function ai(i,e={}){let t=await CT();if(!t)throw new Error("giris");let n=await fetch(`${jp}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:Qp,Authorization:`Bearer ${t.access_token}`,"Content-Type":"application/json"},body:JSON.stringify(e)});if(!n.ok){let r=await n.text();throw new Error(r.includes("dogrulanmamis")?"dogrulanmamis":r.includes("yetkisiz")?"yetkisiz":"baglanti")}let s=await n.text();return s?JSON.parse(s):null}var ft=null,Os="bld",ro=!1,dr={},k_={},nm=JSON.parse(localStorage.getItem("ada_sohbet_okunan")||"{}"),jt,fr=()=>Os==="genel"?"oyun_genel":ft?.belediye?`bld_${ft.belediye.id}`:"";function C_(i){let e=(Date.now()-new Date(i).getTime())/1e3;return e<60?"\u015Fimdi":e<3600?`${Math.floor(e/60)} dk`:e<86400?`${Math.floor(e/3600)} sa`:`${Math.floor(e/86400)} g`}async function zs(){try{ft=await ai("belediyem")}catch(i){ft={giris:!1,belediye:null},i.message==="dogrulanmamis"&&(ft.dogrulanmamis=!0)}ft?.giris&&ai("oyun_profil_yaz",{p_kupa:jt.kupa(),p_ev:jt.ev()}).catch(()=>{})}async function Zr(i){if(!i)return[];let e=await ai("mesajlar_getir",{p_grup:i,p_son:k_[i]??0});return e?.length&&((dr[i]??(dr[i]=[])).push(...e),dr[i].length>150&&dr[i].splice(0,dr[i].length-150),k_[i]=e[e.length-1].id),e??[]}function Ai(){let i=Je("sh-govde");if(Je("sh-sekme-bld").classList.toggle("secili",Os==="bld"),Je("sh-sekme-genel").classList.toggle("secili",Os==="genel"),Je("sh-yaz").hidden=!0,!ft){i.innerHTML='<div class="sh-bos">Y\xFCkleniyor\u2026</div>';return}if(!ft.giris){i.innerHTML=`<div class="sh-bos">${ft.dogrulanmamis?"Hesab\u0131n hen\xFCz do\u011Frulanmam\u0131\u015F.":"Sohbet ve belediye i\xE7in Ada hesab\u0131nla giri\u015F yap."}<br><br>
      <a class="ana sh-link" href="../">\u{1F511} Ada hesab\u0131yla giri\u015F</a><br><small>Giri\u015F yapt\u0131ktan sonra bu sayfaya d\xF6n.</small></div>`;return}if(Os==="bld"&&!ft.belediye){im(i);return}let e=fr(),t=dr[e]??[],n=Os==="bld"&&ft.belediye?`<button class="sh-bld-bas" id="sh-bld-bilgi">${Rh(ft.belediye.amblem,30)}<span><b>${rn(ft.belediye.ad)}</b><small>Seviye ${ft.belediye.seviye} \xB7 ${ft.belediye.uyeler.length}/50 sakin${ft.belediye.istekler.length?` \xB7 <i class="sh-istek">${ft.belediye.istekler.length} istek</i>`:""}</small></span><em>\u2139\uFE0F</em></button>`:'<div class="sh-genel-bas">\u{1F30D} Genel sohbet \u2014 b\xFCt\xFCn oyuncular</div>';i.innerHTML=n+`<div id="sh-liste">${t.length?t.map(IT).join(""):'<div class="sh-bos">Hen\xFCz mesaj yok. \u0130lk sen yaz!</div>'}</div>`,Je("sh-yaz").hidden=!1;let s=Je("sh-liste");s.scrollTop=s.scrollHeight,e&&t.length&&(nm[e]=t[t.length-1].id,localStorage.setItem("ada_sohbet_okunan",JSON.stringify(nm)),D_()),document.getElementById("sh-bld-bilgi")?.addEventListener("click",wh)}function IT(i){if(i.rol==="sistem")return`<div class="sh-sistem">${rn(i.metin)} <small>${C_(i.zaman)}</small></div>`;let e=ft?.belediye?.uyeler.find(n=>n.ig===i.ig),t=Os==="bld"&&e?`<i class="sh-rol r-${e.rol}">${N_[e.rol]}</i>`:i.rol==="sahip"?'<i class="sh-rol r-baskan">Kurucu</i>':i.rol==="yonetici"?'<i class="sh-rol r-yardimci">Y\xF6netici</i>':"";return`<div class="sh-msj${i.ig===ft?.ig?" ben":""}"><div class="sh-ust"><b>${rn(i.ig)}</b>${t}<small>${C_(i.zaman)}</small></div><div class="sh-metin">${rn(i.metin)}</div></div>`}async function im(i,e=""){i.innerHTML=`<div class="sh-bul"><p>Bir belediyeye kat\u0131l: birlikte sava\u015F, sohbet et, birlikte b\xFCy\xFC.</p>
    <div class="sh-ara"><input id="sh-ara-q" placeholder="Belediye ara\u2026" maxlength="20" value="${rn(e)}"><button id="sh-ara-b">\u{1F50D}</button></div>
    <div id="sh-bld-liste"><div class="sh-bos">Aran\u0131yor\u2026</div></div>
    <button class="ana" id="sh-kur-ac">\u{1F3DB}\uFE0F Belediye kur (${Pl.toLocaleString("tr-TR")} alt\u0131n)</button></div>`,Je("sh-ara-b").onclick=()=>im(i,Je("sh-ara-q").value.trim()),Je("sh-ara-q").onkeydown=t=>{t.key==="Enter"&&Je("sh-ara-b").click()},Je("sh-kur-ac").onclick=()=>LT(i);try{let t=await ai("belediye_ara",{p_q:e}),n=document.getElementById("sh-bld-liste");if(!n)return;n.innerHTML=t.length?t.map(s=>`<div class="sh-bld">${Rh(s.amblem)}<div><b>${rn(s.ad)}</b><small>Sv ${s.seviye} \xB7 ${s.uye}/50 \xB7 \u{1F3C6} ${s.kupa} \xB7 ${tm[s.tur]}${s.min_kupa?` \xB7 en az \u{1F3C6}${s.min_kupa}`:""}</small>${s.aciklama?`<small class="ack">${rn(s.aciklama)}</small>`:""}</div>
      <button data-katil="${s.id}" data-tur="${s.tur}" ${s.tur==="kapali"||s.uye>=50?"disabled":""}>${s.tur==="davet"?"\u0130stek":"Kat\u0131l"}</button></div>`).join(""):'<div class="sh-bos">Belediye bulunamad\u0131. \u0130lkini sen kur!</div>',n.querySelectorAll("[data-katil]").forEach(s=>s.onclick=async()=>{s.disabled=!0;let r=s.dataset.tur==="davet"?"Kat\u0131lmak istiyorum!":"",a=await ai("belediye_katil",{p_id:Number(s.dataset.katil),p_mesaj:r}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(!a.ok){jt.bildir(a.neden),s.disabled=!1;return}if(a.istek){jt.bildir("\u0130ste\u011Fin g\xF6nderildi \u2709\uFE0F"),s.textContent="G\xF6nderildi";return}Ct("zafer"),jt.bildir("Belediyeye kat\u0131ld\u0131n! \u{1F389}"),await zs(),await Zr(fr()),Ai()})}catch{let t=document.getElementById("sh-bld-liste");t&&(t.innerHTML='<div class="sh-bos">Ba\u011Flant\u0131 sorunu</div>')}}function LT(i){let e=Math.floor(Math.random()*64);i.innerHTML=`<div class="sh-kur"><h4>\u{1F3DB}\uFE0F Belediye kur</h4>
    <label>Ad<input id="kur-ad" maxlength="20" placeholder="3\u201320 karakter"></label>
    <label>A\xE7\u0131klama<textarea id="kur-ack" maxlength="160" rows="2" placeholder="Belediyeni anlat"></textarea></label>
    <div class="kur-amb"><span id="kur-amb-g"></span><button id="kur-sekil">\u015Eekil \u21BB</button><button id="kur-renk">Renk \u21BB</button></div>
    <label>Kat\u0131l\u0131m<select id="kur-tur"><option value="acik">Herkes kat\u0131labilir</option><option value="davet">Davetle (istek)</option><option value="kapali">Kapal\u0131</option></select></label>
    <label>En az kupa<input id="kur-kupa" type="number" min="0" max="6000" step="100" value="0"></label>
    <div class="kur-alt"><button id="kur-geri">\u25C0 Geri</button><button class="ana" id="kur-tamam">Kur \u2014 ${Pl.toLocaleString("tr-TR")} alt\u0131n</button></div></div>`;let t=()=>{Je("kur-amb-g").innerHTML=Rh(e,44)};t(),Je("kur-sekil").onclick=()=>{e=(Math.floor(e/8)+1)%8*8+e%8,t()},Je("kur-renk").onclick=()=>{e=Math.floor(e/8)*8+(e%8+1)%8,t()},Je("kur-geri").onclick=()=>im(i),Je("kur-tamam").onclick=async()=>{let n=Je("kur-ad").value.trim();if(n.length<3){jt.bildir("Ad en az 3 karakter olmal\u0131");return}if(!jt.altinHarca(Pl)){jt.bildir(`Yeterli alt\u0131n yok (${Pl.toLocaleString("tr-TR")} gerekli)`);return}let s=await ai("belediye_kur",{p_ad:n,p_aciklama:Je("kur-ack").value,p_amblem:e,p_tur:Je("kur-tur").value,p_min_kupa:Number(Je("kur-kupa").value)||0}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(!s.ok){jt.altinHarca(-Pl),jt.bildir(s.neden);return}Ct("zafer"),jt.bildir("Belediyen kuruldu! \u{1F3DB}\uFE0F"),await zs(),await Zr(fr()),Ai()}}function wh(){let i=ft?.belediye;if(!i)return;let e=ft.rol,t=o=>({baskan:4,yardimci:3,kidemli:2,sakin:1})[o]??1,n=Je("bld-bilgi");n.hidden=!1;let s=i.uyeler.map((o,l)=>{let u=o.ig!==ft.ig&&t(e)>=2&&t(o.rol)<t(e)?`<div class="u-islem">${t(o.rol)+1<t(e)?`<button data-is="terfi" data-ig="${rn(o.ig)}">\u2B06\uFE0F Terfi</button>`:""}${o.rol!=="sakin"?`<button data-is="indir" data-ig="${rn(o.ig)}">\u2B07\uFE0F \u0130ndir</button>`:""}<button data-is="cikar" data-ig="${rn(o.ig)}">\u26D4 \xC7\u0131kar</button>${e==="baskan"?`<button data-is="devret" data-ig="${rn(o.ig)}">\u{1F451} Ba\u015Fkanl\u0131\u011F\u0131 ver</button>`:""}</div>`:"";return`<div class="u-satir${o.ig===ft.ig?" ben":""}"><span class="u-no">${l+1}</span><span class="u-ev">\u{1F3E0}${o.ev}</span><div class="u-ad"><b>${rn(o.ig)}</b><small class="r-${o.rol}">${N_[o.rol]}</small></div><span class="u-kupa">\u{1F3C6} ${o.kupa}</span>${u}</div>`}).join(""),r=i.istekler.length?`<h4>\u2709\uFE0F Kat\u0131lma istekleri</h4>${i.istekler.map(o=>`<div class="u-satir"><div class="u-ad"><b>${rn(o.ig)}</b><small>${rn(o.mesaj)}</small></div><span class="u-kupa">\u{1F3C6} ${o.kupa}</span><div class="u-islem"><button data-kabul="${rn(o.ig)}">\u2705 Kabul</button><button data-red="${rn(o.ig)}">\u2716 Red</button></div></div>`).join("")}`:"",a=t(e)>=3?`<details class="bld-ayar"><summary>\u2699\uFE0F Belediye ayarlar\u0131</summary>
    <label>A\xE7\u0131klama<textarea id="ba-ack" maxlength="160" rows="2">${rn(i.aciklama)}</textarea></label>
    <label>Kat\u0131l\u0131m<select id="ba-tur">${Object.entries(tm).map(([o,l])=>`<option value="${o}" ${o===i.tur?"selected":""}>${l}</option>`).join("")}</select></label>
    <label>En az kupa<input id="ba-kupa" type="number" min="0" max="6000" step="100" value="${i.min_kupa}"></label><button class="ana" id="ba-kaydet">Kaydet</button></details>`:"";n.innerHTML=`<div class="bld-kart"><button class="kapat" id="bld-kapat">\u2715</button>
    <div class="bld-ust">${Rh(i.amblem,56)}<div><h3>${rn(i.ad)}</h3><small>Seviye ${i.seviye} \xB7 ${i.uyeler.length}/50 sakin \xB7 ${tm[i.tur]}${i.min_kupa?` \xB7 en az \u{1F3C6}${i.min_kupa}`:""}</small>
    <div class="bld-xp"><i style="width:${Math.min(100,(i.xp-100*(i.seviye-1)**2)/(100*i.seviye**2-100*(i.seviye-1)**2)*100)}%"></i></div><small>Sava\u015F kazand\u0131k\xE7a belediye XP'si artar.</small></div></div>
    ${i.aciklama?`<p class="bld-ack">${rn(i.aciklama)}</p>`:""}${r}<h4>\u{1F465} Sakinler</h4><div class="u-liste">${s}</div>${a}
    <button class="tehlike" id="bld-ayril">\u{1F6AA} Belediyeden ayr\u0131l</button></div>`,Je("bld-kapat").onclick=()=>{n.hidden=!0},n.querySelectorAll("[data-is]").forEach(o=>o.onclick=async()=>{let l=await ai("belediye_uye_islem",{p_ig:o.dataset.ig,p_islem:o.dataset.is}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));l.ok||jt.bildir(l.neden),await zs(),wh()}),n.querySelectorAll("[data-kabul],[data-red]").forEach(o=>o.onclick=async()=>{let l=await ai("belediye_istek_yanit",{p_ig:o.dataset.kabul??o.dataset.red,p_kabul:!!o.dataset.kabul}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));l.ok||jt.bildir(l.neden),await zs(),wh()}),document.getElementById("ba-kaydet")?.addEventListener("click",async()=>{let o=await ai("belediye_ayar",{p_aciklama:Je("ba-ack").value,p_amblem:i.amblem,p_tur:Je("ba-tur").value,p_min_kupa:Number(Je("ba-kupa").value)||0}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));jt.bildir(o.ok?"Kaydedildi \u2713":o.neden),await zs(),wh()}),Je("bld-ayril").onclick=async()=>{let o=Je("bld-ayril");if(!o.dataset.emin){o.dataset.emin="1",o.textContent="Emin misin? Tekrar dokun";return}let l=await ai("belediye_ayril").catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(!l.ok){jt.bildir(l.neden);return}n.hidden=!0,jt.bildir("Belediyeden ayr\u0131ld\u0131n"),await zs(),Ai()}}function D_(){let i=0;for(let t of["oyun_genel",ft?.belediye?`bld_${ft.belediye.id}`:""])t&&(i+=(dr[t]??[]).filter(n=>n.id>(nm[t]??0)&&n.ig!==ft?.ig).length);let e=Je("sohbet-sayi");e.hidden=i===0,e.textContent=i>99?"99+":String(i)}var em=0;async function I_(){if(em++,!(!ro&&em%6)&&document.visibilityState==="visible")try{if((!ft||em%30===0)&&await zs(),!ft?.giris){ro&&Ai();return}let i=["oyun_genel",...ft.belediye?[`bld_${ft.belediye.id}`]:[]],e=!1;for(let t of i){let n=await Zr(t);n.length&&(e=!0,ro&&t===fr()&&n.some(s=>s.rol==="sistem")&&await zs())}e&&(ro?Ai():Ct("tik"),D_())}catch{}}async function L_(){let i=fr(),e=Je("sh-girdi"),t=e.value.trim();if(!t||!i)return;e.value="",Je("sh-gonder").setAttribute("disabled","");let n=await ai("mesaj_yaz",{p_grup:i,p_metin:t}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(Je("sh-gonder").removeAttribute("disabled"),!n?.ok){jt.bildir(n?.neden??"G\xF6nderilemedi"),e.value=t;return}Ct("tik"),await Zr(i),Ai()}function sm(i){i&&(Os=i),ro=!0,Je("sohbet").classList.add("acik"),Je("sohbet-ac").classList.add("gizli"),Ai(),zs().then(async()=>{ft?.giris&&await Zr(fr()).catch(()=>{}),Ai()})}function PT(){ro=!1,Je("sohbet").classList.remove("acik"),Je("sohbet-ac").classList.remove("gizli")}function U_(i){jt=i,Je("sohbet-ac").addEventListener("click",()=>sm()),Je("sh-kapat").addEventListener("click",PT),Je("sh-sekme-bld").addEventListener("click",()=>{Os="bld",Ai(),Zr(fr()).then(Ai).catch(()=>{})}),Je("sh-sekme-genel").addEventListener("click",()=>{Os="genel",Ai(),Zr(fr()).then(Ai).catch(()=>{})}),Je("sh-gonder").addEventListener("click",L_),Je("sh-girdi").addEventListener("keydown",e=>{e.key==="Enter"&&L_()}),setInterval(I_,4e3),setTimeout(I_,1500),addEventListener("ada-savas",e=>{let t=e.detail?.yildiz??0;ft?.belediye&&t>0&&ai("belediye_xp",{p_yildiz:t}).catch(()=>{}),ft?.giris&&ai("oyun_profil_yaz",{p_kupa:jt.kupa(),p_ev:jt.ev()}).catch(()=>{})})}var qe=44,V_="ada_strateji_v1",NT=5,DT=62;function W_(){let i=Date.now(),e={surum:4,ev:1,sonUid:8,kaynak:{...$g},yapilar:[{uid:1,id:"ev",x:20,z:20,sv:1},{uid:2,id:"altin_madeni",x:14,z:21,sv:1,uretimSon:i},{uid:3,id:"ruzgar_turbini",x:27,z:21,sv:1,uretimSon:i},{uid:4,id:"palmiye",x:19,z:26,sv:1},{uid:5,id:"ordu_kampi",x:24,z:27,sv:1},{uid:6,id:"elektro_fabrika",x:14,z:27,sv:1},{uid:7,id:"gozcu_kulesi",x:20,z:14,sv:1},{uid:8,id:"altin_deposu",x:25,z:15,sv:1}],ordu:{muhafiz:8,sapanci:6},kuyruk:[],askerSv:{},kupa:0,savaslar:0,kristal:Bu,engelSon:i};for(let t=0;t<28;t++)xl(e,7919*(t+1)+i%1e5);return e}var X_=!1;function UT(){try{let i=JSON.parse(localStorage.getItem(V_)||"null"),e=Sp(i,Date.now());if(e)return e;i&&(X_=!0)}catch{}return W_()}var re=UT();El(re);var rm=kp(re,Date.now());Ml(re,"savunmaZafer",rm.filter(i=>i.yildiz===0).length);var It=()=>{re.sonGorulme=Date.now();try{localStorage.setItem(V_,JSON.stringify(re))}catch{}};It();var oi=document.getElementById("oyun"),Fs=new Uu({canvas:oi,antialias:!0,powerPreference:"high-performance"});Fs.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Fs.shadowMap.enabled=!0;Fs.shadowMap.type=Pr;Fs.shadowMap.autoUpdate=!1;var Dl=!0,O_=0,an=new ko;an.background=new we(2906668);an.fog=new Ro(2906668,150,300);var Kn=new ks(-1,1,1,-1,.1,500);f_(Kn);var fn=new P(0,0,0),OT=new P(1,1.25,1).normalize(),Zn=9;an.add(new Vo(16777215,6982234,1.35));var rs=new Lr(16773846,1.6);rs.castShadow=!0;rs.shadow.mapSize.set(2048,2048);rs.shadow.bias=-5e-4;rs.shadow.normalBias=.03;an.add(rs,rs.target);var Wh=new Ae(new gi(700,700),new Pi({color:4157237}));Wh.rotation.x=-Math.PI/2;Wh.position.y=-.03;Wh.receiveShadow=!0;an.add(Wh);var Xh=new Ae(new gi(qe+3,qe+3),new Pi({color:11045468}));Xh.rotation.x=-Math.PI/2;Xh.position.y=-.015;Xh.receiveShadow=!0;an.add(Xh);{let i=new gi(qe,qe,qe,qe).toNonIndexed();i.rotateX(-Math.PI/2);let e=[],t=new we(7845967),n=new we(7319624),s=i.attributes.position;for(let a=0;a<s.count;a+=6){let o=Math.floor((s.getX(a)+s.getX(a+1)+s.getX(a+2))/3+qe/2),l=Math.floor((s.getZ(a)+s.getZ(a+1)+s.getZ(a+2))/3+qe/2),c=(o+l)%2?t:n;for(let u=0;u<6;u++)e.push(c.r,c.g,c.b)}i.setAttribute("color",new it(e,3));let r=new Ae(i,new Pi({vertexColors:!0}));r.position.y=.001,r.receiveShadow=!0,an.add(r)}var mr=new Ko(qe,qe,16777215,16777215);mr.material.transparent=!0;mr.material.opacity=.25;mr.position.y=.01;mr.visible=!1;an.add(mr);{let i=7,e=()=>(i=i*16807%2147483647)/2147483647,t=[[],[],[]],n=[[],[],[]],s=new Ge,r=new Dn,a=new mi,o=new P,l=new P,c=qe/2+2.2,u=c+26,h=150,d=(x,T,v,S)=>{let A=e()<.55?0:e()<.6?1:2;a.set(0,e()*6.28,0),r.setFromEuler(a),l.setScalar(S*(.75+e()*.5)),l.y*=.85+e()*.4,x[A].push(s.compose(o.set(T,0,v),r,l).clone())};for(let[x,T,v,S,A]of[[1.55,c,u,t,1],[2.8,u,h,n,1.6]])for(let y=-v;y<=v;y+=x)for(let b=-v;b<=v;b+=x){let C=y+(e()-.5)*x*.8,R=b+(e()-.5)*x*.8,N=Math.max(Math.abs(C),Math.abs(R));N<T||N>=v||d(S,C,R,A)}let f=new wn(.09,.13,.7,5).translate(0,.35,0),g=new Li(.62,1.7,7).translate(0,1.35,0),_=new Xi(.68,0).translate(0,1.2,0),m=[[g,3111482],[_,5216831],[g,2384698]],p=_t(7031342);for(let[x,T]of[[t,!0],[n,!1]])m.forEach(([v,S],A)=>{let y=x[A].length;if(!y)return;let b=new js(v,_t(S),y),C=new js(f,p,y);x[A].forEach((R,N)=>{b.setMatrixAt(N,R),C.setMatrixAt(N,R)}),b.castShadow=T,C.castShadow=!1,b.receiveShadow=T,an.add(b,C)});for(let x=0;x<50;x++){let T=Math.floor(e()*4),v=(e()-.5)*(qe+2),S=qe/2+.6+e()*1.2,A=T<2?v:T===2?S:-S,y=T===0?S:T===1?-S:v,b=e()<.5?Sy(.2+e()*.3):Ey(.25+e()*.3);b.position.set(A,.08,y),b.rotation.y=e()*6,an.add(b)}}var pr=new De;an.add(pr);Wy(an);globalThis.__odak=(i,e,t)=>{fn.set(i-qe/2,0,e-qe/2),Zn=t,wi()};var qt=new Map,zt=i=>Be[i],$_=(i,e=new P)=>{let t=zt(i.id).boyut;return e.set(i.x+t/2-qe/2,0,i.z+t/2-qe/2)};function jr(i){Dl=!0;let e=qt.get(i.uid);e&&pr.remove(e.grup);let t=zt(i.id),n=new De,s=[],r=[];if(i.sv>0){let o=Ul??re.ev;i.id==="ev"&&!vy(o)&&ml(o).then(c=>{c&&qt.get(i.uid)?.yapi===i&&jr(i)});let l=i.id==="duvar"?gl(i.sv,z_(i.x+1,i.z,i.uid),z_(i.x,i.z+1,i.uid)):Ya(i.id,i.id==="ev"?o:i.sv,t.boyut,t.tur);n.add(l.grup),s=l.anim}if(i.sv>0&&t.tur==="kaynak"){let o=t.kaynak==="altin"?16765773:t.kaynak==="elektrik"?3790335:5592415,l=t.kaynak==="elektrik"?new $i(.12):new wn(.13,.13,.04,10),c=new Jt().setFromObject(n).max.y;for(let u=0;u<3;u++){let h=new Ae(l,_t(o,{isik:.6}));n.add(h);let d=u/3,f=(u-1)*.35;s.push(g=>{let _=(g*.45+d)%1;h.position.set(f,c*.6+_*1.4,.2),h.rotation.y=g*4+u,h.scale.setScalar(_<.15?_/.15:1-Math.max(0,_-.7)/.3)})}}if(i.insa&&t.boyut>1){let o=yp(t.boyut,i.sv===0);n.add(o.grup),r.push(...o.anim)}else if(i.insa){let o=yp(1.2,!0);o.grup.scale.setScalar(.8),n.add(o.grup)}n.userData.uid=i.uid,$_(i,n.position),pr.add(n);let a=new Jt().setFromObject(n).max.y;qt.set(i.uid,{yapi:i,grup:n,anim:s,iskeleAnim:r,ust:a})}function z_(i,e,t){return re.yapilar.some(n=>n.id==="duvar"&&n.uid!==t&&n.sv>0&&n.x===i&&n.z===e)}function Ih(i,e){for(let t of re.yapilar)t.id==="duvar"&&(t.x===i-1&&t.z===e||t.x===i&&t.z===e-1||t.x===i&&t.z===e)&&jr(t)}var Ul=null;function ls(){Dl=!0,pr.clear(),qt.clear();for(let i of re.yapilar)jr(i)}function zh(i,e,t,n=-1){let s=zt(i).boyut;if(e<0||t<0||e+s>qe||t+s>qe)return!1;for(let r of re.yapilar){if(r.uid===n)continue;let a=zt(r.id).boyut;if(e<r.x+a&&r.x<e+s&&t<r.z+a&&r.z<t+s)return!1}return!0}function zT(i,e,t,n=-1){for(let s of re.yapilar){if(s.uid===n)continue;let r=zt(s.id).boyut;if(i<s.x+r&&s.x<i+t&&e<s.z+r&&s.z<e+t)return!1}return!0}var Y_=i=>re.yapilar.filter(e=>e.id===i).length,q_=i=>zt(i).sayi[re.ev-1]??0,hm=new kt({color:16777215,transparent:!0,opacity:.55,depthWrite:!1}),as=new Ae(new gi(1,1),hm);as.rotation.x=-Math.PI/2;as.position.y=.02;as.visible=!1;an.add(as);function K_(i,e,t,n){let s=zt(i).boyut;as.scale.set(s,s,1),as.position.set(e+s/2-qe/2,.02,t+s/2-qe/2),hm.color.setHex(n),as.visible=!0}function wi(){Dl=!0;let i=oi.clientWidth||1,e=oi.clientHeight||1,t=Zn/Math.min(i,e),n=i*t/2,s=e*t/2;Kn.left=-n,Kn.right=n,Kn.top=s,Kn.bottom=-s,Kn.updateProjectionMatrix();let r=qe/2+2;fn.x=Math.max(-r,Math.min(r,fn.x)),fn.z=Math.max(-r,Math.min(r,fn.z)),Kn.position.copy(fn).addScaledVector(OT,120),Kn.lookAt(fn),rs.position.copy(fn).add(new P(-18,40,12)),rs.target.position.copy(fn);let a=Math.min(45,Zn*.9+6);Object.assign(rs.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:200}),rs.shadow.camera.updateProjectionMatrix()}function dm(){let i=gn(),e=un();Fs.setSize(i,e,!1),oi.style.width=i+"px",oi.style.height=e+"px",wi()}window.addEventListener("resize",()=>{Gl(),dm()});window.addEventListener("orientationchange",()=>setTimeout(()=>{Gl(),dm()},250));var FT=new Qn(new P(0,1,0),0),Fh=new qo,Bh=new Ue;function os(i,e){let t=co(oi);Bh.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Fh.setFromCamera(Bh,Kn);let n=new P;return Fh.ray.intersectPlane(FT,n),n}function BT(i,e){let t=co(oi);Bh.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Fh.setFromCamera(Bh,Kn);let s=Fh.intersectObjects(pr.children,!0)[0]?.object??null;for(;s&&s.userData.uid===void 0;)s=s.parent;return s?s.userData.uid:null}function Z_(i,e,t){let n=os(e,t);Zn=Math.max(NT,Math.min(DT,i)),wi();let s=os(e,t);fn.add(n.sub(s)),wi()}var je=null,xt=null,Jr=new De;Jr.visible=!1;an.add(Jr);function $h(i,e,t,n){Jr.clear();let s=i?zt(i):null;if(!s||s.tur!=="savunma"){Jr.visible=!1;return}let r=Ps(i,Math.max(1,e)),a=t+s.boyut/2-qe/2,o=n+s.boyut/2-qe/2,l=new Ae(new Rr(r.menzil,64),new kt({color:16777215,transparent:!0,opacity:.13,depthWrite:!1})),c=new Ae(new yi(r.menzil-.09,r.menzil,96),new kt({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}));for(let u of[l,c])u.rotation.x=-Math.PI/2,u.position.set(a,.04,o),u.renderOrder=5,Jr.add(u);if(r.minMenzil>0){let u=new Ae(new yi(r.minMenzil-.07,r.minMenzil,64),new kt({color:16734794,transparent:!0,opacity:.85,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(a,.045,o),Jr.add(u)}Jr.visible=!0}function Fl(i,e){if(!je)return;let t=zt(je.id).boyut;je.x=Math.max(0,Math.min(qe-t,i)),je.z=Math.max(0,Math.min(qe-t,e)),je.grup.position.set(je.x+t/2-qe/2,.15,je.z+t/2-qe/2);let n=zh(je.id,je.x,je.z,je.uid??-1);K_(je.id,je.x,je.z,n?4063086:16730955),$h(je.id,je.uid!==null?qt.get(je.uid)?.yapi.sv??1:1,je.x,je.z),sx.disabled=!n}function fm(i){Ln(),Bs();let e=zt(i),t=Ya(i,1,e.boyut,e.tur);an.add(t.grup),je={id:i,x:0,z:0,uid:null,grup:t.grup,anim:t.anim};let n=os(gn()/2,un()/2),s=Math.round(n.x+qe/2-e.boyut/2),r=Math.round(n.z+qe/2-e.boyut/2),a=e.tur==="duvar"||e.tur==="dekor"?0:1,o=!1;for(let l of a?[1,0]:[0]){e:for(let c=0;c<qe;c++)for(let u=-c;u<=c;u++)for(let h=-c;h<=c;h++)if(Math.max(Math.abs(u),Math.abs(h))===c&&zh(i,s+u,r+h)&&(l===0||zT(s+u-1,r+h-1,e.boyut+2))){s+=u,r+=h,o=!0;break e}if(o)break}Fl(s,r),mr.visible=!0,mm.hidden=!1,ie("alt").hidden=!0,ix.textContent=e.ad}function J_(i){let e=qt.get(i);e&&(je={id:e.yapi.id,x:e.yapi.x,z:e.yapi.z,uid:i,grup:e.grup,anim:e.anim,eskiX:e.yapi.x,eskiZ:e.yapi.z},mr.visible=!0,mm.hidden=!1,ie("alt").hidden=!0,ix.textContent=zt(e.yapi.id).ad+" \u2014 ta\u015F\u0131",Fl(e.yapi.x,e.yapi.z))}function j_(i){if(!je)return;let e=je;if(je=null,mr.visible=!1,mm.hidden=!0,as.visible=!1,ie("alt").hidden=!1,$h(null,0,0,0),e.uid===null){if(an.remove(e.grup),i&&zh(e.id,e.x,e.z)){let t=Ly(re,e.id,e.x,e.z,Date.now());if(!t.yapi){Nt(t.hata),Xt();return}let n=t.yapi;It(),jr(n),n.id==="duvar"&&Ih(n.x,n.z),Ct(n.insa?"insa":"tik"),Nt(n.insa?`${zt(e.id).ad} in\u015Faat\u0131 ba\u015Flad\u0131 \xB7 ${Cn(n.insa.sure)}`:`${zt(e.id).ad} yerle\u015Ftirildi`),zt(e.id).tur==="duvar"&&Y_(e.id)<q_(e.id)&&(fm(e.id),Fl(e.x+1,e.z))}}else{let t=qt.get(e.uid);if(i&&zh(e.id,e.x,e.z,e.uid)){let n=t.yapi.x,s=t.yapi.z;t.yapi.x=e.x,t.yapi.z=e.z,It(),e.id==="duvar"&&(Ih(n,s),Ih(e.x,e.z))}$_(t.yapi,t.grup.position),Qr(e.uid)}Xt()}var Mn=new Map,Lh=null,Ph=null,Ol=!1,Nh={x:0,y:0},Hh=()=>{Lh&&clearTimeout(Lh),Ph&&clearInterval(Ph),Lh=Ph=null},zl={x:0,y:0,t:0},ao=!1,Dh=!1,am=0,Q_=Zn;oi.addEventListener("pointerdown",i=>{if(oi.setPointerCapture(i.pointerId),Mn.set(i.pointerId,{x:Rt(i).x,y:Rt(i).y}),Mn.size===1){if(zl={x:Rt(i).x,y:Rt(i).y,t:performance.now()},ao=!1,Dh=!1,Ol=!1,Nh={x:Rt(i).x,y:Rt(i).y},Hh(),Kr()&&(Lh=setTimeout(()=>{Ol=!0,Ph=setInterval(()=>{if(ao||Mn.size!==1){Hh();return}let e=os(Nh.x,Nh.y);qp(e.x+qe/2+(Math.random()-.5)*.6,e.z+qe/2+(Math.random()-.5)*.6)},140)},320)),je){let e=os(Rt(i).x,Rt(i).y),t=zt(je.id).boyut,n=e.x+qe/2,s=e.z+qe/2;Dh=n>=je.x-.5&&n<=je.x+t+.5&&s>=je.z-.5&&s<=je.z+t+.5}}else if(Mn.size===2){let[e,t]=[...Mn.values()];am=Math.hypot(e.x-t.x,e.y-t.y),Q_=Zn,Dh=!1}});oi.addEventListener("pointermove",i=>{let e=Mn.get(i.pointerId);if(!e)return;let t={x:Rt(i).x,y:Rt(i).y};if(Mn.size===1){if(Math.hypot(t.x-zl.x,t.y-zl.y)>8&&(ao=!0,Ol||Hh()),Nh=t,Ol){Mn.set(i.pointerId,t);return}if(ao)if(Dh&&je){let n=os(t.x,t.y),s=zt(je.id).boyut;Fl(Math.round(n.x+qe/2-s/2),Math.round(n.z+qe/2-s/2))}else{let n=os(e.x,e.y),s=os(t.x,t.y);fn.add(n.sub(s)),wi()}}else if(Mn.size===2){Mn.set(i.pointerId,t);let[n,s]=[...Mn.values()],r=Math.hypot(n.x-s.x,n.y-s.y);am>0&&Z_(Q_*(am/r),(n.x+s.x)/2,(n.y+s.y)/2);return}Mn.set(i.pointerId,t)});function ex(i){let e=Mn.has(i.pointerId);if(Mn.delete(i.pointerId),Hh(),!!e){if(Mn.size===1){let t=[...Mn.values()][0];zl={x:t.x,y:t.y,t:performance.now()},ao=!0;return}Mn.size===0&&!ao&&performance.now()-zl.t<500&&HT(Rt(i).x,Rt(i).y)}}oi.addEventListener("pointerup",ex);oi.addEventListener("pointercancel",ex);oi.addEventListener("wheel",i=>{i.preventDefault(),Z_(Zn*Math.exp(i.deltaY*.0015),Rt(i).x,Rt(i).y)},{passive:!1});for(let i of["gesturestart","gesturechange","gestureend"])document.addEventListener(i,e=>e.preventDefault(),{passive:!1});document.addEventListener("dblclick",i=>i.preventDefault());function HT(i,e){if(Kr()){if(!Ol){let n=os(i,e);qp(n.x+qe/2,n.z+qe/2)}return}if(je){let n=os(i,e),s=zt(je.id).boyut;Fl(Math.round(n.x+qe/2-s/2),Math.round(n.z+qe/2-s/2));return}let t=BT(i,e);if(t===null){Ln();return}if(xt===t){J_(t);return}Qr(t)}var ie=i=>document.getElementById(i),Uh={altin:ie("k-altin"),elektrik:ie("k-elektrik"),petrol:ie("k-petrol")},GT=ie("ev-sv"),tx=ie("isci"),VT={altin:ie("c-altin"),elektrik:ie("c-elektrik"),petrol:ie("c-petrol")},pm=ie("secim"),WT=ie("secim-ad"),XT=ie("secim-bilgi"),om=ie("insa"),nx=ie("insa-liste"),mm=ie("yerlestir"),ix=ie("yerlestir-ad"),sx=ie("onay"),In=i=>i.toLocaleString("tr-TR"),Gh=i=>["altin","elektrik","petrol"].filter(e=>i[e]>0).map(e=>`<span class="m-${e}">${In(i[e])}</span>`).join(" ")||"\xDCcretsiz";function Nt(i){let e=document.createElement("div");e.className="bildirim",e.textContent=i,ie("bildirimler").appendChild(e),setTimeout(()=>e.remove(),2600)}function Xt(){for(let n of["altin","elektrik","petrol"])Uh[n].textContent=In(re.kaynak[n]);let i=(re.kalkan??0)-Date.now();ie("kalkan-rozet").hidden=i<=0,i>0&&(ie("kalkan").textContent=Cn(Math.ceil(i/1e3)).split(" ").slice(0,2).join(" "));let e=Uy(re)+(oh(re,Date.now()).alinabilir?1:0);ie("basarim-sayi").hidden=!e,ie("basarim-sayi").textContent=String(e);let t=(re.savunmalar??[]).filter(n=>!n.izlendi).length;ie("kayit-sayi").hidden=!t,ie("kayit-sayi").textContent=String(t),GT.textContent=String(re.ev),ie("kupa").textContent=String(re.kupa),ie("kristal").textContent=In(re.kristal??0),tx.textContent=`${vl(re)-ih(re)}/${vl(re)}`;for(let n of["altin","elektrik","petrol"]){let s=Wr(re,n);VT[n].style.width=`${Math.min(100,re.kaynak[n]/s*100)}%`,Uh[n].parentElement.title=`${In(re.kaynak[n])} / ${In(s)}`,Uh[n].parentElement.classList.toggle("dolu",re.kaynak[n]>=s)}}function Qr(i){xt=i;let e=qt.get(i),t=e.yapi,n=zt(t.id),s=Date.now();if(K_(t.id,t.x,t.z,16777215),$h(t.id,t.sv,t.x,t.z),yh(t.id),_h(`${n.ad} \xB7 Seviye ${t.sv}`,e.grup.position,e.ust),n.tur==="savunma"){let l=Ps(t.id,Math.max(1,t.sv));kh=`Menzil: <b>${l.menzil}</b> kare${l.minMenzil?` (en az ${l.minMenzil})`:""} \xB7 Hasar: <b>${Math.round(l.hasar/l.vurusSn)}/sn</b> \xB7 Hedef: ${l.hedef==="yer"?"kara":l.hedef==="hava"?"hava":"kara + hava"}`}else kh="";WT.textContent=`${n.ad} \xB7 Seviye ${t.sv}`;let r=[n.aciklama+(n.id==="ev"?` <b>${ns[re.ev-1].asama}</b>`:"")];kh&&r.push(kh);let a=qa(t,s);if(a&&r.push(`\xDCretim: <b>${In(a.saatlik)}/saat</b> ${es[a.kaynak]} \xB7 Birikmi\u015F: ${In(a.miktar)} / ${In(a.tampon)}${t.insa?" (y\xFCkseltmede \xFCretim durur)":""}`),n.tur==="depo"&&t.sv>0&&r.push(`Kapasite: <b>${In(cl(n,t.sv))}</b>${t.insa?" (y\xFCkseltme bitene kadar devre d\u0131\u015F\u0131)":""}`),t.insa?r.push(`\u{1F528} Seviye ${t.insa.hedef} in\u015Fa ediliyor \u2014 kalan <b id="secim-kalan">${Cn(Math.ceil((t.insa.bitis-s)/1e3))}</b>`):t.sv<n.maxSeviye&&n.tur!=="dekor"?r.push(`<small>Seviye ${t.sv+1}: ${Gh(Br(n,t.sv+1))} \xB7 ${Cn(Hu(n,t.sv+1))}</small>`):n.tur!=="dekor"&&r.push("<small>En y\xFCksek seviyede</small>"),_l(t.id)){r.length=0;let l=eh[t.id];r.push(t.temiz?`\u{1FA93} Temizleniyor \u2014 kalan <b id="secim-kalan">${Cn(Math.ceil((t.temiz.bitis-s)/1e3))}</b>`:`Temizlemek i\xE7in: ${Gh(l.maliyet)} \xB7 ${Cn(l.sure)} \xB7 1 i\u015F\xE7i<br><small>Temizlenen engelden <b>Kristal</b> \xE7\u0131kabilir.</small>`)}let o=t.insa?Math.ceil((t.insa.bitis-s)/1e3):0;ie("hizlandir").hidden=!t.insa,t.insa&&(ie("hizlandir").innerHTML=`Bitir <span class="ikon i-kristal"></span>${ts(o)}`),ie("temizle").hidden=!_l(t.id)||!!t.temiz,XT.innerHTML=r.join("<br>"),ie("kaldir").hidden=!(n.tur==="dekor"||n.tur==="duvar")||!!n.magaza,ie("yukselt").hidden=!!t.insa||n.tur==="dekor"||t.sv>=n.maxSeviye,ie("tasi").hidden=_l(t.id),ie("topla").hidden=!(a&&a.miktar>=1),ie("egit").hidden=!((t.id==="elektro_fabrika"||t.id==="ordu_kampi"||t.id==="agir_sanayi"||t.id==="yaratik_agili"||t.id==="arge_merkezi")&&t.sv>0),ie("egit").textContent=t.id==="arge_merkezi"?"\u{1F52C} Geli\u015Ftir":"\u{1FA96} Asker E\u011Fit",ie("bld-ac").hidden=!(t.id==="belediye_merkezi"&&t.sv>0),pm.hidden=!1}var kh="";function Ln(){wl(),xt=null,je||(as.visible=!1,$h(null,0,0,0)),pm.hidden=!0}function Bs(){om.hidden=!0}var F_=[["Kaynak",["kaynak","depo"]],["Ordu",["asker"]],["Savunma",["savunma","tuzak","duvar"]],["Di\u011Fer",["sosyal","kesif","dekor"]]],lm=0;function rx(){ie("insa-sekmeler").innerHTML=F_.map(([e],t)=>`<button class="${t===lm?"aktif":""}" data-k="${t}">${e}</button>`).join("");let i=F_[lm][1];nx.innerHTML=Oi.filter(e=>i.includes(e.tur)&&!e.magaza).map(e=>{let t=q_(e.id),n=Y_(e.id),s=t===0,r=!s&&n>=t;return`<button class="kart ${s||r?"kapali":""}" data-id="${e.id}" ${s||r?"disabled":""}>
      <b>${e.ad}</b><span class="adet">${s?`Ev ${e.acilis}'te a\xE7\u0131l\u0131r`:`${n}/${t}`}</span>
      <span class="fiyat">${s?"":Gh(Br(e,1))}</span></button>`}).join("")}ie("insa-sekmeler").addEventListener("click",i=>{let e=i.target.dataset.k;e&&(lm=+e,rx())});nx.addEventListener("click",i=>{let e=i.target.closest("button.kart");e?.dataset.id&&(Bs(),fm(e.dataset.id))});ie("insa-ac").addEventListener("click",()=>{je||(Ln(),rx(),om.hidden=!om.hidden)});ie("insa-kapat").addEventListener("click",Bs);sx.addEventListener("click",()=>j_(!0));ie("iptal").addEventListener("click",()=>j_(!1));ie("tasi").addEventListener("click",()=>{if(xt!==null){let i=xt;pm.hidden=!0,J_(i)}});ie("yukselt").addEventListener("click",()=>{if(xt===null)return;let i=qt.get(xt),e=Mp(re,i.yapi,Date.now());if(e){Nt(e);return}It(),jr(i.yapi),i.yapi.id==="ev"&&ls(),Nt(i.yapi.insa?`${zt(i.yapi.id).ad} seviye ${i.yapi.insa.hedef} in\u015Faat\u0131 ba\u015Flad\u0131 \xB7 ${Cn(i.yapi.insa.sure)}`:"Y\xFCkseltildi"),Qr(xt),Xt()});ie("topla").addEventListener("click",()=>{xt!==null&&ux(xt)});ie("temizle").addEventListener("click",()=>{if(xt===null)return;let i=qt.get(xt),e=Ny(re,i.yapi,Date.now());if(e){Nt(e);return}It(),Nt(`\u{1FA93} ${zt(i.yapi.id).ad} temizleniyor`),Qr(xt),Xt()});ie("hizlandir").addEventListener("click",()=>{if(xt===null)return;let i=qt.get(xt),e=Py(re,i.yapi,Date.now());if(e){Nt(e);return}It(),ls(),Nt(`\u2705 ${zt(i.yapi.id).ad} seviye ${i.yapi.sv} tamamland\u0131`),Xt(),qt.has(xt)&&Qr(xt)});ie("kaldir").addEventListener("click",()=>{if(xt===null)return;let i=qt.get(xt);re.yapilar=re.yapilar.filter(e=>e.uid!==xt),pr.remove(i.grup),qt.delete(xt),It(),Ln(),Xt()});ie("bld-ac").addEventListener("click",()=>{Ln(),sm("bld")});U_({kupa:()=>re.kupa??0,ev:()=>re.ev,bildir:Nt,altinHarca:i=>i<0?(re.kaynak.altin+=-i,It(),Xt(),!0):re.kaynak.altin<i?!1:(re.kaynak.altin-=i,It(),Xt(),!0)});{let i=c_(),e=ie("ses-efekt"),t=ie("ses-muzik");e.checked=i.efekt,t.checked=i.muzik,e.addEventListener("change",()=>u_(e.checked)),t.addEventListener("change",()=>h_(t.checked))}Ja("koy");w_({D:()=>re,kaydet:()=>It(),bildir:Nt,arayuzGuncelle:()=>Xt(),malYazi:Gh});x_({kamera:Kn,sahne:an,evGrup:pr,D:()=>re,kaydet:()=>It(),bildir:Nt,arayuzGuncelle:()=>Xt(),sayiF:In,odakla:(i,e,t)=>{fn.set(i-qe/2,0,e-qe/2),Zn=t,wi()},evDon:()=>{fn.set(0,0,0),Zn=9,wi(),Xt()}});ie("saldir-ac").addEventListener("click",()=>{Ln(),Bs(),ie("ordu").hidden=!0,b_()});ie("ordu-ac").addEventListener("click",()=>{Ln(),Bs(),Jp()});ie("egit").addEventListener("click",()=>{let i=xt!==null?qt.get(xt)?.yapi:null;Ln(),Jp(i?.id==="arge_merkezi"?"arge":"egit")});ie("kesfet").addEventListener("click",()=>{Ln(),Bs(),Ay(Nt)});ie("merkez").addEventListener("click",()=>{fn.set(0,0,0),Zn=9,wi()});var gm=()=>{Ul!==null&&(Ul=null,ls())};ie("ayar-ac").addEventListener("click",()=>{ie("ayar").hidden=!ie("ayar").hidden,lx(),ie("yedek-don").hidden=!localStorage.getItem(Vh),ie("ev-bak").value=String(re.ev),ie("ev-bak-deger").textContent=String(re.ev),ie("ayar").hidden&&gm()});ie("ev-bak").addEventListener("input",i=>{Ul=+i.target.value,ie("ev-bak-deger").textContent=String(Ul);let e=re.yapilar.find(t=>t.id==="ev");e&&(jr(e),fn.set(0,0,0),Zn=11,wi())});function $T(){let i=th(re),e=nh(re);ie("magaza-liste").innerHTML=`<div class="kart urun"><b>\u{1F477} \u0130\u015F\xE7i Kul\xFCbesi</b>
    <span class="adet">+1 i\u015F\xE7i \xB7 ${2+i}/6 i\u015F\xE7i</span>
    <span class="fiyat">${e!==null?`<span class="ikon i-kristal"></span>${In(e)}`:"Tamam\u0131 al\u0131nd\u0131"}</span>
    <button class="ana" id="isci-al" ${e?"":"disabled"}>${e?"Sat\u0131n al ve yerle\u015Ftir":"En fazla i\u015F\xE7i"}</button></div>
    <div class="ipucu">\u0130\u015F\xE7i say\u0131s\u0131 Ev seviyesiyle artmaz; her yeni i\u015F\xE7i i\xE7in kul\xFCbe al\u0131n\u0131r. Kul\xFCbeler <b>Kristal</b>'le al\u0131n\u0131r. Kristal; a\u011Fa\xE7/kaya temizleyerek ve ba\u015Far\u0131mlarla kazan\u0131l\u0131r (ger\xE7ek para yok).</div>`;let t=document.getElementById("isci-al");t&&(t.onclick=()=>{let n=nh(re);if(n!==null){if((re.kristal??0)<n){Nt(`Yeterli Kristal yok (${In(n)} gerekli)`);return}ie("magaza").hidden=!0,fm("isci_kulubesi")}})}var ax=()=>{Ln(),Bs(),$T(),ie("magaza").hidden=!1};ie("magaza-ac").addEventListener("click",ax);tx.parentElement.addEventListener("click",ax);ie("magaza-kapat").addEventListener("click",()=>{ie("magaza").hidden=!0});ie("sifirla").addEventListener("click",()=>{re=W_(),El(re),kp(re,Date.now()),It(),ls(),Ln(),Xt(),ie("ayar").hidden=!0,fn.set(0,0,0),Zn=9,wi(),Nt("Bah\xE7e s\u0131f\u0131rland\u0131")});function ox(){if(re.test){for(let i of["altin","elektrik","petrol"])re.kaynak[i]=ar;re.kristal=ar}}function lx(){ie("test-modu").textContent=re.test?"Test modunu kapat":"Test modunu a\xE7"}ie("test-modu").addEventListener("click",()=>{if(re.test=!re.test,re.test)ox();else{for(let i of["altin","elektrik","petrol"])re.kaynak[i]=Math.min(re.kaynak[i],Wr(re,i));re.kristal=Math.min(re.kristal??0,5e3)}It(),Xt(),lx(),Nt(re.test?"\u{1F9EA} Test modu a\xE7\u0131k: s\u0131n\u0131rs\u0131z kaynak ve kristal":"Test modu kapand\u0131")});var Vh="ada_strateji_yedek";ie("tam-hesap").addEventListener("click",()=>{if(!re.tam)try{localStorage.setItem(Vh,JSON.stringify(re))}catch{}re=Hy(Date.now()),re.tam=!0,El(re),It(),ie("ayar").hidden=!0,gm(),Ln(),Nt("\u{1F451} Tam hesap y\xFCkleniyor \u2014 Ev 20, her \u015Fey a\xE7\u0131k\u2026"),ml(20).catch(()=>0).finally(()=>{ls(),Xt(),fn.set(0,0,0),Zn=22,wi()})});ie("yedek-don").addEventListener("click",()=>{let i=localStorage.getItem(Vh);if(!i)return;let e=Sp(JSON.parse(i),Date.now());e&&(re=e,El(re),It(),localStorage.removeItem(Vh),ie("ayar").hidden=!0,Ln(),ml(re.ev).catch(()=>0).finally(()=>{ls(),Xt(),fn.set(0,0,0),Zn=9,wi()}),Nt("\u21A9 \xD6nceki bah\xE7ene d\xF6n\xFCld\xFC"))});ie("ayar-kapat").addEventListener("click",()=>{ie("ayar").hidden=!0,gm()});var cx=i=>"\u2605".repeat(i)+"\u2606".repeat(3-i),YT=i=>{let e=Math.floor((Date.now()-i)/6e4);return e<60?`${Math.max(1,e)} dk \xF6nce`:e<1440?`${Math.floor(e/60)} sa \xF6nce`:`${Math.floor(e/1440)} g\xFCn \xF6nce`},ym=i=>["altin","elektrik","petrol"].filter(e=>i[e]>0).map(e=>`<span class="m-${e}">${In(i[e])}</span>`).join(" ")||"0",Oh="savunma";function _m(){for(let t of document.querySelectorAll("#kayit-sekme button"))t.classList.toggle("aktif",t.dataset.s===Oh),t.onclick=()=>{Oh=t.dataset.s,_m()};let i=Oh==="savunma",e=i?re.savunmalar??[]:Th();ie("kayit-liste").innerHTML=e.length?e.map((t,n)=>`<div class="k-satir ${i?t.yildiz?"kayip":"kazanc":t.yildiz?"kazanc":"kayip"}">
      <div><b>${t.ad}</b> \xB7 Ev ${t.ev} <small>${YT(t.zaman)}</small><br>
      <span class="k-yildiz">${cx(t.yildiz)}</span> %${t.yuzde} \xB7 ${i?"Kaybedilen":"Kazan\u0131lan"}: ${ym(t.yagma)} \xB7 \u{1F3C6} ${(i?t.kupaFark:t.kupa)>=0?"+":""}${i?t.kupaFark:t.kupa}
      ${i?`<br><small>Ordusu: ${Object.entries(t.ordu).map(([s,r])=>`${ht[s].ad} \xD7${r}`).join(", ")}</small>`:""}</div>
      <button class="ana" data-i="${n}">\u25B6 \u0130zle</button></div>`).join(""):`<div class="ipucu">${i?"Hen\xFCz k\xF6y\xFCne sald\u0131r\u0131 olmad\u0131. Sen yokken sald\u0131rganlar gelebilir \u2014 kalkan\u0131n varken gelemezler.":"Hen\xFCz sald\u0131r\u0131 yapmad\u0131n. \u2694\uFE0F Sald\u0131r ile ba\u015Fla."}</div>`;for(let t of document.querySelectorAll("#kayit-liste button[data-i]"))t.onclick=()=>{let n=e[+t.dataset.i];i&&(n.izlendi=!0,It(),Xt()),ie("kayitlar").hidden=!0,Kp(n)}}ie("kayit-ac").addEventListener("click",()=>{Ln(),Bs(),_m(),ie("kayitlar").hidden=!1});ie("kayit-kapat").addEventListener("click",()=>{ie("kayitlar").hidden=!0});function cm(){let i=oh(re,Date.now()),e=Tp(re,i.gun);ie("gunluk").innerHTML=`<div class="g-gunler">${[1,2,3,4,5,6,7].map(n=>`<i class="${n<i.gun||!i.alinabilir&&n===i.gun?"alindi":n===i.gun?"bugun":""}">${n}</i>`).join("")}</div>
    <div>\u{1F381} <b>G\xFCnl\xFCk \xF6d\xFCl \xB7 G\xFCn ${i.gun}</b><br>${ym(e)} \xB7 <span class="ikon i-kristal"></span>${e.kristal}</div>
    <button class="ana" id="gunluk-al" ${i.alinabilir?"":"disabled"}>${i.alinabilir?"Al":"Yar\u0131n gel"}</button>`;let t=document.getElementById("gunluk-al");t&&(t.onclick=()=>{let n=zy(re,Date.now(),s=>Wr(re,s));n&&(It(),Nt(`\u{1F381} G\xFCnl\xFCk \xF6d\xFCl al\u0131nd\u0131 \xB7 +${n.kristal} Kristal`),Xt(),cm())}),ie("basarim-liste").innerHTML=sh.map(n=>{let s=rh(re,n.id),r=s>=3,a=n.hedef[Math.min(2,s)],o=n.deger(re),l=ah(re,n);return`<div class="b-satir ${l?"hazir":""}"><div class="b-yildiz">${"\u2605".repeat(s)}${"\u2606".repeat(3-s)}</div>
      <div class="b-orta"><b>${n.ad}</b><br><small>${r?"Tamamland\u0131!":n.aciklama(a)}</small>
      <div class="b-bar"><i style="width:${r?100:Math.min(100,o/a*100)}%"></i></div><small>${r?"":`${In(Math.min(o,a))} / ${In(a)}`}</small></div>
      ${r?"":`<button class="ana" data-b="${n.id}" ${l?"":"disabled"}><span class="ikon i-kristal"></span>${n.odul[s]}</button>`}</div>`}).join("");for(let n of document.querySelectorAll("#basarim-liste button[data-b]"))n.onclick=()=>{let s=Oy(re,n.dataset.b);s&&(It(),Nt(`\u{1F3C5} Ba\u015Far\u0131m \xF6d\xFCl\xFC \xB7 +${s} Kristal`),Xt(),cm())}}ie("basarim-ac").addEventListener("click",()=>{Ln(),Bs(),cm(),ie("basarimlar").hidden=!1});ie("basarim-kapat").addEventListener("click",()=>{ie("basarimlar").hidden=!0});function qT(i){let e={altin:0,elektrik:0,petrol:0},t=0;for(let n of i){for(let s of["altin","elektrik","petrol"])e[s]+=n.yagma[s];t+=n.kupaFark}ie("yokken-bilgi").innerHTML=`Sen yokken k\xF6y\xFCne <b>${i.length}</b> sald\u0131r\u0131 oldu.<br>`+i.map(n=>`<div class="k-mini"><b>${n.ad}</b> <span class="k-yildiz">${cx(n.yildiz)}</span> %${n.yuzde}</div>`).join("")+`<br>Kaybedilen: ${ym(e)} \xB7 \u{1F3C6} ${t>=0?"+":""}${t}`+((re.kalkan??0)>Date.now()?`<br>\u{1F6E1}\uFE0F Kalkan\u0131n var: ${Cn(Math.ceil(((re.kalkan??0)-Date.now())/1e3))}`:""),ie("yokken").hidden=!1}ie("yokken-izle").addEventListener("click",()=>{ie("yokken").hidden=!0,Oh="savunma",_m(),ie("kayitlar").hidden=!1});ie("yokken-kapat").addEventListener("click",()=>{ie("yokken").hidden=!0});dm();Xt();var oo=ie("etiketler"),Ch=new Map,um={altin:"altin",elektrik:"elektrik",petrol:"petrol"},Nl=new P;function ux(i,e){let t=qt.get(i);if(!t)return;let n=Iy(re,t.yapi,Date.now());n&&(Ct("para"),n.alinan>0&&KT(t,n.kaynak,n.alinan),n.dolu&&Nt(`${es[n.kaynak]} deposu dolu \u2014 yeni depo kur ya da y\xFCkselt`),It(),Xt(),xt===i&&Qr(i))}function xm(i,e=.3){return Nl.copy(i.grup.position),Nl.y=i.ust+e,Nl.project(Kn),{x:(Nl.x*.5+.5)*gn(),y:(-Nl.y*.5+.5)*un()}}function KT(i,e,t){let n=xm(i),s=co(Uh[e].parentElement),r=document.createElement("div");r.className=`artis m-${um[e]}`,r.textContent=`+${In(t)}`,r.style.left=n.x+"px",r.style.top=n.y+"px",oo.appendChild(r),setTimeout(()=>r.remove(),1200);for(let a=0;a<6;a++){let o=document.createElement("div");o.className=`ucan i-${um[e]}`,o.style.left=n.x+(Math.random()-.5)*30+"px",o.style.top=n.y+(Math.random()-.5)*20+"px",oo.appendChild(o),requestAnimationFrame(()=>requestAnimationFrame(()=>{o.style.transitionDelay=a*60+"ms",o.style.transform=`translate(${s.left+12-parseFloat(o.style.left)}px, ${s.top+12-parseFloat(o.style.top)}px) scale(.6)`,o.style.opacity="0.2"})),setTimeout(()=>o.remove(),1100)}}function ZT(i,e){let t=xm(i),n=co(ie("kristal").parentElement),s=document.createElement("div");s.className="artis m-kristal",s.textContent=`+${e}`,s.style.left=t.x+"px",s.style.top=t.y+"px",oo.appendChild(s),setTimeout(()=>s.remove(),1200);for(let r=0;r<Math.min(6,e+1);r++){let a=document.createElement("div");a.className="ucan i-kristal",a.style.left=t.x+(Math.random()-.5)*30+"px",a.style.top=t.y+(Math.random()-.5)*20+"px",oo.appendChild(a),requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.transitionDelay=r*70+"ms",a.style.transform=`translate(${n.left+12-parseFloat(a.style.left)}px, ${n.top+12-parseFloat(a.style.top)}px) scale(.6)`,a.style.opacity="0.2"})),setTimeout(()=>a.remove(),1100)}}oo.addEventListener("pointerdown",i=>{let e=i.target.closest(".kabarcik");e&&(i.stopPropagation(),ux(+e.dataset.uid))});function JT(i){let e=new Set;for(let t of qt.values()){let n=t.yapi,s="",r="",a=n.insa??n.temiz;if(a){let c=Math.max(0,Math.ceil((a.bitis-i)/1e3)),u=1-c/Math.max(1,a.sure);r="sayac",s=`<span>${Cn(c)||"\u2026"}</span><i style="width:${Math.min(100,u*100)}%"></i>`}else{let c=qa(n,i);c&&c.miktar>=Math.max(10,c.saatlik/60)&&(r=`kabarcik i-${um[c.kaynak]}${c.miktar>=c.tampon?" tam":""}`,s="")}if(!r)continue;e.add(n.uid);let o=Ch.get(n.uid);o||(o=document.createElement("div"),oo.appendChild(o),Ch.set(n.uid,o)),o.className="etiket "+r,o.dataset.uid=String(n.uid),o.innerHTML!==s&&(o.innerHTML=s);let l=xm(t);o.style.transform=`translate(${l.x}px, ${l.y}px) translate(-50%, -100%)`}for(let[t,n]of Ch)e.has(t)||(n.remove(),Ch.delete(t))}var B_=0,H_=Date.now();bl(re,Date.now()).length&&(It(),ls());var G_=performance.now();Fs.setAnimationLoop(()=>{let i=performance.now()/1e3,e=Date.now(),t=Math.min(.5,(performance.now()-G_)/1e3);if(G_=performance.now(),e-B_>250){B_=e;let n=bl(re,e);if(n.length){if(It(),n.some(l=>l.id==="ev"))ls();else for(let l of n)jr(l),l.id==="duvar"&&Ih(l.x,l.z);n.length&&Ct("yildiz");for(let l of n)Nt(`\u2705 ${zt(l.id).ad} seviye ${l.sv} tamamland\u0131`);Xt(),xt!==null&&Qr(xt)}re.test&&((re.kristal??0)<ar||re.kaynak.altin<ar||re.kaynak.elektrik<ar||re.kaynak.petrol<ar)&&(ox(),Xt());let s=Dy(re,e);s.length&&Ml(re,"engel",s.length);for(let{yapi:l,kristal:c}of s){let u=qt.get(l.uid);u&&(c>0&&ZT(u,c),pr.remove(u.grup),qt.delete(l.uid)),xt===l.uid&&Ln(),Nt(c>0?`${zt(l.id).ad} temizlendi \xB7 +${c} Kristal`:`${zt(l.id).ad} temizlendi`)}s.length&&(It(),Xt()),Cy(re,e)&&(It(),ls());let r=document.getElementById("secim-kalan");if(r&&xt!==null){let l=qt.get(xt)?.yapi,c=l?.insa??l?.temiz;c&&(r.textContent=Cn(Math.ceil((c.bitis-e)/1e3)))}if(xt!==null&&!ie("hizlandir").hidden){let l=qt.get(xt)?.yapi;l?.insa&&(ie("hizlandir").innerHTML=`Bitir <span class="ikon i-kristal"></span>${ts(Math.ceil((l.insa.bitis-e)/1e3))}`)}let a=n_(re,e);a&&(Ml(re,"arge"),It(),Nt(`\u{1F52C} ${ht[a].ad} seviye ${re.askerSv[a]} oldu!`));let o=jy(re,e);o&&(Ml(re,"egitim",o),It(),Kr()||Nt(`\u{1FA96} ${o} asker haz\u0131r`)),R_()&&Ll(),e-H_>5e3&&(H_=e,It())}if(O_++,Fs.shadowMap.needsUpdate=Kr()||Dl||O_%8===0,Dl=!1,Xy(!Kr()),Kr()){E_(i,t),xh(),Fs.render(an,Kn);return}$y(re.ordu,re.yapilar.filter(n=>n.id==="ordu_kampi"&&n.sv>0&&(!je||je.uid!==n.uid)).map(n=>({x:n.x,z:n.z})),t,i);for(let n of qt.values()){for(let r of n.iskeleAnim)r(i);if(n.yapi.insa)continue;let s=qa(n.yapi,e);if(!(s&&s.miktar>=s.tampon))for(let r of n.anim)r(i)}if(je&&je.uid===null)for(let n of je.anim)n(i);as.visible&&(hm.opacity=.4+Math.sin(i*5)*.15),JT(e),xh(),Fs.render(an,Kn)});rm.length&&setTimeout(()=>qT(rm),1200);X_&&setTimeout(()=>Nt("Yeni s\xFCr\xFCm: deneme bah\xE7esi s\u0131f\u0131rland\u0131 \u2014 Ev art\u0131k yaln\u0131z kaynakla y\xFCkselir"),1500);xy("./",i=>{let e=document.getElementById("yukleniyor");e&&(e.textContent=`Ada y\xFCkleniyor\u2026 %${Math.round(i*100)}`)},[re.ev]).catch(()=>0).finally(()=>{ls(),Yy(),document.getElementById("yukleniyor")?.remove(),re.ev<20&&ml(re.ev+1)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
