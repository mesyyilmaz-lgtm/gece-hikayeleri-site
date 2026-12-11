var rv=Object.defineProperty;var sv=(i,e,t)=>e in i?rv(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Vn=(i,e,t)=>sv(i,typeof e!="symbol"?e+"":e,t);var Wi=!1,av=matchMedia("(pointer: coarse)").matches,an=()=>Wi?innerHeight:innerWidth,jt=()=>Wi?innerWidth:innerHeight;function Nt(i){return Wi?{x:i.clientY,y:innerWidth-i.clientX}:{x:i.clientX,y:i.clientY}}function Eo(i){let e=i.getBoundingClientRect();return Wi?{left:e.top,top:innerWidth-e.right,width:e.height,height:e.width}:{left:e.left,top:e.top,width:e.width,height:e.height}}function cc(){let i=Wi;Wi=av&&innerHeight>innerWidth,document.body.classList.toggle("donuk",Wi),document.body.style.width=Wi?innerHeight+"px":"",document.body.style.height=Wi?innerWidth+"px":"";let e=document.documentElement.style;return e.setProperty("--eh",jt()/100+"px"),e.setProperty("--ew",an()/100+"px"),document.body.classList.toggle("alcak",jt()<=430),i!==Wi}cc();addEventListener("pointerdown",function i(){removeEventListener("pointerdown",i,!0);let e=document.documentElement;!matchMedia("(pointer: coarse)").matches||!e.requestFullscreen||document.fullscreenElement||e.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>0)).catch(()=>0)},!0);var q0=0,af=1,Z0=2;var Ws=1,J0=2,qa=3,ji=0,Tn=1,vn=2,Xs=0,Za=1,ul=2,of=3,lf=4,j0=5;var $s=100,Q0=101,eg=102,tg=103,ng=104,ig=200,rg=201,sg=202,ag=203,cf=204,uf=205,og=206,lg=207,cg=208,ug=209,hg=210,dg=211,fg=212,pg=213,mg=214,Fc=0,Hc=1,Gc=2,Pa=3,Vc=4,Wc=5,Xc=6,$c=7,hl=0,gg=1,yg=2,Qi=0,hf=1,df=2,ff=3,pf=4,mf=5,gf=6,yf=7,qd="attached",_g="detached",_f=300,Ks=301,Ja=302,du=303,fu=304,ns=1e3,vi=1001,Na=1002,Lt=1003,pu=1004;var Ys=1005;var ln=1006,ja=1007;var Ei=1008;var Kn=1009,xf=1010,vf=1011,Qa=1012,mu=1013,Oi=1014,ci=1015,zi=1016,gu=1017,yu=1018,qs=1020,bf=35902,Mf=35899,Sf=1021,Ef=1022,In=1023,Er=1026,zr=1027,_u=1028,xu=1029,os=1030,vu=1031;var bu=1033,dl=33776,fl=33777,pl=33778,ml=33779,Mu=35840,Su=35841,Eu=35842,Tu=35843,Au=36196,wu=37492,Ru=37496,ku=37488,Cu=37489,gl=37490,Iu=37491,Lu=37808,Pu=37809,Nu=37810,Du=37811,Uu=37812,Ou=37813,zu=37814,Bu=37815,Fu=37816,Hu=37817,Gu=37818,Vu=37819,Wu=37820,Xu=37821,$u=36492,Ku=36494,Yu=36495,qu=36283,Zu=36284,yl=36285,Ju=36286,ju=2200,xg=2201,vg=2202,Ls=2300,Ps=2301,zc=2302,Zd=2303,ks=2400,Cs=2401,Bo=2402,Qu=2500,bg=2501,Tf=0,_l=1,eo=2,Mg=3200;var Zs=0,Sg=1,Br="",kt="srgb",En="srgb-linear",Fo="linear",St="srgb";var Bc=7680;var Eg=519,Tg=512,Ag=513,wg=514,Af=515,Rg=516,kg=517,wf=518,Rf=519,kf=35044;var Cf="300 es",bi=2e3,Da=2001;function ov(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cg(){let i=Ua("canvas");return i.style.display="block",i}var s0={},Oa=null;function Ho(...i){let e="THREE."+i.shift();Oa?Oa("log",e,...i):console.log(e,...i)}function Ig(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=Ig(i);let e="THREE."+i.shift();if(Oa)Oa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Ig(i);let e="THREE."+i.shift();if(Oa)Oa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Is(...i){let e=i.join(" ");e in s0||(s0[e]=!0,Ne(...i))}function Lg(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Pg={[Fc]:Fc,[Gc]:Xc,[Vc]:Vc,[Pa]:Wc,[Hc]:Hc,[Xc]:Gc,[$c]:$c,[Wc]:Pa},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],a0=1234567,Oo=Math.PI/180,Ns=180/Math.PI;function er(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function If(i,e){return(i%e+e)%e}function cv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function uv(i,e,t){return i!==e?(t-i)/(e-i):0}function zo(i,e,t){return(1-t)*i+t*e}function hv(i,e,t,n){return zo(i,e,1-Math.exp(-t*n))}function dv(i,e=1){return e-Math.abs(If(i,e*2)-e)}function fv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gv(i,e){return i+Math.random()*(e-i)}function yv(i){return i*(.5-Math.random())}function _v(i){i!==void 0&&(a0=i);let e=a0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xv(i){return i*Oo}function vv(i){return i*Ns}function bv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Mv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sv(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),m=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*u,o*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function eh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(i,e){if(e.constructor===Float32Array)return i;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Nf(i,e){if(e.constructor===Float32Array)return i;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var th={DEG2RAD:Oo,RAD2DEG:Ns,generateUUID:er,clamp:lt,euclideanModulo:If,mapLinear:cv,inverseLerp:uv,lerp:zo,damp:hv,pingpong:dv,smoothstep:fv,smootherstep:pv,randInt:mv,randFloat:gv,randFloatSpread:yv,seededRandom:_v,degToRad:xv,radToDeg:vv,isPowerOfTwo:bv,ceilPowerOfTwo:Mv,floorPowerOfTwo:Lf,setQuaternionFromProperEuler:Sv,normalize:Nf,denormalize:Pf},Bf=class Bf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bf.prototype.isVector2=!0;var Ue=Bf,_n=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[a+0],f=s[a+1],m=s[a+2],_=s[a+3];if(h!==_||l!==d||c!==f||u!==m){let p=l*d+c*f+u*m+h*_;p<0&&(d=-d,f=-f,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){let x=Math.acos(p),S=Math.sin(x);g=Math.sin(g*x)/S,o=Math.sin(o*x)/S,l=l*g+d*o,c=c*g+f*o,u=u*g+m*o,h=h*g+_*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+m*o,h=h*g+_*o;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-o*f,e[t+2]=c*m+u*f+o*d-l*h,e[t+3]=u*m-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),d=l(n/2),f=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ff=class Ff{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(o0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(o0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ed.copy(this).projectOnVector(e),this.sub(Ed)}reflect(e){return this.sub(Ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ff.prototype.isVector3=!0;var P=Ff,Ed=new P,o0=new _n,Hf=class Hf{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],_=r[0],p=r[3],g=r[6],x=r[1],S=r[4],v=r[7],E=r[2],A=r[5],y=r[8];return s[0]=a*_+o*x+l*E,s[3]=a*p+o*S+l*A,s[6]=a*g+o*v+l*y,s[1]=c*_+u*x+h*E,s[4]=c*p+u*S+h*A,s[7]=c*g+u*v+h*y,s[2]=d*_+f*x+m*E,s[5]=d*p+f*S+m*A,s[8]=d*g+f*v+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,f=c*s-a*l,m=t*h+n*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=h*_,e[1]=(r*c-u*n)*_,e[2]=(o*n-r*a)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Td.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Td.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Td.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hf.prototype.isMatrix3=!0;var We=Hf,Td=new We,l0=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),c0=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ev(){let i={enabled:!0,workingColorSpace:En,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===St&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(r.r=La(r.r),r.g=La(r.g),r.b=La(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Br?Fo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[En]:{primaries:e,whitePoint:n,transfer:Fo,toXYZ:l0,fromXYZ:c0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:l0,fromXYZ:c0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var je=Ev();function Sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function La(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pa,Kc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pa===void 0&&(pa=Ua("canvas")),pa.width=e.width,pa.height=e.height;let r=pa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=pa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Sr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Sr(t[n]/255)*255):t[n]=Sr(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tv=0,za=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ad(r[a].image)):s.push(Ad(r[a]))}else s=Ad(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ad(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var Av=0,wd=new P,cn=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vi,r=vi,s=ln,a=Ei,o=In,l=Kn,c=i.DEFAULT_ANISOTROPY,u=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=er(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wd).x}get height(){return this.source.getSize(wd).y}get depth(){return this.source.getSize(wd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_f)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=_f;cn.DEFAULT_ANISOTROPY=1;var Gf=class Gf{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(f+1)/2,E=(g+1)/2,A=(u+d)/4,y=(h+_)/4,b=(m+p)/4;return S>v&&S>E?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=A/n,s=y/n):v>E?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=A/r,s=b/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=y/s,r=b/s),this.set(n,r,s,t),this}let x=Math.sqrt((p-m)*(p-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gf.prototype.isVector4=!0;var wt=Gf,Yc=class extends Di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new cn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new za(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Yc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Go=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qc=class extends cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var hu=class hu{constructor(e,t,n,r,s,a,o,l,c,u,h,d,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,d,f,m,_,p)}set(e,t,n,r,s,a,o,l,c,u,h,d,f,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hu().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ma.setFromMatrixColumn(e,0).length(),s=1/ma.setFromMatrixColumn(e,1).length(),a=1/ma.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,f=a*h,m=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,_=c*h;t[0]=d+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,m=o*u,_=o*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=m*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-_*h}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wv,e,Rv)}lookAt(e,t,n){let r=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Zr.crossVectors(n,ti),Zr.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Zr.crossVectors(n,ti)),Zr.normalize(),uc.crossVectors(ti,Zr),r[0]=Zr.x,r[4]=uc.x,r[8]=ti.x,r[1]=Zr.y,r[5]=uc.y,r[9]=ti.y,r[2]=Zr.z,r[6]=uc.z,r[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],_=n[6],p=n[10],g=n[14],x=n[3],S=n[7],v=n[11],E=n[15],A=r[0],y=r[4],b=r[8],k=r[12],R=r[1],N=r[5],B=r[9],K=r[13],L=r[2],U=r[6],z=r[10],H=r[14],Q=r[3],G=r[7],C=r[11],F=r[15];return s[0]=a*A+o*R+l*L+c*Q,s[4]=a*y+o*N+l*U+c*G,s[8]=a*b+o*B+l*z+c*C,s[12]=a*k+o*K+l*H+c*F,s[1]=u*A+h*R+d*L+f*Q,s[5]=u*y+h*N+d*U+f*G,s[9]=u*b+h*B+d*z+f*C,s[13]=u*k+h*K+d*H+f*F,s[2]=m*A+_*R+p*L+g*Q,s[6]=m*y+_*N+p*U+g*G,s[10]=m*b+_*B+p*z+g*C,s[14]=m*k+_*K+p*H+g*F,s[3]=x*A+S*R+v*L+E*Q,s[7]=x*y+S*N+v*U+E*G,s[11]=x*b+S*B+v*z+E*C,s[15]=x*k+S*K+v*H+E*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],_=e[7],p=e[11],g=e[15],x=l*f-c*d,S=o*f-c*h,v=o*d-l*h,E=a*f-c*u,A=a*d-l*u,y=a*h-o*u;return t*(_*x-p*S+g*v)-n*(m*x-p*E+g*A)+r*(m*S-_*E+g*y)-s*(m*v-_*A+p*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],_=e[13],p=e[14],g=e[15],x=t*o-n*a,S=t*l-r*a,v=t*c-s*a,E=n*l-r*o,A=n*c-s*o,y=r*c-s*l,b=u*_-h*m,k=u*p-d*m,R=u*g-f*m,N=h*p-d*_,B=h*g-f*_,K=d*g-f*p,L=x*K-S*B+v*N+E*R-A*k+y*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=(o*K-l*B+c*N)*U,e[1]=(r*B-n*K-s*N)*U,e[2]=(_*y-p*A+g*E)*U,e[3]=(d*A-h*y-f*E)*U,e[4]=(l*R-a*K-c*k)*U,e[5]=(t*K-r*R+s*k)*U,e[6]=(p*v-m*y-g*S)*U,e[7]=(u*y-d*v+f*S)*U,e[8]=(a*B-o*R+c*b)*U,e[9]=(n*R-t*B-s*b)*U,e[10]=(m*A-_*v+g*x)*U,e[11]=(h*v-u*A-f*x)*U,e[12]=(o*k-a*N-l*b)*U,e[13]=(t*N-n*k+r*b)*U,e[14]=(_*S-m*E-p*x)*U,e[15]=(u*E-h*S+d*x)*U,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,f=s*u,m=s*h,_=a*u,p=a*h,g=o*h,x=l*c,S=l*u,v=l*h,E=n.x,A=n.y,y=n.z;return r[0]=(1-(_+g))*E,r[1]=(f+v)*E,r[2]=(m-S)*E,r[3]=0,r[4]=(f-v)*A,r[5]=(1-(d+g))*A,r[6]=(p+x)*A,r[7]=0,r[8]=(m+S)*y,r[9]=(p-x)*y,r[10]=(1-(d+_))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ma.set(r[0],r[1],r[2]).length(),o=ma.set(r[4],r[5],r[6]).length(),l=ma.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Li.copy(this);let c=1/a,u=1/o,h=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=h,Li.elements[9]*=h,Li.elements[10]*=h,t.setFromRotationMatrix(Li),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=bi,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),m,_;if(l)m=s/(a-s),_=a*s/(a-s);else if(o===bi)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Da)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=bi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),m,_;if(l)m=1/(a-s),_=a/(a-s);else if(o===bi)m=-2/(a-s),_=-(a+s)/(a-s);else if(o===Da)m=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};hu.prototype.isMatrix4=!0;var Ge=hu,ma=new P,Li=new Ge,wv=new P(0,0,0),Rv=new P(1,1,1),Zr=new P,uc=new P,ti=new P,u0=new Ge,h0=new _n,si=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return u0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(u0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return h0.setFromEuler(this),this.setFromQuaternion(h0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kv=0,d0=new P,ga=new _n,gr=new Ge,hc=new P,To=new P,Cv=new P,Iv=new _n,f0=new P(1,0,0),p0=new P(0,1,0),m0=new P(0,0,1),g0={type:"added"},Lv={type:"removed"},ya={type:"childadded",child:null},Rd={type:"childremoved",child:null},Bt=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new si,n=new _n,r=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ge},normalMatrix:{value:new We}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.multiply(ga),this}rotateOnWorldAxis(e,t){return ga.setFromAxisAngle(e,t),this.quaternion.premultiply(ga),this}rotateX(e){return this.rotateOnAxis(f0,e)}rotateY(e){return this.rotateOnAxis(p0,e)}rotateZ(e){return this.rotateOnAxis(m0,e)}translateOnAxis(e,t){return d0.copy(e).applyQuaternion(this.quaternion),this.position.add(d0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(f0,e)}translateY(e){return this.translateOnAxis(p0,e)}translateZ(e){return this.translateOnAxis(m0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hc.copy(e):hc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(To,hc,this.up):gr.lookAt(hc,To,this.up),this.quaternion.setFromRotationMatrix(gr),r&&(gr.extractRotation(r.matrixWorld),ga.setFromRotationMatrix(gr),this.quaternion.premultiply(ga.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(g0),ya.child=e,this.dispatchEvent(ya),ya.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lv),Rd.child=e,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(g0),ya.child=e,this.dispatchEvent(ya),ya.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,Cv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Iv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bt.DEFAULT_UP=new P(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Le=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pv={type:"move"},Fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pv)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ng={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jr={h:0,s:0,l:0},dc={h:0,s:0,l:0};function kd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=je.workingColorSpace){if(e=If(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=kd(a,s,e+1/3),this.g=kd(a,s,e),this.b=kd(a,s,e-1/3)}return je.colorSpaceToWorking(this,r),this}setStyle(e,t=kt){function n(s){s!==void 0&&parseFloat(s)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=Ng[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return je.workingToColorSpace(Cn.copy(this),e),Math.round(lt(Cn.r*255,0,255))*65536+Math.round(lt(Cn.g*255,0,255))*256+Math.round(lt(Cn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,r=Cn.g,s=Cn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=kt){je.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,r=Cn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Jr),this.setHSL(Jr.h+e,Jr.s+t,Jr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jr),e.getHSL(dc);let n=zo(Jr.h,dc.h,t),r=zo(Jr.s,dc.s,t),s=zo(Jr.l,dc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ee;Ee.NAMES=Ng;var Vo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ee(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ds=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pi=new P,yr=new P,Cd=new P,_r=new P,_a=new P,xa=new P,y0=new P,Id=new P,Ld=new P,Pd=new P,Nd=new wt,Dd=new wt,Ud=new wt,Mr=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Pi.subVectors(e,t),r.cross(Pi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Pi.subVectors(r,t),yr.subVectors(n,t),Cd.subVectors(e,t);let a=Pi.dot(Pi),o=Pi.dot(yr),l=Pi.dot(Cd),c=yr.dot(yr),u=yr.dot(Cd),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,m=(a*u-o*l)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_r)===null?!1:_r.x>=0&&_r.y>=0&&_r.x+_r.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,_r)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_r.x),l.addScaledVector(a,_r.y),l.addScaledVector(o,_r.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Nd.setScalar(0),Dd.setScalar(0),Ud.setScalar(0),Nd.fromBufferAttribute(e,t),Dd.fromBufferAttribute(e,n),Ud.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Nd,s.x),a.addScaledVector(Dd,s.y),a.addScaledVector(Ud,s.z),a}static isFrontFacing(e,t,n,r){return Pi.subVectors(n,t),yr.subVectors(e,t),Pi.cross(yr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),yr.subVectors(this.a,this.b),Pi.cross(yr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;_a.subVectors(r,n),xa.subVectors(s,n),Id.subVectors(e,n);let l=_a.dot(Id),c=xa.dot(Id);if(l<=0&&c<=0)return t.copy(n);Ld.subVectors(e,r);let u=_a.dot(Ld),h=xa.dot(Ld);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(_a,a);Pd.subVectors(e,s);let f=_a.dot(Pd),m=xa.dot(Pd);if(m>=0&&f<=m)return t.copy(s);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(xa,o);let p=u*m-f*h;if(p<=0&&h-u>=0&&f-m>=0)return y0.subVectors(s,r),o=(h-u)/(h-u+(f-m)),t.copy(r).addScaledVector(y0,o);let g=1/(p+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(_a,a).addScaledVector(xa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ni):Ni.fromBufferAttribute(s,a),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fc.copy(n.boundingBox)),fc.applyMatrix4(e.matrixWorld),this.union(fc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ao),pc.subVectors(this.max,Ao),va.subVectors(e.a,Ao),ba.subVectors(e.b,Ao),Ma.subVectors(e.c,Ao),jr.subVectors(ba,va),Qr.subVectors(Ma,ba),Ts.subVectors(va,Ma);let t=[0,-jr.z,jr.y,0,-Qr.z,Qr.y,0,-Ts.z,Ts.y,jr.z,0,-jr.x,Qr.z,0,-Qr.x,Ts.z,0,-Ts.x,-jr.y,jr.x,0,-Qr.y,Qr.x,0,-Ts.y,Ts.x,0];return!Od(t,va,ba,Ma,pc)||(t=[1,0,0,0,1,0,0,0,1],!Od(t,va,ba,Ma,pc))?!1:(mc.crossVectors(jr,Qr),t=[mc.x,mc.y,mc.z],Od(t,va,ba,Ma,pc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xr=[new P,new P,new P,new P,new P,new P,new P,new P],Ni=new P,fc=new Kt,va=new P,ba=new P,Ma=new P,jr=new P,Qr=new P,Ts=new P,Ao=new P,pc=new P,mc=new P,As=new P;function Od(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){As.fromArray(i,s);let o=r.x*Math.abs(As.x)+r.y*Math.abs(As.y)+r.z*Math.abs(As.z),l=e.dot(As),c=t.dot(As),u=n.dot(As);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Qt=new P,gc=new Ue,Nv=0,zt=class extends Di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kf,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?eh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gc.fromBufferAttribute(this,t),gc.applyMatrix3(e),this.setXY(t,gc.x,gc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nf(e,this.array)}};var Wo=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xo=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dv=new Kt,wo=new P,zd=new P,Wn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dv.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(wo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(zd)),this.expandByPoint(wo.copy(e.center).sub(zd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Uv=0,xi=new Ge,Bd=new Bt,Sa=new P,ni=new Kt,Ro=new Kt,yn=new P,vt=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ov(e)?Xo:Wo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,n){return xi.makeTranslation(e,t,n),this.applyMatrix4(xi),this}scale(e,t,n){return xi.makeScale(e,t,n),this.applyMatrix4(xi),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ro.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(ni.min,Ro.min),ni.expandByPoint(yn),yn.addVectors(ni.max,Ro.max),ni.expandByPoint(yn)):(ni.expandByPoint(Ro.min),ni.expandByPoint(Ro.max))}ni.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)yn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(yn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yn.fromBufferAttribute(o,c),l&&(Sa.fromBufferAttribute(e,c),yn.add(Sa)),r=Math.max(r,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new P,l[k]=new P;let u=new P,h=new P,d=new P,f=new Ue,m=new Ue,_=new Ue,p=new P,g=new P;function x(k,R,N){c[k]=c[R]=c[N]=1,u.fromBufferAttribute(n,k),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,N),f.fromBufferAttribute(s,k),m.fromBufferAttribute(s,R),_.fromBufferAttribute(s,N),h.sub(u),d.sub(u),m.sub(f),_.sub(f);let B=1/(m.x*_.y-_.x*m.y);isFinite(B)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(B),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(B),o[k].add(p),o[R].add(p),o[N].add(p),l[k].add(g),l[R].add(g),l[N].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let k=0,R=S.length;k<R;++k){let N=S[k],B=N.start,K=N.count;for(let L=B,U=B+K;L<U;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new P,E=new P,A=new P,y=new P;function b(k){A.fromBufferAttribute(r,k),y.copy(A);let R=o[k];v.copy(R),v.sub(A.multiplyScalar(A.dot(R))).normalize(),E.crossVectors(y,R);let B=E.dot(l[k])<0?-1:1;a.setXYZW(k,v.x,v.y,v.z,B)}for(let k=0,R=n.count;k<R;++k)c[k]&&b(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new P,s=new P,a=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let g=0;g<u;g++)d[m++]=c[f++]}return new zt(d,u,h)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kf,this.updateRanges=[],this.version=0,this.uuid=er()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=er()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var zn=new P,Ki=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?eh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nf(e,this.data.array)}},Fd=new P,Ov=new P,zv=new We,ii=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Fd.subVectors(n,t).cross(Ov.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Fd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zv.getNormalMatrix(e),r=this.coplanarPoint(Fd).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bv=0,xn=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=er(),this.name="",this.type="Material",this.blending=Za,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cf,this.blendDst=uf,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bc,this.stencilZFail=Bc,this.stencilZPass=Bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Us=class extends xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ea,ko=new P,Ta=new P,Aa=new P,wa=new Ue,Co=new Ue,Dg=new Ge,yc=new P,Io=new P,_c=new P,x0=new Ue,Hd=new Ue,v0=new Ue,Ha=class extends Bt{constructor(e=new Us){if(super(),this.isSprite=!0,this.type="Sprite",Ea===void 0){Ea=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tr(t,5);Ea.setIndex([0,1,2,0,2,3]),Ea.setAttribute("position",new Ki(n,3,0,!1)),Ea.setAttribute("uv",new Ki(n,2,3,!1))}this.geometry=Ea,this.material=e,this.center=new Ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ta.setFromMatrixScale(this.matrixWorld),Dg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Aa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ta.multiplyScalar(-Aa.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;xc(yc.set(-.5,-.5,0),Aa,a,Ta,r,s),xc(Io.set(.5,-.5,0),Aa,a,Ta,r,s),xc(_c.set(.5,.5,0),Aa,a,Ta,r,s),x0.set(0,0),Hd.set(1,0),v0.set(1,1);let o=e.ray.intersectTriangle(yc,Io,_c,!1,ko);if(o===null&&(xc(Io.set(-.5,.5,0),Aa,a,Ta,r,s),Hd.set(0,1),o=e.ray.intersectTriangle(yc,_c,Io,!1,ko),o===null))return;let l=e.ray.origin.distanceTo(ko);l<e.near||l>e.far||t.push({distance:l,point:ko.clone(),uv:Mr.getInterpolation(ko,yc,Io,_c,x0,Hd,v0,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function xc(i,e,t,n,r,s){wa.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Co.x=s*wa.x-r*wa.y,Co.y=r*wa.x+s*wa.y):Co.copy(wa),i.copy(e),i.x+=Co.x,i.y+=Co.y,i.applyMatrix4(Dg)}var vr=new P,Gd=new P,vc=new P,bc=new P,is=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Gd.copy(e).add(t).multiplyScalar(.5),vc.copy(t).sub(e).normalize(),bc.copy(this.origin).sub(Gd);let s=e.distanceTo(t)*.5,a=-this.direction.dot(vc),o=bc.dot(this.direction),l=-bc.dot(vc),c=bc.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*l-o,d=a*o-l,m=s*u,h>=0)if(d>=-m)if(d<=m){let _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Gd).addScaledVector(vc,d),f}intersectSphere(e,t){if(e.radius<0)return null;vr.subVectors(e.center,this.origin);let n=vr.dot(this.direction),r=vr.dot(vr)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,_=t.y-a.y,p=t.z-a.z,g=n.x-a.x,x=n.y-a.y,S=n.z-a.z,v=Math.abs(l),E=Math.abs(c),A=Math.abs(u),y,b,k,R,N,B,K,L,U,z,H,Q;if(v>=E&&v>=A?(k=l,B=h,U=m,Q=g,l>=0?(y=c,b=u,R=d,N=f,K=_,L=p,z=x,H=S):(y=u,b=c,R=f,N=d,K=p,L=_,z=S,H=x)):E>=A?(k=c,B=d,U=_,Q=x,c>=0?(y=u,b=l,R=f,N=h,K=p,L=m,z=S,H=g):(y=l,b=u,R=h,N=f,K=m,L=p,z=g,H=S)):(k=u,B=f,U=p,Q=S,u>=0?(y=l,b=c,R=h,N=d,K=m,L=_,z=g,H=x):(y=c,b=l,R=d,N=h,K=_,L=m,z=x,H=g)),k===0)return null;let G=y/k,C=b/k,F=1/k,Z=R-G*B,re=N-C*B,V=K-G*U,te=L-C*U,le=z-G*Q,oe=H-C*Q,ae=le*te-oe*V,Se=Z*oe-re*le,yt=V*re-te*Z;if(r){if(ae<0||Se<0||yt<0)return null}else if((ae<0||Se<0||yt<0)&&(ae>0||Se>0||yt>0))return null;let Fe=ae+Se+yt;if(Fe===0)return null;let _t=F*(ae*B+Se*U+yt*Q);return(Fe>0?_t<0:_t>0)?null:this.at(_t/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},b0=new Ge,ws=new is,Mc=new Wn,M0=new P,Sc=new P,Ec=new P,Tc=new P,Vd=new P,Ac=new P,S0=new P,wc=new P,ve=class extends Bt{constructor(e=new vt,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ac.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(Vd.fromBufferAttribute(h,e),a?Ac.addScaledVector(Vd,u):Ac.addScaledVector(Vd.sub(t),u))}t.add(Ac)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(s),ws.copy(e.ray).recast(e.near),!(Mc.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Mc,M0)===null||ws.origin.distanceToSquared(M0)>(e.far-e.near)**2))&&(b0.copy(s).invert(),ws.copy(e.ray).applyMatrix4(b0),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),S=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,E=S;v<E;v+=3){let A=o.getX(v),y=o.getX(v+1),b=o.getX(v+2);r=Rc(this,g,e,n,c,u,h,A,y,b),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let x=o.getX(p),S=o.getX(p+1),v=o.getX(p+2);r=Rc(this,a,e,n,c,u,h,x,S,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),S=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,E=S;v<E;v+=3){let A=v,y=v+1,b=v+2;r=Rc(this,g,e,n,c,u,h,A,y,b),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let x=p,S=p+1,v=p+2;r=Rc(this,a,e,n,c,u,h,x,S,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Fv(i,e,t,n,r,s,a,o){let l;if(e.side===Tn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===ji,o),l===null)return null;wc.copy(o),wc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wc);return c<t.near||c>t.far?null:{distance:c,point:wc.clone(),object:i}}function Rc(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Sc),i.getVertexPosition(l,Ec),i.getVertexPosition(c,Tc);let u=Fv(i,e,t,n,Sc,Ec,Tc,S0);if(u){let h=new P;Mr.getBarycoord(S0,Sc,Ec,Tc,h),r&&(u.uv=Mr.getInterpolatedAttribute(r,o,l,c,h,new Ue)),s&&(u.uv1=Mr.getInterpolatedAttribute(s,o,l,c,h,new Ue)),a&&(u.normal=Mr.getInterpolatedAttribute(a,o,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Mr.getNormal(Sc,Ec,Tc,d.normal),u.face=d,u.barycoord=h}return u}var Lo=new wt,E0=new wt,T0=new wt,Hv=new wt,A0=new Ge,kc=new P,Wd=new Wn,w0=new Ge,Xd=new is,$o=class extends ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qd,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kc),this.boundingBox.expandByPoint(kc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,kc),this.boundingSphere.expandByPoint(kc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wd.copy(this.boundingSphere),Wd.applyMatrix4(r),e.ray.intersectsSphere(Wd)!==!1&&(w0.copy(r).invert(),Xd.copy(e.ray).applyMatrix4(w0),!(this.boundingBox!==null&&Xd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_g?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;E0.fromBufferAttribute(r.attributes.skinIndex,e),T0.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Lo.copy(t),t.set(0,0,0,0)):(Lo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Lo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=T0.getComponent(s);if(a!==0){let o=E0.getComponent(s);A0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Hv.copy(Lo).applyMatrix4(A0),a)}}return t.isVector4&&(t.w=Lo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ga=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yi=class extends cn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Lt,u=Lt,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},R0=new Ge,Gv=new Ge,Ko=class i{constructor(e=[],t=[]){this.uuid=er(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Gv;R0.multiplyMatrices(o,t[s]),R0.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Yi(t,e,e,In,ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(Ne("Skeleton: No bone found with UUID:",s),a=new Ga),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Ar=class extends zt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ra=new Ge,k0=new Ge,Cc=[],C0=new Kt,Vv=new Ge,Po=new ve,No=new Wn,rs=class extends ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Vv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ra),C0.copy(e.boundingBox).applyMatrix4(Ra),this.boundingBox.union(C0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ra),No.copy(e.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union(No)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Po.geometry=this.geometry,Po.material=this.material,Po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(n),e.ray.intersectsSphere(No)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ra),k0.multiplyMatrices(n,Ra),Po.matrixWorld=k0,Po.raycast(e,Cc);for(let a=0,o=Cc.length;a<o;a++){let l=Cc[a];l.instanceId=s,l.object=this,t.push(l)}Cc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(r*this.count),r,this.count,_u,ci));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rs=new Wn,Wv=new Ue(.5,.5),Ic=new P,ss=class{constructor(e=new ii,t=new ii,n=new ii,r=new ii,s=new ii,a=new ii){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],m=s[8],_=s[9],p=s[10],g=s[11],x=s[12],S=s[13],v=s[14],E=s[15];if(r[0].setComponents(c-a,f-u,g-m,E-x).normalize(),r[1].setComponents(c+a,f+u,g+m,E+x).normalize(),r[2].setComponents(c+o,f+h,g+_,E+S).normalize(),r[3].setComponents(c-o,f-h,g-_,E-S).normalize(),n)r[4].setComponents(l,d,p,v).normalize(),r[5].setComponents(c-l,f-d,g-p,E-v).normalize();else if(r[4].setComponents(c-l,f-d,g-p,E-v).normalize(),t===bi)r[5].setComponents(c+l,f+d,g+p,E+v).normalize();else if(t===Da)r[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=Wv.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ic.x=r.normal.x>0?e.max.x:e.min.x,Ic.y=r.normal.y>0?e.max.y:e.min.y,Ic.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},I0=new Ge,Zc=class i{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];I0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ss),n[r].setFromProjectionMatrix(I0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ss),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wr=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jc=new P,jc=new P,L0=new Ge,Do=new is,Lc=new Wn,$d=new P,P0=new P,Rr=class extends Bt{constructor(e=new vt,t=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Jc.fromBufferAttribute(t,r-1),jc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Jc.distanceTo(jc);e.setAttribute("lineDistance",new Ze(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(r),Lc.radius+=s,e.ray.intersectsSphere(Lc)===!1)return;L0.copy(r).invert(),Do.copy(e.ray).applyMatrix4(L0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,p=m-1;_<p;_+=c){let g=u.getX(_),x=u.getX(_+1),S=Pc(this,e,Do,l,g,x,_);S&&t.push(S)}if(this.isLineLoop){let _=u.getX(m-1),p=u.getX(f),g=Pc(this,e,Do,l,_,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=f,p=m-1;_<p;_+=c){let g=Pc(this,e,Do,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Pc(this,e,Do,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Pc(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Jc.fromBufferAttribute(o,r),jc.fromBufferAttribute(o,s),t.distanceSqToSegment(Jc,jc,$d,P0)>n)return;$d.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($d);if(!(c<e.near||c>e.far))return{distance:c,point:P0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var N0=new P,D0=new P,Va=class extends Rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)N0.fromBufferAttribute(t,r),D0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+N0.distanceTo(D0);e.setAttribute("lineDistance",new Ze(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yo=class extends Rr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wa=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},U0=new Ge,Jd=new is,Nc=new Wn,Dc=new P,qo=class extends Bt{constructor(e=new vt,t=new Wa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(r),Nc.radius+=s,e.ray.intersectsSphere(Nc)===!1)return;U0.copy(r).invert(),Jd.copy(e.ray).applyMatrix4(U0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,_=f;m<_;m++){let p=c.getX(m);Dc.fromBufferAttribute(h,p),O0(Dc,p,l,r,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,_=f;m<_;m++)Dc.fromBufferAttribute(h,m),O0(Dc,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function O0(i,e,t,n,r,s,a){let o=Jd.distanceSqToPoint(i);if(o<t){let l=new P;Jd.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Zo=class extends cn{constructor(e=[],t=Ks,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jo=class extends cn{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kr=class extends cn{constructor(e,t,n=Oi,r,s,a,o=Lt,l=Lt,c,u=Er,h=1){if(u!==Er&&u!==zr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},jo=class extends kr{constructor(e,t=Oi,n=Ks,r,s,a=Lt,o=Lt,l,c=Er){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qo=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ke=class i extends vt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,r,a,2),m("x","z","y",1,-1,e,n,-t,r,a,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(h,2));function m(_,p,g,x,S,v,E,A,y,b,k){let R=v/y,N=E/b,B=v/2,K=E/2,L=A/2,U=y+1,z=b+1,H=0,Q=0,G=new P;for(let C=0;C<z;C++){let F=C*N-K;for(let Z=0;Z<U;Z++){let re=Z*R-B;G[_]=re*x,G[p]=F*S,G[g]=L,c.push(G.x,G.y,G.z),G[_]=0,G[p]=0,G[g]=A>0?1:-1,u.push(G.x,G.y,G.z),h.push(Z/y),h.push(1-C/b),H+=1}}for(let C=0;C<b;C++)for(let F=0;F<y;F++){let Z=d+F+U*C,re=d+F+U*(C+1),V=d+(F+1)+U*(C+1),te=d+(F+1)+U*C;l.push(Z,re,te),l.push(re,V,te),Q+=6}o.addGroup(f,Q,k),f+=Q,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},el=class i extends vt{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,m=n*2+s,_=r+1,p=new P,g=new P;for(let x=0;x<=m;x++){let S=0,v=0,E=0,A=0;if(x<=n){let k=x/n,R=k*Math.PI/2;v=-u-e*Math.cos(R),E=e*Math.sin(R),A=-e*Math.cos(R),S=k*h}else if(x<=n+s){let k=(x-n)/s;v=-u+k*t,E=e,A=0,S=h+k*d}else{let k=(x-n-s)/n,R=k*Math.PI/2;v=u+e*Math.sin(R),E=e*Math.cos(R),A=e*Math.sin(R),S=h+d+k*h}let y=Math.max(0,Math.min(1,S/f)),b=0;x===0?b=.5/r:x===m&&(b=-.5/r);for(let k=0;k<=r;k++){let R=k/r,N=R*Math.PI*2,B=Math.sin(N),K=Math.cos(N);g.x=-E*K,g.y=v,g.z=E*B,o.push(g.x,g.y,g.z),p.set(-E*K,A,E*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+b,y)}if(x>0){let k=(x-1)*_;for(let R=0;R<r;R++){let N=k+R,B=k+R+1,K=x*_+R,L=x*_+R+1;a.push(N,B,K),a.push(B,L,K)}}}this.setIndex(a),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Os=class i extends vt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new P,u=new Ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ct=class i extends vt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],m=0,_=[],p=n/2,g=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function x(){let v=new P,E=new P,A=0,y=(t-e)/n;for(let b=0;b<=s;b++){let k=[],R=b/s,N=R*(t-e)+e;for(let B=0;B<=r;B++){let K=B/r,L=K*l+o,U=Math.sin(L),z=Math.cos(L);E.x=N*U,E.y=-R*n+p,E.z=N*z,h.push(E.x,E.y,E.z),v.set(U,y,z).normalize(),d.push(v.x,v.y,v.z),f.push(K,1-R),k.push(m++)}_.push(k)}for(let b=0;b<r;b++)for(let k=0;k<s;k++){let R=_[k][b],N=_[k+1][b],B=_[k+1][b+1],K=_[k][b+1];(e>0||k!==0)&&(u.push(R,N,K),A+=3),(t>0||k!==s-1)&&(u.push(N,B,K),A+=3)}c.addGroup(g,A,0),g+=A}function S(v){let E=m,A=new Ue,y=new P,b=0,k=v===!0?e:t,R=v===!0?1:-1;for(let B=1;B<=r;B++)h.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),m++;let N=m;for(let B=0;B<=r;B++){let L=B/r*l+o,U=Math.cos(L),z=Math.sin(L);y.x=k*z,y.y=p*R,y.z=k*U,h.push(y.x,y.y,y.z),d.push(0,R,0),A.x=U*.5+.5,A.y=z*.5*R+.5,f.push(A.x,A.y),m++}for(let B=0;B<r;B++){let K=E+B,L=N+B;v===!0?u.push(L,L+1,K):u.push(L+1,L,K),b+=3}c.addGroup(g,b,v===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xn=class i extends Ct{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xa=class i extends vt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(s.slice(),3)),this.setAttribute("uv",new Ze(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new P,v=new P,E=new P;for(let A=0;A<t.length;A+=3)f(t[A+0],S),f(t[A+1],v),f(t[A+2],E),l(S,v,E,x)}function l(x,S,v,E){let A=E+1,y=[];for(let b=0;b<=A;b++){y[b]=[];let k=x.clone().lerp(v,b/A),R=S.clone().lerp(v,b/A),N=A-b;for(let B=0;B<=N;B++)B===0&&b===A?y[b][B]=k:y[b][B]=k.clone().lerp(R,B/N)}for(let b=0;b<A;b++)for(let k=0;k<2*(A-b)-1;k++){let R=Math.floor(k/2);k%2===0?(d(y[b][R+1]),d(y[b+1][R]),d(y[b][R])):(d(y[b][R+1]),d(y[b+1][R+1]),d(y[b+1][R]))}}function c(x){let S=new P;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(x),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function u(){let x=new P;for(let S=0;S<s.length;S+=3){x.x=s[S+0],x.y=s[S+1],x.z=s[S+2];let v=p(x)/2/Math.PI+.5,E=g(x)/Math.PI+.5;a.push(v,1-E)}m(),h()}function h(){for(let x=0;x<a.length;x+=6){let S=a[x+0],v=a[x+2],E=a[x+4],A=Math.max(S,v,E),y=Math.min(S,v,E);A>.9&&y<.1&&(S<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,S){let v=x*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function m(){let x=new P,S=new P,v=new P,E=new P,A=new Ue,y=new Ue,b=new Ue;for(let k=0,R=0;k<s.length;k+=9,R+=6){x.set(s[k+0],s[k+1],s[k+2]),S.set(s[k+3],s[k+4],s[k+5]),v.set(s[k+6],s[k+7],s[k+8]),A.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),E.copy(x).add(S).add(v).divideScalar(3);let N=p(E);_(A,R+0,x,N),_(y,R+2,S,N),_(b,R+4,v,N)}}function _(x,S,v,E){E<0&&x.x===1&&(a[S]=x.x-1),v.x===0&&v.z===0&&(a[S]=E/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},$a=class i extends Xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var qi=class i extends Xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ai=class i extends Xa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Mi=class i extends vt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,f=[],m=[],_=[],p=[];for(let g=0;g<u;g++){let x=g*d-a;for(let S=0;S<c;S++){let v=S*h-s;m.push(v,-x,0),_.push(0,0,1),p.push(S/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let S=x+c*g,v=x+c*(g+1),E=x+1+c*(g+1),A=x+1+c*g;f.push(S,v,A),f.push(v,E,A)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},oi=class i extends vt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/r,f=new P,m=new Ue;for(let _=0;_<=r;_++){for(let p=0;p<=n;p++){let g=s+p/n*a;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let _=0;_<r;_++){let p=_*(n+1);for(let g=0;g<n;g++){let x=g+p,S=x,v=x+n+1,E=x+n+2,A=x+1;o.push(S,v,A),o.push(v,E,A)}}this.setIndex(o),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var en=class i extends vt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new P,d=new P,f=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let x=[],S=g/n,v=a+S*o,E=e*Math.cos(v),A=Math.sqrt(e*e-E*E),y=0;g===0&&a===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let k=b/t,R=r+k*s;h.x=-A*Math.cos(R),h.y=E,h.z=A*Math.sin(R),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(k+y,1-S),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let S=u[g][x+1],v=u[g][x],E=u[g+1][x],A=u[g+1][x+1];(g!==0||a>0)&&f.push(S,v,A),(g!==n-1||l<Math.PI)&&f.push(v,E,A)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zs=class i extends vt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],h=[],d=new P,f=new P,m=new P;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let g=0;g<=r;g++){let x=g/r*s;f.x=(e+t*Math.cos(p))*Math.cos(x),f.y=(e+t*Math.cos(p))*Math.sin(x),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(f,d).normalize(),u.push(m.x,m.y,m.z),h.push(g/r),h.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=r;p++){let g=(r+1)*_+p-1,x=(r+1)*(_-1)+p-1,S=(r+1)*(_-1)+p,v=(r+1)*_+p;l.push(g,x,v),l.push(x,S,v)}this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(z0(r))r.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(z0(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=Js(i[t]);for(let r in n)e[r]=n[r]}return e}function z0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Df(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Ug={clone:Js,merge:Ln},$v=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zi=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$v,this.fragmentShader=Kv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=Xv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(r.value);break;case"v3":this.uniforms[n].value=new P().fromArray(r.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new We().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qc=class extends Zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bs=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zs,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bn=class extends Bs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ui=class extends xn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ee(16777215),this.specular=new Ee(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zs,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cr=class extends xn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ee(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zs,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=class extends xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zs,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},eu=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tu=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ts(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Yv(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function B0(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function qv(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Ji=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nu=class extends Ji{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ks,endingEnd:ks}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cs:s=e,o=2*t-n;break;case Bo:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cs:a=e,l=2*n-t;break;case Bo:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(r-t),_=m*m,p=_*m,g=-d*p+2*d*_-d*m,x=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*m+1,S=(-1-f)*p+(1.5+f)*_+.5*m,v=f*p-f*_;for(let E=0;E!==o;++E)s[E]=g*a[u+E]+x*a[c+E]+S*a[l+E]+v*a[h+E];return s}},tl=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[c+d]*h+a[l+d]*u;return s}},iu=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ru=class extends Ji{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(r-t),_=1-m;for(let p=0;p!==o;++p)s[p]=a[c+p]*_+a[l+p]*m;return s}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let _=a[c+m],p=a[l+m],g=f*d+m*2,x=h[g],S=h[g+1],v=e*d+m*2,E=u[v],A=u[v+1],y=Jv(n,t,x,E,r);s[m]=Og(y,_,S,A,p)}return s}};function Og(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Zv(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Jv(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Og(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Zv(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var $n=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ts(t,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ts(e.times,Array),values:ts(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Uo(e.settings)&&(n.settings={inTangents:ts(e.settings.inTangents,Array),outTangents:ts(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ru(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ps:t=this.InterpolantFactoryMethodLinear;break;case zc:t=this.InterpolantFactoryMethodSmooth;break;case Zd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ps;case this.InterpolantFactoryMethodSmooth:return zc;case this.InterpolantFactoryMethodBezier:return Zd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Uo(this.settings)&&(F0(this.settings.inTangents,e),F0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Uo(this.settings)&&(H0(this.settings.inTangents,e),H0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&lv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===zc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let _=t[h+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Uo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function F0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function H0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Ps;var Ir=class extends $n{constructor(e,t,n){super(e,t,n)}};Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=Ls;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends $n{constructor(e,t,n,r){super(e,t,n,r)}};nl.prototype.ValueTypeName="color";var Lr=class extends $n{constructor(e,t,n,r){super(e,t,n,r)}};Lr.prototype.ValueTypeName="number";var su=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)_n.slerpFlat(s,0,a,c-o,a,c,l);return s}},Pr=class extends $n{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends $n{constructor(e,t,n){super(e,t,n)}};Nr.prototype.ValueTypeName="string";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=Ls;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends $n{constructor(e,t,n,r){super(e,t,n,r)}};as.prototype.ValueTypeName="vector";var Fs=class{constructor(e="",t=-1,n=[],r=Qu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=er(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Qv(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push($n.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=Yv(l);l=B0(l,1,u),c=B0(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Lr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let h=u[1],d=r[h];d||(r[h]=d=[]),d.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function jv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Lr;case"vector":case"vector2":case"vector3":case"vector4":return as;case"color":return nl;case"quaternion":return Pr;case"bool":case"boolean":return Ir;case"string":return Nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Qv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=jv(i.type);if(i.times===void 0){let n=[],r=[];qv(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Uo(i.settings)&&(t.settings={inTangents:ts(i.settings.inTangents,Float32Array),outTangents:ts(i.settings.outTangents,Float32Array)}),t}var $i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(G0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!G0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function G0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var au=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zg=new au,Si=class{constructor(e){this.manager=e!==void 0?e:zg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Si.DEFAULT_MATERIAL_NAME="__DEFAULT";var br={},jd=class extends Error{constructor(e,t){super(e),this.response=t}},Dr=class extends Si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=$i.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(br[e]!==void 0){br[e].push({onLoad:t,onProgress:n,onError:r});return}br[e]=[],br[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=br[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,_=0,p=new ReadableStream({start(g){x();function x(){h.read().then(({done:S,value:v})=>{if(S)g.close();else{_+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let A=0,y=u.length;A<y;A++){let b=u[A];b.onProgress&&b.onProgress(E)}g.enqueue(v),x()}},S=>{g.error(S)})}}});return new Response(p)}else throw new jd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{$i.add(`file:${e}`,c);let u=br[e];delete br[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=br[e];if(u===void 0)throw this.manager.itemError(e),c;delete br[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ka=new WeakMap,ou=class extends Si{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=$i.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=ka.get(a);h===void 0&&(h=[],ka.set(a,h)),h.push({onLoad:t,onError:r})}return a}let o=Ua("img");function l(){u(),t&&t(this);let h=ka.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}ka.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),$i.remove(`image:${e}`);let d=ka.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}ka.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$i.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var il=class extends Si{constructor(e){super(e)}load(e,t,n,r){let s=new cn,a=new ou(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Hs=class extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gs=class extends Hs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kd=new Ge,V0=new P,W0=new P,Ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;V0.setFromMatrixPosition(e.matrixWorld),t.position.copy(V0),W0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(W0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Kd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Kd,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Da||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Kd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uc=new P,Oc=new _n,Xi=new P,rl=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uc,Oc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Oc,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Uc,Oc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Oc,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new P,X0=new Ue,$0=new Ue,on=class extends rl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,X0,$0),t.subVectors($0,X0)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qd=class extends Ka{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ns*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},sl=class extends Hs{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Qd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ef=class extends Ka{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Vs=class extends Hs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ef}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ur=class extends rl{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tf=class extends Ka{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends Hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new tf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var li=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Yd=new WeakMap,al=class extends Si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=$i.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{Yd.has(a)===!0?(r&&r(Yd.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return $i.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Yd.set(l,c),$i.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});$i.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ca=-90,Ia=1,Ya=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new on(Ca,Ia,e,t);r.layers=this.layers,this.add(r);let s=new on(Ca,Ia,e,t);s.layers=this.layers,this.add(s);let a=new on(Ca,Ia,e,t);a.layers=this.layers,this.add(a);let o=new on(Ca,Ia,e,t);o.layers=this.layers,this.add(o);let l=new on(Ca,Ia,e,t);l.layers=this.layers,this.add(l);let c=new on(Ca,Ia,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Da)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},lu=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,a;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==r;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,a=r;s!==a;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,r){_n.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let a=this._workIndex*s;_n.multiplyQuaternionsFlat(e,a,e,t,e,n),_n.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,s){let a=1-r;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*r}}},Uf="\\[\\]\\.:\\/",eb=new RegExp("["+Uf+"]","g"),Of="[^"+Uf+"]",tb="[^"+Uf.replace("\\.","")+"]",nb=/((?:WC+[\/:])*)/.source.replace("WC",Of),ib=/(WCOD+)?/.source.replace("WCOD",tb),rb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Of),sb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Of),ab=new RegExp("^"+nb+ib+rb+sb+"$"),ob=["material","materials","bones","map"],nf=class{constructor(e,t,n){let r=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(eb,"")}static parseTrackName(e){let t=ab.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ob.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=nf;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uu=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:ks,endingEnd:ks};for(let c=0;c!==a;++c){let u=s[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=xg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let r=this._clip.duration,s=e._clip.duration,a=s/r,o=r/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case bg:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Qu:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,a=n===vg;if(e===0)return s===-1?r:a&&(s&1)===1?t-r:r;if(n===ju){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let o=Math.floor(r/t);r-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=r;if(a&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Cs,r.endingEnd=Cs):(e?r.endingStart=this.zeroSlopeAtStart?Cs:ks:r.endingStart=Bo,t?r.endingEnd=this.zeroSlopeAtEnd?Cs:ks:r.endingEnd=Bo)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},lb=new Float32Array(1),ol=class extends Di{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){let d=r[h],f=d.name,m=u[f];if(m!==void 0)++m.referenceCount,a[h]=m;else{if(m=a[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}let _=t&&t._propertyBindings[h].binding.parsedPath;m=new cu(Rt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),a[h]=m}o[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new tl(new Float32Array(2),new Float32Array(2),1,lb),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,a=typeof e=="string"?Fs.findByName(r,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Qu),l!==void 0){let h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new uu(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,s),u}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?Fs.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var K0=new Ge,ll=class{constructor(e,t,n=0,r=1/0){this.ray=new is(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ba,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return K0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(K0),this}intersectObject(e,t=!0,n=[]){return rf(e,this,n,t),n.sort(Y0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)rf(e[r],this,n,t);return n.sort(Y0),n}};function Y0(i,e){return i.distance-e.distance}function rf(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)rf(s[a],e,t,!0)}}var Vf=class Vf{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Vf.prototype.isMatrix2=!0;var sf=Vf;var cl=class extends Va{constructor(e=10,t=10,n=4473924,r=8947848){n=new Ee(n),r=new Ee(r);let s=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,m=-o;d<=t;d++,m+=a){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);let _=d===s?n:r;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}let u=new vt;u.setAttribute("position",new Ze(l,3)),u.setAttribute("color",new Ze(c,3));let h=new wr({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function zf(i,e,t,n){let r=cb(n);switch(t){case Sf:return i*e;case _u:return i*e/r.components*r.byteLength;case xu:return i*e/r.components*r.byteLength;case os:return i*e*2/r.components*r.byteLength;case vu:return i*e*2/r.components*r.byteLength;case Ef:return i*e*3/r.components*r.byteLength;case In:return i*e*4/r.components*r.byteLength;case bu:return i*e*4/r.components*r.byteLength;case dl:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Su:case Tu:return Math.max(i,16)*Math.max(e,8)/4;case Mu:case Eu:return Math.max(i,8)*Math.max(e,8)/2;case Au:case wu:case ku:case Cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ru:case gl:case Iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Du:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $u:case Ku:case Yu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qu:case Zu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yl:case Ju:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cb(i){switch(i){case Kn:case xf:return{byteLength:1,components:1};case Qa:case vf:case zi:return{byteLength:2,components:1};case gu:case yu:return{byteLength:2,components:4};case Oi:case mu:case ci:return{byteLength:4,components:1};case bf:case Mf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ay(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function hb(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var db=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fb=`#ifdef USE_ALPHAHASH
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
#endif`,pb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_b=`#ifdef USE_AOMAP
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
#endif`,xb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vb=`#ifdef USE_BATCHING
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
#endif`,bb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tb=`#ifdef USE_IRIDESCENCE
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
#endif`,Ab=`#ifdef USE_BUMPMAP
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
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Db=`#define PI 3.141592653589793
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
} // validated`,Ub=`vec3 transformedNormal = objectNormal;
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
#endif`,Ob=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vb=`#ifdef USE_ENVMAP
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
#endif`,Wb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xb=`#ifdef USE_ENVMAP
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
#endif`,$b=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kb=`#ifdef USE_ENVMAP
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
#endif`,Yb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jb=`#ifdef USE_GRADIENTMAP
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
}`,Qb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,iM=`#ifdef USE_ENVMAP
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
#endif`,rM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,aM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lM=`PhysicalMaterial material;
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
#endif`,cM=`uniform sampler2D dfgLUT;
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
}`,uM=`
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
#endif`,hM=`#if defined( RE_IndirectDiffuse )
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
#endif`,dM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_M=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bM=`#if defined( USE_POINTS_UV )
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
#endif`,MM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,SM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,EM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,TM=`#if defined( USE_MORPHCOLORS )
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
#endif`,AM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wM=`#ifdef USE_MORPHTARGETS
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
#endif`,RM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,CM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,IM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,NM=`#ifdef USE_NORMALMAP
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
#endif`,DM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,UM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,OM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,HM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,XM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$M=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,YM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ZM=`float getShadowMask() {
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
}`,JM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jM=`#ifdef USE_SKINNING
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
#endif`,QM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eS=`#ifdef USE_SKINNING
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
#endif`,tS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sS=`#ifdef USE_TRANSMISSION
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
#endif`,aS=`#ifdef USE_TRANSMISSION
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
#endif`,oS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dS=`uniform sampler2D t2D;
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
}`,fS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pS=`uniform float backgroundBlurriness;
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
}`,mS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yS=`#include <common>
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
}`,_S=`#if DEPTH_PACKING == 3200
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
}`,xS=`#define DISTANCE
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
}`,vS=`#define DISTANCE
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
}`,bS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,MS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SS=`uniform float scale;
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
}`,ES=`uniform vec3 diffuse;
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
}`,TS=`#include <common>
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
}`,AS=`uniform vec3 diffuse;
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
}`,wS=`#define LAMBERT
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
}`,RS=`#define LAMBERT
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
}`,kS=`#define MATCAP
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
}`,CS=`#define MATCAP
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
}`,IS=`#define NORMAL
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
}`,LS=`#define NORMAL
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
}`,PS=`#define PHONG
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
}`,NS=`#define PHONG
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
}`,DS=`#define STANDARD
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
}`,US=`#define STANDARD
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
}`,OS=`#define TOON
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
}`,zS=`#define TOON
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
}`,BS=`uniform float size;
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
}`,FS=`uniform vec3 diffuse;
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
}`,HS=`#include <common>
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
}`,GS=`uniform vec3 color;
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
}`,VS=`uniform float rotation;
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
}`,WS=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:db,alphahash_pars_fragment:fb,alphamap_fragment:pb,alphamap_pars_fragment:mb,alphatest_fragment:gb,alphatest_pars_fragment:yb,aomap_fragment:_b,aomap_pars_fragment:xb,batching_pars_vertex:vb,batching_vertex:bb,begin_vertex:Mb,beginnormal_vertex:Sb,bsdfs:Eb,iridescence_fragment:Tb,bumpmap_pars_fragment:Ab,clipping_planes_fragment:wb,clipping_planes_pars_fragment:Rb,clipping_planes_pars_vertex:kb,clipping_planes_vertex:Cb,color_fragment:Ib,color_pars_fragment:Lb,color_pars_vertex:Pb,color_vertex:Nb,common:Db,defaultnormal_vertex:Ub,displacementmap_pars_vertex:Ob,displacementmap_vertex:zb,emissivemap_fragment:Bb,emissivemap_pars_fragment:Fb,colorspace_fragment:Hb,colorspace_pars_fragment:Gb,envmap_fragment:Vb,envmap_common_pars_fragment:Wb,envmap_pars_fragment:Xb,envmap_pars_vertex:$b,envmap_physical_pars_fragment:iM,envmap_vertex:Kb,fog_vertex:Yb,fog_pars_vertex:qb,fog_fragment:Zb,fog_pars_fragment:Jb,gradientmap_pars_fragment:jb,lightmap_pars_fragment:Qb,lights_lambert_fragment:eM,lights_lambert_pars_fragment:tM,lights_pars_begin:nM,lights_toon_fragment:rM,lights_toon_pars_fragment:sM,lights_phong_fragment:aM,lights_phong_pars_fragment:oM,lights_physical_fragment:lM,lights_physical_pars_fragment:cM,lights_fragment_begin:uM,lights_fragment_maps:hM,lights_fragment_end:dM,lightprobes_pars_fragment:fM,logdepthbuf_fragment:pM,logdepthbuf_pars_fragment:mM,logdepthbuf_pars_vertex:gM,logdepthbuf_vertex:yM,map_fragment:_M,map_pars_fragment:xM,map_particle_fragment:vM,map_particle_pars_fragment:bM,metalnessmap_fragment:MM,metalnessmap_pars_fragment:SM,morphinstance_vertex:EM,morphcolor_vertex:TM,morphnormal_vertex:AM,morphtarget_pars_vertex:wM,morphtarget_vertex:RM,normal_fragment_begin:kM,normal_fragment_maps:CM,normal_pars_fragment:IM,normal_pars_vertex:LM,normal_vertex:PM,normalmap_pars_fragment:NM,clearcoat_normal_fragment_begin:DM,clearcoat_normal_fragment_maps:UM,clearcoat_pars_fragment:OM,iridescence_pars_fragment:zM,opaque_fragment:BM,packing:FM,premultiplied_alpha_fragment:HM,project_vertex:GM,dithering_fragment:VM,dithering_pars_fragment:WM,roughnessmap_fragment:XM,roughnessmap_pars_fragment:$M,shadowmap_pars_fragment:KM,shadowmap_pars_vertex:YM,shadowmap_vertex:qM,shadowmask_pars_fragment:ZM,skinbase_vertex:JM,skinning_pars_vertex:jM,skinning_vertex:QM,skinnormal_vertex:eS,specularmap_fragment:tS,specularmap_pars_fragment:nS,tonemapping_fragment:iS,tonemapping_pars_fragment:rS,transmission_fragment:sS,transmission_pars_fragment:aS,uv_pars_fragment:oS,uv_pars_vertex:lS,uv_vertex:cS,worldpos_vertex:uS,background_vert:hS,background_frag:dS,backgroundCube_vert:fS,backgroundCube_frag:pS,cube_vert:mS,cube_frag:gS,depth_vert:yS,depth_frag:_S,distance_vert:xS,distance_frag:vS,equirect_vert:bS,equirect_frag:MS,linedashed_vert:SS,linedashed_frag:ES,meshbasic_vert:TS,meshbasic_frag:AS,meshlambert_vert:wS,meshlambert_frag:RS,meshmatcap_vert:kS,meshmatcap_frag:CS,meshnormal_vert:IS,meshnormal_frag:LS,meshphong_vert:PS,meshphong_frag:NS,meshphysical_vert:DS,meshphysical_frag:US,meshtoon_vert:OS,meshtoon_frag:zS,points_vert:BS,points_frag:FS,shadow_vert:HS,shadow_frag:GS,sprite_vert:VS,sprite_frag:WS},Ae={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},nr={basic:{uniforms:Ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Ln([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Ln([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ee(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Ln([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Ln([Ae.points,Ae.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Ln([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Ln([Ae.common,Ae.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Ln([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Ln([Ae.sprite,Ae.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Ln([Ae.common,Ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Ln([Ae.lights,Ae.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};nr.physical={uniforms:Ln([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var nh={r:0,b:0,g:0},XS=new Ge,oy=new We;oy.set(-1,0,0,0,1,0,0,0,1);function $S(i,e,t,n,r,s){let a=new Ee(0),o=r===!0?0:1,l,c,u=null,h=0,d=null;function f(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let v=x.backgroundBlurriness>0;S=e.get(S,v)}return S}function m(x){let S=!1,v=f(x);v===null?p(a,o):v&&v.isColor&&(p(v,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,S){let v=f(S);v&&v.isCubeTexture?(c===void 0&&(c=new ve(new Ke(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:Js(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(XS.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(oy),c.material.toneMapped=je.getTransfer(v.colorSpace)!==St,(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ve(new Mi(2,2),new Zi({name:"BackgroundMaterial",uniforms:Js(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=je.getTransfer(v.colorSpace)!==St,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,S){x.getRGB(nh,Df(i)),t.buffers.color.setClear(nh.r,nh.g,nh.b,S,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:m,addToRenderList:_,dispose:g}}function KS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(N,B,K,L,U){let z=!1,H=h(N,L,K,B);s!==H&&(s=H,c(s.object)),z=f(N,L,K,U),z&&m(N,L,K,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,v(N,B,K,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,B,K,L){let U=L.wireframe===!0,z=n[B.id];z===void 0&&(z={},n[B.id]=z);let H=N.isInstancedMesh===!0?N.id:0,Q=z[H];Q===void 0&&(Q={},z[H]=Q);let G=Q[K.id];G===void 0&&(G={},Q[K.id]=G);let C=G[U];return C===void 0&&(C=d(l()),G[U]=C),C}function d(N){let B=[],K=[],L=[];for(let U=0;U<t;U++)B[U]=0,K[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:K,attributeDivisors:L,object:N,attributes:{},index:null}}function f(N,B,K,L){let U=s.attributes,z=B.attributes,H=0,Q=K.getAttributes();for(let G in Q)if(Q[G].location>=0){let F=U[G],Z=z[G];if(Z===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),F===void 0||F.attribute!==Z||Z&&F.data!==Z.data)return!0;H++}return s.attributesNum!==H||s.index!==L}function m(N,B,K,L){let U={},z=B.attributes,H=0,Q=K.getAttributes();for(let G in Q)if(Q[G].location>=0){let F=z[G];F===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(F=N.instanceColor));let Z={};Z.attribute=F,F&&F.data&&(Z.data=F.data),U[G]=Z,H++}s.attributes=U,s.attributesNum=H,s.index=L}function _(){let N=s.newAttributes;for(let B=0,K=N.length;B<K;B++)N[B]=0}function p(N){g(N,0)}function g(N,B){let K=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;K[N]=1,L[N]===0&&(i.enableVertexAttribArray(N),L[N]=1),U[N]!==B&&(i.vertexAttribDivisor(N,B),U[N]=B)}function x(){let N=s.newAttributes,B=s.enabledAttributes;for(let K=0,L=B.length;K<L;K++)B[K]!==N[K]&&(i.disableVertexAttribArray(K),B[K]=0)}function S(N,B,K,L,U,z,H){H===!0?i.vertexAttribIPointer(N,B,K,U,z):i.vertexAttribPointer(N,B,K,L,U,z)}function v(N,B,K,L){_();let U=L.attributes,z=K.getAttributes(),H=B.defaultAttributeValues;for(let Q in z){let G=z[Q];if(G.location>=0){let C=U[Q];if(C===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(C=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(C=N.instanceColor)),C!==void 0){let F=C.normalized,Z=C.itemSize,re=e.get(C);if(re===void 0)continue;let V=re.buffer,te=re.type,le=re.bytesPerElement,oe=te===i.INT||te===i.UNSIGNED_INT||C.gpuType===mu;if(C.isInterleavedBufferAttribute){let ae=C.data,Se=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,yt=C.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Fe=0;Fe<G.locationSize;Fe++)g(G.location+Fe,ae.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Fe=0;Fe<G.locationSize;Fe++)p(G.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Fe=0;Fe<G.locationSize;Fe++)S(G.location+Fe,Z/G.locationSize,te,F,Se*le,(yt+Z/G.locationSize*Fe)*le,oe)}else{if(C.isInstancedBufferAttribute){for(let ae=0;ae<G.locationSize;ae++)g(G.location+ae,C.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let ae=0;ae<G.locationSize;ae++)p(G.location+ae);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ae=0;ae<G.locationSize;ae++)S(G.location+ae,Z/G.locationSize,te,F,Z*le,Z/G.locationSize*ae*le,oe)}}else if(H!==void 0){let F=H[Q];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(G.location,F);break;case 3:i.vertexAttrib3fv(G.location,F);break;case 4:i.vertexAttrib4fv(G.location,F);break;default:i.vertexAttrib1fv(G.location,F)}}}}x()}function E(){k();for(let N in n){let B=n[N];for(let K in B){let L=B[K];for(let U in L){let z=L[U];for(let H in z)u(z[H].object),delete z[H];delete L[U]}}delete n[N]}}function A(N){if(n[N.id]===void 0)return;let B=n[N.id];for(let K in B){let L=B[K];for(let U in L){let z=L[U];for(let H in z)u(z[H].object),delete z[H];delete L[U]}}delete n[N.id]}function y(N){for(let B in n){let K=n[B];for(let L in K){let U=K[L];if(U[N.id]===void 0)continue;let z=U[N.id];for(let H in z)u(z[H].object),delete z[H];delete U[N.id]}}}function b(N){for(let B in n){let K=n[B],L=N.isInstancedMesh===!0?N.id:0,U=K[L];if(U!==void 0){for(let z in U){let H=U[z];for(let Q in H)u(H[Q].object),delete H[Q];delete U[z]}delete K[L],Object.keys(K).length===0&&delete n[B]}}}function k(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:k,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function YS(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function qS(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==In&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Kn&&y!==ci&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:A}}function ZS(i){let e=this,t=null,n=0,r=!1,s=!1,a=new ii,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!r||m===null||m.length===0||s&&!p)s?u(null):c();else{let x=s?0:n,S=x*4,v=g.clippingState||null;l.value=v,v=u(m,d,S,f);for(let E=0;E!==S;++E)v[E]=t[E];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,v=f;S!==_;++S,v+=4)a.copy(h[S]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var bl=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Zo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ke(5,5,5),s=new Zi({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Xs});s.uniforms.tEquirect.value=t;let a=new ve(r,s),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=ln),new Ya(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Bg=256,JS=3,jS=20,ly=256,cy=16,QS=3,eE=new P,tE=new Ee,rh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ya(1,10,null),this._boxMesh=new ve(new Ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=eE}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(tE));let p=new Ya(n,r,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bg,Lf(e))}_fromTexture(e,t){e.mapping===Ks||e.mapping===Ja?this._setSize(e.image.length===0?Bg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fg(e,!1,!1),n=Math.log2(e)-JS;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ks||e.mapping===Ja?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nE(),this._integrationMaterial=iE());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/cy);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-QS)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ly*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rE());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function Fg(i,e,t){return new bl(i,{minFilter:Ei,generateMipmaps:e,type:zi,colorSpace:En,depthBuffer:t})}function Ml(i,e,t){return new Zi({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Tn,blending:Xs,depthTest:!1,depthWrite:!1})}function nE(){return Ml("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ly}u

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
	`)}function iE(){return Ml("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cy}},`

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
	`)}function rE(){return Ml("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jS}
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
	`)}function Hg(){return Ml("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gg(){return Ml("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sE(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===du||f===fu)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new bl(m.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===du||f===fu,_=f===Ks||f===Ja;if(m||_){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new rh(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return m&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new rh(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,f){return f===du?d.mapping=Ks:f===fu&&(d.mapping=Ja),d}function l(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function aE(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Is("WebGLRenderer: "+n+" extension not supported."),r}}}function oE(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);let _=s.get(m);_&&(e.remove(_),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",o),r[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(m){let _=m.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function h(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=_!==null?_.array.length:p.array.length/3-1,S=p.count>=65535?Xo:Wo,v=new S(Math.ceil(x/3)*6,1),E=v.array;if(_!==null){let y=_.array;g=_.version;for(let b=0,k=0;b<x;b+=3){let R=y[b+0],N=y[b+1],B=y[b+2];E[k++]=R,E[k++]=N,E[k++]=N,E[k++]=B,E[k++]=B,E[k++]=R}}else{g=p.version;for(let y=0,b=0;y<x;y+=3){let k=y+0,R=y+1,N=y+2;E[b++]=k,E[b++]=R,E[b++]=R,E[b++]=N,E[b++]=N,E[b++]=k}}v.version=g;let A=s.get(m);A&&e.remove(A),s.set(m,v)}function d(m){let _=s.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&h(m)}else h(m);return s.get(m)}function f(){for(let m in r){let _=r[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function lE(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,s,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,s,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];t.update(_,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function cE(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function uE(i,e,t){let n=new WeakMap,r=new wt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let k=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let v=o.attributes.position.count*S,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*E*4*h),y=new Go(A,v,E,h);y.type=ci,y.needsUpdate=!0;let b=S*4;for(let R=0;R<h;R++){let N=p[R],B=g[R],K=x[R],L=v*E*4*R;for(let U=0;U<N.count;U++){let z=U*b;f===!0&&(r.fromBufferAttribute(N,U),A[L+z+0]=r.x,A[L+z+1]=r.y,A[L+z+2]=r.z,A[L+z+3]=0),m===!0&&(r.fromBufferAttribute(B,U),A[L+z+4]=r.x,A[L+z+5]=r.y,A[L+z+6]=r.z,A[L+z+7]=0),_===!0&&(r.fromBufferAttribute(K,U),A[L+z+8]=r.x,A[L+z+9]=r.y,A[L+z+10]=r.z,A[L+z+11]=K.itemSize===4?r.w:1)}}d={count:h,texture:y,size:new Ue(v,E)},n.set(o,d),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function hE(i,e,t,n,r){let s=new WeakMap;function a(c){let u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var dE={[hf]:"LINEAR_TONE_MAPPING",[df]:"REINHARD_TONE_MAPPING",[ff]:"CINEON_TONE_MAPPING",[pf]:"ACES_FILMIC_TONE_MAPPING",[gf]:"AGX_TONE_MAPPING",[yf]:"NEUTRAL_TONE_MAPPING",[mf]:"CUSTOM_TONE_MAPPING"};function fE(i,e,t,n,r,s){let a=new ri(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new vt;u.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let h=new Qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ve(u,h),f=new Ur(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,x=null,S=[],v=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let y=0;y<S.length;y++){let b=S[y];b.setSize&&b.setSize(E,A)}},this.setEffects=function(E){S=E,v=S.length>0&&S[0].isRenderPass===!0;let A=a.width,y=a.height;S.length>0&&o===null&&(o=new ri(A,y,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new ri(A,y,{type:zi,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&S.some(k=>k.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new kr(A,y),s===!0&&(c.format=zr,c.type=qs)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let k=0;k<S.length;k++){let R=S[k];R.setSize&&R.setSize(A,y),b&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,A){if(p||E.toneMapping===Qi&&S.length===0)return!1;if(x=A,A!==null){let y=A.width,b=A.height;(a.width!==y||a.height!==b)&&this.setSize(y,b)}return v===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Qi,!0},this.hasRenderPass=function(){return v},this.end=function(E,A){E.toneMapping=g,p=!0;let y=a,b=o;for(let k=0;k<S.length;k++){let R=S[k];R.enabled!==!1&&(R.render(E,b,y,A),R.needsSwap!==!1&&(y=b,b=b===o?l:o))}if(m!==E.outputColorSpace||_!==E.toneMapping){m=E.outputColorSpace,_=E.toneMapping,h.defines={},je.getTransfer(m)===St&&(h.defines.SRGB_TRANSFER="");let k=dE[_];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(x),E.render(d,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var uy=new cn,hy=new kr(1,1),dy=new jo(1),fy=new Go,py=new qc,my=new Zo,Vg=[],Wg=[],Xg=new Float32Array(16),$g=new Float32Array(9),Kg=new Float32Array(4);function io(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Vg[r];if(s===void 0&&(s=new Float32Array(r),Vg[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sh(i,e){let t=Wg[e];t===void 0&&(t=new Int32Array(e),Wg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function gE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function yE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function _E(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;Kg.set(n),i.uniformMatrix2fv(this.addr,!1,Kg),hn(t,n)}}function xE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;$g.set(n),i.uniformMatrix3fv(this.addr,!1,$g),hn(t,n)}}function vE(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;Xg.set(n),i.uniformMatrix4fv(this.addr,!1,Xg),hn(t,n)}}function bE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ME(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function SE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function EE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function TE(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function AE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function wE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function RE(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function ah(i){return i.version===0&&(i.compareFunction=Rf,i.needsUpdate=!0),i}function kE(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=ah(hy):s=uy,t.setTexture2D(e||s,r)}function CE(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||py,r)}function IE(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ah(dy):s=my,t.setTextureCube(e||s,r)}function LE(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||fy,r)}function PE(i){switch(i){case 5126:return pE;case 35664:return mE;case 35665:return gE;case 35666:return yE;case 35674:return _E;case 35675:return xE;case 35676:return vE;case 5124:case 35670:return bE;case 35667:case 35671:return ME;case 35668:case 35672:return SE;case 35669:case 35673:return EE;case 5125:return TE;case 36294:return AE;case 36295:return wE;case 36296:return RE;case 35678:case 36198:case 36298:case 36306:case 35682:return kE;case 35679:case 36299:case 36307:return CE;case 35680:case 36300:case 36308:case 36293:return IE;case 36289:case 36303:case 36311:case 36292:return LE}}function NE(i,e){i.uniform1fv(this.addr,e)}function DE(i,e){let t=io(e,this.size,2);i.uniform2fv(this.addr,t)}function UE(i,e){let t=io(e,this.size,3);i.uniform3fv(this.addr,t)}function OE(i,e){let t=io(e,this.size,4);i.uniform4fv(this.addr,t)}function zE(i,e){let t=io(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function BE(i,e){let t=io(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function FE(i,e){let t=io(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function HE(i,e){i.uniform1iv(this.addr,e)}function GE(i,e){i.uniform2iv(this.addr,e)}function VE(i,e){i.uniform3iv(this.addr,e)}function WE(i,e){i.uniform4iv(this.addr,e)}function XE(i,e){i.uniform1uiv(this.addr,e)}function $E(i,e){i.uniform2uiv(this.addr,e)}function KE(i,e){i.uniform3uiv(this.addr,e)}function YE(i,e){i.uniform4uiv(this.addr,e)}function qE(i,e,t){let n=this.cache,r=e.length,s=sh(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=ah(hy):a=uy;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function ZE(i,e,t){let n=this.cache,r=e.length,s=sh(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||py,s[a])}function JE(i,e,t){let n=this.cache,r=e.length,s=sh(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ah(dy):a=my;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function jE(i,e,t){let n=this.cache,r=e.length,s=sh(t,r);un(n,s)||(i.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||fy,s[a])}function QE(i){switch(i){case 5126:return NE;case 35664:return DE;case 35665:return UE;case 35666:return OE;case 35674:return zE;case 35675:return BE;case 35676:return FE;case 5124:case 35670:return HE;case 35667:case 35671:return GE;case 35668:case 35672:return VE;case 35669:case 35673:return WE;case 5125:return XE;case 36294:return $E;case 36295:return KE;case 36296:return YE;case 35678:case 36198:case 36298:case 36306:case 35682:return qE;case 35679:case 36299:case 36307:return ZE;case 35680:case 36300:case 36308:case 36293:return JE;case 36289:case 36303:case 36311:case 36292:return jE}}var $f=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=PE(t.type)}},Kf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=QE(t.type)}},Yf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Wf=/(\w+)(\])?(\[|\.)?/g;function Yg(i,e){i.seq.push(e),i.map[e.id]=e}function e1(i,e,t){let n=i.name,r=n.length;for(Wf.lastIndex=0;;){let s=Wf.exec(n),a=Wf.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Yg(t,c===void 0?new $f(o,i,e):new Kf(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Yf(o),Yg(t,h)),t=h}}}var to=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);e1(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function qg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var t1=37297,n1=0;function i1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zg=new We;function r1(i){je._getMatrix(Zg,je.workingColorSpace,i);let e=`mat3( ${Zg.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case Fo:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+i1(i.getShaderSource(e),o)}else return s}function s1(i,e){let t=r1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a1={[hf]:"Linear",[df]:"Reinhard",[ff]:"Cineon",[pf]:"ACESFilmic",[gf]:"AgX",[yf]:"Neutral",[mf]:"Custom"};function o1(i,e){let t=a1[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ih=new P;function l1(){je.getLuminanceCoefficients(ih);let i=ih.x.toFixed(4),e=ih.y.toFixed(4),t=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function u1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function vl(i){return i!==""}function jg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function qf(i){return i.replace(d1,f1)}function f1(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qf(t)}var p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ey(i){return i.replace(p1,m1)}function m1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ty(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var g1={[Ws]:"SHADOWMAP_TYPE_PCF",[qa]:"SHADOWMAP_TYPE_VSM"};function y1(i){return g1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _1={[Ja]:"ENVMAP_MODE_REFRACTION"};function x1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v1={[hl]:"ENVMAP_BLENDING_MULTIPLY",[gg]:"ENVMAP_BLENDING_MIX",[yg]:"ENVMAP_BLENDING_ADD"};function b1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v1[i.combine]||"ENVMAP_BLENDING_NONE"}function M1(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=y1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=x1(t),h=b1(t),d=c1(t),f=u1(s),m=r.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(vl).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(vl).join(`
`),p.length>0&&(p+=`
`)):(_=[ty(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),p=[ty(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?it.tonemapping_pars_fragment:"",t.toneMapping!==Qi?o1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,s1("linearToOutputTexel",t.outputColorSpace),l1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vl).join(`
`)),a=qf(a),a=jg(a,t),a=Qg(a,t),o=qf(o),o=jg(o,t),o=Qg(o,t),a=ey(a),o=ey(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+_+a,S=g+p+o,v=qg(r,r.VERTEX_SHADER,x),E=qg(r,r.FRAGMENT_SHADER,S);r.attachShader(m,v),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function A(R){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(m)||"",B=r.getShaderInfoLog(v)||"",K=r.getShaderInfoLog(E)||"",L=N.trim(),U=B.trim(),z=K.trim(),H=!0,Q=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,v,E);else{let G=Jg(r,v,"vertex"),C=Jg(r,E,"fragment");Ve("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+G+`
`+C)}else L!==""?Ne("WebGLProgram: Program Info Log:",L):(U===""||z==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:L,vertexShader:{log:U,prefix:_},fragmentShader:{log:z,prefix:p}})}r.deleteShader(v),r.deleteShader(E),y=new to(r,m),b=h1(r,m)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(m,t1)),k},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=E,this}var S1=0,Zf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jf(e),t.set(e,n)),n}},Jf=class{constructor(e){this.id=S1++,this.code=e,this.usedTimes=0}};function E1(i){return i===os||i===gl||i===yl}function T1(i,e,t,n,r,s){let a=new Ba,o=new Zf,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,b,k,R,N,B){let K=R.fog,L=N.geometry,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=e.get(y.envMap||U,z),Q=d[y.type],G=n.precision;y.precision!==null&&(G=n.getMaxPrecision(y.precision),G!==y.precision&&Ne("WebGLProgram.getParameters:",y.precision,"not supported, using",G,"instead."));let C=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,F=C!==void 0?C.length:0,Z=0;L.morphAttributes.position!==void 0&&(Z=1),L.morphAttributes.normal!==void 0&&(Z=2),L.morphAttributes.color!==void 0&&(Z=3);let re,V,te,le;if(Q){let Te=nr[Q];re=Te.vertexShader,V=Te.fragmentShader}else{re=y.vertexShader,V=y.fragmentShader;let Te=o.getVertexShaderStage(y),At=o.getFragmentShaderStage(y);o.update(y,Te,At),te=Te.id,le=At.id}let oe=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Se=N.isInstancedMesh===!0,yt=N.isBatchedMesh===!0,Fe=!!y.map,_t=!!y.matcap,Tt=!!H,tt=Tt&&H.isPMREMTexture===!0,Mn=!!y.aoMap,rn=!!y.lightMap,Gn=!!y.bumpMap&&y.wireframe===!1,Xt=!!y.normalMap,Vi=!!y.displacementMap,pn=!!y.emissiveMap,mi=!!y.metalnessMap,gi=!!y.roughnessMap,yi=y.anisotropy>0,O=y.clearcoat>0,_i=y.diffuseRoughness>0,Ht=y.dispersion>0,Gt=y.retroreflectivity>0,be=y.iridescence>0,sn=y.sheen>0,He=y.transmission>0,Xe=yi&&!!y.anisotropyMap,w=O&&!!y.clearcoatMap,M=O&&!!y.clearcoatNormalMap,X=O&&!!y.clearcoatRoughnessMap,ce=_i&&!!y.diffuseRoughnessMap,ne=be&&!!y.iridescenceMap,fe=be&&!!y.iridescenceThicknessMap,_e=sn&&!!y.sheenColorMap,J=sn&&!!y.sheenRoughnessMap,j=!!y.specularMap,me=!!y.specularColorMap,I=!!y.specularIntensityMap,ee=He&&!!y.transmissionMap,q=He&&!!y.thicknessMap,ge=!!y.gradientMap,de=!!y.alphaMap,pe=y.alphaTest>0,De=!!y.alphaHash,nt=!!y.extensions,he=Qi;y.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(he=i.toneMapping);let ze=tt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Je={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:re,fragmentShader:V,defines:y.defines,customVertexShaderID:te,customFragmentShaderID:le,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:G,batching:yt,batchingColor:yt&&N._colorsTexture!==null,instancing:Se,instancingColor:Se&&N.instanceColor!==null,instancingMorph:Se&&N.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Fe,matcap:_t,envMap:Tt,envMapMode:Tt&&H.mapping,envMapPMREM:tt,envMapMaxLod:tt?ze.length-1:null,envMapSize:tt?ze[0].width:null,aoMap:Mn,lightMap:rn,bumpMap:Gn,normalMap:Xt,displacementMap:Vi,emissiveMap:pn,normalMapObjectSpace:Xt&&y.normalMapType===Sg,normalMapTangentSpace:Xt&&y.normalMapType===Zs,packedNormalMap:Xt&&y.normalMapType===Zs&&E1(y.normalMap.format),metalnessMap:mi,roughnessMap:gi,anisotropy:yi,anisotropyMap:Xe,clearcoat:O,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:X,diffuseRoughness:_i,diffuseRoughnessMap:ce,dispersion:Ht,retroreflection:Gt,iridescence:be,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:sn,sheenColorMap:_e,sheenRoughnessMap:J,specularMap:j,specularColorMap:me,specularIntensityMap:I,transmission:He,transmissionMap:ee,thicknessMap:q,gradientMap:ge,opaque:y.transparent===!1&&y.blending===Za&&y.alphaToCoverage===!1,alphaMap:de,alphaTest:pe,alphaHash:De,combine:y.combine,mapUv:Fe&&f(y.map.channel),aoMapUv:Mn&&f(y.aoMap.channel),lightMapUv:rn&&f(y.lightMap.channel),bumpMapUv:Gn&&f(y.bumpMap.channel),normalMapUv:Xt&&f(y.normalMap.channel),displacementMapUv:Vi&&f(y.displacementMap.channel),emissiveMapUv:pn&&f(y.emissiveMap.channel),metalnessMapUv:mi&&f(y.metalnessMap.channel),roughnessMapUv:gi&&f(y.roughnessMap.channel),anisotropyMapUv:Xe&&f(y.anisotropyMap.channel),clearcoatMapUv:w&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:me&&f(y.specularColorMap.channel),specularIntensityMapUv:I&&f(y.specularIntensityMap.channel),transmissionMapUv:ee&&f(y.transmissionMap.channel),thicknessMapUv:q&&f(y.thicknessMap.channel),alphaMapUv:de&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Xt||yi),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Fe||de),fog:!!K,useFog:y.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Xt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Z,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Fe&&y.map.isVideoTexture===!0&&je.getTransfer(y.map.colorSpace)===St,decodeVideoTextureEmissive:pn&&y.emissiveMap.isVideoTexture===!0&&je.getTransfer(y.emissiveMap.colorSpace)===St,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===vn,flipSided:y.side===Tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:nt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&y.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function _(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let k in y.defines)b.push(k),b.push(y.defines[k]);return y.isRawShaderMaterial===!1&&(p(b,y),g(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function p(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let b=d[y.type],k;if(b){let R=nr[b];k=Ug.clone(R.uniforms)}else k=y.uniforms;return k}function S(y,b){let k=u.get(b);return k!==void 0?++k.usedTimes:(k=new M1(i,b,y,r),c.push(k),u.set(b,k)),k}function v(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:A}}function A1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function w1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ny(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function iy(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,_,p,g){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=p,x.group=g),e++,x}function l(d,f,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);let S=o(d,f,m,_,p,g);m.transmission>0?n.push(S):m.transparent===!0?r.push(S):t.push(S)}function c(d,f,m,_,p,g){let x=o(d,f,m,_,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?r.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||w1),n.length>1&&n.sort(f||ny),r.length>1&&r.sort(f||ny)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function R1(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new iy,i.set(n,[a])):r>=s.length?(a=new iy,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function k1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ee};break;case"SpotLight":t={position:new P,direction:new P,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function C1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var I1=0;function L1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P1(i){let e=new k1,t=C1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let r=new P,s=new Ge,a=new Ge;function o(c){let u=0,h=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,x=0,S=0,v=0,E=0,A=0,y=0,b=0,k=0,R=0;c.sort(L1);for(let B=0,K=c.length;B<K;B++){let L=c[B],U=L.color,z=L.intensity,H=L.distance,Q=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===os?Q=L.shadow.map.texture:Q=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=U.r*z,h+=U.g*z,d+=U.b*z;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],z);R++}else if(L.isSunLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let C=L.shadow,F=t.get(L);F.shadowIntensity=C.intensity,F.shadowBias=C.bias,F.shadowNormalBias=C.normalBias,F.shadowRadius=C.radius,F.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),n.sunShadow[m]=F,n.sunShadowMap[m]=Q;let Z=C.getViewportCount();for(let re=0;re<Z;re++)n.sunShadowMatrix[_+re]=C.getMatrix(re),n.sunShadowCascade[_+re]=C._cascadeData[re];_+=Z,m++}n.sun[f]=G,f++}else if(L.isDirectionalLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let C=L.shadow,F=t.get(L);F.shadowIntensity=C.intensity,F.shadowBias=C.bias,F.shadowNormalBias=C.normalBias,F.shadowRadius=C.radius,F.shadowMapSize=C.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=L.shadow.matrix,E++}n.directional[p]=G,p++}else if(L.isSpotLight){let G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(U).multiplyScalar(z),G.distance=H,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[x]=G;let C=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,C.updateMatrices(L),L.castShadow&&k++),n.spotLightMatrix[x]=C.matrix,L.castShadow){let F=t.get(L);F.shadowIntensity=C.intensity,F.shadowBias=C.bias,F.shadowNormalBias=C.normalBias,F.shadowRadius=C.radius,F.shadowMapSize=C.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=Q,y++}x++}else if(L.isRectAreaLight){let G=e.get(L);G.color.copy(U).multiplyScalar(z),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=G,S++}else if(L.isPointLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let C=L.shadow,F=t.get(L);F.shadowIntensity=C.intensity,F.shadowBias=C.bias,F.shadowNormalBias=C.normalBias,F.shadowRadius=C.radius,F.shadowMapSize=C.mapSize,F.shadowCameraNear=C.camera.near,F.shadowCameraFar=C.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=L.shadow.matrix,A++}n.point[g]=G,g++}else if(L.isHemisphereLight){let G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(z),G.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[v]=G,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==S||N.hemiLength!==v||N.numSunShadows!==m||N.numDirectionalShadows!==E||N.numPointShadows!==A||N.numSpotShadows!==y||N.numSpotMaps!==b||N.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-k,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=R,N.sunLength=f,N.directionalLength=p,N.pointLength=g,N.spotLength=x,N.rectAreaLength=S,N.hemiLength=v,N.numSunShadows=m,N.numDirectionalShadows=E,N.numPointShadows=A,N.numSpotShadows=y,N.numSpotMaps=b,N.numLightProbes=R,n.version=I1++)}function l(c,u){let h=0,d=0,f=0,m=0,_=0,p=0,g=u.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let v=c[x];if(v.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),h++}else if(v.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),d++}else if(v.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),a.identity(),s.copy(v.matrixWorld),s.premultiply(g),a.extractRotation(s),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function ry(i){let e=new P1(i),t=[],n=[],r=[];function s(h){u.camera=h,t.length=0,n.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function N1(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new ry(i),e.set(r,[o])):s>=a.length?(o=new ry(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var D1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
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
}`,O1=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],z1=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],sy=new Ge,xl=new P,Xf=new P;function B1(i,e,t){let n=new ss,r=new Ue,s=new Ue,a=new wt,o=new eu,l=new tu,c={},u=t.maxTextureSize,h={[ji]:Tn,[Tn]:ji,[vn]:vn},d=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:D1,fragmentShader:U1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new vt;m.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ve(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let g=this.type;this.render=function(A,y,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===J0&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);let k=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Xs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let K=g!==this.type;K&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=A.length;L<U;L++){let z=A[L],H=z.shadow;if(H===void 0){Ne("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let Q=H.getFrameExtents();r.multiply(Q),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,H.mapSize.y=s.y));let G=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||K===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===qa){if(z.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ri(r.x,r.y,{format:os,type:zi,minFilter:ln,magFilter:ln,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new kr(r.x,r.y,ci),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=Er,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt}else z.isPointLight?(H.map=new bl(r.x),H.map.depthTexture=new jo(r.x,Oi)):(H.map=new ri(r.x,r.y),H.map.depthTexture=new kr(r.x,r.y,Oi)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=Er,this.type===Ws?(H.map.depthTexture.compareFunction=G?wf:Af,H.map.depthTexture.minFilter=ln,H.map.depthTexture.magFilter=ln):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let C=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,b);let F=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Z=0;Z<C;Z++){let re=H.getCamera(Z);if(z.isPointLight){let V=H.camera,te=H.matrix,le=z.distance||V.far;le!==V.far&&(V.far=le,V.updateProjectionMatrix()),xl.setFromMatrixPosition(z.matrixWorld),V.position.copy(xl),Xf.copy(V.position),Xf.add(O1[Z]),V.up.copy(z1[Z]),V.lookAt(Xf),V.updateMatrixWorld(),te.makeTranslation(-xl.x,-xl.y,-xl.z),sy.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),H._frustum.setFromProjectionMatrix(sy,V.coordinateSystem,V.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(H.map),i.clear());let V=H.getViewport(Z);a.set(s.x*V.x,s.y*V.y,s.x*V.z,s.y*V.w),B.viewport(a)}n=H.getFrustum(Z),v(y,b,re,z,F,this.type)}H.isPointLightShadow!==!0&&this.type===qa&&x(H,b),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(k,R,N)};function x(A,y){let b=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new ri(r.x,r.y,{format:os,type:zi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(y,null,b,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(y,null,b,f,_,null)}function S(A,y,b,k){let R=null,N=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let B=R.uuid,K=y.uuid,L=c[B];L===void 0&&(L={},c[B]=L);let U=L[K];U===void 0&&(U=R.clone(),L[K]=U,y.addEventListener("dispose",E)),R=U}if(R.visible=y.visible,R.wireframe=y.wireframe,k===qa?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:h[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=b}return R}function v(A,y,b,k,R,N){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===qa)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let L=e.update(A),U=A.material;if(Array.isArray(U)){let z=L.groups;for(let H=0,Q=z.length;H<Q;H++){let G=z[H],C=U[G.materialIndex];if(C&&C.visible){let F=S(A,C,k,N);A.onBeforeShadow(i,A,y,b,L,F,G),i.renderBufferDirect(b,null,L,F,A,G),A.onAfterShadow(i,A,y,b,L,F,G)}}}else if(U.visible){let z=S(A,U,k,N);A.onBeforeShadow(i,A,y,b,L,z,null),i.renderBufferDirect(b,null,L,z,A,null),A.onAfterShadow(i,A,y,b,L,z,null)}}let K=A.children;for(let L=0,U=K.length;L<U;L++)v(K[L],y,b,k,R,N)}function E(A){A.target.removeEventListener("dispose",E);for(let b in c){let k=c[b],R=A.target.uuid;R in k&&(k[R].dispose(),delete k[R])}}}function F1(i,e){function t(){let I=!1,ee=new wt,q=null,ge=new wt(0,0,0,0);return{setMask:function(de){q!==de&&!I&&(i.colorMask(de,de,de,de),q=de)},setLocked:function(de){I=de},setClear:function(de,pe,De,nt,he){he===!0&&(de*=nt,pe*=nt,De*=nt),ee.set(de,pe,De,nt),ge.equals(ee)===!1&&(i.clearColor(de,pe,De,nt),ge.copy(ee))},reset:function(){I=!1,q=null,ge.set(-1,0,0,0)}}}function n(){let I=!1,ee=!1,q=null,ge=null,de=null;return{setReversed:function(pe){if(ee!==pe){let De=e.get("EXT_clip_control");pe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ee=pe;let nt=de;de=null,this.setClear(nt)}},getReversed:function(){return ee},setTest:function(pe){pe?ae(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(pe){q!==pe&&!I&&(i.depthMask(pe),q=pe)},setFunc:function(pe){if(ee&&(pe=Pg[pe]),ge!==pe){switch(pe){case Fc:i.depthFunc(i.NEVER);break;case Hc:i.depthFunc(i.ALWAYS);break;case Gc:i.depthFunc(i.LESS);break;case Pa:i.depthFunc(i.LEQUAL);break;case Vc:i.depthFunc(i.EQUAL);break;case Wc:i.depthFunc(i.GEQUAL);break;case Xc:i.depthFunc(i.GREATER);break;case $c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=pe}},setLocked:function(pe){I=pe},setClear:function(pe){de!==pe&&(de=pe,ee&&(pe=1-pe),i.clearDepth(pe))},reset:function(){I=!1,q=null,ge=null,de=null,ee=!1}}}function r(){let I=!1,ee=null,q=null,ge=null,de=null,pe=null,De=null,nt=null,he=null;return{setTest:function(ze){I||(ze?ae(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(ze){ee!==ze&&!I&&(i.stencilMask(ze),ee=ze)},setFunc:function(ze,Je,Te){(q!==ze||ge!==Je||de!==Te)&&(i.stencilFunc(ze,Je,Te),q=ze,ge=Je,de=Te)},setOp:function(ze,Je,Te){(pe!==ze||De!==Je||nt!==Te)&&(i.stencilOp(ze,Je,Te),pe=ze,De=Je,nt=Te)},setLocked:function(ze){I=ze},setClear:function(ze){he!==ze&&(i.clearStencil(ze),he=ze)},reset:function(){I=!1,ee=null,q=null,ge=null,de=null,pe=null,De=null,nt=null,he=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,x=null,S=null,v=null,E=null,A=null,y=null,b=new Ee(0,0,0),k=0,R=!1,N=null,B=null,K=null,L=null,U=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=Q>=2);let C=null,F={},Z=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),V=new wt().fromArray(Z),te=new wt().fromArray(re);function le(I,ee,q,ge){let de=new Uint8Array(4),pe=i.createTexture();i.bindTexture(I,pe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<q;De++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ee+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return pe}let oe={};oe[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(Pa),Gn(!1),Xt(af),ae(i.CULL_FACE),Mn(Xs);function ae(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Se(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function yt(I,ee){return d[I]!==ee?(i.bindFramebuffer(I,ee),d[I]=ee,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ee),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Fe(I,ee){let q=m,ge=!1;if(I){q=f.get(ee),q===void 0&&(q=[],f.set(ee,q));let de=I.textures;if(q.length!==de.length||q[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,De=de.length;pe<De;pe++)q[pe]=i.COLOR_ATTACHMENT0+pe;q.length=de.length,ge=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ge=!0);ge&&i.drawBuffers(q)}function _t(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let Tt={[$s]:i.FUNC_ADD,[Q0]:i.FUNC_SUBTRACT,[eg]:i.FUNC_REVERSE_SUBTRACT};Tt[tg]=i.MIN,Tt[ng]=i.MAX;let tt={[ig]:i.ZERO,[rg]:i.ONE,[sg]:i.SRC_COLOR,[cf]:i.SRC_ALPHA,[hg]:i.SRC_ALPHA_SATURATE,[cg]:i.DST_COLOR,[og]:i.DST_ALPHA,[ag]:i.ONE_MINUS_SRC_COLOR,[uf]:i.ONE_MINUS_SRC_ALPHA,[ug]:i.ONE_MINUS_DST_COLOR,[lg]:i.ONE_MINUS_DST_ALPHA,[dg]:i.CONSTANT_COLOR,[fg]:i.ONE_MINUS_CONSTANT_COLOR,[pg]:i.CONSTANT_ALPHA,[mg]:i.ONE_MINUS_CONSTANT_ALPHA};function Mn(I,ee,q,ge,de,pe,De,nt,he,ze){if(I===Xs){p===!0&&(Se(i.BLEND),p=!1);return}if(p===!1&&(ae(i.BLEND),p=!0),I!==j0){if(I!==g||ze!==R){if((x!==$s||E!==$s)&&(i.blendEquation(i.FUNC_ADD),x=$s,E=$s),ze)switch(I){case Za:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFunc(i.ONE,i.ONE);break;case of:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",I);break}else switch(I){case Za:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case of:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lf:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",I);break}S=null,v=null,A=null,y=null,b.set(0,0,0),k=0,g=I,R=ze}return}de=de||ee,pe=pe||q,De=De||ge,(ee!==x||de!==E)&&(i.blendEquationSeparate(Tt[ee],Tt[de]),x=ee,E=de),(q!==S||ge!==v||pe!==A||De!==y)&&(i.blendFuncSeparate(tt[q],tt[ge],tt[pe],tt[De]),S=q,v=ge,A=pe,y=De),(nt.equals(b)===!1||he!==k)&&(i.blendColor(nt.r,nt.g,nt.b,he),b.copy(nt),k=he),g=I,R=!1}function rn(I,ee){I.side===vn?Se(i.CULL_FACE):ae(i.CULL_FACE);let q=I.side===Tn;ee&&(q=!q),Gn(q),I.blending===Za&&I.transparent===!1?Mn(Xs):Mn(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let ge=I.stencilWrite;o.setTest(ge),ge&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),pn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gn(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function Xt(I){I!==q0?(ae(i.CULL_FACE),I!==B&&(I===af?i.cullFace(i.BACK):I===Z0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),B=I}function Vi(I){I!==K&&(H&&i.lineWidth(I),K=I)}function pn(I,ee,q){I?(ae(i.POLYGON_OFFSET_FILL),(L!==ee||U!==q)&&(L=ee,U=q,a.getReversed()&&(ee=-ee,q=-q),i.polygonOffset(ee,q))):Se(i.POLYGON_OFFSET_FILL)}function mi(I){I?ae(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function gi(I){I===void 0&&(I=i.TEXTURE0+z-1),C!==I&&(i.activeTexture(I),C=I)}function yi(I,ee,q){q===void 0&&(C===null?q=i.TEXTURE0+z-1:q=C);let ge=F[q];ge===void 0&&(ge={type:void 0,texture:void 0},F[q]=ge),(ge.type!==I||ge.texture!==ee)&&(C!==q&&(i.activeTexture(q),C=q),i.bindTexture(I,ee||oe[I]),ge.type=I,ge.texture=ee)}function O(){let I=F[C];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function _i(){try{i.compressedTexImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Ht(){try{i.compressedTexImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function be(){try{i.texSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function sn(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Xe(){try{i.texStorage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function w(){try{i.texStorage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function M(){try{i.texImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function X(){try{i.texImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function ce(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function ne(I,ee){h[I]!==ee&&(i.pixelStorei(I,ee),h[I]=ee)}function fe(I){V.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),V.copy(I))}function _e(I){te.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),te.copy(I))}function J(I,ee){let q=c.get(ee);q===void 0&&(q=new WeakMap,c.set(ee,q));let ge=q.get(I);ge===void 0&&(ge=i.getUniformBlockIndex(ee,I.name),i.uniformBlockBinding(ee,ge,ge),q.set(I,ge))}function j(I,ee,q){let de=c.get(ee).get(I);l[de]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,q),l[de]=q)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},C=null,F={},d={},l={},f=new WeakMap,m=[],_=null,p=!1,g=null,x=null,S=null,v=null,E=null,A=null,y=null,b=new Ee(0,0,0),k=0,R=!1,N=null,B=null,K=null,L=null,U=null,V.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:Se,bindFramebuffer:yt,drawBuffers:Fe,useProgram:_t,setBlending:Mn,setMaterial:rn,setFlipSided:Gn,setCullFace:Xt,setLineWidth:Vi,setPolygonOffset:pn,setScissorTest:mi,activeTexture:gi,bindTexture:yi,unbindTexture:O,compressedTexImage2D:_i,compressedTexImage3D:Ht,texImage2D:M,texImage3D:X,pixelStorei:ne,getParameter:ce,updateUBOMapping:J,uniformBlockBinding:j,texStorage2D:Xe,texStorage3D:w,texSubImage2D:Gt,texSubImage3D:be,compressedTexSubImage2D:sn,compressedTexSubImage3D:He,scissor:fe,viewport:_e,reset:me}}function H1(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(w=>m.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return p?new OffscreenCanvas(w,M):Ua("canvas")}function x(w,M,X){let ce=1,ne=Xe(w);if((ne.width>X||ne.height>X)&&(ce=X/Math.max(ne.width,ne.height)),ce<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let fe=Math.floor(ce*ne.width),_e=Math.floor(ce*ne.height);d===void 0&&(d=g(fe,_e));let J=M?g(fe,_e):d;return J.width=fe,J.height=_e,J.getContext("2d").drawImage(w,0,0,fe,_e),Ne("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+_e+")."),J}else return"data"in w&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),w;return w}function S(w){return w.generateMipmaps}function v(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,M,X,ce,ne,fe=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let _e;ce&&(_e=e.get("EXT_texture_norm16"),_e||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===i.RED&&(X===i.FLOAT&&(J=i.R32F),X===i.HALF_FLOAT&&(J=i.R16F),X===i.UNSIGNED_BYTE&&(J=i.R8),X===i.UNSIGNED_SHORT&&_e&&(J=_e.R16_EXT),X===i.SHORT&&_e&&(J=_e.R16_SNORM_EXT)),M===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.R8UI),X===i.UNSIGNED_SHORT&&(J=i.R16UI),X===i.UNSIGNED_INT&&(J=i.R32UI),X===i.BYTE&&(J=i.R8I),X===i.SHORT&&(J=i.R16I),X===i.INT&&(J=i.R32I)),M===i.RG&&(X===i.FLOAT&&(J=i.RG32F),X===i.HALF_FLOAT&&(J=i.RG16F),X===i.UNSIGNED_BYTE&&(J=i.RG8),X===i.UNSIGNED_SHORT&&_e&&(J=_e.RG16_EXT),X===i.SHORT&&_e&&(J=_e.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RG8UI),X===i.UNSIGNED_SHORT&&(J=i.RG16UI),X===i.UNSIGNED_INT&&(J=i.RG32UI),X===i.BYTE&&(J=i.RG8I),X===i.SHORT&&(J=i.RG16I),X===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGB8UI),X===i.UNSIGNED_SHORT&&(J=i.RGB16UI),X===i.UNSIGNED_INT&&(J=i.RGB32UI),X===i.BYTE&&(J=i.RGB8I),X===i.SHORT&&(J=i.RGB16I),X===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),X===i.UNSIGNED_INT&&(J=i.RGBA32UI),X===i.BYTE&&(J=i.RGBA8I),X===i.SHORT&&(J=i.RGBA16I),X===i.INT&&(J=i.RGBA32I)),M===i.RGB&&(X===i.UNSIGNED_SHORT&&_e&&(J=_e.RGB16_EXT),X===i.SHORT&&_e&&(J=_e.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),M===i.RGBA){let j=fe?Fo:je.getTransfer(ne);X===i.FLOAT&&(J=i.RGBA32F),X===i.HALF_FLOAT&&(J=i.RGBA16F),X===i.UNSIGNED_BYTE&&(J=j===St?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&_e&&(J=_e.RGBA16_EXT),X===i.SHORT&&_e&&(J=_e.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(w,M){let X;return w?M===null||M===Oi||M===qs?X=i.DEPTH24_STENCIL8:M===ci?X=i.DEPTH32F_STENCIL8:M===Qa&&(X=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Oi||M===qs?X=i.DEPTH_COMPONENT24:M===ci?X=i.DEPTH_COMPONENT32F:M===Qa&&(X=i.DEPTH_COMPONENT16),X}function b(w,M){return S(w)===!0||w.isFramebufferTexture&&w.minFilter!==Lt&&w.minFilter!==ln?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function k(w){let M=new WeakRef(w);n.get(w).__ref=M,m.add(M),_.register(w,M,M)}function R(w){let M=n.get(w).__ref;M!==void 0&&(m.delete(M),_.unregister(M))}function N(w){K(w.target)}function B(w){L(w.target)}function K(w){w.removeEventListener("dispose",N),R(w),z(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function L(w){w.removeEventListener("dispose",B),R(w),Q(w)}function U(){for(let w of m){let M=w.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):K(M))}m.clear(),h.clear()}function z(w){let M=n.get(w);if(M.__webglInit===void 0)return;let X=w.source,ce=f.get(X);if(ce){let ne=ce[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&H(w),Object.keys(ce).length===0&&f.delete(X)}n.remove(w)}function H(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let X=w.source,ce=f.get(X);delete ce[M.__cacheKey],a.memory.textures--}function Q(w){let M=n.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();let X=w.depthTexture;if(X&&X.renderTarget===w&&K(X),w.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let fe=0;fe<M.__webglFramebuffer[ne].length;fe++)i.deleteFramebuffer(M.__webglFramebuffer[ne][fe]);else i.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[ne]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ce=w.textures;for(let ne=0,fe=ce.length;ne<fe;ne++){let _e=n.get(ce[ne]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(ce[ne])}n.remove(w)}let G=0;function C(){G=0}function F(){return G}function Z(w){G=w}function re(){let w=G;return w>=r.maxTextures&&Ne("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,w}function V(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function te(w,M){let X=n.get(w);if(w.isVideoTexture&&sn(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&X.__version!==w.version){let ce=w.image;if(ce===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{rn(X,w,M);return}}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+M)}function le(w,M){let X=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){rn(X,w,M);return}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+M)}function oe(w,M){let X=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){rn(X,w,M);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+M)}function ae(w,M){let X=n.get(w);if(w.version>0&&X.__version!==w.version){Gn(X,w,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+M)}let Se={[ns]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},yt={[Lt]:i.NEAREST,[pu]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Fe={[Tg]:i.NEVER,[Rf]:i.ALWAYS,[Ag]:i.LESS,[Af]:i.LEQUAL,[wg]:i.EQUAL,[wf]:i.GEQUAL,[Rg]:i.GREATER,[kg]:i.NOTEQUAL};function _t(w,M){if(M.type===ci&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===ln||M.magFilter===ja||M.magFilter===Ys||M.magFilter===Ei||M.minFilter===ln||M.minFilter===ja||M.minFilter===Ys||M.minFilter===Ei)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Se[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Se[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Se[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,yt[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,yt[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Fe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Lt||M.minFilter!==Ys&&M.minFilter!==Ei||M.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Tt(w,M){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",N),k(M));let ce=M.source,ne=f.get(ce);ne===void 0&&(ne={},f.set(ce,ne));let fe=V(M);if(fe!==w.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[fe].usedTimes++;let _e=ne[w.__cacheKey];_e!==void 0&&(ne[w.__cacheKey].usedTimes--,_e.usedTimes===0&&H(M)),w.__cacheKey=fe,w.__webglTexture=ne[fe].texture}return X}function tt(w,M,X){return Math.floor(Math.floor(w/X)/M)}function Mn(w,M,X,ce){let fe=w.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,X,ce,M.data);else{fe.sort((I,ee)=>I.start-ee.start);let _e=0;for(let I=1;I<fe.length;I++){let ee=fe[_e],q=fe[I],ge=ee.start+ee.count,de=tt(q.start,M.width,4),pe=tt(ee.start,M.width,4);q.start<=ge+1&&de===pe&&tt(q.start+q.count-1,M.width,4)===de?ee.count=Math.max(ee.count,q.start+q.count-ee.start):(++_e,fe[_e]=q)}fe.length=_e+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let I=0,ee=fe.length;I<ee;I++){let q=fe[I],ge=Math.floor(q.start/4),de=Math.ceil(q.count/4),pe=ge%M.width,De=Math.floor(ge/M.width),nt=de,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,pe,De,nt,he,X,ce,M.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function rn(w,M,X){let ce=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ce=i.TEXTURE_3D);let ne=Tt(w,M),fe=M.source;t.bindTexture(ce,w.__webglTexture,i.TEXTURE0+X);let _e=n.get(fe);if(fe.version!==_e.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let he=je.getPrimaries(je.workingColorSpace),ze=M.colorSpace===Br?null:je.getPrimaries(M.colorSpace),Je=M.colorSpace===Br||he===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let j=x(M.image,!1,r.maxTextureSize);j=He(M,j);let me=s.convert(M.format,M.colorSpace),I=s.convert(M.type),ee=A(M.internalFormat,me,I,M.normalized,M.colorSpace,M.isVideoTexture);_t(ce,M);let q,ge=M.mipmaps,de=M.isVideoTexture!==!0,pe=_e.__version===void 0||ne===!0,De=fe.dataReady,nt=b(M,j);if(M.isDepthTexture)ee=y(M.format===zr,M.type),pe&&(de?t.texStorage2D(i.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,ee,j.width,j.height,0,me,I,null));else if(M.isDataTexture)if(ge.length>0){de&&pe&&t.texStorage2D(i.TEXTURE_2D,nt,ee,ge[0].width,ge[0].height);for(let he=0,ze=ge.length;he<ze;he++)q=ge[he],de?De&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,q.width,q.height,me,I,q.data):t.texImage2D(i.TEXTURE_2D,he,ee,q.width,q.height,0,me,I,q.data);M.generateMipmaps=!1}else de?(pe&&t.texStorage2D(i.TEXTURE_2D,nt,ee,j.width,j.height),De&&Mn(M,j,me,I)):t.texImage2D(i.TEXTURE_2D,0,ee,j.width,j.height,0,me,I,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){de&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ee,ge[0].width,ge[0].height,j.depth);for(let he=0,ze=ge.length;he<ze;he++)if(q=ge[he],M.format!==In)if(me!==null)if(de){if(De)if(M.layerUpdates.size>0){let Je=zf(q.width,q.height,M.format,M.type);for(let Te of M.layerUpdates){let At=q.data.subarray(Te*Je/q.data.BYTES_PER_ELEMENT,(Te+1)*Je/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Te,q.width,q.height,1,me,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,q.width,q.height,j.depth,me,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,ee,q.width,q.height,j.depth,0,q.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,q.width,q.height,j.depth,me,I,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,ee,q.width,q.height,j.depth,0,me,I,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{de&&pe&&t.texStorage2D(i.TEXTURE_2D,nt,ee,ge[0].width,ge[0].height);for(let he=0,ze=ge.length;he<ze;he++)q=ge[he],M.format!==In?me!==null?de?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,q.width,q.height,me,q.data):t.compressedTexImage2D(i.TEXTURE_2D,he,ee,q.width,q.height,0,q.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?De&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,q.width,q.height,me,I,q.data):t.texImage2D(i.TEXTURE_2D,he,ee,q.width,q.height,0,me,I,q.data)}else if(M.isDataArrayTexture)if(de){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,ee,j.width,j.height,j.depth),De)if(M.layerUpdates.size>0){let he=zf(j.width,j.height,M.format,M.type);for(let ze of M.layerUpdates){let Je=j.data.subarray(ze*he/j.data.BYTES_PER_ELEMENT,(ze+1)*he/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,j.width,j.height,1,me,I,Je)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,me,I,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,me,I,j.data);else if(M.isData3DTexture)de?(pe&&t.texStorage3D(i.TEXTURE_3D,nt,ee,j.width,j.height,j.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,me,I,j.data)):t.texImage3D(i.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,me,I,j.data);else if(M.isFramebufferTexture){if(pe)if(de)t.texStorage2D(i.TEXTURE_2D,nt,ee,j.width,j.height);else{let he=j.width,ze=j.height;for(let Je=0;Je<nt;Je++)t.texImage2D(i.TEXTURE_2D,Je,ee,he,ze,0,me,I,null),he>>=1,ze>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let he=i.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),j.parentNode!==he){he.appendChild(j),h.add(M),he.onpaint=ze=>{let Je=ze.changedElements;for(let Te of h)Je.includes(Te.image)&&(Te.needsUpdate=!0)},he.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let Je=i.RGBA,Te=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Je,Te,At,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(de&&pe){let he=Xe(ge[0]);t.texStorage2D(i.TEXTURE_2D,nt,ee,he.width,he.height)}for(let he=0,ze=ge.length;he<ze;he++)q=ge[he],de?De&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,me,I,q):t.texImage2D(i.TEXTURE_2D,he,ee,me,I,q);M.generateMipmaps=!1}else if(de){if(pe){let he=Xe(j);t.texStorage2D(i.TEXTURE_2D,nt,ee,he.width,he.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,I,j)}else t.texImage2D(i.TEXTURE_2D,0,ee,me,I,j);S(M)&&M.mipmapsAutoUpdate===!0&&v(ce),_e.__version=fe.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Gn(w,M,X){if(M.image.length!==6)return;let ce=Tt(w,M),ne=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+X);let fe=n.get(ne);if(ne.version!==fe.__version||ce===!0){t.activeTexture(i.TEXTURE0+X);let _e=je.getPrimaries(je.workingColorSpace),J=M.colorSpace===Br?null:je.getPrimaries(M.colorSpace),j=M.colorSpace===Br||_e===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let me=M.isCompressedTexture||M.image[0].isCompressedTexture,I=M.image[0]&&M.image[0].isDataTexture,ee=[];for(let Te=0;Te<6;Te++)!me&&!I?ee[Te]=x(M.image[Te],!0,r.maxCubemapSize):ee[Te]=I?M.image[Te].image:M.image[Te],ee[Te]=He(M,ee[Te]);let q=ee[0],ge=s.convert(M.format,M.colorSpace),de=s.convert(M.type),pe=A(M.internalFormat,ge,de,M.normalized,M.colorSpace),De=M.isVideoTexture!==!0,nt=fe.__version===void 0||ce===!0,he=ne.dataReady,ze=b(M,q);_t(i.TEXTURE_CUBE_MAP,M);let Je;if(M.isDepthTexture){if(pe=y(M.format===zr,M.type),nt)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,q.width,q.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,pe,q.width,q.height,0,ge,de,null)}else if(me){De&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,pe,q.width,q.height);for(let Te=0;Te<6;Te++){Je=ee[Te].mipmaps;for(let At=0;At<Je.length;At++){let mn=Je[At];M.format!==In?ge!==null?De?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At,0,0,mn.width,mn.height,ge,mn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At,pe,mn.width,mn.height,0,mn.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At,0,0,mn.width,mn.height,ge,de,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At,pe,mn.width,mn.height,0,ge,de,mn.data)}}}else{if(Je=M.mipmaps,De&&nt){Je.length>0&&ze++;let Te=Xe(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,pe,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(I){De?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ee[Te].width,ee[Te].height,ge,de,ee[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,pe,ee[Te].width,ee[Te].height,0,ge,de,ee[Te].data);for(let At=0;At<Je.length;At++){let Yr=Je[At].image[Te].image;De?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At+1,0,0,Yr.width,Yr.height,ge,de,Yr.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At+1,pe,Yr.width,Yr.height,0,ge,de,Yr.data)}}else{De?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ge,de,ee[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,pe,ge,de,ee[Te]);for(let At=0;At<Je.length;At++){let mn=Je[At];De?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At+1,0,0,ge,de,mn.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,At+1,pe,ge,de,mn.image[Te])}}}S(M)&&M.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),fe.__version=ne.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Xt(w,M,X,ce,ne,fe){let _e=s.convert(X.format,X.colorSpace),J=s.convert(X.type),j=A(X.internalFormat,_e,J,X.normalized,X.colorSpace),me=n.get(M),I=n.get(X);if(I.__renderTarget=M,!me.__hasExternalTextures){let ee=Math.max(1,M.width>>fe),q=Math.max(1,M.height>>fe);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,fe,j,ee,q,M.depth,0,_e,J,null):t.texImage2D(ne,fe,j,ee,q,0,_e,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ne,I.__webglTexture,0,Gt(M)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ne,I.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vi(w,M,X){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let ce=M.depthTexture,ne=ce&&ce.isDepthTexture?ce.type:null,fe=y(M.stencilBuffer,ne),_e=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(M),fe,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(M),fe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,fe,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,w)}else{let ce=M.textures;for(let ne=0;ne<ce.length;ne++){let fe=ce[ne],_e=s.convert(fe.format,fe.colorSpace),J=s.convert(fe.type),j=A(fe.internalFormat,_e,J,fe.normalized,fe.colorSpace);be(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(M),j,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(M),j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pn(w,M,X){let ce=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(M.depthTexture);ne.__renderTarget=M;let fe=ce?M.depthTexture.image[0]:M.depthTexture.image;(!ne.__webglTexture||fe.width!==M.width||fe.height!==M.height)&&(fe.width=M.width,fe.height=M.height,M.depthTexture.needsUpdate=!0),ce?ae(M.depthTexture,0):te(M.depthTexture,0);let _e=ne.__webglTexture,J=Gt(M),j=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,me=M.depthTexture.format===zr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Er)be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,j,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,j,_e,0);else if(M.depthTexture.format===zr)be(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,j,_e,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,j,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mi(w){let M=n.get(w),X=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let ce=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ce){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ce.removeEventListener("dispose",ne)};ce.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=ce}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(X)for(let ce=0;ce<6;ce++)pn(M.__webglFramebuffer[ce],w,ce);else w.texture.mipmaps.length>0?pn(M.__webglFramebuffer[0],w,0):pn(M.__webglFramebuffer,w,0);else if(X){M.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ce]),M.__webglDepthbuffer[ce]===void 0)M.__webglDepthbuffer[ce]=i.createRenderbuffer(),Vi(M.__webglDepthbuffer[ce],w,!1);else{let ne=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,fe)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Vi(M.__webglDepthbuffer,w,!1);else{let ne=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gi(w,M,X){let ce=n.get(w);M!==void 0&&Xt(ce.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&mi(w)}function yi(w){let M=w.texture,X=n.get(w),ce=n.get(M);w.addEventListener("dispose",B),k(w);let ne=w.textures,fe=w.isWebGLCubeRenderTarget===!0,_e=ne.length>1;if(_e||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=M.version,a.memory.textures++),fe){X.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){X.__webglFramebuffer[J]=[];for(let j=0;j<M.mipmaps.length;j++)X.__webglFramebuffer[J][j]=i.createFramebuffer()}else X.__webglFramebuffer[J]=i.createFramebuffer()}else{if(M.mipmaps.length>0){X.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)X.__webglFramebuffer[J]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(_e)for(let J=0,j=ne.length;J<j;J++){let me=n.get(ne[J]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&be(w)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let J=0;J<ne.length;J++){let j=ne[J];X.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[J]);let me=s.convert(j.format,j.colorSpace),I=s.convert(j.type),ee=A(j.internalFormat,me,I,j.normalized,j.colorSpace,w.isXRRenderTarget===!0),q=Gt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,X.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Vi(X.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),_t(i.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Xt(X.__webglFramebuffer[J][j],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else Xt(X.__webglFramebuffer[J],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(M)?v(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let J=0,j=ne.length;J<j;J++){let me=ne[J],I=n.get(me),ee=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ee=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,I.__webglTexture),_t(ee,me),Xt(X.__webglFramebuffer,w,me,i.COLOR_ATTACHMENT0+J,ee,0),S(me)&&v(ee)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ce.__webglTexture),_t(J,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Xt(X.__webglFramebuffer[j],w,M,i.COLOR_ATTACHMENT0,J,j);else Xt(X.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,J,0);S(M)?v(J):M.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&mi(w)}function O(w){let M=w.textures;for(let X=0,ce=M.length;X<ce;X++){let ne=M[X];if(S(ne)&&ne.mipmapsAutoUpdate===!0){let fe=E(w),_e=n.get(ne).__webglTexture;t.bindTexture(fe,_e),v(fe),t.unbindTexture()}}}let _i=[];function Ht(w){if(w.samples>0){if(be(w)===!1){let M=w.textures,X=w.width,ce=w.height,ne=i.COLOR_BUFFER_BIT,fe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(w),J=M.length>1;if(J)for(let me=0;me<M.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let me=0;me<M.length;me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);let I=n.get(M[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,X,ce,0,0,X,ce,ne,i.NEAREST),l===!0&&(_i.length=0,_i.push(i.COLOR_ATTACHMENT0+me),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&_i.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_i))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<M.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);let I=n.get(M[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Gt(w){return Math.min(r.maxSamples,w.samples)}function be(w){let M=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function sn(w){let M=a.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function He(w,M){let X=w.colorSpace,ce=w.format,ne=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||X!==En&&X!==Br&&(je.getTransfer(X)===St?(ce!==In||ne!==Kn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",X)),M}function Xe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=C,this.getTextureUnits=F,this.setTextureUnits=Z,this.setTexture2D=te,this.setTexture2DArray=le,this.setTexture3D=oe,this.setTextureCube=ae,this.rebindTextures=gi,this.setupRenderTarget=yi,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=mi,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=be,this.dispose=U}function G1(i,e){function t(n,r=Br){let s,a=je.getTransfer(r);if(n===Kn)return i.UNSIGNED_BYTE;if(n===gu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xf)return i.BYTE;if(n===vf)return i.SHORT;if(n===Qa)return i.UNSIGNED_SHORT;if(n===mu)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===Sf)return i.ALPHA;if(n===Ef)return i.RGB;if(n===In)return i.RGBA;if(n===Er)return i.DEPTH_COMPONENT;if(n===zr)return i.DEPTH_STENCIL;if(n===_u)return i.RED;if(n===xu)return i.RED_INTEGER;if(n===os)return i.RG;if(n===vu)return i.RG_INTEGER;if(n===bu)return i.RGBA_INTEGER;if(n===dl||n===fl||n===pl||n===ml)if(a===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===dl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===dl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ml)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mu||n===Su||n===Eu||n===Tu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Mu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Su)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Au||n===wu||n===Ru||n===ku||n===Cu||n===gl||n===Iu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Au||n===wu)return a===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ru)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ku)return s.COMPRESSED_R11_EAC;if(n===Cu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===gl)return s.COMPRESSED_RG11_EAC;if(n===Iu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lu||n===Pu||n===Nu||n===Du||n===Uu||n===Ou||n===zu||n===Bu||n===Fu||n===Hu||n===Gu||n===Vu||n===Wu||n===Xu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Lu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Du)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ou)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$u||n===Ku||n===Yu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===$u)return a===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ku)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qu||n===Zu||n===yl||n===Ju)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===qu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Zu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ju)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W1=`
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

}`,jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zi({vertexShader:V1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ve(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qf=class extends Di{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",p=new jf,g={},x=t.getContextAttributes(),S=null,v=null,E=[],A=[],y=new Ue,b=null,k=null,R=new on;R.viewport=new wt;let N=new on;N.viewport=new wt;let B=[R,N],K=new lu,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let te=E[V];return te===void 0&&(te=new Fa,E[V]=te),te.getTargetRaySpace()},this.getControllerGrip=function(V){let te=E[V];return te===void 0&&(te=new Fa,E[V]=te),te.getGripSpace()},this.getHand=function(V){let te=E[V];return te===void 0&&(te=new Fa,E[V]=te),te.getHandSpace()};function z(V){let te=A.indexOf(V.inputSource);if(te===-1)return;let le=E[te];le!==void 0&&(le.update(V.inputSource,V.frame,c||a),le.dispatchEvent({type:V.type,data:V.inputSource}))}function H(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",Q);for(let V=0;V<E.length;V++){let te=A[V];te!==null&&(A[V]=null,E[V].disconnect(te))}L=null,U=null,p.reset();for(let V in g)delete g[V];if(e.setRenderTarget(S),f=null,d=null,h=null,r=null,v=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),k!==null){let V=k.camera;V.fov=k.fov,V.zoom=k.zoom,V.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",H),r.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,oe=null,ae=null;x.depth&&(ae=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=x.stencil?zr:Er,oe=x.stencil?qs:Oi);let Se={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Se),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new ri(d.textureWidth,d.textureHeight,{format:In,type:Kn,depthTexture:new kr(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let le={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ri(f.framebufferWidth,f.framebufferHeight,{format:In,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(V){for(let te=0;te<V.removed.length;te++){let le=V.removed[te],oe=A.indexOf(le);oe>=0&&(A[oe]=null,E[oe].disconnect(le))}for(let te=0;te<V.added.length;te++){let le=V.added[te],oe=A.indexOf(le);if(oe===-1){for(let Se=0;Se<E.length;Se++)if(Se>=A.length){A.push(le),oe=Se;break}else if(A[Se]===null){A[Se]=le,oe=Se;break}if(oe===-1)break}let ae=E[oe];ae&&ae.connect(le)}}function G(V,te){te===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(te.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let te=V.near,le=V.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(le=p.depthFar)),K.near=N.near=R.near=te,K.far=N.far=R.far=le,(L!==K.near||U!==K.far)&&(r.updateRenderState({depthNear:K.near,depthFar:K.far}),L=K.near,U=K.far),K.layers.mask=V.layers.mask|6,R.layers.mask=K.layers.mask&-5,N.layers.mask=K.layers.mask&-3;let oe=V.parent,ae=K.cameras;G(K,oe);for(let Se=0;Se<ae.length;Se++)G(ae[Se],oe);K.projectionMatrix.copy(R.projectionMatrix),K.projectionMatrixInverse.copy(R.projectionMatrixInverse),k===null&&V.isPerspectiveCamera&&(k={camera:V,fov:V.fov,zoom:V.zoom}),C(V,K,oe)};function C(V,te,le){le===null?V.matrix.copy(te.matrixWorld):(V.matrix.copy(le.matrixWorld),V.matrix.invert(),V.matrix.multiply(te.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(te.projectionMatrix),V.projectionMatrixInverse.copy(te.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ns*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(K)},this.getCameraTexture=function(V){return g[V]};let F=null;function Z(V,te){if(u=te.getViewerPose(c||a),m=te,u!==null){let le=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let oe=!1;le.length!==K.cameras.length&&(K.cameras.length=0,oe=!0);for(let Fe=0;Fe<le.length;Fe++){let _t=le[Fe],Tt=null;if(f!==null)Tt=f.getViewport(_t);else{let Mn=h.getViewSubImage(d,_t);Tt=Mn.viewport,Fe===0&&(e.setRenderTargetTextures(v,Mn.colorTexture,Mn.depthStencilTexture),e.setRenderTarget(v))}let tt=B[Fe];tt===void 0&&(tt=new on,tt.layers.enable(Fe),tt.viewport=new wt,B[Fe]=tt),tt.matrix.fromArray(_t.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(_t.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),Fe===0&&(K.matrix.copy(tt.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),oe===!0&&K.cameras.push(tt)}let ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Fe=h.getDepthInformation(le[0]);Fe&&Fe.isValid&&Fe.texture&&p.init(Fe,r.renderState)}if(ae&&ae.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Fe=0;Fe<le.length;Fe++){let _t=le[Fe].camera;if(_t){let Tt=g[_t];Tt||(Tt=new Qo,g[_t]=Tt);let tt=h.getCameraImage(_t);Tt.sourceTexture=tt}}}}for(let le=0;le<E.length;le++){let oe=A[le],ae=E[le];oe!==null&&ae!==void 0&&ae.update(oe,te,c||a)}F&&F(V,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}let re=new ay;re.setAnimationLoop(Z),this.setAnimationLoop=function(V){F=V},this.dispose=function(){}}},X1=new Ge,gy=new We;gy.set(-1,0,0,0,1,0,0,0,1);function $1(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Df(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,x,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),h(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),_(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Tn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Tn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=e.get(g),S=x.envMap,v=x.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(X1.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gy),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=S*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function K1(i,e,t,n){let r={},s={};function a(x,S){let v=S.program;n.uniformBlockBinding(x,v,r[x.id])}function o(x,S){let v=r[x.id];v===void 0&&(m(x),v=l(x),r[x.id]=v,x.addEventListener("dispose",p));let E=S.program;n.updateUBOMapping(x,E);let A=e.render.frame;s[x.id]!==A&&(c(x),s[x.id]=A)}function l(x){let S=i.createBuffer(),v=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=r[x.id],v=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,y=v.length;A<y;A++){let b=v[A];if(Array.isArray(b))for(let k=0,R=b.length;k<R;k++)u(b[k],A,k,E);else u(b,A,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,S,v,E){if(d(x,S,v,E)===!0){let A=x.__offset,y=x.value;if(Array.isArray(y)){let b=0;for(let k=0;k<y.length;k++){let R=y[k],N=_(R,!0);h(R,x.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,x.__data)}}function h(x,S,v){typeof x=="number"||typeof x=="boolean"?S[v]=x:x.isMatrix3?(S[v]=x.elements[0],S[v+1]=x.elements[1],S[v+2]=x.elements[2],S[v+3]=0,S[v+4]=x.elements[3],S[v+5]=x.elements[4],S[v+6]=x.elements[5],S[v+7]=0,S[v+8]=x.elements[6],S[v+9]=x.elements[7],S[v+10]=x.elements[8],S[v+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-v),v):x.toArray(S,v)}function d(x,S,v,E){let A=x.value,y=S+"_"+v;if(Array.isArray(A)){E[y]===void 0&&(E[y]=[]);let b=E[y],k=!1;for(let R=0;R<A.length;R++)f(A[R],b,R)===!0&&(k=!0);return k}return f(A,E,y)}function f(x,S,v){if(S[v]===void 0)return typeof x=="number"||typeof x=="boolean"?S[v]=x:ArrayBuffer.isView(x)?S[v]=x.slice():S[v]=x.clone(),!0;{let E=S[v];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return S[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function m(x){let S=x.uniforms,v=0,E=16;for(let y=0,b=S.length;y<b;y++){let k=Array.isArray(S[y])?S[y]:[S[y]];for(let R=0,N=k.length;R<N;R++){let B=k[R],K=Array.isArray(B.value)?B.value:[B.value],L=Array.isArray(S[y])||Array.isArray(B.value),U=v;for(let H=0,Q=K.length;H<Q;H++){let G=K[H],C=_(G,L),F=v%E,Z=F%C.boundary,re=F+Z;v+=Z,re!==0&&E-re<C.storage&&(v+=E-re),H===0&&(U=v),v+=C.storage}let z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new z((v-U)/Float32Array.BYTES_PER_ELEMENT),B.__offset=U}}let A=v%E;return A>0&&(v+=E-A),x.__size=v,x.__cache={},this}function _(x,S){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){let S=x.target;S.removeEventListener("dispose",p),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function g(){for(let x in r)i.deleteBuffer(r[x]);r={},s={}}return{bind:a,update:o,dispose:g}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tr=null;function q1(){return tr===null&&(tr=new Yi(Y1,16,16,os,zi),tr.name="DFG_LUT",tr.minFilter=ln,tr.magFilter=ln,tr.wrapS=vi,tr.wrapT=vi,tr.generateMipmaps=!1,tr.needsUpdate=!0),tr}var no=class{constructor(e={}){let{canvas:t=Cg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Kn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=f,p=new Set([bu,vu,xu]),g=new Set([Kn,Oi,Qa,qs,gu,yu]),x=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,A=null,y=[],b=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,B=null,K=null,L=null,U=null;this._outputColorSpace=kt;let z=0,H=0,Q=null,G=-1,C=null,F=new wt,Z=new wt,re=null,V=new Ee(0),te=0,le=t.width,oe=t.height,ae=1,Se=null,yt=null,Fe=new wt(0,0,le,oe),_t=new wt(0,0,le,oe),Tt=!1,tt=new ss,Mn=new Zc,rn=!1,Gn=!1,Xt=new Ge,Vi=new P,pn=new wt,mi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gi=!1;function yi(){return Q===null?ae:1}let O=n;function _i(T,D){return t.getContext(T,D)}let Ht,Gt,be,sn,He,Xe,w,M,X,ce,ne,fe,_e,J,j,me,I,ee,q,ge,de,pe,De;try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Te,!1),O===null){let D="webgl2";if(O=_i(D,T),O===null)throw _i(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(T){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ve("WebGLRenderer: "+T.message),T}function nt(){Ht=new aE(O),Ht.init(),de=new G1(O,Ht),Gt=new qS(O,Ht,e,de),be=new F1(O,Ht),Gt.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),K=O.createFramebuffer(),L=O.createFramebuffer(),U=O.createFramebuffer(),sn=new cE(O),He=new A1,Xe=new H1(O,Ht,be,He,Gt,de,sn),w=new sE(R),M=new hb(O),pe=new KS(O,M),X=new oE(O,M,sn,pe),ce=new hE(O,X,M,pe,sn),ee=new uE(O,Gt,Xe),j=new ZS(He),ne=new T1(R,w,Ht,Gt,pe,j),fe=new $1(R,He),_e=new R1,J=new N1(Ht),I=new $S(R,w,be,ce,m,l),me=new B1(R,ce,Gt),De=new K1(O,sn,Gt,be),q=new YS(O,Ht,sn),ge=new lE(O,Ht,sn),sn.programs=ne.programs,R.capabilities=Gt,R.extensions=Ht,R.properties=He,R.renderLists=_e,R.shadowMap=me,R.state=be,R.info=sn}_!==Kn&&(k=new fE(_,t.width,t.height,o,r,s));let he=new Qf(R,O);this.xr=he,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Ht.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ht.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(T){T!==void 0&&(ae=T,this.setSize(le,oe,!1))},this.getSize=function(T){return T.set(le,oe)},this.setSize=function(T,D,Y=!0){if(he.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}le=T,oe=D,t.width=Math.floor(T*ae),t.height=Math.floor(D*ae),Y===!0&&(t.style.width=T+"px",t.style.height=D+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(le*ae,oe*ae).floor()},this.setDrawingBufferSize=function(T,D,Y){le=T,oe=D,ae=Y,t.width=Math.floor(T*Y),t.height=Math.floor(D*Y),this.setViewport(0,0,T,D)},this.setEffects=function(T){if(_===Kn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let D=0;D<T.length;D++)if(T[D].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(F)},this.getViewport=function(T){return T.copy(Fe)},this.setViewport=function(T,D,Y,W){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,D,Y,W),be.viewport(F.copy(Fe).multiplyScalar(yi()).round())},this.getScissor=function(T){return T.copy(_t)},this.setScissor=function(T,D,Y,W){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,D,Y,W),be.scissor(Z.copy(_t).multiplyScalar(yi()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(T){be.setScissorTest(Tt=T)},this.setOpaqueSort=function(T){Se=T},this.setTransparentSort=function(T){yt=T},this.getClearColor=function(T){return T.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(T=!0,D=!0,Y=!0){let W=0;if(T){let $=!1;if(Q!==null){let xe=Q.texture.format;$=p.has(xe)}if($){let xe=Q.texture.type,Re=g.has(xe),ye=I.getClearColor(),we=I.getClearAlpha(),Ie=ye.r,$e=ye.g,ct=ye.b;Re?(x[0]=Ie,x[1]=$e,x[2]=ct,x[3]=we,O.clearBufferuiv(O.COLOR,0,x)):(S[0]=Ie,S[1]=$e,S[2]=ct,S[3]=we,O.clearBufferiv(O.COLOR,0,S))}else W|=O.COLOR_BUFFER_BIT}D&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),I.dispose(),_e.dispose(),J.dispose(),Xe.dispose(),He.dispose(),w.dispose(),ce.dispose(),X.dispose(),pe.dispose(),De.dispose(),ne.dispose(),he.dispose(),he.removeEventListener("sessionstart",qm),he.removeEventListener("sessionend",Zm),Ms.stop()};function ze(T){T.preventDefault(),Ho("WebGLRenderer: Context Lost."),N=!0}function Je(){Ho("WebGLRenderer: Context Restored."),N=!1;let T=sn.autoReset,D=me.enabled,Y=me.autoUpdate,W=me.needsUpdate,$=me.type;nt(),sn.autoReset=T,me.enabled=D,me.autoUpdate=Y,me.needsUpdate=W,me.type=$}function Te(T){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function At(T){let D=T.target;D.removeEventListener("dispose",At),mn(D)}function mn(T){Yr(T),He.remove(T)}function Yr(T){let D=He.get(T).programs;D!==void 0&&(D.forEach(function(Y){ne.releaseProgram(Y)}),T.isShaderMaterial&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,D,Y,W,$,xe){D===null&&(D=mi);let Re=$.isMesh&&$.matrixWorld.determinantAffine()<0,ye=tv(T,D,Y,W,$);be.setMaterial(W,Re);let we=Y.index,Ie=1;if(W.wireframe===!0){if(we=X.getWireframeAttribute(Y),we===void 0)return;Ie=2}let $e=Y.drawRange,ct=Y.attributes.position,ke=$e.start*Ie,ut=($e.start+$e.count)*Ie;xe!==null&&(ke=Math.max(ke,xe.start*Ie),ut=Math.min(ut,(xe.start+xe.count)*Ie)),we!==null?(ke=Math.max(ke,0),ut=Math.min(ut,we.count)):ct!=null&&(ke=Math.max(ke,0),ut=Math.min(ut,ct.count));let Jt=ut-ke;if(Jt<0||Jt===1/0)return;pe.setup($,W,ye,Y,we);let Pt,It=q;if(we!==null&&(Pt=M.get(we),It=ge,It.setIndex(Pt)),$.isMesh)W.wireframe===!0?(be.setLineWidth(W.wireframeLinewidth*yi()),It.setMode(O.LINES)):It.setMode(O.TRIANGLES);else if($.isLine){let wn=W.linewidth;wn===void 0&&(wn=1),be.setLineWidth(wn*yi()),$.isLineSegments?It.setMode(O.LINES):$.isLineLoop?It.setMode(O.LINE_LOOP):It.setMode(O.LINE_STRIP)}else $.isPoints?It.setMode(O.POINTS):$.isSprite&&It.setMode(O.TRIANGLES);if($.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))It.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let wn=$._multiDrawStarts,Ce=$._multiDrawCounts,On=$._multiDrawCount,xt=we?M.get(we).bytesPerElement:1,Ss=He.get(W).currentProgram.getUniforms();for(let Rn=0;Rn<On;Rn++)Ss.setValue(O,"_gl_DrawID",Rn),It.render(wn[Rn]/xt,Ce[Rn])}else if($.isInstancedMesh)It.renderInstances(ke,Jt,$.count);else if(Y.isInstancedBufferGeometry){let wn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ce=Math.min(Y.instanceCount,wn);It.renderInstances(ke,Jt,Ce)}else It.render(ke,Jt)};function Ym(T,D,Y,W){B!==null&&T.isNodeMaterial&&B.setObject(W,T),rn===!0&&j.setState(T,Y,!1),T.transparent===!0&&T.side===vn&&T.forceSinglePass===!1?(T.side=Tn,T.needsUpdate=!0,So(T,D,W),T.side=ji,T.needsUpdate=!0,So(T,D,W),T.side=vn):So(T,D,W)}this.compile=function(T,D,Y=null){Y===null&&(Y=T),B!==null&&B.renderStart(T,D,Y),A=J.get(Y),A.init(D),b.push(A),Y.traverseVisible(function($){$.isLight&&$.layers.test(D.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),T!==Y&&T.traverseVisible(function($){$.isLight&&$.layers.test(D.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),A.setupLights(),B!==null&&B.updateLights(A.state.lightsArray),Gn=this.localClippingEnabled,rn=j.init(this.clippingPlanes,Gn),rn===!0&&j.setGlobalState(this.clippingPlanes,D),B!==null&&me.render(A.state.shadowsArray,Y,D);let W=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let xe=$.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){let ye=xe[Re];Ym(ye,Y,D,$),W.add(ye)}else Ym(xe,Y,D,$),W.add(xe)}),A=b.pop(),B!==null&&B.renderEnd(),W},this.compileAsync=function(T,D,Y=null){let W=this.compile(T,D,Y);return new Promise($=>{function xe(){if(W.forEach(function(Re){let we=He.get(Re).currentProgram;(we===void 0||we.isReady())&&W.delete(Re)}),W.size===0){$(T);return}setTimeout(xe,10)}Ht.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Md=null;function Qx(T){Md&&Md(T)}function qm(){Ms.stop()}function Zm(){Ms.start()}let Ms=new ay;Ms.setAnimationLoop(Qx),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(T){Md=T,he.setAnimationLoop(T),T===null?Ms.stop():Ms.start()},he.addEventListener("sessionstart",qm),he.addEventListener("sessionend",Zm),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(T,D);let Y=he.enabled===!0&&he.isPresenting===!0,W=k!==null&&(Q===null||Y)&&k.begin(R,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(D),D=he.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,D,Q),A=J.get(T,b.length),A.init(D),A.state.textureUnits=Xe.getTextureUnits(),b.push(A),Xt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Mn.setFromArrayCamera(D):tt.setFromProjectionMatrix(Xt,bi,D.reversedDepth),Gn=this.localClippingEnabled,rn=j.init(this.clippingPlanes,Gn),E=_e.get(T,y.length),E.init(),y.push(E),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();Re!==null&&Sd(Re,D,-1/0,R.sortObjects)}Sd(T,D,0,R.sortObjects),E.finish(),B!==null&&B.updateLights(A.state.lightsArray),R.sortObjects===!0&&E.sort(Se,yt),gi=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,gi&&I.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),rn===!0&&j.beginShadows();let $=A.state.shadowsArray;if(me.render($,T,D),rn===!0&&j.endShadows(),(W&&k.hasRenderPass())===!1){let Re=E.opaque,ye=E.transmissive;if(A.setupLights(),D.isArrayCamera){let we=D.cameras;if(ye.length>0)for(let Ie=0,$e=we.length;Ie<$e;Ie++){let ct=we[Ie];jm(Re,ye,T,ct)}gi&&I.render(T);for(let Ie=0,$e=we.length;Ie<$e;Ie++){let ct=we[Ie];Jm(E,T,ct,ct.viewport)}}else ye.length>0&&jm(Re,ye,T,D),gi&&I.render(T),Jm(E,T,D)}Q!==null&&H===0&&(Xe.updateMultisampleRenderTarget(Q),Xe.updateRenderTargetMipmap(Q)),W&&k.end(R),T.isScene===!0&&T.onAfterRender(R,T,D),pe.resetDefaultState(),G=-1,C=null,b.pop(),b.length>0?(A=b[b.length-1],Xe.setTextureUnits(A.state.textureUnits),rn===!0&&j.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,B!==null&&B.renderEnd()};function Sd(T,D,Y,W){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(D);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let Re=D.isArrayCamera?Mn:tt;if(!T.frustumCulled||T.intersectsFrustum(Re)){W&&pn.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Xt);let ye=ce.update(T),we=T.material;we.visible&&E.push(T,ye,we,Y,pn.z,null,D)}}else if(T.isMesh||T.isLine||T.isPoints){let Re=D.isArrayCamera?Mn:tt;if(!T.frustumCulled||T.intersectsFrustum(Re)){let ye=ce.update(T),we=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),pn.copy(T.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),pn.copy(ye.boundingSphere.center)),pn.applyMatrix4(T.matrixWorld).applyMatrix4(Xt)),Array.isArray(we)){let Ie=ye.groups;for(let $e=0,ct=Ie.length;$e<ct;$e++){let ke=Ie[$e],ut=we[ke.materialIndex];ut&&ut.visible&&E.push(T,ye,ut,Y,pn.z,ke,D)}}else we.visible&&E.push(T,ye,we,Y,pn.z,null,D)}}}let xe=T.children;for(let Re=0,ye=xe.length;Re<ye;Re++)Sd(xe[Re],D,Y,W)}function Jm(T,D,Y,W){let{opaque:$,transmissive:xe,transparent:Re}=T;A.setupLightsView(Y),rn===!0&&j.setGlobalState(R.clippingPlanes,Y),W&&be.viewport(F.copy(W)),$.length>0&&oc($,D,Y),xe.length>0&&oc(xe,D,Y),Re.length>0&&oc(Re,D,Y),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function jm(T,D,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[W.id]===void 0){let ke=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[W.id]=new ri(1,1,{generateMipmaps:!0,type:ke?zi:Kn,minFilter:Ei,samples:Math.max(4,Gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let xe=A.state.transmissionRenderTarget[W.id],Re=W.viewport||F;xe.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let ye=R.getRenderTarget(),we=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(V),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),gi&&I.render(Y);let $e=R.toneMapping;R.toneMapping=Qi;let ct=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),A.setupLightsView(W),rn===!0&&j.setGlobalState(R.clippingPlanes,W),oc(T,Y,W),Xe.updateMultisampleRenderTarget(xe),Xe.updateRenderTargetMipmap(xe),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ut=0,Jt=D.length;ut<Jt;ut++){let Pt=D[ut],{object:It,geometry:wn,material:Ce,group:On}=Pt;if(Ce.side===vn&&It.layers.test(W.layers)){let xt=Ce.side;Ce.side=Tn,Ce.needsUpdate=!0,Qm(It,Y,W,wn,Ce,On),Ce.side=xt,Ce.needsUpdate=!0,ke=!0}}ke===!0&&(Xe.updateMultisampleRenderTarget(xe),Xe.updateRenderTargetMipmap(xe))}R.setRenderTarget(ye,we,Ie),R.setClearColor(V,te),ct!==void 0&&(W.viewport=ct),R.toneMapping=$e}function oc(T,D,Y){let W=D.isScene===!0?D.overrideMaterial:null;for(let $=0,xe=T.length;$<xe;$++){let Re=T[$],{object:ye,geometry:we,group:Ie}=Re,$e=Re.material;$e.allowOverride===!0&&W!==null&&($e=W),ye.layers.test(Y.layers)&&Qm(ye,D,Y,we,$e,Ie)}}function Qm(T,D,Y,W,$,xe){B!==null&&$.isNodeMaterial&&B.setObject(T,$),T.onBeforeRender(R,D,Y,W,$,xe),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(R,D,Y,W,T,xe),$.transparent===!0&&$.side===vn&&$.forceSinglePass===!1?($.side=Tn,$.needsUpdate=!0,R.renderBufferDirect(Y,D,W,$,T,xe),$.side=ji,$.needsUpdate=!0,R.renderBufferDirect(Y,D,W,$,T,xe),$.side=vn):R.renderBufferDirect(Y,D,W,$,T,xe),T.onAfterRender(R,D,Y,W,$,xe)}function e0(T){let D=0;for(let Y of T)Y.texture!==null&&D++;return D}function So(T,D,Y){D.isScene!==!0&&(D=mi);let W=He.get(T),$=A.state.lights,xe=A.state.shadowsArray,Re=$.state.version,ye=ne.getParameters(T,$.state,xe,D,Y,A.state.lightProbeGridArray),we=ne.getProgramCacheKey(ye),Ie=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?D.environment:null,W.fog=D.fog;let $e=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=w.get(T.envMap||W.environment,$e),W.envMapRotation=W.environment!==null&&T.envMap===null?D.environmentRotation:T.envMapRotation,Ie===void 0&&(T.addEventListener("dispose",At),Ie=new Map,W.programs=Ie,W.programVariants=new Map);let ct=Ie.get(we);if(ct!==void 0){if(W.currentProgram===ct&&W.lightsStateVersion===Re)return n0(T,ye),ct}else ye.uniforms=ne.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,Y,ye),T.onBeforeCompile(ye,R),ct=ne.acquireProgram(ye,we),Ie.set(we,ct),W.uniforms=ye.uniforms;let ke=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=j.uniform),n0(T,ye),W.needsLights=iv(T),W.lightsStateVersion=Re,W.needsLights&&(ke.ambientLightColor.value=$.state.ambient,ke.lightProbe.value=$.state.probe,ke.sunLights.value=$.state.sun,ke.sunLightShadows.value=$.state.sunShadow,ke.directionalLights.value=$.state.directional,ke.directionalLightShadows.value=$.state.directionalShadow,ke.spotLights.value=$.state.spot,ke.spotLightShadows.value=$.state.spotShadow,ke.rectAreaLights.value=$.state.rectArea,ke.ltc_1.value=$.state.rectAreaLTC1,ke.ltc_2.value=$.state.rectAreaLTC2,ke.pointLights.value=$.state.point,ke.pointLightShadows.value=$.state.pointShadow,ke.hemisphereLights.value=$.state.hemi,ke.sunShadowMatrix.value=$.state.sunShadowMatrix,ke.sunShadowCascade.value=$.state.sunShadowCascade,ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ke.spotLightMatrix.value=$.state.spotLightMatrix,ke.spotLightMap.value=$.state.spotLightMap,ke.pointShadowMatrix.value=$.state.pointShadowMatrix),W.numLightProbeGrids=e0(A.state.lightProbeGridArray),W.currentProgram=ct,W.uniformsList=null,ct}function ev(T,D,Y,W,$){let xe=He.get(T),Re=xe.currentProgram.id+","+W+","+$,ye=xe.programVariants.get(Re);return ye===void 0?(ye=So(T,D,Y),xe.programVariants.set(Re,ye)):(xe.currentProgram=ye,xe.uniformsList=null,xe.outputColorSpace=W,xe.toneMapping=$),ye}function t0(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=to.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function n0(T,D){let Y=He.get(T);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function tv(T,D,Y,W,$){D.isScene!==!0&&(D=mi),Xe.resetTextureUnits();let xe=D.fog,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?D.environment:null,ye=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:je.workingColorSpace,we=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ie=w.get(W.envMap||Re,we),$e=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ct=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ke=!!Y.morphAttributes.position,ut=!!Y.morphAttributes.normal,Jt=!!Y.morphAttributes.color,Pt=Qi;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Pt=R.toneMapping);let It=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wn=It!==void 0?It.length:0,Ce=He.get(W),On=A.state.lights;if(rn===!0&&(Gn===!0||T!==C)){let $t=T===C&&W.id===G;j.setState(W,T,$t)}let xt=!1,Ss=!1;W.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==On.state.version||$.isBatchedMesh&&Ce.batching===!1||!$.isBatchedMesh&&Ce.batching===!0||$.isBatchedMesh&&Ce.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ce.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ce.instancing===!1||!$.isInstancedMesh&&Ce.instancing===!0||$.isSkinnedMesh&&Ce.skinning===!1||!$.isSkinnedMesh&&Ce.skinning===!0||$.isInstancedMesh&&Ce.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ce.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ce.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ce.instancingMorph===!1&&$.morphTexture!==null||Ce.envMap!==Ie||W.fog===!0&&Ce.fog!==xe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==j.numPlanes||Ce.numIntersection!==j.numIntersection)||Ce.vertexAlphas!==$e||Ce.vertexTangents!==ct||Ce.morphTargets!==ke||Ce.morphNormals!==ut||Ce.morphColors!==Jt||Ce.morphTargetsCount!==wn||Ce.numLightProbeGrids!==e0(A.state.lightProbeGridArray)?xt=!0:(Ce.outputColorSpace!==ye||Ce.toneMapping!==Pt)&&(Ss=!0):(xt=!0,Ce.__version=W.version);let Rn=Ce.currentProgram;(xt===!0||Ss===!0)&&(Rn=Ss===!0?ev(W,D,$,ye,Pt):So(W,D,$),B&&W.isNodeMaterial&&B.onUpdateProgram(W,Rn,Ce));let lc=!1,qr=!1,Es=!1,ht=Rn.getUniforms(),Sn=Ce.uniforms;if(be.useProgram(Rn.program)&&(lc=!0,qr=!0,Es=!0),W.id!==G&&(G=W.id,qr=!0),lc||C!==T){be.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ht.setValue(O,"projectionMatrix",T.projectionMatrix),ht.setValue(O,"viewMatrix",T.matrixWorldInverse);let gn=ht.map.cameraPosition;gn!==void 0&&gn.setValue(O,Vi.setFromMatrixPosition(T.matrixWorld)),Gt.logarithmicDepthBuffer&&ht.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ht.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),C!==T&&(C=T,qr=!0,Es=!0)}if(Ce.needsLights&&(On.state.sunShadowMap.length>0&&ht.setValue(O,"sunShadowMap",On.state.sunShadowMap,Xe),On.state.directionalShadowMap.length>0&&ht.setValue(O,"directionalShadowMap",On.state.directionalShadowMap,Xe),On.state.spotShadowMap.length>0&&ht.setValue(O,"spotShadowMap",On.state.spotShadowMap,Xe),On.state.pointShadowMap.length>0&&ht.setValue(O,"pointShadowMap",On.state.pointShadowMap,Xe)),$.isSkinnedMesh){ht.setOptional(O,$,"bindMatrix"),ht.setOptional(O,$,"bindMatrixInverse");let $t=$.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),ht.setValue(O,"boneTexture",$t.boneTexture,Xe))}$.isBatchedMesh&&(ht.setOptional(O,$,"batchingTexture"),ht.setValue(O,"batchingTexture",$._matricesTexture,Xe),ht.setOptional(O,$,"batchingIdTexture"),ht.setValue(O,"batchingIdTexture",$._indirectTexture,Xe),ht.setOptional(O,$,"batchingColorTexture"),$._colorsTexture!==null&&ht.setValue(O,"batchingColorTexture",$._colorsTexture,Xe));let Ii=Y.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&ee.update($,Y,Rn),(qr||Ce.receiveShadow!==$.receiveShadow)&&(Ce.receiveShadow=$.receiveShadow,ht.setValue(O,"receiveShadow",$.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&D.environment!==null&&(Sn.envMapIntensity.value=D.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=q1()),qr){if(ht.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&nv(Sn,Es),xe&&W.fog===!0&&fe.refreshFogUniforms(Sn,xe),fe.refreshMaterialUniforms(Sn,W,ae,oe,A.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let $t=v,gn=0;for(let mr of A.state.lightProbeGridArray)mr.texture!==null&&($t.textures[gn]=mr.texture,$t.min[gn]=mr.boundingBox.min,$t.max[gn]=mr.boundingBox.max,$t.resolution[gn]=mr.resolution,gn++);for(let mr in $t)$t[mr].length=gn;Sn.probesSH.value=$t.textures,Sn.probesMin.value=$t.min,Sn.probesMax.value=$t.max,Sn.probesResolution.value=$t.resolution}to.upload(O,t0(Ce),Sn,Xe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(to.upload(O,t0(Ce),Sn,Xe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ht.setValue(O,"center",$.center),ht.setValue(O,"modelViewMatrix",$.modelViewMatrix),ht.setValue(O,"normalMatrix",$.normalMatrix),ht.setValue(O,"modelMatrix",$.matrixWorld),W.uniformsGroups!==void 0){let $t=W.uniformsGroups;for(let gn=0,mr=$t.length;gn<mr;gn++){let r0=$t[gn];De.update(r0,Rn),De.bind(r0,Rn)}}return Rn}function nv(T,D){T.ambientLightColor.needsUpdate=D,T.lightProbe.needsUpdate=D,T.sunLights.needsUpdate=D,T.sunLightShadows.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function iv(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,D,Y){let W=He.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),He.get(T.texture).__webglTexture=D,He.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,D){let Y=He.get(T);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(T,D=0,Y=0){Q=T,z=D,H=Y;let W=null,$=!1,xe=!1;if(T){let ye=He.get(T);if(ye.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(O.FRAMEBUFFER,ye.__webglFramebuffer),F.copy(T.viewport),Z.copy(T.scissor),re=T.scissorTest,be.viewport(F),be.scissor(Z),be.setScissorTest(re),G=-1;return}else if(ye.__webglFramebuffer===void 0)Xe.setupRenderTarget(T);else if(ye.__hasExternalTextures)Xe.rebindTextures(T,He.get(T.texture).__webglTexture,He.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $e=T.depthTexture;if(ye.__boundDepthTexture!==$e){if($e!==null&&He.has($e)&&(T.width!==$e.image.width||T.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(T)}}let we=T.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(xe=!0);let Ie=He.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ie[D])?W=Ie[D][Y]:W=Ie[D],$=!0):T.samples>0&&Xe.useMultisampledRTT(T)===!1?W=He.get(T).__webglMultisampledFramebuffer:Array.isArray(Ie)?W=Ie[Y]:W=Ie,F.copy(T.viewport),Z.copy(T.scissor),re=T.scissorTest}else F.copy(Fe).multiplyScalar(ae).floor(),Z.copy(_t).multiplyScalar(ae).floor(),re=Tt;if(Y!==0&&(W=K),be.bindFramebuffer(O.FRAMEBUFFER,W)&&be.drawBuffers(T,W),be.viewport(F),be.scissor(Z),be.setScissorTest(re),$){let ye=He.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,ye.__webglTexture,Y)}else if(xe){let ye=D;for(let we=0;we<T.textures.length;we++){let Ie=He.get(T.textures[we]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+we,Ie.__webglTexture,Y,ye)}}else if(T!==null&&Y!==0){let ye=He.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ye.__webglTexture,Y)}G=-1};function i0(T){let D=He.get(T);return(D.__readFormat!==T.format||D.__readType!==T.type)&&(D.__readFormat=T.format,D.__readType=T.type,D.__formatReadable=Gt.textureFormatReadable(T.format),D.__typeReadable=Gt.textureTypeReadable(T.type)),D}this.readRenderTargetPixels=function(T,D,Y,W,$,xe,Re,ye=0){if(!(T&&T.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re],Array.isArray(we)&&(we=we[0])),we){be.bindFramebuffer(O.FRAMEBUFFER,we);try{let Ie=T.textures[ye],$e=Ie.format,ct=Ie.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ye);let ke=i0(Ie);if(ke.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=T.width-W&&Y>=0&&Y<=T.height-$&&O.readPixels(D,Y,W,$,de.convert($e),de.convert(ct),xe)}finally{let Ie=Q!==null?He.get(Q).__webglFramebuffer:null;be.bindFramebuffer(O.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,D,Y,W,$,xe,Re,ye=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re],Array.isArray(we)&&(we=we[0])),we)if(D>=0&&D<=T.width-W&&Y>=0&&Y<=T.height-$){be.bindFramebuffer(O.FRAMEBUFFER,we);let Ie=T.textures[ye],$e=Ie.format,ct=Ie.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ye);let ke=i0(Ie);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.bufferData(O.PIXEL_PACK_BUFFER,xe.byteLength,O.STREAM_READ),O.readPixels(D,Y,W,$,de.convert($e),de.convert(ct),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Jt=Q!==null?He.get(Q).__webglFramebuffer:null;be.bindFramebuffer(O.FRAMEBUFFER,Jt);let Pt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Lg(O,Pt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ut),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ut),O.deleteSync(Pt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,D=null,Y=0){let W=Math.pow(2,-Y),$=Math.floor(T.image.width*W),xe=Math.floor(T.image.height*W),Re=D!==null?D.x:0,ye=D!==null?D.y:0;Xe.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Re,ye,$,xe),be.unbindTexture()},this.copyTextureToTexture=function(T,D,Y=null,W=null,$=0,xe=0){let Re,ye,we,Ie,$e,ct,ke,ut,Jt,Pt=T.isCompressedTexture?T.mipmaps[xe]:T.image;if(Y!==null)Re=Y.max.x-Y.min.x,ye=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,Ie=Y.min.x,$e=Y.min.y,ct=Y.isBox3?Y.min.z:0;else{let ht=Math.pow(2,-$);Re=Math.floor(Pt.width*ht),ye=Math.floor(Pt.height*ht),T.isDataArrayTexture?we=Pt.depth:T.isData3DTexture?we=Math.floor(Pt.depth*ht):we=1,Ie=0,$e=0,ct=0}W!==null?(ke=W.x,ut=W.y,Jt=W.z):(ke=0,ut=0,Jt=0);let It=de.convert(D.format),wn=de.convert(D.type),Ce;D.isData3DTexture?(Xe.setTexture3D(D,0),Ce=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Xe.setTexture2DArray(D,0),Ce=O.TEXTURE_2D_ARRAY):(Xe.setTexture2D(D,0),Ce=O.TEXTURE_2D),be.activeTexture(O.TEXTURE0),be.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),be.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),be.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);let On=be.getParameter(O.UNPACK_ROW_LENGTH),xt=be.getParameter(O.UNPACK_IMAGE_HEIGHT),Ss=be.getParameter(O.UNPACK_SKIP_PIXELS),Rn=be.getParameter(O.UNPACK_SKIP_ROWS),lc=be.getParameter(O.UNPACK_SKIP_IMAGES);be.pixelStorei(O.UNPACK_ROW_LENGTH,Pt.width),be.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pt.height),be.pixelStorei(O.UNPACK_SKIP_PIXELS,Ie),be.pixelStorei(O.UNPACK_SKIP_ROWS,$e),be.pixelStorei(O.UNPACK_SKIP_IMAGES,ct);let qr=T.isDataArrayTexture||T.isData3DTexture,Es=D.isDataArrayTexture||D.isData3DTexture;if(T.isDepthTexture){let ht=He.get(T),Sn=He.get(D),Ii=He.get(ht.__renderTarget),$t=He.get(Sn.__renderTarget);be.bindFramebuffer(O.READ_FRAMEBUFFER,Ii.__webglFramebuffer),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let gn=0;gn<we;gn++)qr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,He.get(T).__webglTexture,$,ct+gn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,He.get(D).__webglTexture,xe,Jt+gn)),O.blitFramebuffer(Ie,$e,Ie+Re,$e+ye,ke,ut,ke+Re,ut+ye,O.DEPTH_BUFFER_BIT,O.NEAREST);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||He.has(T)){let ht=He.get(T),Sn=He.get(D);be.bindFramebuffer(O.READ_FRAMEBUFFER,L),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let Ii=0;Ii<we;Ii++)qr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ht.__webglTexture,$,ct+Ii):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ht.__webglTexture,$),Es?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Sn.__webglTexture,xe,Jt+Ii):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Sn.__webglTexture,xe),$!==0?O.blitFramebuffer(Ie,$e,Ie+Re,$e+ye,ke,ut,ke+Re,ut+ye,O.COLOR_BUFFER_BIT,O.NEAREST):Es?O.copyTexSubImage3D(Ce,xe,ke,ut,Jt+Ii,Ie,$e,Re,ye):O.copyTexSubImage2D(Ce,xe,ke,ut,Ie,$e,Re,ye);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Es?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ce,xe,ke,ut,Jt,Re,ye,we,It,wn,Pt.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(Ce,xe,ke,ut,Jt,Re,ye,we,It,Pt.data):O.texSubImage3D(Ce,xe,ke,ut,Jt,Re,ye,we,It,wn,Pt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xe,ke,ut,Re,ye,It,wn,Pt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xe,ke,ut,Pt.width,Pt.height,It,Pt.data):O.texSubImage2D(O.TEXTURE_2D,xe,ke,ut,Re,ye,It,wn,Pt);be.pixelStorei(O.UNPACK_ROW_LENGTH,On),be.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt),be.pixelStorei(O.UNPACK_SKIP_PIXELS,Ss),be.pixelStorei(O.UNPACK_SKIP_ROWS,Rn),be.pixelStorei(O.UNPACK_SKIP_IMAGES,lc),xe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&O.generateMipmap(Ce),be.unbindTexture()},this.initRenderTarget=function(T){He.get(T).__webglFramebuffer===void 0&&Xe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xe.setTextureCube(T,0):T.isData3DTexture?Xe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xe.setTexture2DArray(T,0):Xe.setTexture2D(T,0),be.unbindTexture()},this.resetState=function(){z=0,H=0,Q=null,be.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var Sl=["altin","elektrik","petrol"],ir={altin:"Alt\u0131n",elektrik:"Elektrik",petrol:"Petrol"},qn=20,oh=10,Z1=1,Fr=60,Bi=3600,Pn=86400;function cs(i){if(i<=0)return 0;if(i<100)return Math.round(i);let e=10**(Math.floor(Math.log10(i))-1);return Math.round(i/e)*e}function _y(i){return i<=0?0:i<Fr?Math.max(5,Math.round(i/5)*5):i<Bi?Math.round(i/Fr)*Fr:i<Pn?Math.round(i/(10*Fr))*10*Fr:Math.round(i/Bi)*Bi}function Nn(i){if(i<=0)return"an\u0131nda";let e=Math.floor(i/Pn),t=Math.floor(i%Pn/Bi),n=Math.floor(i%Bi/Fr),r=i%Fr,s=[];return e&&s.push(`${e}g`),t&&s.push(`${t}sa`),n&&s.push(`${n}dk`),r&&!e&&!t&&s.push(`${r}sn`),s.slice(0,2).join(" ")}function xy(i){let e=[],t=0;for(let n=1;n<=qn;n++)i[n]!==void 0&&(t=i[n]),e.push(t);return e}function vy(i,e,t=.8){let n=[];for(let r=1;r<=qn;r++){if(r<i){n.push(0);continue}let s=(r-i+1)/(qn-i+1);n.push(Math.max(1,Math.min(e,Math.round(e*s**t))))}for(let r=1;r<n.length;r++)n[r]=Math.max(n[r],n[r-1]);return n[qn-1]=e,n}var J1=[[0,0],[1e3,10*Z1],[4e3,5*Fr],[2e4,30*Fr],[8e4,2*Bi],[2e5,6*Bi],[45e4,12*Bi],[8e5,1*Pn],[13e5,36*Bi],[2e6,2*Pn],[28e5,3*Pn],[38e5,84*Bi],[5e6,4*Pn],[63e5,5*Pn],[78e5,132*Bi],[95e5,6*Pn],[115e5,7*Pn],[135e5,8*Pn],[16e6,9*Pn],[19e6,10*Pn]],j1=xy({1:2});var by=[250,500,1e3,2e3],lh=500;function rr(i){if(i<=0)return 0;let e=[[60,1],[3600,20],[86400,260],[604800,1e3]];if(i<=60)return 1;for(let t=1;t<e.length;t++)if(i<=e[t][0]){let[n,r]=e[t-1],[s,a]=e[t];return Math.ceil(r+(a-r)*Math.log(i/n)/Math.log(s/n))}return Math.ceil(1e3*(i/604800))}var Q1=i=>i<=3?"Ba\u015Flang\u0131\xE7 yerle\u015Fimi":i<=6?"Geli\u015Fen yerle\u015Fim":i<=9?"G\xFC\xE7l\xFC yerle\u015Fim":i<=12?"\u0130leri teknoloji":i<=15?"Geli\u015Fmi\u015F medeniyet":i<=18?"B\xFCy\xFCk medeniyet":"En \xFCst geli\u015Fim",sr=J1.map(([i,e],t)=>({seviye:t+1,deger:i,sure:e,isci:j1[t],asama:Q1(t+1)})),ep={altin:2500,elektrik:2500,petrol:250},My={altin:1500,elektrik:1e3,petrol:0};function Sy(i){return i>=qn?10*Pn:sr[i].sure}function us(i){return i>=qn?22e6:sr[i].deger}function tp(i,e,t="altin"){let n={altin:0,elektrik:0,petrol:0};t==="altin"?i<=3?n.altin=e:i<=5?(n.altin=.7*e,n.elektrik=.3*e):(n.altin=.6*e,n.elektrik=.3*e,n.petrol=.1*e/oh):t==="elektrik"?i<=5?n.elektrik=e:(n.elektrik=.8*e,n.petrol=.2*e/oh):i<=5?n.altin=e:(n.altin=.5*e,n.petrol=.5*e/oh);for(let r of Sl)n[r]=cs(n[r]);return n}function Ey(i){return tp(i-1,sr[i-1].deger)}function ot(i,e,t,n,r,s,a,o,l,c,u,h={}){return{id:i,ad:e,tur:t,boyut:n,acilis:r,maxSeviye:s,sayi:xy(a),tavan:vy(r,s),oran:o,sureOran:l,ana:"altin",asama:c,aciklama:u,...h}}var Fi=[ot("ev","Ev","ev",4,1,20,{1:1},0,0,1,"Ana bina. Seviyesi her \u015Feyi a\xE7ar."),ot("altin_madeni","Alt\u0131n Madeni","kaynak",3,1,15,{1:1,2:2,3:3,4:4,5:5,7:6,10:7},.05,.25,2,"Alt\u0131n \xFCretir.",{kaynak:"altin"}),ot("ruzgar_turbini","R\xFCzg\xE2r T\xFCrbini","kaynak",3,1,15,{1:1,2:2,3:3,4:4,5:5,7:6,10:7},.05,.25,2,"Elektrik \xFCretir.",{kaynak:"elektrik"}),ot("petrol_tesisi","Petrol \xC7\u0131karma Tesisi","kaynak",3,6,10,{6:1,8:2,11:3,15:4},.08,.35,2,"Petrol \xFCretir.",{kaynak:"petrol"}),ot("altin_deposu","Alt\u0131n Deposu","depo",3,1,16,{1:1,3:2,6:3,10:4},.06,.3,2,"Alt\u0131n saklar.",{kaynak:"altin"}),ot("elektrik_deposu","Elektrik Deposu","depo",3,1,16,{1:1,3:2,6:3,10:4},.06,.3,2,"Elektrik saklar (batarya).",{kaynak:"elektrik"}),ot("petrol_deposu","Petrol Deposu","depo",3,6,10,{6:1,12:2},.08,.35,2,"Petrol saklar.",{kaynak:"petrol"}),ot("ordu_kampi","Ordu Kamp\u0131","asker",4,1,12,{1:1,3:2,5:3,7:4},.05,.3,4,"Ordu kapasitesi sa\u011Flar."),ot("elektro_fabrika","Elektro Fabrika","asker",3,1,14,{1:1,8:2},.06,.3,4,"Elektrikle asker \xFCreten makine; seviyesi yeni askerleri a\xE7ar.",{ana:"elektrik"}),ot("arge_merkezi","Ar-Ge Merkezi","asker",3,3,12,{3:1},.08,.4,4,"Asker ve teknoloji geli\u015Ftirme.",{ana:"elektrik"}),ot("agir_sanayi","A\u011F\u0131r Sanayi Tesisi","asker",4,7,8,{7:1},.1,.45,4,"Petrolle \xE7al\u0131\u015Fan a\u011F\u0131r/\xF6zel birlik \xFCretimi.",{ana:"petrol"}),ot("yaratik_agili","Yarat\u0131k A\u011F\u0131l\u0131","asker",4,9,6,{9:1},.1,.45,8,"E\u011Fitilmi\u015F yarat\u0131klar\u0131 geli\u015Ftirir.",{ana:"petrol"}),ot("gozcu_kulesi","G\xF6zc\xFC Kulesi","savunma",3,2,18,{2:1,4:2,5:3,7:4,8:5,9:6,10:7,11:8},.05,.3,4,"Menzilli; yer ve hava."),ot("agir_top","A\u011F\u0131r Top","savunma",3,1,18,{1:2,5:3,7:5,10:6,11:7},.05,.3,4,"Tek hedefe y\xFCksek hasar; yaln\u0131z yer."),ot("havan","Havan","savunma",3,3,14,{3:1,6:2,7:3,8:4},.07,.35,4,"Alan hasar\u0131; yaln\u0131z yer; yak\u0131n k\xF6r nokta."),ot("hava_savar","Hava Savar","savunma",3,4,12,{4:1,6:2,7:3,9:4},.07,.35,4,"Yaln\u0131z hava; \xE7ok y\xFCksek hasar."),ot("simsek_kulesi","\u015Eim\u015Fek Kulesi","savunma",2,5,12,{5:1,7:2,8:3,9:4,10:5},.06,.35,4,"Elektrikli; hedefler aras\u0131nda zincirlenir.",{ana:"elektrik"}),ot("alev_kulesi","Alev Kulesi","savunma",2,10,10,{10:1,13:2,16:3},.09,.4,4,"Petrolle yanar; yak\u0131n alan\u0131 s\xFCrekli yakar.",{ana:"petrol"}),ot("dev_mancinik","Dev Manc\u0131n\u0131k","savunma",4,11,6,{11:1,17:2},.12,.5,4,"\xD6zel savunma makinesi; \xE7ok uzun menzil, yava\u015F.",{ana:"petrol"}),ot("mayin","May\u0131n","tuzak",1,3,8,{3:2,5:4,8:6,12:8},.005,.05,4,"Gizli; yer birliklerine alan hasar\u0131."),ot("yay_tuzagi","Yayl\u0131 Tuzak","tuzak",1,4,5,{4:2,8:4,12:6},.006,.05,4,"\xDCst\xFCne basan hafif birlikleri f\u0131rlat\u0131r."),ot("hava_mayini","Hava May\u0131n\u0131","tuzak",1,5,6,{5:2,8:4,12:6},.008,.05,4,"Hava birliklerine patlar."),ot("elektrik_agi","Elektrik A\u011F\u0131","tuzak",2,8,5,{8:2,13:4},.01,.05,4,"Alandaki birlikleri yava\u015Flat\u0131r.",{ana:"elektrik"}),ot("duvar","Ta\u015F Duvar","duvar",1,2,14,{2:50,3:75,4:100,5:150,6:200,7:250,8:300,9:325,10:350,11:375,13:400,16:450},.0015,0,4,"Par\xE7a par\xE7a yerle\u015Ftirilir."),ot("cit","Ah\u015Fap \xC7it","duvar",1,1,8,{1:20,4:40,8:60},6e-4,0,4,"Ucuz, zay\u0131f engel; s\xFCs olarak da kullan\u0131l\u0131r."),ot("belediye_merkezi","Belediye Merkezi","sosyal",3,3,10,{3:1},.04,.2,7,"Belediyeye kat\u0131lma, ba\u011F\u0131\u015F, belediye sava\u015F\u0131."),ot("etkinlik_cadiri","Etkinlik \xC7ad\u0131r\u0131","sosyal",3,4,5,{4:1},.03,.2,9,"Etkinlik ve g\xF6revler."),ot("kesif_limani","Ke\u015Fif Liman\u0131","kesif",4,8,8,{8:1},.08,.4,8,"Ke\u015Fif gemileri; yeni b\xF6lgeler ve yarat\u0131klar."),ot("cesme","\xC7e\u015Fme","dekor",2,2,1,{2:2,8:4},0,0,1,"Dekor."),ot("isci_kulubesi","\u0130\u015F\xE7i Kul\xFCbesi","dekor",2,1,1,{1:4},0,0,1,"+1 i\u015F\xE7i. Yaln\u0131z Ma\u011Faza'dan al\u0131n\u0131r.",{magaza:!0}),ot("engel_agac","A\u011Fa\xE7","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),ot("engel_cam","\xC7am A\u011Fac\u0131","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),ot("engel_kaya","Kaya","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),ot("engel_buyuk_kaya","B\xFCy\xFCk Kaya","dekor",3,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),ot("engel_cali","\xC7al\u0131","dekor",1,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),ot("engel_kutuk","K\xFCt\xFCk","dekor",1,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),ot("palmiye","Palmiye","dekor",1,1,1,{1:6,6:12,12:20},0,0,1,"Dekor."),ot("deniz_feneri","Deniz Feneri","dekor",2,5,1,{5:1},0,0,1,"Dekor.")],Be=Object.fromEntries(Fi.map(i=>[i.id,i])),eT={cesme:5e3,palmiye:1e3,deniz_feneri:5e4};function ro(i,e){for(let t=1;t<=qn;t++)if(i.tavan[t-1]>=e)return t;return 99}function np(i,e){let t=ro(i,e),n=0;for(let r=e-1;r>=1&&ro(i,r)===t;r--)n++;return n}function js(i,e){if(i.id==="ev")return Ey(e);if(i.tur==="dekor")return{altin:eT[i.id]??1e3,elektrik:0,petrol:0};let t=ro(i,e),n=Math.max(100,i.oran*us(t)*(1+.2*np(i,e)));return tp(t,n,i.ana)}function ch(i,e){if(i.id==="ev")return sr[e-1].sure;if(i.sureOran===0)return 0;let t=ro(i,e);return Math.min(10*Pn,_y(Math.max(10,i.sureOran*Sy(t)*(1+.15*np(i,e)))))}var tT={altin:500,elektrik:500,petrol:200},nT=.42;function ip(i,e){let t=ro(i,e),n=Math.pow(us(t)/us(i.acilis),nT);return cs(tT[i.kaynak]*n*(1+.12*np(i,e)))}function Ty(i,e){return cs(ip(i,e)*10)}var yy=new Map;function El(i,e){let t=i.id+":"+e,n=yy.get(t);if(n!==void 0)return n;let r=i.kaynak,s=l=>{let c=0;for(let u=1;u<=qn;u++)i.tavan[u-1]===l&&(c=Math.max(c,(1.3*iT(u)[r]-ep[r])/Math.max(1,i.sayi[u-1])));return c},a=0;for(let l=e;l<=i.maxSeviye;l++)a=Math.max(a,s(l)*.55**(l-e));a=Math.max(1500,a),e>1&&(a=Math.max(a,El(i,e-1)*1.08));let o=cs(a);return yy.set(t,o),o}function iT(i){let e={altin:0,elektrik:0,petrol:0},t=n=>{for(let r of Sl)e[r]=Math.max(e[r],n[r])};i<qn&&t(Ey(i+1));for(let n of Fi)if(!(n.id==="ev"||n.tur==="dekor"))for(let r=1;r<=n.maxSeviye;r++)ro(n,r)===i&&t(js(n,r));for(let n of Zn)for(let r=1;r<=uh;r++)sp(n,r)===i&&t(Al(n,r));return e}function Ay(i){let e=i-1,t=[];for(let n of["altin_deposu","elektrik_deposu","petrol_deposu","altin_madeni","ruzgar_turbini"]){let s=Be[n].tavan[e-1];s>0&&t.push({bina:n,seviye:Math.max(1,s-1),asama:2})}if(e>=4)for(let n of["gozcu_kulesi","agir_top"]){let r=Be[n].tavan[e-1];r>0&&t.push({bina:n,seviye:Math.max(1,r-2),asama:4})}return e>=3&&t.push({bina:"ordu_kampi",seviye:Math.max(1,Be.ordu_kampi.tavan[e-1]-2),asama:4}),t}var uh=15;function Yn(i,e,t,n,r,s,a,o,l,c,u,h,d,f,m,_,p={}){return{id:i,ad:e,kat:t,acilis:n,fabrika:"elektro_fabrika",kapasite:r,can:s,hasar:a,vurusSn:o,hiz:l,menzil:c,alan:u,hedef:h,ucar:!1,yetenek:d,egitimDeger:f,egitimSure:m,aciklama:_,...p}}var Zn=[Yn("muhafiz","Kalkanl\u0131 Muhaf\u0131z","yakin",1,1,90,10,1,1.6,.4,0,"herhangi","Kalkan: ilk 3 sn %30 az hasar al\u0131r.",30,20,"Ucuz, dengeli yak\u0131n d\xF6v\xFC\u015F\xE7\xFC."),Yn("sapanci","Sapanc\u0131","uzak",1,1,30,9,1,1.9,3.5,0,"herhangi","Duvar\u0131n arkas\u0131ndan at\u0131\u015F yapar.",40,25,"K\u0131r\u0131lgan, menzilli."),Yn("kosucu","Ko\u015Fucu","hizli",2,1,45,14,1,3.2,.4,0,"kaynak","Kaynak binalar\u0131na 2 kat hasar.",40,25,"H\u0131zl\u0131 ya\u011Fmac\u0131."),Yn("kazmaci","Kazmac\u0131","yakin",3,2,25,6,1,2.6,.4,1.5,"duvar","Duvara 30 kat hasar, patlayarak \xF6l\xFCr.",120,60,"Duvar a\xE7\u0131c\u0131."),Yn("demir_dev","Demir Dev","agir",4,5,700,22,2,1.1,.8,0,"savunma","Yaln\u0131z savunmalar\u0131 hedefler.",450,120,"Hasar emici tank."),Yn("kivilcim","K\u0131v\u0131lc\u0131m Ustas\u0131","alan",5,4,75,50,1.5,1.5,3,1.5,"herhangi","Alan hasar\u0131 (s\u0131\xE7rama).",500,150,"Kalabal\u0131k binalara kar\u015F\u0131 g\xFC\xE7l\xFC."),Yn("sifaci","\u015Eifac\u0131","destek",6,10,400,0,1,1.3,4,2,"herhangi","Alandaki birlikleri iyile\u015Ftirir; sald\u0131rmaz.",1500,300,"Destek; kendini savunamaz.",{ucar:!0}),Yn("planorcu","Plan\xF6rc\xFC","hava",6,5,160,35,1.2,2,2.5,0,"herhangi","U\xE7ar; yer savunmalar\u0131 vuramaz.",1200,240,"Hava birli\u011Fi.",{ucar:!0}),Yn("mekanik_ari","Mekanik Ar\u0131","hava",8,3,70,18,.7,3,.6,0,"herhangi","S\xFCr\xFC; hava may\u0131n\u0131na zay\u0131f.",900,150,"H\u0131zl\u0131 hava s\xFCr\xFCs\xFC.",{ucar:!0}),Yn("volt_golem","Volt Golem","agir",9,10,1800,45,2,.9,1,0,"savunma","\xD6l\xFCnce \xE7evredeki savunmalar\u0131 4 sn sersemletir.",4e3,480,"Elektrikli a\u011F\u0131r tank.",{fabrika:"agir_sanayi"}),Yn("mancinikci","Manc\u0131n\u0131k\xE7\u0131","alan",10,8,300,120,3,.9,6,2,"savunma","\xC7ok uzun menzilli ku\u015Fatma.",5e3,480,"Ku\u015Fatma birli\u011Fi.",{fabrika:"agir_sanayi"}),Yn("kaya_kurdu","Kaya Kurdu","yaratik",9,6,380,40,.8,2.5,.5,0,"herhangi","S\xFCr\xFC halinde +%20 hasar.",3e3,300,"E\u011Fitilmi\u015F vah\u015Fi yarat\u0131k.",{fabrika:"yaratik_agili"}),Yn("firtina_kartali","Anka Ku\u015Fu","yaratik",12,15,1100,90,1.5,2.4,3,1,"hava_savunma","\xD6nce hava savunmalar\u0131n\u0131 hedefler.",9e3,900,"U\xE7an yarat\u0131k.",{fabrika:"yaratik_agili",ucar:!0}),Yn("derin_dev","Derin Dev","efsanevi",15,25,6500,260,2.5,.8,1.2,2,"herhangi","Her 10 sn dalga: alan hasar\u0131 + duvar y\u0131k\u0131m\u0131.",4e4,1800,"Efsanevi deniz devi.",{fabrika:"agir_sanayi"})],dt=Object.fromEntries(Zn.map(i=>[i.id,i])),rp=i=>vy(i.acilis,uh,.85);function sp(i,e){let t=rp(i);for(let n=1;n<=qn;n++)if(t[n-1]>=e)return n;return 99}function Tl(i,e){return{can:Math.round(i.can*1.09**(e-1)),hasar:Math.round(i.hasar*1.085**(e-1)*10)/10}}function wy(i,e){let t=i.egitimDeger*1.1**(e-1);return i.fabrika==="elektro_fabrika"?{altin:0,elektrik:cs(t),petrol:0}:{altin:0,elektrik:cs(t*.5),petrol:cs(t*.5/oh)}}function Al(i,e){if(e<=1)return{altin:0,elektrik:0,petrol:0};let t=sp(i,e);return tp(t,.06*us(t)*(i.kapasite>=10?1.3:1),"elektrik")}function hh(i,e){return e<=1?0:Math.min(10*Pn,_y(.4*Sy(sp(i,e))))}var dh=i=>15+5*(i-1),Ry={gozcu_kulesi:{can:400,hasar:11,vurusSn:1,menzil:10,minMenzil:0,alan:0,hedef:"ikisi"},agir_top:{can:450,hasar:18,vurusSn:1.2,menzil:9,minMenzil:0,alan:0,hedef:"yer"},havan:{can:400,hasar:22,vurusSn:5,menzil:11,minMenzil:4,alan:1.5,hedef:"yer"},hava_savar:{can:800,hasar:80,vurusSn:1,menzil:10,minMenzil:0,alan:0,hedef:"hava"},simsek_kulesi:{can:300,hasar:30,vurusSn:.6,menzil:7,minMenzil:0,alan:0,hedef:"ikisi"},alev_kulesi:{can:1200,hasar:25,vurusSn:.25,menzil:5,minMenzil:0,alan:2,hedef:"yer"},dev_mancinik:{can:3e3,hasar:300,vurusSn:6,menzil:16,minMenzil:5,alan:2.5,hedef:"yer"},mayin:{can:1,hasar:25,vurusSn:0,menzil:1,minMenzil:0,alan:3,hedef:"yer"},yay_tuzagi:{can:1,hasar:0,vurusSn:0,menzil:1,minMenzil:0,alan:0,hedef:"yer"},hava_mayini:{can:1,hasar:200,vurusSn:0,menzil:4,minMenzil:0,alan:1,hedef:"hava"},elektrik_agi:{can:1,hasar:0,vurusSn:0,menzil:3,minMenzil:0,alan:3,hedef:"ikisi"}};function Hr(i,e){let t=Ry[i];return{...t,can:Math.round(t.can*1.12**(e-1)),hasar:Math.round(t.hasar*1.1**(e-1)*10)/10}}function ky(i,e){if(Ry[i.id])return Hr(i.id,e).can;let t={ev:1500,kaynak:400,depo:600,asker:500,sosyal:600,kesif:600,dekor:0};return i.id==="duvar"?Math.round(300*1.3**(e-1)):i.id==="cit"?Math.round(120*1.25**(e-1)):Math.round((t[i.tur]??400)*1.12**(e-1))}var Cy=30,Qs=180,fh=.5;function Iy(i,e){return e||i>=100?3:i>=75?2:i>=50?1:0}var ph=i=>cs(50*i*i);function mh(i,e,t){let n=1/(1+10**((e-i)/400)),r=Math.round(40*(t/3-n));return{saldiran:r,savunan:-r}}function gh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new vt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(h.morphAttributes[m]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=Ly(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][d]);let m=Ly(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Ly(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new zt(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let _=u.getComponent(d,m);o.setComponent(d+h,m,_)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function ap(i,e){if(e===Tf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===eo||e===_l){let t=i.getIndex();if(t===null){let s=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===eo)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function yh(i){let e=new Map,t=new Map,n=i.clone();return Py(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Py(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Py(i.children[n],e.children[n],t)}var ao=class extends Si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new fp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new _h(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _h(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new wp(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=li.extractUrlBase(e);a=li.resolveURL(c,this.path)}else a=li.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Dr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===zy){try{a[st.KHR_BINARY_GLTF]=new Rp(e)}catch(h){r&&r(h);return}s=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Dp(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case st.KHR_MATERIALS_UNLIT:a[h]=new hp;break;case st.KHR_DRACO_MESH_COMPRESSION:a[h]=new kp(s,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[h]=new Cp;break;case st.KHR_MESH_QUANTIZATION:a[h]=new Ip;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function rT(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Yt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},up=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Ee(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],En);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Or(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Vs(u),c.distance=h;break;case"spot":c=new sl(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ar(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},hp=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return mt}extendParams(e,t,n){let r=[];e.color=new Ee(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],En),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,kt))}return Promise.all(r)}},dp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},fp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(s,s)}return Promise.all(r)}},pp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},mp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},gp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},yp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],En)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},_p=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},xp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(s[0],s[1],s[2],En),Promise.all(r)}},vp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},bp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(s[0],s[1],s[2],En),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kt)),Promise.all(r)}},Mp=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Sp=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?Bn:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Ep=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Tp=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ap=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},_h=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,r.mode,r.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,r.mode,r.filter),f})})}else return null}},wp=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Ti.TRIANGLES&&c.mode!==Ti.TRIANGLE_STRIP&&c.mode!==Ti.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let m of h){let _=new Ge,p=new P,g=new _n,x=new P(1,1,1),S=new rs(m.geometry,m.material,d);for(let E=0;E<d;E++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,E),l.SCALE&&x.fromBufferAttribute(l.SCALE,E),S.setMatrixAt(E,_.compose(p,g,x));let v=null;for(let E in l)if(E==="_COLOR_0"){let A=l[E];S.instanceColor=new Ar(A.array,A.itemSize,A.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(v===null){let y=S.geometry;v=new vt,v.name=y.name;for(let b in y.attributes)v.setAttribute(b,y.attributes[b]);for(let b in y.morphAttributes)v.morphAttributes[b]=y.morphAttributes[b];y.index!==null&&v.setIndex(y.index),v.morphTargetsRelative=y.morphTargetsRelative;for(let b of y.groups)v.addGroup(b.start,b.count,b.materialIndex);y.boundingBox!==null&&(v.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(v.boundingSphere=y.boundingSphere.clone()),v.drawRange.start=y.drawRange.start,v.drawRange.count=y.drawRange.count,v.userData=Object.assign({},y.userData),S.geometry=v}let A=l[E];v.setAttribute(E,new Ar(A.array,A.itemSize,A.normalized))}Bt.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},zy="glTF",wl=12,Ny={JSON:1313821514,BIN:5130562},Rp=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zy)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-wl,s=new DataView(e,wl),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===Ny.JSON){let c=new Uint8Array(e,wl+a,o);this.content=n.decode(c)}else if(l===Ny.BIN){let c=wl+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},kp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Pp[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Pp[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=so[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){r.decodeDracoFile(u,function(f){for(let m in f.attributes){let _=f.attributes[m],p=l[m];p!==void 0&&(_.normalized=p)}h(f)},o,c,En,d)})})}},Cp=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ip=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},xh=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(n-t)/u,d=h*h,f=d*h,m=e*c,_=m-c,p=-2*f+3*d,g=f-d,x=1-p,S=g-d+h;for(let v=0;v!==o;v++){let E=a[_+v+o],A=a[_+v+l]*u,y=a[m+v+o],b=a[m+v]*u;s[v]=x*E+S*A+p*y+g*b}return s}},sT=new _n,Lp=class extends xh{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return sT.fromArray(s).normalize().toArray(s),s}},Ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},so={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dy={9728:Lt,9729:ln,9984:pu,9985:ja,9986:Ys,9987:Ei},Uy={33071:vi,33648:Na,10497:ns},op={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},aT={CUBICSPLINE:void 0,LINEAR:Ps,STEP:Ls},lp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function oT(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Bs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ji})),i.DefaultMaterial}function ea(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ar(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function lT(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(r){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function cT(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uT(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cp(t.attributes):e=i.indices+":"+cp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+cp(i.targets[n]);return e}function cp(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Np(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hT(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var dT=new Ge,Dp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?(this.textureLoader=new il(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new al(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Dr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return ea(s,o,r),ar(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())s(u,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(li.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=op[r.type],o=so[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new zt(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=op[r.type],c=so[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,_,p;if(f&&f!==h){let g=Math.floor(d/f),x="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+g+":"+r.count,S=t.cache.get(x);S||(_=new c(o,g*f,r.count*f/u),S=new Tr(_,f/u),t.cache.add(x,S)),p=new Ki(S,l,d%f/u,m)}else o===null?_=new c(r.count*l):_=new c(o,d,r.count*l),p=new zt(_,l,m);if(r.sparse!==void 0){let g=op.SCALAR,x=so[r.sparse.indices.componentType],S=r.sparse.indices.byteOffset||0,v=r.sparse.values.byteOffset||0,E=new x(a[1],S,r.sparse.count*g),A=new c(a[2],v,r.sparse.count*l);o!==null&&(p=new zt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let y=0,b=E.length;y<b;y++){let k=E[y];if(p.setX(k,A[y*l]),l>=2&&p.setY(k,A[y*l+1]),l>=3&&p.setZ(k,A[y*l+2]),l>=4&&p.setW(k,A[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return u.magFilter=Dy[d.magFilter]||ln,u.minFilter=Dy[d.minFilter]||Ei,u.wrapS=Uy[d.wrapS]||ns,u.wrapT=Uy[d.wrapT]||ns,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Lt&&u.minFilter!==ln,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,m){let _=f;t.isImageBitmapLoader===!0&&(_=function(p){let g=new cn(p);g.needsUpdate=!0,f(g)}),t.load(li.resolveURL(d,s.path),_,void 0,m)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),ar(d,a),d.userData.mimeType=a.mimeType||hT(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[st.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Wa,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new wr,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Bs}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let h=r[st.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],En),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,kt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=vn);let u=s.alphaMode||lp.OPAQUE;if(u===lp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===lp.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==mt&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ue(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==mt&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==mt){let h=s.emissiveFactor;o.emissive=new Ee().setRGB(h[0],h[1],h[2],En)}return s.emissiveTexture!==void 0&&a!==mt&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,kt)),Promise.all(c).then(function(){let h=new a(o);return s.name&&(h.name=s.name),ar(h,s),t.associations.set(h,{materials:e}),s.extensions&&ea(r,h,s),h})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Oy(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=uT(c),h=r[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Oy(new vt,c,t),c.mode===Ti.TRIANGLE_STRIP?d=d.then(f=>ap(f,_l)):c.mode===Ti.TRIANGLE_FAN&&(d=d.then(f=>ap(f,eo))),r[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?oT(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let _=u[f],p=a[f],g,x=c[f];if(p.mode===Ti.TRIANGLES||p.mode===Ti.TRIANGLE_STRIP||p.mode===Ti.TRIANGLE_FAN||p.mode===void 0){let S=s.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");S&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&v?new $o(_,x):new ve(_,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===Ti.LINES)g=new Va(_,x);else if(p.mode===Ti.LINE_STRIP)g=new Rr(_,x);else if(p.mode===Ti.LINE_LOOP)g=new Yo(_,x);else if(p.mode===Ti.POINTS)g=new qo(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&cT(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),ar(g,s),p.extensions&&ea(r,g,p),t.assignFinalMaterial(g),h.push(g)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&ea(r,h[0],s),h[0];let d=new Le;s.extensions&&ea(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(th.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Ur(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ar(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new Ge;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ko(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=r.channels.length;h<d;h++){let f=r.channels[h],m=r.samplers[f.sampler],_=f.target,p=_.node,g=r.parameters!==void 0?r.parameters[m.input]:m.input,x=r.parameters!==void 0?r.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),c.push(m),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],_=h[3],p=h[4],g=[];for(let S=0,v=d.length;S<v;S++){let E=d[S],A=f[S],y=m[S],b=_[S],k=p[S];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let R=n._createAnimationTracks(E,A,y,b,k);if(R)for(let N=0;N<R.length;N++)g.push(R[N])}let x=new Fs(s,void 0,g);return ar(x,r),x})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,dT)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,m=h[0];u.pivot=new P().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new Ga:c.length>1?u=new Le:c.length===1?u=c[0]:u=new Bt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=a),ar(u,s),s.extensions&&ea(n,u,s),s.matrix!==void 0){let h=new Ge;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new Le;n.name&&(s.name=r.createUniqueName(n.name)),ar(s,n),n.extensions&&ea(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?s.add(yh(d)):s.add(d)}let c=u=>{let h=new Map;for(let[d,f]of r.associations)(d instanceof xn||d instanceof cn)&&h.set(d,f);return u.traverse(d=>{let f=r.associations.get(d);f!=null&&h.set(d,f)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}hs[s.path]===hs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(hs[s.path]){case hs.weights:u=Lr;break;case hs.rotation:u=Pr;break;case hs.translation:case hs.scale:u=as;break;default:n.itemSize===1?u=Lr:u=as;break}let h=r.interpolation!==void 0?aT[r.interpolation]:Ps,d=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){let _=new u(l[f]+"."+hs[s.path],t.array,d,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Np(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Pr?Lp:xh;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fT(i,e,t){let n=e.attributes,r=new Kt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let u=Np(so[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new P,l=new P;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let _=Np(so[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new Wn;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function Oy(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Pp[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return je.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),ar(i,e),fT(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?lT(i,e.targets,t):i})}var Up=new WeakMap,pT=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),mT=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),gT=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),Kk={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},vh=class extends Si{constructor(e){super(e),this.decoderPaths={js:mT,wasm:pT,dep_js:gT},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=li.resolveURL("draco_wasm_wrapper.js",e),t.wasm=li.resolveURL("draco_decoder.wasm",e),t.dep_js=li.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let s=new Dr(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,a=>{this.parse(a,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,kt,n).catch(n)}decodeDracoFile(e,t,n,r,s=En,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:s};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Up.has(e)){let l=Up.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let r,s=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(s,a).then(l=>(r=l,new Promise((c,u)=>{r._callbacks[s]={resolve:c,reject:u},r.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{r&&s&&this._releaseTask(r,s)}),Up.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new vt;e.index&&t.setIndex(new zt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:r,array:s,itemSize:a,stride:o,vertexColorSpace:l}=e.attributes[n],c;if(a===o)c=new zt(s,a);else{let u=new Tr(s,o);c=new Ki(u,a,0)}r==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(s instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==kt)return;let n=new Ee;for(let r=0,s=e.count;r<s;r++)n.fromBufferAttribute(e,r),je.colorSpaceToWorking(n,kt),e.setXYZ(r,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Dr(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((r,s)=>{n.load(e,r,void 0,s)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(r=>{let s=r[0];e||(this.decoderConfig.wasmBinary=r[1]);let a=yT.toString(),o=["/* draco decoder */",s,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let r=new Worker(this.workerSourceURL);r._callbacks={},r._taskCosts={},r._taskLoad=0,r.postMessage({type:"init",decoderConfig:this.decoderConfig}),r.onmessage=function(s){let a=s.data;switch(a.type){case"decode":r._callbacks[a.id].resolve(a);break;case"error":r._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(r)}else this.workerPool.sort(function(r,s){return r._taskLoad>s._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function yT(){let i,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(i)});break;case"decode":let l=o.buffer,c=o.taskConfig;e.then(u=>{let h=u.draco,d=new h.Decoder;try{let f=t(h,d,new Int8Array(l),c),m=f.attributes.map(_=>_.array.buffer);f.index&&m.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},m)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{h.destroy(d)}});break}};function t(a,o,l,c){let u=c.attributeIDs,h=c.attributeTypes,d,f,m=o.GetEncodedGeometryType(l);if(m===a.TRIANGULAR_MESH)d=new a.Mesh,f=o.DecodeArrayToMesh(l,l.byteLength,d);else if(m===a.POINT_CLOUD)d=new a.PointCloud,f=o.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let _={index:null,attributes:[]};for(let p in u){let g=self[h[p]],x,S;if(c.useUniqueIDs)S=u[p],x=o.GetAttributeByUniqueId(d,S);else{if(S=o.GetAttributeId(d,a[u[p]]),S===-1)continue;x=o.GetAttribute(d,S)}let v=r(a,o,d,p,g,x);p==="color"&&(v.vertexColorSpace=c.vertexColorSpace),_.attributes.push(v)}return m===a.TRIANGULAR_MESH&&(_.index=n(a,o,d)),a.destroy(d),_}function n(a,o,l){let u=l.num_faces()*3,h=u*4,d=a._malloc(h);o.GetTrianglesUInt32Array(l,h,d);let f=new Uint32Array(a.HEAPF32.buffer,d,u).slice();return a._free(d),{array:f,itemSize:1}}function r(a,o,l,c,u,h){let d=l.num_points(),f=h.num_components(),m=s(a,u),_=f*u.BYTES_PER_ELEMENT,p=Math.ceil(_/4)*4,g=p/u.BYTES_PER_ELEMENT,x=d*_,S=d*p,v=a._malloc(x);o.GetAttributeDataArrayForAllPoints(l,h,m,x,v);let E=new u(a.HEAPF32.buffer,v,x/u.BYTES_PER_ELEMENT),A;if(_===p)A=E.slice();else{A=new u(S/u.BYTES_PER_ELEMENT);let y=0;for(let b=0;b<d;b++){for(let k=0;k<f;k++)A[y+k]=E[b*f+k];y+=g}}return a._free(v),{name:c,count:d,itemSize:f,array:A,stride:g}}function s(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}var _T={muhafiz:{taban:"knight",goster:["1H_Sword","Round_Shield","Knight_Helmet","Knight_Cape"],boy:.95,ton:0,saldiri:"1H_Melee_Attack_Slice_Diagonal"},sapanci:{taban:"rogue_hooded",goster:["Throwable","Rogue_Cape"],boy:.9,ton:70,saldiri:"Throw"},kosucu:{taban:"rogue",goster:["Knife","Knife_Offhand"],boy:.82,ton:-150,doy:1.3,saldiri:"Dualwield_Melee_Attack_Stab",yuru:"Running_B"},kazmaci:{taban:"barbarian",goster:["2H_Axe","Barbarian_Hat"],boy:.9,ton:30,doy:1.2,saldiri:"2H_Melee_Attack_Chop"},demir_dev:{taban:"barbarian",goster:[],boy:1.55,ton:200,doy:.35,isik:.85,saldiri:"Unarmed_Melee_Attack_Punch_A",yuru:"Walking_A",kalin:1.25},kivilcim:{taban:"mage",goster:["2H_Staff","Mage_Hat","Mage_Cape"],boy:.95,ton:0,doy:1.2,saldiri:"Spellcast_Shoot"},sifaci:{taban:"mage",goster:["1H_Wand","Spellbook_open","Mage_Cape"],boy:.95,ton:160,doy:.4,isik:1.35,saldiri:"Spellcasting"},derin_dev:{taban:"knight",goster:["2H_Sword","Knight_Helmet","Knight_Cape"],boy:1.5,ton:140,doy:1.1,isik:.75,saldiri:"2H_Melee_Attack_Slice",yuru:"Walking_A",kalin:1.15}},xT={knight:["1H_Sword_Offhand","Badge_Shield","Rectangle_Shield","Round_Shield","Spike_Shield","1H_Sword","2H_Sword","Knight_Helmet","Knight_Cape"],barbarian:["1H_Axe_Offhand","Barbarian_Round_Shield","1H_Axe","2H_Axe","Mug","Barbarian_Hat","Barbarian_Cape"],mage:["Spellbook","Spellbook_open","1H_Wand","2H_Staff","Mage_Hat","Mage_Cape"],rogue:["Knife_Offhand","1H_Crossbow","2H_Crossbow","Knife","Throwable","Rogue_Cape"],rogue_hooded:["Knife_Offhand","1H_Crossbow","2H_Crossbow","Knife","Throwable","Rogue_Cape"]},Hy=new Map,zp=[],Gy=!1,bh=null;function Vy(i){if(bh)return bh;let e=new ao;return bh=(async()=>{try{zp=(await e.loadAsync(`${i}modeller/kaykit_anim.glb`)).animations,await Promise.all(["knight","barbarian","mage","rogue","rogue_hooded"].map(async n=>{let s=(await e.loadAsync(`${i}modeller/kk_${n}.glb`)).scene;s.updateMatrixWorld(!0);let a=new Kt().setFromObject(s);Hy.set(n,{sahne:s,boy:a.max.y-a.min.y||2.4})})),Gy=!0}catch(t){console.warn("KayKit karakterleri y\xFCklenemedi",t)}})(),bh}var By=new Map;function vT(i,e,t){let n=By.get(i);if(n)return n;let r=t.image,s=document.createElement("canvas");s.width=r.width,s.height=r.height;let a=s.getContext("2d");a.drawImage(r,0,0);let o=a.getImageData(0,0,s.width,s.height),l=o.data,c=new Ee,u={h:0,s:0,l:0};for(let d=0;d<l.length;d+=4){c.setRGB(l[d]/255,l[d+1]/255,l[d+2]/255,kt),c.getHSL(u,kt);let f=u.h>.02&&u.h<.11&&u.s>.2&&u.s<.75&&u.l>.45;if(f||u.s<.08){if(e.isik&&!f)u.l=Math.min(1,u.l*e.isik);else if(!e.isik||f)continue}else u.h=(u.h+e.ton/360+1)%1,u.s=Math.min(1,u.s*(e.doy??1)),u.l=Math.min(1,u.l*(e.isik??1));c.setHSL(u.h,u.s,u.l,kt);let m=c.clone().convertLinearToSRGB();l[d]=m.r*255,l[d+1]=m.g*255,l[d+2]=m.b*255}a.putImageData(o,0,0);let h=new Jo(s);return h.flipY=t.flipY,h.colorSpace=kt,h.magFilter=Lt,h.minFilter=Lt,h.generateMipmaps=!1,By.set(i,h),h}var Fy=new Map,Op=null;function bT(){if(Op)return Op;let i=new Uint8Array([110,110,110,255,190,190,190,255,255,255,255,255]),e=new Yi(i,3,1,In);return e.minFilter=e.magFilter=Lt,e.needsUpdate=!0,Op=e}function Wy(i){let e=_T[i];if(!e||!Gy||localStorage.getItem("ada_kk")==="0")return null;let t=Hy.get(e.taban);if(!t||!zp.length)return null;let n=yh(t.sahne),r=new Set(xT[e.taban].filter(v=>!e.goster.includes(v)));n.traverse(v=>{r.has(v.name)&&(v.visible=!1);let E=v;if(E.isMesh){E.castShadow=!1,E.frustumCulled=!0;let A=E.material,y=`${i}:${A.name}`,b=Fy.get(y);b||(b=new Cr({map:A.map?vT(i,e,A.map):null,color:A.map?16777215:A.color,gradientMap:bT()}),Fy.set(y,b)),E.material=b}});let s=e.boy/t.boy;n.scale.set(s*(e.kalin??1),s,s*(e.kalin??1));let a=new Le;a.add(n);let o=new ol(n),l=v=>zp.find(E=>E.name===v),c=(v,E=!1)=>{let A=l(v);if(!A)return null;let y=o.clipAction(A);return E&&(y.setLoop(ju,1),y.clampWhenFinished=!0),y},u=c(e.saldiri.startsWith("2H")?"2H_Melee_Idle":"Idle"),h=c(e.yuru??"Running_A"),d=c(e.saldiri,!0),f=c("Hit_A",!0),m=c("Death_A",!0),_=null,p=0,g=!1,x=(v,E=.18)=>{!v||v===_||(v.reset().play(),_&&_.crossFadeTo(v,E,!1),_=v)};return u.time=Math.random()*2,x(u,0),{grup:a,ctl:{durum:v=>{g||p>0||x(v==="yuru"?h:u)},vur:()=>{g||!d||(d.reset(),d.timeScale=1.25,x(d,.08),_=d,p=d.getClip().duration/1.25*.85)},vurul:()=>{g||p>0||!f||(f.reset(),x(f,.06),_=f,p=.3)},ol:()=>{g||!m||(g=!0,m.reset(),x(m,.1))},guncelle:v=>{p>0&&(p-=v,p<=0&&(_=null,x(u,.15))),o.update(v)}}}}var MT=new Set(["pervane","kol","vagon","bayrak","lamba","kristal","ates","tarete","kanat","kanat2"]),Wp=(()=>{let i=new Uint8Array([90,90,90,255,175,175,175,255,255,255,255,255]),e=new Yi(i,3,1,In);return e.minFilter=e.magFilter=Lt,e.needsUpdate=!0,e})(),kl=new Cr({vertexColors:!0,gradientMap:Wp}),jy=new mt({color:1774608,side:Tn});jy.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normal * 0.022;`)};function ST(i){let e=[];i.traverse(t=>{let n=t;n.isMesh&&!n.userData.hat&&e.push(n)});for(let t of e){let n=new ve(t.geometry,jy);n.userData.hat=!0,n.castShadow=!1,t.add(n)}}function ET(i){i.updateMatrixWorld(!0);let e=new Ge().copy(i.matrixWorld).invert(),t=[],n=[];if(i.traverse(a=>{let o=a;if(!o.isMesh||Array.isArray(o.material))return;for(let _=o;_&&_!==i;_=_.parent)if(MT.has(_.name))return;let l=o.material;if(l.emissive&&l.emissive.getHex()!==0)return;let c=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),u=c.getAttribute("position").count,h=new Float32Array(u*3),d=l.color,f=l.vertexColors?c.getAttribute("color"):null;for(let _=0;_<u;_++){let p=f?[f.getX(_),f.getY(_),f.getZ(_)]:[1,1,1];h[_*3]=d.r*p[0],h[_*3+1]=d.g*p[1],h[_*3+2]=d.b*p[2]}let m=new vt;m.setAttribute("position",c.getAttribute("position")),c.getAttribute("normal")||c.computeVertexNormals(),m.setAttribute("normal",c.getAttribute("normal")),m.setAttribute("color",new zt(h,3)),m.applyMatrix4(new Ge().multiplyMatrices(e,o.matrixWorld)),t.push(m),n.push(o)}),t.length<2)return;let r=gh(t,!1);if(!r)return;for(let a of n)a.parent?.remove(a);let s=new ve(r,kl);s.castShadow=s.receiveShadow=!0,s.name="govde",i.add(s)}var Xy=new Map;function bt(i,e={}){let t=`${i}:${e.isik??0}:${e.saydam??1}`,n=Xy.get(t);return n||(n=new tn({color:i,flatShading:!0,emissive:e.isik?i:0,emissiveIntensity:e.isik??0,transparent:(e.saydam??1)<1,opacity:e.saydam??1}),Xy.set(t,n)),n}function wi(i){return i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),i}function Oe(i,e,t,n,r,s=0,a=0,o=0,l={}){let c=new ve(new Ke(e,t,n),bt(r,l));return c.position.set(s,a+t/2,o),i.add(c),c}function Ai(i,e,t,n,r=0,s=0,a=0,o=10,l=e,c={}){let u=new ve(new Ct(l,e,t,o),bt(n,c));return u.position.set(r,s+t/2,a),i.add(u),u}function Cl(i,e,t,n,r=0,s=0,a=0,o=4,l=Math.PI/4){let c=new ve(new Xn(e,t,o),bt(n));return c.position.set(r,s+t/2,a),c.rotation.y=l,i.add(c),c}function oo(i,e,t,n=0,r=0,s=0,a={},o=0){let l=new ve(new qi(e,o),bt(t,a));return l.position.set(n,r,s),i.add(l),l}function Gr(i,e,t=12165754){let n=new ve(new Ke(e-.3,.08,e-.3),bt(t));return n.position.y=.04,n.receiveShadow=!0,i.add(n),n}var Pe={ahsap:9067059,koyuAhsap:6175522,tas:12104358,koyuTas:8222573,krem:15852744,kiremit:12866874,altin:15909424,beyaz:16053488,gri:10133928,koyu:3356477,camgobegi:3790335,petrol:2829104,turuncu:16747050,yesil:5221962,koyuYesil:3112250,mavi:3832009,mor:8015825,mermer:16249834};function TT(i){return i<=3?1:i<=6?2:i<=9?3:i<=12?4:i<=15?5:i<=18?6:7}function AT(i){let e=new Le,t=[],n=TT(i);Gr(e,4,n>=5?14209732:n>=2?11050118:12165754);let r=n===1?Pe.ahsap:n<=3?Pe.krem:n===4?14673642:Pe.mermer,s=n===1?Pe.koyuAhsap:n<=3?Pe.kiremit:n===4?4878218:n<=6?3104138:Pe.altin,a=[2.2,2.6,2.8,2.8,3,2.4,2.4][n-1],o=[1.2,1.4,2.4,2.6,2.6,2.8,3][n-1];Oe(e,a,o,a,r,0,.08,0),Oe(e,.55,.85,.06,Pe.koyuAhsap,0,.08,a/2+.01);for(let f of[-1,1])Oe(e,.4,.4,.05,n>=4?Pe.camgobegi:2768213,f*a*.3,.6,a/2+.01,n>=4?{isik:.4}:{});if(n>=3)for(let f of[-1,1])Oe(e,.4,.4,.05,n>=4?Pe.camgobegi:2768213,f*a*.3,1.6,a/2+.01,n>=4?{isik:.4}:{});let l=.08+o;if(n<=4?Cl(e,a*.82,n===1?1:1.2,s,0,l,0):Oe(e,a+.2,.18,a+.2,n>=7?Pe.altin:13616820,0,l,0),n===1&&(Oe(e,.18,.5,.18,Pe.koyuTas,.6,l+.2,-.4),Oe(e,.6,.35,.4,Pe.koyuAhsap,-1.3,.08,1.2)),n>=2&&n<=4&&Oe(e,.28,.9,.28,Pe.koyuTas,a*.28,l,-a*.2),n>=3){let f=n>=6?1.55:1.45;for(let m of n>=6?[-1,1]:[1])Ai(e,.45,o+.9,n>=5?Pe.mermer:Pe.tas,m*f,.08,-1.3,8),Cl(e,.6,.9,s,m*f,.08+o+.9,-1.3,8,0)}if(n>=4){for(let m of[-1,1]){let _=Oe(e,.7,.05,.5,1912661,m*.55,l+(n<=4?.5:.2),.6);_.rotation.x=-.4}Oe(e,.05,1,.05,Pe.gri,-a*.35,l+.1,-a*.3);let f=oo(e,.09,16726843,-a*.35,l+1.15,-a*.3,{isik:1});t.push(m=>{f.visible=Math.sin(m*3)>-.2})}if(n>=5){let f=new ve(new en(.9,12,8,0,Math.PI*2,0,Math.PI/2),bt(n>=6?Pe.altin:7317724));f.position.set(0,l+.18,0),e.add(f)}if(n>=6){for(let f of[-.9,-.3,.3,.9])Ai(e,.09,o*.8,Pe.mermer,f,.08,a/2+.35,8);Oe(e,2.2,.15,.5,Pe.mermer,0,.08+o*.8,a/2+.3)}if(n>=7){Oe(e,.06,.9,.06,Pe.altin,0,l+1,0);let f=new ve(new ai(.32),bt(Pe.camgobegi,{isik:.8}));f.position.set(0,l+2.1,0),e.add(f),t.push(m=>{f.rotation.y=m,f.position.y=l+2.1+Math.sin(m*2)*.08})}let[c,u]=n>=5?[a*.38,a*.38]:[0,0],h=n>=5?l+.18:l+(n===1?.8:1);Oe(e,.04,.9,.04,Pe.gri,c,h,u);let d=Oe(e,.45,.28,.02,2074010,c+.24,h+.6,u);return t.push(f=>{d.rotation.y=Math.sin(f*2.5)*.25}),{grup:wi(e),anim:t}}function wT(){let i=[],e=new Le;Gr(e,3,10259050),oo(e,1.05,9273197,0,.55,-.2,{},0).scale.set(1.2,.8,1);for(let[r,s,a]of[[.6,.9,.3],[-.5,1,.1],[.1,1.25,-.4],[.75,.5,.6]]){let o=new ve(new ai(.22),bt(Pe.altin,{isik:.35}));o.position.set(r,s,a),o.rotation.set(r,s,a),e.add(o)}Oe(e,.12,.8,.12,Pe.ahsap,-.45,.08,.75),Oe(e,.12,.8,.12,Pe.ahsap,.45,.08,.75),Oe(e,1.05,.14,.14,Pe.ahsap,0,.85,.75),Oe(e,.75,.7,.1,2236962,0,.08,.68);let n=Oe(e,.55,.3,.4,Pe.koyu,-.9,.16,1.05);return oo(e,.16,Pe.altin,-.9,.5,1.05,{isik:.3}),i.push(r=>{n.position.x=-.9+Math.sin(r*.8)*.15}),{grup:wi(e),anim:i}}function RT(){let i=[],e=new Le;Gr(e,3,11120800),Ai(e,.5,.25,13619924,0,.08,0,8),Ai(e,.13,3,Pe.beyaz,0,.3,0,8,.08),Oe(e,.3,.28,.55,Pe.beyaz,0,3.2,.05);let t=new Le;t.position.set(0,3.34,.36),e.add(t);for(let n=0;n<3;n++){let r=Oe(t,.14,1.35,.05,Pe.beyaz,0,0,0);r.position.y=.7;let s=new Le;s.add(r),s.rotation.z=n*Math.PI*2/3,t.add(s)}return oo(t,.1,Pe.camgobegi,0,0,.04,{isik:.6}),i.push(n=>{t.rotation.z=-n*2.2}),{grup:wi(e),anim:i}}function kT(){let i=[],e=new Le;Gr(e,3,8024678),Oe(e,.9,.3,.9,Pe.koyuTas,.6,.08,0),Oe(e,.12,1.2,.12,Pe.koyu,-.2,.08,-.15),Oe(e,.12,1.2,.12,Pe.koyu,-.2,.08,.15);let t=new Le;return t.position.set(-.2,1.3,0),e.add(t),Oe(t,2,.16,.16,Pe.turuncu,0,-.08,0),Oe(t,.3,.45,.22,Pe.turuncu,-1,-.35,0),Oe(e,.08,.8,.08,Pe.koyu,-1.2,.08,0),Ai(e,.35,.7,Pe.petrol,.9,.08,.9,10),i.push(n=>{t.rotation.z=Math.sin(n*1.6)*.28}),{grup:wi(e),anim:i}}function Bp(i){let e=new Le,t=[];if(Gr(e,3,10852224),i==="altin"){Oe(e,2,1.1,1.5,Pe.koyuAhsap,0,.08,0);for(let r of[-.7,0,.7])Oe(e,.12,1.14,1.54,Pe.altin,r,.08,0);let n=new ve(new Ct(.75,.75,2,10,1,!1,0,Math.PI),bt(Pe.ahsap));n.rotation.z=Math.PI/2,n.rotation.y=Math.PI/2,n.position.set(0,1.18,0),n.scale.set(1,1,1),e.add(n);for(let[r,s]of[[.9,.95],[1.1,.7],[-1,.9]])Ai(e,.22,.16,Pe.altin,r,.08,s,10,.22,{isik:.2})}else if(i==="elektrik"){Ai(e,.85,1.9,Pe.koyu,0,.08,0,12);for(let r of[.45,.95,1.45])Ai(e,.88,.1,Pe.camgobegi,0,r,0,12,.88,{isik:.9});Ai(e,.25,.25,Pe.gri,0,1.98,0,8);let n=e.children[e.children.length-2];t.push(r=>{n.material.emissiveIntensity=.6+Math.sin(r*3)*.3})}else{Ai(e,.9,1.5,4013892,0,.08,0,14),Ai(e,.92,.12,Pe.turuncu,0,1.2,0,14);let n=new ve(new en(.9,14,6,0,Math.PI*2,0,Math.PI/2),bt(4013892));n.position.y=1.58,e.add(n),Oe(e,.08,1.9,.08,Pe.gri,1,.08,.3)}return{grup:wi(e),anim:t}}function CT(){let i=new Le,e=[];Gr(i,5,13218954);for(let[n,r]of[[-1.3,-1.2],[1.3,-1.2],[-1.3,1.1]])Cl(i,.8,1.1,8096842,n,.08,r,4,Math.PI/4),Oe(i,.3,.5,.05,3949606,n,.08,r+.58);for(let n=0;n<6;n++){let r=n/6*Math.PI*2;oo(i,.16,Pe.koyuTas,.9+Math.cos(r)*.45,.16,.9+Math.sin(r)*.45)}let t=new ve(new Xn(.28,.6,6),bt(Pe.turuncu,{isik:1}));return t.position.set(.9,.4,.9),i.add(t),e.push(n=>{t.scale.y=.8+Math.sin(n*9)*.2}),Oe(i,.06,1.6,.06,Pe.gri,1.9,.08,-1.9),Oe(i,.5,.3,.02,2074010,2.15,1.35,-1.9),{grup:wi(i),anim:e}}function IT(){let i=new Le;Gr(i,3,10852224);for(let[e,t]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]]){let n=Oe(i,.16,2.2,.16,Pe.ahsap,e,.08,t);n.rotation.z=e*-.05}Oe(i,1.8,.16,1.8,Pe.koyuAhsap,0,2.2,0);for(let[e,t,n,r]of[[0,.85,1.8,.08],[0,-.85,1.8,.08],[.85,0,.08,1.8],[-.85,0,.08,1.8]])Oe(i,n,.35,r,Pe.ahsap,e,2.36,t);Cl(i,1.45,.8,3104138,0,2.95,0);for(let[e,t]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])Oe(i,.1,.6,.1,Pe.ahsap,e,2.36,t);return{grup:wi(i),anim:[]}}function LT(){let i=new Le;for(let e of[-.4,.4])Oe(i,.12,.55,.12,Pe.ahsap,e,0,0);return Oe(i,1,.08,.06,10513726,0,.18,0),Oe(i,1,.08,.06,10513726,0,.38,0),{grup:wi(i),anim:[]}}function PT(){let i=new Le,e=[],t=new Le;i.add(t);for(let s=0;s<5;s++){let a=Ai(t,.11-s*.008,.36,10123854,s*.04,s*.34,0,6);a.rotation.z=-.05}let n=new Le;n.position.set(.2,1.75,0),t.add(n);for(let s=0;s<6;s++){let a=new ve(new Ke(.9,.04,.26),bt(s%2?Pe.yesil:Pe.koyuYesil));a.position.x=.4;let o=new Le;o.add(a),o.rotation.y=s/6*Math.PI*2,o.rotation.z=-.35,n.add(o)}oo(n,.1,7031338,.05,-.1,.05);let r=Math.random()*6;return e.push(s=>{t.rotation.z=Math.sin(s*1.3+r)*.03}),{grup:wi(i),anim:e}}function NT(i,e){let t=new Le;return Gr(t,i,10852224),Oe(t,i*.7,1,i*.7,e,0,.08,0),Cl(t,i*.55,.6,Pe.koyu,0,1.08,0),{grup:wi(t),anim:[]}}var DT={asker:7174730,savunma:8222573,tuzak:5592405,sosyal:3115658,kesif:3104138,dekor:Pe.yesil,kaynak:9273197,depo:9071934},UT=["isci_kulubesi","altin_madeni","ruzgar_turbini","petrol_tesisi","altin_deposu","elektrik_deposu","petrol_deposu","ordu_kampi","gozcu_kulesi","cit","palmiye",...[1,2,3,4,5].flatMap(i=>[`duvar_${i}_direk`,`duvar_${i}_bag`]),"agir_top","havan","hava_savar","simsek_kulesi","alev_kulesi","dev_mancinik","elektro_fabrika","arge_merkezi","agir_sanayi","yaratik_agili","belediye_merkezi","etkinlik_cadiri","kesif_limani","cesme","deniz_feneri","mayin","yay_tuzagi","hava_mayini","elektrik_agi","enkaz",...["muhafiz","sapanci","kosucu","kazmaci","demir_dev","kivilcim","sifaci","planorcu","mekanik_ari","volt_golem","mancinikci","kaya_kurdu","firtina_kartali","derin_dev"].map(i=>`asker_${i}`)],ta=new Map,$y=new Map;function Ky(i){let e=i.color.getHexString()+":"+i.emissive.getHexString()+":"+i.emissiveIntensity+":"+i.vertexColors,t=$y.get(e);return t||(t=new Cr({gradientMap:Wp,color:i.color,emissive:i.emissive,emissiveIntensity:Math.min(1.5,i.emissiveIntensity),vertexColors:i.vertexColors}),$y.set(e,t)),t}var Mh=null,Qy="./",Fp=new Map;function e_(i){if(ta.has(i))return Promise.resolve(!0);let e=Fp.get(i);return e||(e=Mh.loadAsync(`${Qy}modeller/${i}.glb`).then(t=>(t.scene.traverse(n=>{let r=n;r.isMesh&&(r.material=Array.isArray(r.material)?r.material.map(s=>Ky(s)):Ky(r.material),r.castShadow=!0,r.receiveShadow=!0)}),ET(t.scene),ta.set(i,t.scene),!0)).catch(t=>(console.warn("model y\xFCklenemedi",i,t),Fp.delete(i),!1)),Fp.set(i,e)),e}async function t_(i,e,t=[1]){Qy=i;let n=new vh;n.setDecoderPath(i+"draco/"),Mh=new ao,Mh.setDRACOLoader(n);let r=[...t.map(a=>`ev_${a}`),...UT],s=0;return await Promise.all([Vy(i),...r.map(async a=>{await e_(a),e?.(++s/r.length)})]),ta.size}var n_=i=>ta.has(`ev_${i}`),Ll=i=>Mh?e_(`ev_${Math.max(1,Math.min(20,i))}`):Promise.resolve(!1);function Il(i){let e=ta.get(i);if(!e)return null;let t=e.clone(!0),n=[],r=p=>t.getObjectByName(p),s=r("pervane");s&&n.push(p=>{s.rotation.z=-p*2.4});let a=r("kol");a&&n.push(p=>{a.rotation.z=Math.sin(p*1.7)*.3});let o=r("vagon");if(o){let p=o.position.x;n.push(g=>{o.position.x=p+Math.sin(g*.9)*.22})}let l=r("bayrak");l&&n.push(p=>{l.rotation.y=Math.sin(p*2.6)*.3});let c=r("lamba");c&&n.push(p=>{c.visible=Math.sin(p*3)>-.3});let u=r("kristal");if(u){let p=u.position.y;n.push(g=>{u.rotation.y=g,u.position.y=p+Math.sin(g*2)*.08})}let h=r("ates");h&&n.push(p=>{h.scale.set(1,.8+Math.sin(p*9)*.2,1)});let d=r("tarete");d&&n.push(p=>{d.rotation.y=Math.sin(p*.35+t.id)*1.3});let f=r("kanat"),m=r("kanat2");f&&n.push(p=>{f.rotation.z=Math.sin(p*14)*.5,m&&(m.rotation.z=-Math.sin(p*14)*.5)});let _=new Le;return _.add(t),{grup:_,anim:n}}var OT=i=>Math.min(5,Math.ceil(Math.max(1,i)/3));function Pl(i,e,t){let n=OT(i),r=Il(`duvar_${n}_direk`);if(!r)return a_("duvar",i,1,"duvar");for(let[s,a]of[[e,0],[t,-Math.PI/2]]){if(!s)continue;let o=Il(`duvar_${n}_bag`);o&&(o.grup.rotation.y=a,r.grup.add(o.grup),r.anim.push(...o.anim))}return r}function lo(i,e,t,n){let r=a_(i,e,t,n),s=new Kt().setFromObject(r.grup),a=Math.max(s.max.x-s.min.x,s.max.z-s.min.z,2*Math.abs(s.max.x),2*Math.abs(s.min.x),2*Math.abs(s.max.z),2*Math.abs(s.min.z)),o=t-(t>=2?.3:.12);return a>o&&r.grup.scale.setScalar(o/a),i==="gozcu_kulesi"&&$T(r,2.6),FT(r,i,e,t,n),r}var zT=new Set(["kaynak","depo","savunma","asker","sosyal","kesif"]),i_=[{kaide:9071172,kenar:6966832,direk:0,kap:0,sancak:0},{kaide:9276036,kenar:6249301,direk:9276036,kap:7301730,sancak:0},{kaide:12104358,kenar:7301730,direk:13222580,kap:12174028,sancak:12597547},{kaide:14867661,kenar:15251504,direk:15394006,kap:15251504,sancak:2777801},{kaide:16052454,kenar:16763194,direk:16765786,kap:16769658,sancak:8073151}],Yy=new Map;function or(i,e,t,n,r){i=i.index?i.toNonIndexed():i,i.translate(t,n,r);let s=new Ee(e),a=i.attributes.position.count,o=new Float32Array(a*3);for(let l=0;l<a;l++)o[l*3]=s.r,o[l*3+1]=s.g,o[l*3+2]=s.b;i.setAttribute("color",new zt(o,3));for(let l of Object.keys(i.attributes))l!=="position"&&l!=="normal"&&l!=="color"&&i.deleteAttribute(l);return i}function BT(i,e){let t=`${i}:${e}`,n=Yy.get(t);if(n)return n;let r=i_[i],s=e*.92,a=[],o=.05+.025*i;if(a.push(or(new Ke(s,o,s),r.kaide,0,o/2,0)),a.push(or(new Ke(s+.04,.03,s+.04),r.kenar,0,.015,0)),i>=1&&a.push(or(new Ke(s*.98,.014,s*.98),r.kenar,0,o+.007,0)),i>=2)for(let c=0;c<3;c++)a.push(or(new Ke(s*.3,.02,.18),r.kenar,0,.01+c*.02,-s/2-.09-c*0));if(i>=1)for(let[c,u]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let h=.16+.13*i,d=c*s*.45,f=u*s*.45;a.push(or(new Ke(.13,.05,.13),r.kenar,d,o+.025,f)),a.push(or(i>=3?new Ct(.045,.055,h,8):new Ke(.08,h,.08),r.direk,d,o+h/2,f)),a.push(or(i>=3?new en(.06,8,6):new Xn(.07,.1,4),r.kap,d,o+h+.04,f))}if(i>=2)for(let c of[-1,1]){let u=c*s*.45,h=s*.45,d=.9+.15*i;a.push(or(new Ct(.018,.018,d,5),4864554,u,o+d/2,h)),a.push(or(new en(.03,6,4),r.kap,u,o+d,h))}if(i>=3)for(let c of[-1,1]){let u=c*s*.45,h=-s*.45;a.push(or(new Ct(.035,.025,.08,6),3811866,u,o+.16+.13*i+.12,h))}let l=gh(a,!1);return Yy.set(t,l),l}var qy=new Map,Hp=i=>{let e=qy.get(i);return e||(e=new mt({color:i,transparent:!0,opacity:.95}),qy.set(i,e)),e};function FT(i,e,t,n,r){let s=Be[e];if(!s||!zT.has(r)||s.maxSeviye<=1)return;let a=Math.min(1,(t-1)/(s.maxSeviye-1)),o=a<.2?0:a<.45?1:a<.7?2:a<.95?3:4,l=i_[o],c=i.grup.scale.x||1,u=.6+.4*a,h=new Le;for(;i.grup.children.length;)h.add(i.grup.children[0]);let d=.05+.025*o;h.scale.set(u,u*(1+.15*a),u),h.position.y=d/c;let f=new Le;f.add(h);let m=new Le;m.scale.setScalar(1/c),f.add(m);let _=new ve(BT(o,n),kl);_.receiveShadow=!0,_.castShadow=o>=1,m.add(_);let p=n*.92,g=i.grup.id%17*.37;if(o>=2)for(let x of[-1,1]){let S=.9+.15*o,v=new ve(new Mi(.32,.22+.04*o),new Cr({color:l.sancak,side:vn,gradientMap:Wp}));v.geometry.translate(.16,0,0);let E=new Le;E.position.set(x*p*.45,d+S-.14,p*.45),E.add(v),m.add(E),i.anim.push(A=>{E.rotation.y=-.6*x+Math.sin(A*2.6+g+x)*.35,v.rotation.x=Math.sin(A*3.1+g)*.12})}if(o>=3)for(let x of[-1,1]){let S=new ve(new Xn(.045,.14,6),Hp(16753178)),v=d+.16+.13*o+.22;S.position.set(x*p*.45,v,-p*.45),m.add(S),i.anim.push(E=>{let A=.85+Math.sin(E*17+x*3+g)*.12+Math.sin(E*29+g)*.06;S.scale.set(A,1.1*A+.1,A)})}if(o>=4){let x=new Le;m.add(x);for(let[E,A]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let y=new ve(new ai(.075),Hp(8382719));y.position.set(E*p*.45,d+.16+.13*o+.2,A*p*.45),x.add(y)}let S=new ve(new oi(p*.56,p*.6,48),new mt({color:16767050,transparent:!0,opacity:.55,side:vn,depthWrite:!1}));S.rotation.x=-Math.PI/2,S.position.y=.03,m.add(S);let v=[];for(let E=0;E<5;E++){let A=new ve(new ai(.035),Hp(16773792));m.add(A),v.push(A)}i.anim.push(E=>{x.position.y=Math.sin(E*1.8+g)*.05;for(let A of x.children)A.rotation.y=E*1.5;S.rotation.z=E*.4,S.material.opacity=.4+Math.sin(E*2+g)*.15,v.forEach((A,y)=>{let b=(E*.35+y/5+g)%1,k=y*1.26+g;A.position.set(Math.cos(k)*p*.38,d+b*1.6,Math.sin(k)*p*.38),A.scale.setScalar(1-b),A.rotation.y=E*3})})}if(o>=3){let x=o>=4?XT():WT();h.traverse(S=>{let v=S;v.isMesh&&v.material===kl&&(v.material=x)})}if(o>=2){let x=0;o>=3&&(h.updateMatrixWorld(!0),x=Math.min(3.2,new Kt().setFromObject(h).max.y*c||1.2));let S=new ve(GT(o,n,d,Math.round(x*20)/20,l.sancak),HT());m.add(S)}if(o>=4){let x=new ve(r_(`isin${n}`,()=>new Ct(p*.18,p*.34,3.2,14,1,!0)),VT());x.position.y=1.6,m.add(x)}i.grup.add(f)}var Gp=null,Vp=null,Zy=null,HT=()=>Zy??(Zy=new mt({vertexColors:!0}));function GT(i,e,t,n,r){return r_(`ih${i}_${e}_${n}`,()=>{let s=e*.92,a=[],o=(l,c,u)=>{u(l);let h=l.index?l.toNonIndexed():l;h.deleteAttribute("uv");let d=new Ee(c),f=new Float32Array(h.attributes.position.count*3);for(let m=0;m<f.length;m+=3)f[m]=d.r,f[m+1]=d.g,f[m+2]=d.b;h.setAttribute("color",new zt(f,3)),a.push(h)};return o(new oi(s*.42,s*.47,6),r,l=>{l.rotateX(-Math.PI/2),l.translate(0,t+.012,0)}),i>=3&&(o(new en(.07+.02*i,10,6,0,Math.PI*2,0,Math.PI/2),16765514,l=>l.translate(0,n+.02,0)),o(new Xn(.03,.22+.05*i,6),16770442,l=>l.translate(0,n+.18+.03*i,0)),o(new ai(.05),i>=4?10181887:16724821,l=>l.translate(0,n+.34+.06*i,0))),i>=4&&o(new zs(s*.5,.02,5,32),16767050,l=>{l.rotateX(Math.PI/2),l.translate(0,t+.55,0)}),gh(a)})}var Jy=new Map;function r_(i,e){let t=Jy.get(i);return t||(t=e(),Jy.set(i,t)),t}var Rl=null;function VT(){return Rl||(Rl=new mt({color:16771488,transparent:!0,opacity:.14,side:vn,depthWrite:!1,blending:ul})),Rl}function s_(i){Rl&&(Rl.opacity=.1+Math.sin(i*2.2)*.05)}function WT(){if(!Gp){let i=kl.clone();i.color.setHex(16773852),i.emissive=new Ee(1708550),Gp=i}return Gp}function XT(){if(!Vp){let i=kl.clone();i.color.setHex(16770736),i.emissive=new Ee(3810820),Vp=i}return Vp}function $T(i,e){let t=Nl("sapanci"),n=i.grup.scale.x||1,r=new Le;r.name="tarete",r.add(t.grup),t.grup.scale.setScalar(1.5),r.position.y=e,i.grup.add(r),i.anim.push(s=>{r.rotation.y=Math.sin(s*.5+i.grup.id)*1.4,t.kol&&(t.kol.rotation.x=Math.sin(s*1.3)*.15)})}function a_(i,e,t,n){if(i==="duvar"&&ta.has("duvar_1_direk"))return Pl(e,!1,!1);let r=i;if(i==="ev"){r=`ev_${e}`;for(let a=e;a>=1&&!ta.has(r);a--)r=`ev_${a}`}let s=Il(r);if(s)return s;switch(i){case"ev":return AT(e);case"altin_madeni":return wT();case"ruzgar_turbini":return RT();case"petrol_tesisi":return kT();case"altin_deposu":return Bp("altin");case"elektrik_deposu":return Bp("elektrik");case"petrol_deposu":return Bp("petrol");case"ordu_kampi":return CT();case"gozcu_kulesi":return IT();case"cit":return LT();case"palmiye":return PT();case"engel_agac":case"engel_cam":case"engel_kaya":case"engel_buyuk_kaya":case"engel_cali":case"engel_kutuk":return KT(i,e);default:return NT(t,DT[n]??8947848)}}function o_(i){let e=new ve(new $a(i,0),bt(9144188));return e.castShadow=!0,e}function l_(i){let e=new ve(new qi(i,0),bt(4165434));return e.castShadow=!0,e}function Xp(i,e){let t=new Le,n=[],r=i/2-.25,s=e?1.4:Math.max(1.6,i*.75);e&&Gr(t,i,11901546);for(let[u,h]of[[-r,-r],[r,-r],[-r,r],[r,r]])Oe(t,.1,s,.1,13214315,u,.08,h);for(let u of[s*.45,s*.95])Oe(t,i-.4,.07,.07,11569232,0,u,r),Oe(t,i-.4,.07,.07,11569232,0,u,-r),Oe(t,.07,.07,i-.4,11569232,r,u,0),Oe(t,.07,.07,i-.4,11569232,-r,u,0);let a=Oe(t,.06,Math.hypot(i-.5,s),.06,10517062,0,.08,r);if(a.rotation.z=Math.atan2(i-.5,s),a.position.y=.08+s/2-Math.hypot(i-.5,s)/2+Math.hypot(i-.5,s)/2,e){Oe(t,.5,.4,.5,9067059,-r*.4,.08,r*.3),Oe(t,.4,.3,.4,9067059,-r*.4+.1,.48,r*.3);for(let u=0;u<3;u++)Oe(t,.9,.08,.18,12687979,r*.35,.08+u*.09,-r*.3);Oe(t,i*.45,.35,i*.45,10130826,.1,.08,.1)}let o=new Le;o.position.set(r,.08+s,-r),t.add(o),Oe(o,.08,.5,.08,15906352,0,0,0);let l=new Le;l.position.y=.5,o.add(l),Oe(l,1.3,.07,.07,15906352,-.55,0,0);let c=Oe(l,.02,.5,.02,3355443,-1.1,-.5,0);return Oe(l,.2,.15,.2,9067059,-1.1,-.65,0),n.push(u=>{l.rotation.y=Math.sin(u*.7)*1.1,c.scale.y=1+Math.sin(u*2.1)*.25}),{grup:wi(t),anim:n}}function Nl(i){let e=Wy(i);if(e){let s=-1;return{grup:e.grup,kol:null,ctl:e.ctl,anim:[a=>{let o=s<0?0:Math.min(.1,a-s);s=a,e.ctl.guncelle(o)}]}}let t=Il(`asker_${i}`);if(t){t.grup.scale.setScalar(.8),ST(t.grup);let s=t.grup.getObjectByName("kol")??null;return{grup:t.grup,kol:s,anim:t.anim.filter((a,o)=>o>=0)}}let n=new Le,r=new ve(new el(.15,.3,3,8),bt(3104138));return r.position.y=.3,r.castShadow=!0,n.add(r),{grup:n,kol:null,anim:[]}}function c_(i){let e=Il("enkaz"),t=new Le;if(e)e.grup.scale.set(i*.95,Math.min(1.4,.6+i*.25),i*.95),t.add(e.grup);else{let n=new ve(new Ke(i*.8,.15,i*.8),bt(6971221));n.position.y=.08,t.add(n)}return t}function KT(i,e){let t=new Le,n=(e*9301+49297)%233280,r=()=>(n=(n*9301+49297)%233280)/233280,s=(a,o,l,c)=>{let u=new ve(new Ct(c*.7,c,l,7),bt(7031342));u.position.set(a,l/2,o),t.add(u)};if(i==="engel_agac"){s(0,0,.9,.16);for(let a=0;a<4;a++){let o=new ve(new qi(.5+r()*.2,1),bt(a%2?5216831:5941317));o.position.set((r()-.5)*.5,1.15+r()*.5,(r()-.5)*.5),t.add(o)}}else if(i==="engel_cam"){s(0,0,.6,.14);for(let a=0;a<3;a++){let o=new ve(new Xn(.75-a*.18,.9,8),bt(3111482));o.position.y=.85+a*.5,t.add(o)}}else if(i==="engel_kaya"||i==="engel_buyuk_kaya"){let a=i==="engel_kaya"?1:1.5;for(let o=0;o<3;o++){let l=new ve(new $a((.45-o*.1)*a,0),bt(o?9144188:10130826));l.position.set((r()-.5)*.7*a,.25*a-o*.05,(r()-.5)*.7*a),l.rotation.set(r()*3,r()*3,r()*3),l.scale.y=.75,t.add(l)}}else if(i==="engel_cali")for(let a=0;a<3;a++){let o=new ve(new qi(.22+r()*.1,0),bt(4165434));o.position.set((r()-.5)*.4,.2,(r()-.5)*.4),t.add(o)}else{let a=new ve(new Ct(.28,.32,.35,9),bt(8016946));a.position.y=.17,t.add(a);let o=new ve(new Ct(.24,.24,.02,9),bt(13214315));o.position.y=.355,t.add(o)}return{grup:wi(t),anim:[]}}var Sh="https://zcyxeijusplncvgayhus.supabase.co",Dl="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpjeXhlaWp1c3BsbmN2Z2F5aHVzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MzI5MzIsImV4cCI6MjExMjUwODkzMn0.LVRNX0LircuqsYm7Ey9hK9ml-fgxd2l9onRba4yRf8Q";var ft=null,Eh,co,ds,na=localStorage.getItem("ada_ses_efekt")!=="0",Ul=localStorage.getItem("ada_ses_muzik")!=="0",Th,Yp=new Map;function h_(){if(ft){ft.state==="suspended"&&ft.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;ft=new i,Eh=ft.createGain(),Eh.gain.value=.9,Eh.connect(ft.destination);let e=ft.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=6,e.connect(Eh),co=ft.createGain(),co.gain.value=na?.8:0,co.connect(e),ds=ft.createGain(),ds.gain.value=Ul?.22:0,ds.connect(e),Th=ft.createBuffer(1,ft.sampleRate*2,ft.sampleRate);let t=Th.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;qp&&ia(qp)}addEventListener("pointerdown",h_,!0);addEventListener("touchend",h_,!0);function Zp(i,e,t,n,r){i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+r)}function Me(i,e,t,n,r,s=0,a=co){let o=ft.currentTime+s,l=ft.createOscillator(),c=ft.createGain();l.type=i,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+n),Zp(c,o,.005,r,n),l.connect(c),c.connect(a),l.start(o),l.stop(o+n+.05)}function rt(i,e,t,n,r,s=0,a=1){let o=ft.currentTime+s,l=ft.createBufferSource();l.buffer=Th,l.playbackRate.value=.8+Math.random()*.4;let c=ft.createBiquadFilter();c.type=i,c.Q.value=a,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(Math.max(30,t),o+n);let u=ft.createGain();Zp(u,o,.004,r,n),l.connect(c),c.connect(u),u.connect(co),l.start(o,Math.random()),l.stop(o+n+.05)}var YT={ok:()=>{rt("bandpass",2600,900,.16,.5,0,3),Me("triangle",900,300,.06,.15)},top:()=>{Me("sine",150,38,.45,1),rt("lowpass",1800,120,.4,.9),rt("highpass",3e3,2e3,.05,.35)},havan:()=>{Me("sine",110,45,.35,.8),rt("lowpass",900,100,.3,.6),Me("sine",1200,300,.7,.06,.05)},hava:()=>{for(let i=0;i<3;i++)Me("square",700,180,.08,.14,i*.07),rt("highpass",4e3,1500,.05,.2,i*.07)},simsek:()=>{Me("sawtooth",1400,90,.28,.35),Me("square",2200,400,.12,.12,.02),rt("highpass",6e3,2500,.3,.45)},alev:()=>{rt("bandpass",700,400,.4,.55,0,.7),rt("lowpass",500,200,.4,.4)},mancinik:()=>{Me("triangle",180,90,.15,.3),rt("bandpass",500,1800,.35,.35,.05,2)},patlama:()=>{Me("sine",90,30,.6,1),rt("lowpass",2500,80,.7,1)},yay:()=>{Me("triangle",200,900,.25,.45),Me("sine",900,400,.2,.2,.12)},yikim:()=>{rt("lowpass",900,60,1.1,.9),Me("sine",70,28,.9,.7);for(let i=0;i<4;i++)rt("bandpass",1500-i*250,400,.12,.35,.08+i*.13,2)},duvar:()=>{rt("bandpass",1200,300,.25,.55,0,1.5),Me("sine",160,60,.2,.4)},kilic:()=>{Me("triangle",2400,1900,.12,.25),Me("sine",3400,3e3,.09,.12),rt("highpass",5e3,3e3,.04,.3)},sapan:()=>{rt("bandpass",1500,3200,.12,.35,0,4)},hancer:()=>{Me("triangle",3e3,2400,.06,.18),rt("highpass",6e3,4e3,.03,.2)},yumruk:()=>{Me("sine",120,45,.22,.9),rt("lowpass",700,120,.18,.6)},buyu:()=>{Me("sawtooth",300,1200,.18,.2),rt("bandpass",1800,600,.3,.4,.05,1.2)},sifa:()=>{[880,1108,1318].forEach((i,e)=>Me("sine",i,i,.35,.12,e*.06))},bomba:()=>{Me("sine",1500,400,.5,.1)},vizz:()=>{Me("sawtooth",260,240,.15,.1),Me("square",120,110,.15,.06)},isirik:()=>{rt("bandpass",900,300,.1,.5,0,2),Me("square",220,90,.08,.15)},nefes:()=>{rt("bandpass",900,350,.45,.6,0,.6),Me("sawtooth",160,90,.4,.12)},vurus:()=>{Me("sine",210,80,.1,.35),rt("bandpass",900,500,.06,.3,0,2)},birak:()=>{Me("sine",380,900,.09,.35)},olum:()=>{Me("triangle",600,140,.3,.25),rt("bandpass",1200,400,.2,.2)},adim:()=>{rt("lowpass",400,150,.05,.12)},para:()=>{Me("sine",1320,1320,.08,.25),Me("sine",1760,1760,.14,.25,.07)},insa:()=>{for(let i=0;i<2;i++)Me("square",1500,700,.035,.09,i*.14),rt("bandpass",3200,1400,.03,.25,i*.14,4);Me("sine",180,90,.08,.18)},tik:()=>{Me("sine",900,700,.04,.12)},yildiz:()=>{Me("sine",1568,1568,.35,.3),Me("sine",2093,2093,.4,.2,.05)},zafer:()=>{[523,659,784,1046].forEach((i,e)=>{Me("triangle",i,i,.3,.3,e*.13),Me("sine",i*2,i*2,.25,.08,e*.13)})},yenilgi:()=>{[392,349,311,262].forEach((i,e)=>Me("triangle",i,i*.98,.35,.28,e*.18))},s_ev:()=>{[392,494,587].forEach((i,e)=>Me("triangle",i,i,.5,.18,e*.05)),rt("lowpass",600,200,.15,.25)},s_altin:()=>{for(let i=0;i<4;i++){let e=2200+Math.random()*900;Me("sine",e,e*.98,.09,.16,i*.055)}},s_turbin:()=>{rt("bandpass",300,900,.5,.4,0,1.5),Me("sine",140,170,.5,.08)},s_petrol:()=>{for(let i=0;i<3;i++)Me("sine",260-i*40,120-i*20,.12,.3,i*.11)},s_depo:()=>{Me("triangle",180,120,.12,.35),rt("bandpass",1400,700,.1,.3,.04,2),Me("sine",1800,1700,.15,.08,.08)},s_elektrik_depo:()=>{Me("sawtooth",110,112,.5,.08),Me("sine",880,1320,.25,.1)},s_kamp:()=>{Me("sawtooth",233,233,.35,.12),Me("sawtooth",311,311,.35,.1,.18),Me("sawtooth",349,349,.4,.1,.36)},s_fabrika:()=>{Me("sawtooth",90,90,.4,.12),Me("square",1200,600,.12,.06,.1),rt("highpass",5e3,3e3,.15,.15,.2)},s_arge:()=>{for(let i=0;i<5;i++){let e=500+Math.random()*700;Me("sine",e,e*1.6,.07,.14,i*.06)}},s_sanayi:()=>{for(let i=0;i<2;i++)Me("square",160,80,.12,.25,i*.2),rt("bandpass",2500,900,.08,.35,i*.2,3)},s_agil:()=>{Me("sawtooth",160,90,.4,.2),rt("bandpass",700,300,.35,.3,0,1.2)},s_gozcu:()=>{Me("triangle",330,300,.25,.25),rt("bandpass",2600,1200,.1,.25,0,3)},s_top:()=>{Me("triangle",140,110,.18,.4),rt("bandpass",1800,900,.1,.3,.03,2)},s_havan:()=>{Me("sine",90,60,.25,.5),rt("lowpass",600,200,.15,.3)},s_hava:()=>{Me("sine",1400,1400,.08,.18),Me("sine",1400,1400,.08,.18,.16)},s_simsek:()=>{Me("sawtooth",2400,300,.18,.18),rt("highpass",7e3,3e3,.2,.3)},s_alev:()=>{rt("bandpass",500,900,.5,.45,0,.8)},s_mancinik:()=>{Me("triangle",120,90,.35,.3),rt("bandpass",400,250,.3,.3,.05,3)},s_duvar:()=>{Me("sine",220,150,.08,.3),rt("bandpass",1600,900,.06,.3,0,2)},s_cit:()=>{Me("triangle",420,380,.08,.25)},s_tuzak:()=>{Me("square",1800,1800,.03,.12),Me("square",1500,1500,.03,.12,.06)},s_belediye:()=>{[523,784].forEach((i,e)=>{Me("sine",i,i,1,.18,e*.25),Me("sine",i*2.01,i*2,.8,.05,e*.25)})},s_cadir:()=>{[659,784,988].forEach((i,e)=>Me("triangle",i,i,.15,.18,e*.08))},s_liman:()=>{Me("sawtooth",110,105,.9,.15),Me("sawtooth",165,160,.9,.08),rt("lowpass",500,300,.9,.15)},s_su:()=>{for(let i=0;i<4;i++){let e=600+Math.random()*600;Me("sine",e,e*1.8,.06,.12,i*.07)}},s_isci:()=>{Me("square",520,300,.05,.12),Me("square",520,300,.05,.12,.2)},s_agac:()=>{rt("bandpass",3e3,1500,.35,.3,0,.8)},s_kaya:()=>{Me("sine",130,90,.15,.4),rt("lowpass",800,300,.1,.3)},s_fener:()=>{Me("sine",196,196,1,.18),Me("sine",294,294,1,.1)}},qT={ev:"s_ev",altin_madeni:"s_altin",altin_deposu:"s_depo",ruzgar_turbini:"s_turbin",elektrik_deposu:"s_elektrik_depo",petrol_tesisi:"s_petrol",petrol_deposu:"s_petrol",ordu_kampi:"s_kamp",elektro_fabrika:"s_fabrika",arge_merkezi:"s_arge",agir_sanayi:"s_sanayi",yaratik_agili:"s_agil",gozcu_kulesi:"s_gozcu",agir_top:"s_top",havan:"s_havan",hava_savar:"s_hava",simsek_kulesi:"s_simsek",alev_kulesi:"s_alev",dev_mancinik:"s_mancinik",mayin:"s_tuzak",yay_tuzagi:"s_tuzak",hava_mayini:"s_tuzak",elektrik_agi:"s_tuzak",duvar:"s_duvar",cit:"s_cit",belediye_merkezi:"s_belediye",etkinlik_cadiri:"s_cadir",kesif_limani:"s_liman",cesme:"s_su",isci_kulubesi:"s_isci",palmiye:"s_agac",deniz_feneri:"s_fener",engel_agac:"s_agac",engel_cam:"s_agac",engel_cali:"s_agac",engel_kutuk:"s_kaya",engel_kaya:"s_kaya",engel_buyuk_kaya:"s_kaya"};function Ah(i){Et(qT[i]??"tik")}var ZT={adim:.22,kilic:.07,sapan:.06,hancer:.07,vurus:.08,ok:.08,hava:.15,alev:.12,olum:.08,birak:.04,nefes:.2,vizz:.2};function Et(i){if(!ft||!na||ft.state!=="running")return;let e=YT[i];if(!e)return;let t=ft.currentTime;if(!(t-(Yp.get(i)??-9)<(ZT[i]??.05))){Yp.set(i,t);try{e()}catch{}}}var d_={gozcu_kulesi:"ok",agir_top:"top",havan:"havan",hava_savar:"hava",simsek_kulesi:"simsek",alev_kulesi:"alev",dev_mancinik:"mancinik"},Jp={muhafiz:"kilic",sapanci:"sapan",kosucu:"hancer",kazmaci:"kilic",demir_dev:"yumruk",kivilcim:"buyu",sifaci:"sifa",planorcu:"bomba",mekanik_ari:"vizz",volt_golem:"yumruk",mancinikci:"mancinik",kaya_kurdu:"isirik",firtina_kartali:"nefes",derin_dev:"yumruk"},$p=null,qp=null,u_=null,JT={bpm:92,notalar:[0,4,7,9,7,4,2,4,0,2,4,7,9,12,9,7],bas:[0,0,-5,-5,-3,-3,-5,-5],kok:261.6},jT={bpm:132,notalar:[0,3,5,7,5,3,0,-2,0,3,7,10,7,5,3,5],bas:[0,0,0,0,-4,-4,-2,-2],kok:220};function ia(i){if(qp=i,!ft||u_===i)return;$p&&clearInterval($p),u_=i;let e=i==="koy"?JT:jT,t=60/e.bpm/2,n=0,r=ft.currentTime+.1,s=a=>e.kok*2**(a/12);$p=setInterval(()=>{if(!(!ft||!Ul))for(;r<ft.currentTime+.3;){let a=r-ft.currentTime;if((n%2===0||i==="savas")&&Me("triangle",s(e.notalar[n%16]),s(e.notalar[n%16]),t*.9,.22,a,ds),n%4===0&&Me("sine",s(e.bas[n/4%8]-12),s(e.bas[n/4%8]-12),t*3.5,.35,a,ds),i==="savas"&&(n%4===0&&Me("sine",120,40,.15,.6,a,ds),n%4===2)){let o=ft.currentTime+a,l=ft.createBufferSource();l.buffer=Th;let c=ft.createBiquadFilter();c.type="highpass",c.frequency.value=1800;let u=ft.createGain();Zp(u,o,.003,.25,.12),l.connect(c),c.connect(u),u.connect(ds),l.start(o,Math.random()),l.stop(o+.2)}r+=t,n++}},100)}var Kp=[];function f_(){for(let i of Kp)clearTimeout(i);Kp=[];for(let i=0;i<3e3;i+=500)Kp.push(setTimeout(()=>{Yp.delete("insa"),Et("insa")},i))}function wh(i){jp(i),uo(i)}function ra(){return{efekt:na,muzik:Ul}}function jp(i){na=i,localStorage.setItem("ada_ses_efekt",i?"1":"0"),ft&&(co.gain.value=i?.8:0)}function uo(i){Ul=i,localStorage.setItem("ada_ses_muzik",i?"1":"0"),ft&&(ds.gain.value=i?.22:0)}function lr(){let i=Ul;for(let n of["ses-dg","s-ses"]){let r=document.getElementById(n);r&&(r.classList.toggle("muzik-kapali",!na),r.textContent=na?"\u{1F50A}":"\u{1F508}")}let e=document.getElementById("ses-efekt");e&&(e.checked=na);for(let n of["muzik-dg","s-muzik"]){let r=document.getElementById(n);r&&(r.classList.toggle("muzik-kapali",!i),r.textContent=i?"\u{1F3B5}":"\u{1F507}")}let t=document.getElementById("ses-muzik");t&&(t.checked=i)}var Qe=i=>document.getElementById(i),__="ada-oturum",dn=i=>i.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ol=4e4,QT=["\u{1F6E1}\uFE0F","\u2694\uFE0F","\u{1F985}","\u{1F43A}","\u{1F525}","\u26A1","\u{1F30A}","\u{1F451}"],eA=["#d8452e","#e8932e","#e8c52e","#47b04a","#2ea8d8","#3a5ad8","#8a3ad8","#2a2a2a"],x_={baskan:"Belediye Ba\u015Fkan\u0131",yardimci:"Ba\u015Fkan Yard\u0131mc\u0131s\u0131",kidemli:"K\u0131demli",sakin:"Sakin"},em={acik:"Herkes kat\u0131labilir",davet:"Davetle (istek)",kapali:"Kapal\u0131"},Ch=(i,e=34)=>`<span class="amblem" style="width:${e}px;height:${e}px;font-size:${e*.55}px;background:${eA[i%8]}">${QT[Math.floor(i/8)%8]}</span>`;function v_(){try{let i=JSON.parse(localStorage.getItem(__)||"null");return i?.access_token?i:i?.currentSession??null}catch{return null}}var Rh=null;async function b_(){let i=v_();return i?(i.expires_at??0)*1e3>Date.now()+6e4?i:(Rh||(Rh=(async()=>{try{let e=await fetch(`${Sh}/auth/v1/token?grant_type=refresh_token`,{method:"POST",headers:{apikey:Dl,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:i.refresh_token})});if(!e.ok)return null;let t=await e.json();return t.expires_at=t.expires_at??Math.floor(Date.now()/1e3)+(t.expires_in??3600),localStorage.setItem(__,JSON.stringify(t)),t}catch{return null}finally{setTimeout(()=>{Rh=null},0)}})()),Rh):null}async function nm(i,e={}){let t=await b_(),n=await fetch(`${Sh}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:Dl,Authorization:`Bearer ${t?.access_token??Dl}`,"Content-Type":"application/json"},body:JSON.stringify(e)});if(!n.ok)throw new Error("baglanti");let r=await n.text();return r?JSON.parse(r):null}var M_=()=>!!v_();async function Fn(i,e={}){let t=await b_();if(!t)throw new Error("giris");let n=await fetch(`${Sh}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:Dl,Authorization:`Bearer ${t.access_token}`,"Content-Type":"application/json"},body:JSON.stringify(e)});if(!n.ok){let s=await n.text();throw new Error(s.includes("dogrulanmamis")?"dogrulanmamis":s.includes("yetkisiz")?"yetkisiz":"baglanti")}let r=await n.text();return r?JSON.parse(r):null}var pt=null,Vr="bld",ho=!1,fs={},p_={},tm=JSON.parse(localStorage.getItem("ada_sohbet_okunan")||"{}"),nn,ps=()=>Vr==="genel"?"oyun_genel":pt?.belediye?`bld_${pt.belediye.id}`:"";function m_(i){let e=(Date.now()-new Date(i).getTime())/1e3;return e<60?"\u015Fimdi":e<3600?`${Math.floor(e/60)} dk`:e<86400?`${Math.floor(e/3600)} sa`:`${Math.floor(e/86400)} g`}async function Wr(){try{pt=await Fn("belediyem")}catch(i){pt={giris:!1,belediye:null},i.message==="dogrulanmamis"&&(pt.dogrulanmamis=!0)}pt?.giris&&Fn("oyun_profil_yaz",{p_kupa:nn.kupa(),p_ev:nn.ev()}).catch(()=>{})}async function sa(i){if(!i)return[];let e=await Fn("mesajlar_getir",{p_grup:i,p_son:p_[i]??0});return e?.length&&((fs[i]??(fs[i]=[])).push(...e),fs[i].length>150&&fs[i].splice(0,fs[i].length-150),p_[i]=e[e.length-1].id),e??[]}function Ri(){let i=Qe("sh-govde");if(Qe("sh-sekme-bld").classList.toggle("secili",Vr==="bld"),Qe("sh-sekme-genel").classList.toggle("secili",Vr==="genel"),Qe("sh-yaz").hidden=!0,!pt){i.innerHTML='<div class="sh-bos">Y\xFCkleniyor\u2026</div>';return}if(!pt.giris){i.innerHTML=`<div class="sh-bos">${pt.dogrulanmamis?"Hesab\u0131n hen\xFCz do\u011Frulanmam\u0131\u015F.":"Sohbet ve belediye i\xE7in Ada hesab\u0131nla giri\u015F yap."}<br><br>
      <a class="ana sh-link" href="../">\u{1F511} Ada hesab\u0131yla giri\u015F</a><br><small>Giri\u015F yapt\u0131ktan sonra bu sayfaya d\xF6n.</small></div>`;return}if(Vr==="bld"&&!pt.belediye){im(i);return}let e=ps(),t=fs[e]??[],n=Vr==="bld"&&pt.belediye?`<button class="sh-bld-bas" id="sh-bld-bilgi">${Ch(pt.belediye.amblem,30)}<span><b>${dn(pt.belediye.ad)}</b><small>Seviye ${pt.belediye.seviye} \xB7 ${pt.belediye.uyeler.length}/50 sakin${pt.belediye.istekler.length?` \xB7 <i class="sh-istek">${pt.belediye.istekler.length} istek</i>`:""}</small></span><em>\u2139\uFE0F</em></button>`:'<div class="sh-genel-bas">\u{1F30D} Genel sohbet \u2014 b\xFCt\xFCn oyuncular</div>';i.innerHTML=n+`<div id="sh-liste">${t.length?t.map(tA).join(""):'<div class="sh-bos">Hen\xFCz mesaj yok. \u0130lk sen yaz!</div>'}</div>`,Qe("sh-yaz").hidden=!1;let r=Qe("sh-liste");r.scrollTop=r.scrollHeight,e&&t.length&&(tm[e]=t[t.length-1].id,localStorage.setItem("ada_sohbet_okunan",JSON.stringify(tm)),S_()),document.getElementById("sh-bld-bilgi")?.addEventListener("click",kh)}function tA(i){if(i.rol==="sistem")return`<div class="sh-sistem">${dn(i.metin)} <small>${m_(i.zaman)}</small></div>`;let e=pt?.belediye?.uyeler.find(n=>n.ig===i.ig),t=Vr==="bld"&&e?`<i class="sh-rol r-${e.rol}">${x_[e.rol]}</i>`:i.rol==="sahip"?'<i class="sh-rol r-baskan">Kurucu</i>':i.rol==="yonetici"?'<i class="sh-rol r-yardimci">Y\xF6netici</i>':"";return`<div class="sh-msj${i.ig===pt?.ig?" ben":""}"><div class="sh-ust"><b>${dn(i.ig)}</b>${t}<small>${m_(i.zaman)}</small></div><div class="sh-metin">${dn(i.metin)}</div></div>`}async function im(i,e=""){i.innerHTML=`<div class="sh-bul"><p>Bir belediyeye kat\u0131l: birlikte sava\u015F, sohbet et, birlikte b\xFCy\xFC.</p>
    <div class="sh-ara"><input id="sh-ara-q" placeholder="Belediye ara\u2026" maxlength="20" value="${dn(e)}"><button id="sh-ara-b">\u{1F50D}</button></div>
    <div id="sh-bld-liste"><div class="sh-bos">Aran\u0131yor\u2026</div></div>
    <button class="ana" id="sh-kur-ac">\u{1F3DB}\uFE0F Belediye kur (${Ol.toLocaleString("tr-TR")} alt\u0131n)</button></div>`,Qe("sh-ara-b").onclick=()=>im(i,Qe("sh-ara-q").value.trim()),Qe("sh-ara-q").onkeydown=t=>{t.key==="Enter"&&Qe("sh-ara-b").click()},Qe("sh-kur-ac").onclick=()=>nA(i);try{let t=await Fn("belediye_ara",{p_q:e}),n=document.getElementById("sh-bld-liste");if(!n)return;n.innerHTML=t.length?t.map(r=>`<div class="sh-bld">${Ch(r.amblem)}<div><b>${dn(r.ad)}</b><small>Sv ${r.seviye} \xB7 ${r.uye}/50 \xB7 \u{1F3C6} ${r.kupa} \xB7 ${em[r.tur]}${r.min_kupa?` \xB7 en az \u{1F3C6}${r.min_kupa}`:""}</small>${r.aciklama?`<small class="ack">${dn(r.aciklama)}</small>`:""}</div>
      <button data-katil="${r.id}" data-tur="${r.tur}" ${r.tur==="kapali"||r.uye>=50?"disabled":""}>${r.tur==="davet"?"\u0130stek":"Kat\u0131l"}</button></div>`).join(""):'<div class="sh-bos">Belediye bulunamad\u0131. \u0130lkini sen kur!</div>',n.querySelectorAll("[data-katil]").forEach(r=>r.onclick=async()=>{r.disabled=!0;let s=r.dataset.tur==="davet"?"Kat\u0131lmak istiyorum!":"",a=await Fn("belediye_katil",{p_id:Number(r.dataset.katil),p_mesaj:s}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(!a.ok){nn.bildir(a.neden),r.disabled=!1;return}if(a.istek){nn.bildir("\u0130ste\u011Fin g\xF6nderildi \u2709\uFE0F"),r.textContent="G\xF6nderildi";return}Et("zafer"),nn.bildir("Belediyeye kat\u0131ld\u0131n! \u{1F389}"),await Wr(),await sa(ps()),Ri()})}catch{let t=document.getElementById("sh-bld-liste");t&&(t.innerHTML='<div class="sh-bos">Ba\u011Flant\u0131 sorunu</div>')}}function nA(i){let e=Math.floor(Math.random()*64);i.innerHTML=`<div class="sh-kur"><h4>\u{1F3DB}\uFE0F Belediye kur</h4>
    <label>Ad<input id="kur-ad" maxlength="20" placeholder="3\u201320 karakter"></label>
    <label>A\xE7\u0131klama<textarea id="kur-ack" maxlength="160" rows="2" placeholder="Belediyeni anlat"></textarea></label>
    <div class="kur-amb"><span id="kur-amb-g"></span><button id="kur-sekil">\u015Eekil \u21BB</button><button id="kur-renk">Renk \u21BB</button></div>
    <label>Kat\u0131l\u0131m<select id="kur-tur"><option value="acik">Herkes kat\u0131labilir</option><option value="davet">Davetle (istek)</option><option value="kapali">Kapal\u0131</option></select></label>
    <label>En az kupa<input id="kur-kupa" type="number" min="0" max="6000" step="100" value="0"></label>
    <div class="kur-alt"><button id="kur-geri">\u25C0 Geri</button><button class="ana" id="kur-tamam">Kur \u2014 ${Ol.toLocaleString("tr-TR")} alt\u0131n</button></div></div>`;let t=()=>{Qe("kur-amb-g").innerHTML=Ch(e,44)};t(),Qe("kur-sekil").onclick=()=>{e=(Math.floor(e/8)+1)%8*8+e%8,t()},Qe("kur-renk").onclick=()=>{e=Math.floor(e/8)*8+(e%8+1)%8,t()},Qe("kur-geri").onclick=()=>im(i),Qe("kur-tamam").onclick=async()=>{let n=Qe("kur-ad").value.trim();if(n.length<3){nn.bildir("Ad en az 3 karakter olmal\u0131");return}if(!nn.altinHarca(Ol)){nn.bildir(`Yeterli alt\u0131n yok (${Ol.toLocaleString("tr-TR")} gerekli)`);return}let r=await Fn("belediye_kur",{p_ad:n,p_aciklama:Qe("kur-ack").value,p_amblem:e,p_tur:Qe("kur-tur").value,p_min_kupa:Number(Qe("kur-kupa").value)||0}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(!r.ok){nn.altinHarca(-Ol),nn.bildir(r.neden);return}Et("zafer"),nn.bildir("Belediyen kuruldu! \u{1F3DB}\uFE0F"),await Wr(),await sa(ps()),Ri()}}function kh(){let i=pt?.belediye;if(!i)return;let e=pt.rol,t=o=>({baskan:4,yardimci:3,kidemli:2,sakin:1})[o]??1,n=Qe("bld-bilgi");n.hidden=!1;let r=i.uyeler.map((o,l)=>{let u=o.ig!==pt.ig&&t(e)>=2&&t(o.rol)<t(e)?`<div class="u-islem">${t(o.rol)+1<t(e)?`<button data-is="terfi" data-ig="${dn(o.ig)}">\u2B06\uFE0F Terfi</button>`:""}${o.rol!=="sakin"?`<button data-is="indir" data-ig="${dn(o.ig)}">\u2B07\uFE0F \u0130ndir</button>`:""}<button data-is="cikar" data-ig="${dn(o.ig)}">\u26D4 \xC7\u0131kar</button>${e==="baskan"?`<button data-is="devret" data-ig="${dn(o.ig)}">\u{1F451} Ba\u015Fkanl\u0131\u011F\u0131 ver</button>`:""}</div>`:"";return`<div class="u-satir${o.ig===pt.ig?" ben":""}"><span class="u-no">${l+1}</span><span class="u-ev">\u{1F3E0}${o.ev}</span><div class="u-ad"><b>${dn(o.ig)}</b><small class="r-${o.rol}">${x_[o.rol]}</small></div><span class="u-kupa">\u{1F3C6} ${o.kupa}</span>${u}</div>`}).join(""),s=i.istekler.length?`<h4>\u2709\uFE0F Kat\u0131lma istekleri</h4>${i.istekler.map(o=>`<div class="u-satir"><div class="u-ad"><b>${dn(o.ig)}</b><small>${dn(o.mesaj)}</small></div><span class="u-kupa">\u{1F3C6} ${o.kupa}</span><div class="u-islem"><button data-kabul="${dn(o.ig)}">\u2705 Kabul</button><button data-red="${dn(o.ig)}">\u2716 Red</button></div></div>`).join("")}`:"",a=t(e)>=3?`<details class="bld-ayar"><summary>\u2699\uFE0F Belediye ayarlar\u0131</summary>
    <label>A\xE7\u0131klama<textarea id="ba-ack" maxlength="160" rows="2">${dn(i.aciklama)}</textarea></label>
    <label>Kat\u0131l\u0131m<select id="ba-tur">${Object.entries(em).map(([o,l])=>`<option value="${o}" ${o===i.tur?"selected":""}>${l}</option>`).join("")}</select></label>
    <label>En az kupa<input id="ba-kupa" type="number" min="0" max="6000" step="100" value="${i.min_kupa}"></label><button class="ana" id="ba-kaydet">Kaydet</button></details>`:"";n.innerHTML=`<div class="bld-kart"><button class="kapat" id="bld-kapat">\u2715</button>
    <div class="bld-ust">${Ch(i.amblem,56)}<div><h3>${dn(i.ad)}</h3><small>Seviye ${i.seviye} \xB7 ${i.uyeler.length}/50 sakin \xB7 ${em[i.tur]}${i.min_kupa?` \xB7 en az \u{1F3C6}${i.min_kupa}`:""}</small>
    <div class="bld-xp"><i style="width:${Math.min(100,(i.xp-100*(i.seviye-1)**2)/(100*i.seviye**2-100*(i.seviye-1)**2)*100)}%"></i></div><small>Sava\u015F kazand\u0131k\xE7a belediye XP'si artar.</small></div></div>
    ${i.aciklama?`<p class="bld-ack">${dn(i.aciklama)}</p>`:""}${s}<h4>\u{1F465} Sakinler</h4><div class="u-liste">${r}</div>${a}
    <button class="tehlike" id="bld-ayril">\u{1F6AA} Belediyeden ayr\u0131l</button></div>`,Qe("bld-kapat").onclick=()=>{n.hidden=!0},n.querySelectorAll("[data-is]").forEach(o=>o.onclick=async()=>{let l=await Fn("belediye_uye_islem",{p_ig:o.dataset.ig,p_islem:o.dataset.is}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));l.ok||nn.bildir(l.neden),await Wr(),kh()}),n.querySelectorAll("[data-kabul],[data-red]").forEach(o=>o.onclick=async()=>{let l=await Fn("belediye_istek_yanit",{p_ig:o.dataset.kabul??o.dataset.red,p_kabul:!!o.dataset.kabul}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));l.ok||nn.bildir(l.neden),await Wr(),kh()}),document.getElementById("ba-kaydet")?.addEventListener("click",async()=>{let o=await Fn("belediye_ayar",{p_aciklama:Qe("ba-ack").value,p_amblem:i.amblem,p_tur:Qe("ba-tur").value,p_min_kupa:Number(Qe("ba-kupa").value)||0}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));nn.bildir(o.ok?"Kaydedildi \u2713":o.neden),await Wr(),kh()}),Qe("bld-ayril").onclick=async()=>{let o=Qe("bld-ayril");if(!o.dataset.emin){o.dataset.emin="1",o.textContent="Emin misin? Tekrar dokun";return}let l=await Fn("belediye_ayril").catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(!l.ok){nn.bildir(l.neden);return}n.hidden=!0,nn.bildir("Belediyeden ayr\u0131ld\u0131n"),await Wr(),Ri()}}function S_(){let i=0;for(let t of["oyun_genel",pt?.belediye?`bld_${pt.belediye.id}`:""])t&&(i+=(fs[t]??[]).filter(n=>n.id>(tm[t]??0)&&n.ig!==pt?.ig).length);let e=Qe("sohbet-sayi");e.hidden=i===0,e.textContent=i>99?"99+":String(i)}var Qp=0;async function g_(){if(Qp++,!(!ho&&Qp%6)&&document.visibilityState==="visible")try{if((!pt||Qp%30===0)&&await Wr(),!pt?.giris){ho&&Ri();return}let i=["oyun_genel",...pt.belediye?[`bld_${pt.belediye.id}`]:[]],e=!1;for(let t of i){let n=await sa(t);n.length&&(e=!0,ho&&t===ps()&&n.some(r=>r.rol==="sistem")&&await Wr())}e&&(ho?Ri():Et("tik"),S_())}catch{}}async function y_(){let i=ps(),e=Qe("sh-girdi"),t=e.value.trim();if(!t||!i)return;e.value="",Qe("sh-gonder").setAttribute("disabled","");let n=await Fn("mesaj_yaz",{p_grup:i,p_metin:t}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(Qe("sh-gonder").removeAttribute("disabled"),!n?.ok){nn.bildir(n?.neden??"G\xF6nderilemedi"),e.value=t;return}Et("tik"),await sa(i),Ri()}function rm(i){i&&(Vr=i),ho=!0,Qe("sohbet").classList.add("acik"),Qe("sohbet-ac").classList.add("gizli"),Ri(),Wr().then(async()=>{pt?.giris&&await sa(ps()).catch(()=>{}),Ri()})}function iA(){ho=!1,Qe("sohbet").classList.remove("acik"),Qe("sohbet-ac").classList.remove("gizli")}function E_(i){nn=i,Qe("sohbet-ac").addEventListener("click",()=>rm()),Qe("sh-kapat").addEventListener("click",iA),Qe("sh-sekme-bld").addEventListener("click",()=>{Vr="bld",Ri(),sa(ps()).then(Ri).catch(()=>{})}),Qe("sh-sekme-genel").addEventListener("click",()=>{Vr="genel",Ri(),sa(ps()).then(Ri).catch(()=>{})}),Qe("sh-gonder").addEventListener("click",y_),Qe("sh-girdi").addEventListener("keydown",e=>{e.key==="Enter"&&y_()}),setInterval(g_,4e3),setTimeout(g_,1500),addEventListener("ada-savas",e=>{let t=e.detail?.yildiz??0;pt?.belediye&&t>0&&Fn("belediye_xp",{p_yildiz:t}).catch(()=>{}),pt?.giris&&Fn("oyun_profil_yaz",{p_kupa:nn.kupa(),p_ev:nn.ev()}).catch(()=>{})})}function T_(){let i=[],e=new Le,t=new Ui({color:15777856,specular:16774064,shininess:120,emissive:3811840}),n=new Ui({color:16775920,shininess:40}),r=(p,g,x,S,v)=>{let E=new ve(p,g);return E.position.set(x,S,v),e.add(E),E};r(new Ke(22,.5,17),new tn({color:15525076}),0,.25,0),r(new Ke(22.4,.9,.4),t,0,.7,-8.5),r(new Ke(22.4,.9,.4),t,0,.7,8.5),r(new Ke(.4,.9,17),t,-11,.7,0),r(new Ke(.4,.9,17),t,11,.7,0),r(new Ke(16,5.5,8),n,0,3.25,-3),r(new Ke(16.6,.5,8.6),t,0,6.1,-3);for(let[p,g]of[[-5.5,1.8],[0,2.8],[5.5,1.8]]){r(new Ct(g,g,1.2,20),n,p,6.9,-3),r(new en(g,20,12,0,Math.PI*2,0,Math.PI/2),t,p,7.5,-3),r(new Ct(.07,.07,1.6,6),t,p,7.5+g+.8,-3);let x=r(new Ke(1,.6,.03),new tn({color:14826299}),p+.5,7.5+g+1.3,-3);i.push(S=>{x.rotation.y=Math.sin(S*3+p)*.35})}for(let p=-7;p<=7;p+=2)r(new Ct(.28,.32,5.2,10),n,p,3.1,1.25),r(new Ke(.8,.3,.8),t,p,5.8,1.25),r(new Ke(.8,.3,.8),t,p,.65,1.25);let s=new Ui({color:8374527,emissive:1720416,shininess:100});for(let p=-6;p<=6;p+=2)for(let g of[2.2,4.4])r(new Ke(1,1.3,.1),s,p,g,1.02);r(new Ke(2.2,3.4,.2),t,0,2.2,1.05),r(new Ke(1.4,.06,7),new tn({color:11735595}),0,.53,5),r(new Ke(7,.5,4.6),n,-7,.55,5);let a=r(new Ke(6.4,.1,4),new Ui({color:3725055,emissive:678528,shininess:150}),-7,.82,5);i.push(p=>{a.material.emissive.setHSL(.55,.85,.18+Math.sin(p*2)*.04)});for(let p=0;p<3;p++)r(new Ke(.8,.2,1.8),new tn({color:16748465}),-9.4+p*1.6,.65,7.8);r(new Ct(1.8,2,.6,20),n,7,.8,5),r(new Ct(1.5,1.5,.1,20),new Ui({color:5227511,emissive:671840}),7,1.12,5),r(new Ct(.25,.35,1.8,10),t,7,1.7,5);let o=r(new en(.45,12,8),new Ui({color:12579071,transparent:!0,opacity:.7}),7,2.8,5);i.push(p=>{o.scale.set(1,1+Math.sin(p*6)*.25,1)}),r(new Ct(2.8,2.8,.15,28),new tn({color:3622735}),8,.6,-5.5);let l=new mt({color:16777215});r(new Ke(.4,.02,2),l,7.4,.7,-5.5),r(new Ke(.4,.02,2),l,8.6,.7,-5.5),r(new Ke(1.2,.02,.4),l,8,.7,-5.5);let c=new Le;c.position.set(8,.7,-5.5),e.add(c);let u=new Ui({color:1381653,shininess:120}),h=new ve(new en(.9,14,10),u);h.scale.set(1.5,.8,.9),h.position.y=.9,c.add(h);let d=new ve(new Ke(2,.2,.2),u);d.position.set(-1.8,1,0),c.add(d);let f=new ve(new Ke(4.4,.04,.18),new tn({color:3355443}));f.position.y=1.75,c.add(f),i.push(p=>{f.rotation.y=p*9});for(let[p,g]of[[-10,-7.5],[10,-7.5],[-10,7.5],[10,7.5]])r(new Ct(.15,.22,3.4,6),new tn({color:8016432}),p,2.2,g),r(new Xn(1.6,.6,7),new tn({color:3050301}),p,3.9,g);let m=new Vs(16766592,2.2,40);m.position.set(0,10,2),e.add(m);let _=r(new zs(3.6,.12,8,40),new mt({color:16769658,transparent:!0,opacity:.85}),0,12.2,-3);return _.rotation.x=Math.PI/2,i.push(p=>{_.rotation.z=p*.6,_.position.y=12.2+Math.sin(p*1.5)*.3}),{g:e,villaAnim:i}}var sm="../",Ft=null,Jn=null,Lh=!1,A_=()=>Lh,fo=new Map,Ih=i=>i.replace(/^@/,"").toLowerCase();function w_(i,e){if(Lh=!0,Ft){Ft.hidden=!1;return}Ft=document.createElement("div"),Ft.id="kesif",Ft.innerHTML=`
    <div class="k-sahne"><img alt="Ada haritas\u0131" draggable="false"><canvas class="k-villa"></canvas></div>
    <div class="k-adlar" id="k-adlar"></div>
    <div class="k-ust">
      <button class="buyuk b-kesfet" id="k-don">\u{1F3E1} Bah\xE7eme d\xF6n</button>
      <input id="k-ara" placeholder="@kullan\u0131c\u0131 ara" autocomplete="off" autocapitalize="none">
    </div>
    <div class="k-bilgi" id="k-bilgi">Ada y\xFCkleniyor\u2026</div>
    <div class="k-kart" id="k-kart" hidden></div>
    <div class="k-isaret" id="k-isaret" hidden></div>`,document.body.appendChild(Ft);let t=Ft.querySelector(".k-sahne"),n=Ft.querySelector("img"),r=Ft.querySelector("#k-bilgi"),s=Ft.querySelector("#k-kart"),a=Ft.querySelector("#k-isaret");Ft.querySelector("#k-don").onclick=()=>{Ft.hidden=!0,Lh=!1};let o=1,l=0,c=0,u=1600,h=()=>{let U=Math.min(an(),jt())/u*.95;o=Math.max(U,Math.min(U*14,o));let z=u*o;l=z>an()?Math.min(0,Math.max(an()-z,l)):(an()-z)/2,c=z>jt()?Math.min(0,Math.max(jt()-z,c)):(jt()-z)/2,t.style.transform=`translate(${l}px, ${c}px) scale(${o})`,x&&S(),g()},d=()=>{o=Math.min(an(),jt())/u*.95,l=(an()-u*o)/2,c=(jt()-u*o)/2,h()},f=(U,z,H)=>{let Q=o;o*=U,h();let G=o/Q;l=z-(z-l)*G,c=H-(H-c)*G,h()},m=Ft.querySelector("#k-adlar"),_=[],p=!1,g=()=>{p||(p=!0,requestAnimationFrame(()=>{if(p=!1,!Jn||Ft.hidden)return;let U=u/Jn.boyut,z=[],H=0,Q=(G,C,F,Z)=>{let re=l+C*U*o,V=c+F*U*o;if(re<-60||V<-20||re>an()+60||V>jt()+20)return;let te=G.length*6.6+10,le=[re-te/2,V-30,re+te/2,V-12];for(let ae of z)if(le[0]<ae[2]&&le[2]>ae[0]&&le[1]<ae[3]&&le[3]>ae[1])return;z.push(le);let oe=_[H];oe||(oe=document.createElement("span"),m.appendChild(oe),_.push(oe)),oe.className=Z,oe.textContent=G,oe.style.transform=`translate(${re}px, ${V}px) translate(-50%, -150%)`,oe.hidden=!1,H++};Q("\u{1F3F0} KURUCU V\u0130LLASI \xB7 \u{1F451} "+cr.sahip,cr.x,cr.y-190,"k-ad k-ad-villa"),x&&Q(x.a,x.x,x.y-18,"k-ad k-ad-sec");for(let G of Jn.evler)G!==x&&fo.has(Ih(G.a))&&Q("\u{1F6A9} "+G.a,G.x,G.y,"k-ad k-ad-koy");for(let G of Jn.evler){if(H>220)break;G!==x&&!fo.has(Ih(G.a))&&Q(G.a,G.x,G.y,"k-ad")}for(let G=H;G<_.length;G++)_[G].hidden=!0}))},x=null,S=()=>{if(!x||!Jn)return;let U=u/Jn.boyut;a.style.transform=`translate(${l+x.x*U*o}px, ${c+x.y*U*o}px) translate(-50%, -100%)`},v=U=>{let z=s.querySelector(".k-ziyaret");z&&(z.onclick=async()=>{z.disabled=!0,z.textContent="K\xF6y y\xFCkleniyor\u2026";try{let H=await nm("koy_oku",{p_ig:U});if(!H){i("Bu k\xF6y bulunamad\u0131"),z.disabled=!1,z.textContent="\u{1F3E1} Ziyaret et";return}Ft.hidden=!0,Lh=!1,e(H)}catch{i("Ba\u011Flant\u0131 hatas\u0131 \u2014 tekrar dene"),z.disabled=!1,z.textContent="\u{1F3E1} Ziyaret et"}})},E=()=>{x=null,a.hidden=!0,s.hidden=!1;let U=fo.get(Ih(cr.sahip));s.innerHTML=`<b>\u{1F3F0} KURUCU V\u0130LLASI</b><br>\u{1F451} ${cr.sahip} \u2014 Ada Medeniyeti'nin kurucusu<br><small>Alt\u0131n kubbeler, sonsuzluk havuzu, alt\u0131n \xE7e\u015Fme, helikopter pisti. Adada bir benzeri yok.</small>`+(U?'<br><button class="ana k-ziyaret">\u{1F3E1} Ziyaret et</button>':""),v(cr.sahip)},A=U=>{x=U,a.hidden=!1,S(),s.hidden=!1;let z=fo.get(Ih(U.a));s.innerHTML=`<b>${U.a}</b><br>${U.m?`Meslek: ${U.m}`:""}${U.h?`<br>${U.h}`:""}`+(z?`<br><small>Strateji k\xF6y\xFC: Ev ${z.ev} \xB7 \u{1F3C6} ${z.kupa}</small><br><button class="ana k-ziyaret">\u{1F3E1} Ziyaret et</button>`:"<br><small>Bu vatanda\u015F\u0131n hen\xFCz strateji k\xF6y\xFC yok</small>"),v(U.a),g()},y=new Map,b={x:0,y:0,t:0},k=!1,R=0;t.parentElement.addEventListener("pointerdown",U=>{if(!U.target.closest(".k-ust, .k-kart")&&(U.target.setPointerCapture?.(U.pointerId),y.set(U.pointerId,{x:Nt(U).x,y:Nt(U).y}),y.size===1&&(b={x:Nt(U).x,y:Nt(U).y,t:performance.now()},k=!1),y.size===2)){let[z,H]=[...y.values()];R=Math.hypot(z.x-H.x,z.y-H.y)}}),Ft.addEventListener("pointermove",U=>{let z=y.get(U.pointerId);if(!z)return;let H={x:Nt(U).x,y:Nt(U).y};if(y.size===1)Math.hypot(H.x-b.x,H.y-b.y)>8&&(k=!0),k&&(l+=H.x-z.x,c+=H.y-z.y,h()),y.set(U.pointerId,H);else if(y.size===2){y.set(U.pointerId,H),k=!0;let[Q,G]=[...y.values()],C=Math.hypot(Q.x-G.x,Q.y-G.y);R>0&&f(C/R,(Q.x+G.x)/2,(Q.y+G.y)/2),R=C}});let N=U=>{if(y.delete(U.pointerId)){if(y.size===0&&!k&&performance.now()-b.t<500&&Jn){let z=u/Jn.boyut,H=(Nt(U).x-l)/o/z,Q=(Nt(U).y-c)/o/z;if(Math.abs(H-cr.x)<215&&Math.abs(Q-cr.y)<175){E(),g();return}let G=null,C=60;for(let F of Jn.evler){let Z=Math.hypot(F.x-H,F.y-Q);Z<C&&(C=Z,G=F)}G?A(G):(s.hidden=!0,a.hidden=!0,x=null)}if(y.size===1){let z=[...y.values()][0];b={x:z.x,y:z.y,t:0},k=!0}}};Ft.addEventListener("pointerup",N),Ft.addEventListener("pointercancel",N),Ft.addEventListener("wheel",U=>{U.preventDefault(),f(Math.exp(-U.deltaY*.0015),Nt(U).x,Nt(U).y)},{passive:!1}),addEventListener("resize",()=>{Ft.hidden||h()});let B=Ft.querySelector("#k-ara");B.addEventListener("change",()=>{if(!Jn)return;let U=B.value.trim().toLocaleLowerCase("tr").replace(/^@?/,"@"),z=Jn.evler.find(Q=>Q.a.toLocaleLowerCase("tr")===U)??Jn.evler.find(Q=>Q.a.toLocaleLowerCase("tr").includes(U.slice(1)));if(!z){i("Bu adla kay\u0131tl\u0131 vatanda\u015F bulunamad\u0131");return}let H=u/Jn.boyut;o=Math.min(an(),jt())/u*6,l=an()/2-z.x*H*o,c=jt()/2-z.y*H*o,h(),A(z),B.blur()}),window.__kesifOdak=(U,z,H)=>{let Q=u/4e3;o=Math.min(an(),jt())/u*H,l=an()/2-U*Q*o,c=jt()/2-z*Q*o,h()},n.onload=()=>{u=1600,n.style.width=n.style.height=u+"px",K(),d()};let K=()=>{let U=Ft.querySelector(".k-villa"),z=u/4e3;U.dataset.cizildi||(rA(U),U.dataset.cizildi="1"),Object.assign(U.style,{left:(cr.x-215)*z+"px",top:(cr.y-320)*z+"px",width:430*z+"px",height:500*z+"px"})};n.src=sm+"harita_kucuk.webp";let L=new Image;L.onload=()=>{n.src=L.src},L.src=sm+"harita.webp",fetch(sm+"veri.json",{cache:"no-cache"}).then(U=>U.json()).then(U=>{Jn=U,g();let z=()=>{r.textContent=`${U.evler.length.toLocaleString("tr-TR")} vatanda\u015F evi \xB7 ${fo.size} k\xF6y ziyaret edilebilir (\u{1F6A9}) \xB7 bir eve dokun`};z(),nm("koy_listesi").then(H=>{fo=new Map((H??[]).map(Q=>[Q.ig.toLowerCase(),Q])),z(),g()}).catch(()=>{})}).catch(()=>{r.textContent="Vatanda\u015F listesi y\xFCklenemedi (internet ba\u011Flant\u0131s\u0131n\u0131 kontrol et)"})}var cr={x:2785,y:1045,sahip:"@adamedeniyeti"};function rA(i){let e=new no({canvas:i,alpha:!0,antialias:!0});e.setPixelRatio(1),e.setSize(860,1e3,!1),e.setClearColor(0,0);let t=new Ds;t.add(new Gs(16777215,6978138,1.4));let n=new Or(16773590,1.6);n.position.set(-20,40,30),t.add(n);let{g:r,villaAnim:s}=T_();t.add(r);let a=new on(30,860/1e3,1,300);a.position.set(0,66,42),a.lookAt(0,3.5,-1);let o=()=>{if(requestAnimationFrame(o),!Ft||Ft.hidden)return;let l=performance.now()/1e3;for(let c of s)c(l);e.render(t,a)};o()}var R_=["engel_agac","engel_agac","engel_cam","engel_kaya","engel_cali","engel_cali","engel_kutuk","engel_buyuk_kaya"],Nh={engel_agac:{maliyet:{altin:0,elektrik:120,petrol:0},sure:10},engel_cam:{maliyet:{altin:0,elektrik:200,petrol:0},sure:15},engel_kaya:{maliyet:{altin:150,elektrik:0,petrol:0},sure:10},engel_buyuk_kaya:{maliyet:{altin:800,elektrik:0,petrol:0},sure:20},engel_cali:{maliyet:{altin:0,elektrik:60,petrol:0},sure:5},engel_kutuk:{maliyet:{altin:0,elektrik:90,petrol:0},sure:5}},zl=i=>i.startsWith("engel_"),sA=40,k_=8*36e5;function C_(i){let e=(i*2654435761>>>0)/4294967296;return[0,1,1,2,2,3,3,4,5,6][Math.floor(e*10)]}function aA(i){let e=i>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}var Ph=44;function am(i,e,t,n){if(e<0||t<0||e+n>Ph||t+n>Ph)return!1;for(let r of i.yapilar){let s=Be[r.id].boyut;if(e<r.x+s&&r.x<e+n&&t<r.z+s&&r.z<t+n)return!1}return!0}function Bl(i,e){if(i.yapilar.filter(s=>zl(s.id)).length>=sA)return null;let t=aA(e*2654435761+12345);t(),t(),t();let n=R_[Math.floor(t()*R_.length)],r=Be[n].boyut;for(let s=0;s<120;s++){let a=Math.floor(t()*(Ph-r)),o=Math.floor(t()*(Ph-r));if(Math.abs(a+r/2-20)<5&&Math.abs(o+r/2-20)<5||!am(i,a-1,o-1,r+2)&&!am(i,a,o,r)||!am(i,a,o,r))continue;let l={uid:i.sonUid+1,id:n,x:a,z:o,sv:1};return i.sonUid++,i.yapilar.push(l),l}return null}function I_(i,e){i.engelSon??(i.engelSon=e);let t=0;for(;e-i.engelSon>=k_;)i.engelSon+=k_,Bl(i,i.engelSon)&&t++;return t}var oA=3,Dh=i=>i.yapilar.filter(e=>e.id==="isci_kulubesi").length,Fl=i=>sr[i.ev-1].isci+Dh(i),Uh=i=>by[Dh(i)]??null,Oh=i=>i.yapilar.filter(e=>e.insa||e.temiz).length,lA=i=>i.sv>0&&!i.insa,ms=999999999;function aa(i,e){if(i.test)return ms;let t=ep[e];for(let n of i.yapilar){let r=Be[n.id];r.tur==="depo"&&r.kaynak===e&&lA(n)&&(t+=El(r,n.sv))}return t}function po(i,e){let t=Be[i.id];if(t.tur!=="kaynak"||i.sv<1)return null;let n=ip(t,i.sv),r=Ty(t,i.sv),s=i.birikmis??0;return!i.insa&&i.uretimSon&&(s+=n*Math.max(0,e-i.uretimSon)/36e5),{miktar:Math.min(r,Math.floor(s)),tampon:r,saatlik:n,kaynak:t.kaynak}}function om(i,e){for(let t of Sl)if(i.kaynak[t]<e[t])return t;return null}function lm(i,e){for(let t of Sl)i.kaynak[t]-=e[t]}function Hl(i,e){let t=[];for(let n of i.yapilar)n.insa&&n.insa.bitis<=e&&(n.sv=n.insa.hedef,n.id==="ev"&&(i.ev=n.sv),n.uretimSon=n.insa.bitis,delete n.insa,t.push(n));return t}function L_(i,e,t){let n=po(e,t);if(!n||n.miktar<1)return null;let r=Math.max(0,aa(i,n.kaynak)-i.kaynak[n.kaynak]),s=Math.min(n.miktar,Math.floor(r));return i.kaynak[n.kaynak]+=s,e.birikmis=n.miktar-s,e.uretimSon=t,{alinan:s,kaynak:n.kaynak,dolu:s<n.miktar}}function cm(i,e,t){let n=Be[e.id],r=e.sv+1;if(e.insa)return"Bu yap\u0131 zaten in\u015Fa ediliyor.";if(r>n.maxSeviye)return"En y\xFCksek seviyede.";if(e.id==="ev")for(let c of Ay(r)){if(c.asama>oA)continue;if(Math.max(0,...i.yapilar.filter(h=>h.id===c.bina&&!h.insa).map(h=>h.sv))<c.seviye)return`\xD6nce ${Be[c.bina].ad} seviye ${c.seviye} olmal\u0131.`}else if(r>(n.tavan[i.ev-1]??0)){let c=n.tavan.findIndex(u=>u>=r)+1;return`Seviye ${r} i\xE7in Ev ${c} gerekir.`}if(Oh(i)>=Fl(i))return"Bo\u015F i\u015F\xE7i yok \u2014 bir in\u015Faat\u0131n bitmesini bekle.";let s=js(n,r),a=om(i,s);if(a)return`Yeterli ${ir[a]} yok (${s[a].toLocaleString("tr-TR")} gerekli).`;lm(i,s);let o=po(e,t);o&&(e.birikmis=o.miktar,e.uretimSon=void 0);let l=ch(n,r);return e.insa={hedef:r,bitis:t+l*1e3,sure:l},l===0&&Hl(i,t),null}function P_(i,e,t,n,r){let s=Be[e];if(i.yapilar.filter(o=>o.id===e).length>=(s.sayi[i.ev-1]??0))return{hata:"Bu Ev seviyesinde daha fazla kurulamaz."};let a={uid:i.sonUid+1,id:e,x:t,z:n,sv:0};if(s.tur==="dekor")if(e==="isci_kulubesi"){let o=Uh(i);if(o===null)return{hata:"En fazla i\u015F\xE7i say\u0131s\u0131na ula\u015Ft\u0131n."};if((i.kristal??0)<o)return{hata:`Yeterli Kristal yok (${o} gerekli).`};i.kristal=(i.kristal??0)-o,a.sv=1}else{let o=js(s,1),l=om(i,o);if(l)return{hata:`Yeterli ${ir[l]} yok.`};lm(i,o),a.sv=1}else{let o=cm(i,a,r);if(o)return{hata:o}}return i.sonUid++,i.yapilar.push(a),{yapi:a}}function um(i,e){if(!i||!Array.isArray(i.yapilar)||i.surum!==3&&i.surum!==4)return null;if(i.surum===3){for(let t of i.yapilar)t.x+=2,t.z+=2;i.surum=4}if(i.kristal===void 0){i.kristal=lh,i.engelSon=e;for(let t=0;t<12;t++)Bl(i,104729*(t+1)+e%1e5)}return i}function N_(i,e,t){if(!e.insa)return"\u0130n\u015Faat yok.";let n=rr(Math.ceil((e.insa.bitis-t)/1e3));return(i.kristal??0)<n?`Yeterli Kristal yok (${n} gerekli).`:(i.kristal=(i.kristal??0)-n,e.insa.bitis=t,Hl(i,t),null)}function D_(i,e,t){let n=Nh[e.id];if(!n)return"Bu bir engel de\u011Fil.";if(e.temiz)return"Zaten temizleniyor.";if(Oh(i)>=Fl(i))return"Bo\u015F i\u015F\xE7i yok \u2014 bir i\u015Fin bitmesini bekle.";let r=om(i,n.maliyet);return r?`Yeterli ${ir[r]} yok (${n.maliyet[r]} gerekli).`:(lm(i,n.maliyet),e.temiz={bitis:t+n.sure*1e3,sure:n.sure},null)}function U_(i,e){let t=[];return i.yapilar=i.yapilar.filter(n=>{if(n.temiz&&n.temiz.bitis<=e){let r=C_(n.uid);return i.kristal=(i.kristal??0)+r,t.push({yapi:n,kristal:r}),!1}return!0}),t}var zh=[{id:"ev",ad:"B\xFCy\xFCyen Yuva",aciklama:i=>`Ev'i seviye ${i}'e y\xFCkselt`,hedef:[3,6,10],odul:[10,25,60],deger:i=>i.ev},{id:"engel",ad:"Temiz Bah\xE7e",aciklama:i=>`${i} engel temizle`,hedef:[5,50,300],odul:[5,10,30],deger:i=>i.say?.engel??0},{id:"yildiz",ad:"Fatih",aciklama:i=>`Sald\u0131r\u0131larda toplam ${i} y\u0131ld\u0131z kazan`,hedef:[10,150,1e3],odul:[5,20,60],deger:i=>i.yildizToplam??0},{id:"yagma",ad:"Ya\u011Fmac\u0131",aciklama:i=>`Toplam ${i.toLocaleString("tr-TR")} kaynak ya\u011Fmala`,hedef:[2e4,2e6,1e8],odul:[5,20,60],deger:i=>i.yagmaToplam??0},{id:"kupa",ad:"Kupa Avc\u0131s\u0131",aciklama:i=>`${i} kupaya ula\u015F`,hedef:[400,1200,2600],odul:[10,30,100],deger:i=>i.kupa??0},{id:"savunma",ad:"Kale Bek\xE7isi",aciklama:i=>`${i} sald\u0131r\u0131y\u0131 y\u0131ld\u0131z vermeden savu\u015Ftur`,hedef:[3,50,500],odul:[5,20,60],deger:i=>i.say?.savunmaZafer??0},{id:"egitim",ad:"Ordu Komutan\u0131",aciklama:i=>`${i} asker e\u011Fit`,hedef:[50,2e3,2e4],odul:[5,20,60],deger:i=>i.say?.egitim??0},{id:"arge",ad:"Bilim Ustas\u0131",aciklama:i=>`Ar-Ge'de ${i} geli\u015Ftirme tamamla`,hedef:[1,15,80],odul:[5,20,60],deger:i=>i.say?.arge??0},{id:"duvar",ad:"Sur Ustas\u0131",aciklama:i=>`${i} duvar par\xE7as\u0131 kur`,hedef:[10,75,200],odul:[5,15,40],deger:i=>i.yapilar.filter(e=>e.id==="duvar"&&e.sv>0).length}],Bh=(i,e)=>i.basarim?.[e]??0;function Fh(i,e){let t=Bh(i,e.id);return t<3&&e.deger(i)>=e.hedef[t]}var O_=i=>zh.filter(e=>Fh(i,e)).length;function z_(i,e){let t=zh.find(s=>s.id===e);if(!t||!Fh(i,t))return 0;let n=Bh(i,e);i.basarim??(i.basarim={}),i.basarim[e]=n+1;let r=t.odul[n];return i.kristal=(i.kristal??0)+r,r}function Gl(i,e,t=1){i.say??(i.say={}),i.say[e]=(i.say[e]??0)+t}var cA=[5,5,10,10,15,15,30];function hm(i){return new Date(i+3*36e5).toISOString().slice(0,10)}function Hh(i,e){let t=hm(e),n=i.gunluk;if(!n)return{alinabilir:!0,gun:1};if(n.gun===t)return{alinabilir:!1,gun:n.seri};let r=hm(e-24*36e5);return{alinabilir:!0,gun:n.gun===r?n.seri%7+1:1}}function dm(i,e){let t=Math.max(500,us(i.ev)*.02)*(e===7?3:1),n=r=>Math.round(r/50)*50;return{altin:n(t),elektrik:n(t),petrol:i.ev>=6?n(t/20):0,kristal:cA[e-1]}}function B_(i,e,t){let n=Hh(i,e);if(!n.alinabilir)return null;let r=dm(i,n.gun);for(let s of["altin","elektrik","petrol"])i.kaynak[s]=Math.min(t(s),i.kaynak[s]+r[s]);return i.kristal=(i.kristal??0)+r.kristal,i.gunluk={gun:hm(e),seri:n.gun},r}var ue=44,ui=.1,mo=class{constructor(e,t){Vn(this,"t",0);Vn(this,"tik",0);Vn(this,"binalar",[]);Vn(this,"askerler",[]);Vn(this,"olaylar",[]);Vn(this,"bitti",!1);Vn(this,"gecikme",[]);Vn(this,"sayac",0);Vn(this,"izgara",new Int32Array(ue*ue).fill(-1));Vn(this,"yolSurum",1);Vn(this,"birakmalar",[]);Vn(this,"toplamSayilir",0);Vn(this,"havuz");for(let n of e){let r=Be[n.id];if(!r||n.sv<1||r.tur==="dekor")continue;let s=hA.has(n.id)?Hr(n.id,n.sv):void 0,a=r.tur==="tuzak",o=a?1:ky(r,n.sv),l={uid:n.uid,id:n.id,tur:r.tur,x:n.x,z:n.z,boyut:r.boyut,sv:n.sv,cx:n.x+r.boyut/2,cz:n.z+r.boyut/2,can:o,maxCan:o,yikildi:!1,sayilir:r.tur!=="duvar"&&!a,sav:s,bekleme:0,hedef:null,sersem:0,tuzak:a,tetik:-1,acik:!1,yagma:{altin:0,elektrik:0,petrol:0},alinan:{altin:0,elektrik:0,petrol:0}};if(this.binalar.push(l),!a)for(let c=0;c<r.boyut;c++)for(let u=0;u<r.boyut;u++){let h=n.x+c,d=n.z+u;h>=0&&d>=0&&h<ue&&d<ue&&(this.izgara[d*ue+h]=this.binalar.length-1)}}this.toplamSayilir=this.binalar.filter(n=>n.sayilir).length,this.havuz={altin:Math.floor(t.altin*fh),elektrik:Math.floor(t.elektrik*fh),petrol:Math.floor(t.petrol*fh)};for(let n of["altin","elektrik","petrol"]){let r=this.binalar.filter(l=>Be[l.id].kaynak===n&&(l.tur==="depo"||l.tur==="kaynak")||l.id==="ev"),s=l=>l.id==="ev"?1:l.tur==="depo"?3:1,a=r.reduce((l,c)=>l+s(c),0),o=this.havuz[n];r.forEach((l,c)=>{let u=c===r.length-1?o:Math.floor(this.havuz[n]*s(l)/a);l.yagma[n]=u,o-=u})}}birakilabilir(e,t){if(e<.3||t<.3||e>ue-.3||t>ue-.3)return!1;for(let n of this.binalar)if(!n.tuzak&&e>n.x-1&&e<n.x+n.boyut+1&&t>n.z-1&&t<n.z+n.boyut+1)return!1;return!0}birak(e,t,n,r){let s=dt[e];if(!s||this.bitti||!this.birakilabilir(n,r))return null;let a=Tl(s,t),o={no:++this.sayac,id:e,sv:t,x:n,z:r,can:a.can,maxCan:a.can,hasar:a.hasar,hiz:s.hiz,menzil:Math.max(.5,s.menzil),ucar:s.ucar,hedef:null,yol:[],bekleme:0,yon:0,olu:!1,yavas:0,dogum:this.t,dalga:10,saldiriyor:!1,yolSurum:0};return this.askerler.push(o),this.birakmalar.push({tik:this.tik,id:e,sv:t,x:n,z:r}),o}get yuzde(){let e=this.binalar.filter(t=>t.sayilir&&t.yikildi).length;return this.toplamSayilir?Math.floor(e/this.toplamSayilir*100):0}get evYikildi(){return this.binalar.some(e=>e.id==="ev"&&e.yikildi)}get yildiz(){return Iy(this.yuzde,this.evYikildi)}get yagma(){let e={altin:0,elektrik:0,petrol:0};for(let t of this.binalar)for(let n of["altin","elektrik","petrol"])e[n]+=t.alinan[n];return e}adim(){if(this.olaylar=[],this.bitti)return this.olaylar;this.tik++,this.t=this.tik*ui;for(let e of this.askerler)e.olu||this.askerAdim(e);for(let e of this.binalar)e.yikildi||(e.sav&&!e.tuzak?this.savunmaAdim(e):e.tuzak&&this.tuzakAdim(e));for(let e=this.gecikme.length-1;e>=0;e--){let t=this.gecikme[e];t.kalan-=ui,!(t.kalan>0)&&(this.gecikme.splice(e,1),this.alanHasar(t.x,t.z,t.r,t.hasar,t.hedef,t.tek),this.olaylar.push({tur:"patlama",x:t.x,z:t.z,r:t.r,renk:t.renk}))}return(this.t>=Qs||this.yuzde>=100)&&(this.bitti=!0),this.olaylar}hepsiOlduMu(){return this.askerler.length>0&&this.askerler.every(e=>e.olu)}hedefSec(e){let t=dt[e.id],n=s=>!s.yikildi&&!s.tuzak&&s.tur!=="duvar",r=[];if(t.hedef==="savunma"&&r.push(s=>!!s.sav),t.hedef==="kaynak"&&r.push(s=>s.tur==="kaynak"||s.tur==="depo"),t.hedef==="hava_savunma"&&r.push(s=>s.id==="hava_savar",s=>!!s.sav),t.hedef==="duvar"){let s=this.enYakin(e,a=>a.tur==="duvar"&&!a.yikildi);if(s)return s}for(let s of r){let a=this.enYakin(e,o=>n(o)&&s(o));if(a)return a}return this.enYakin(e,n)}enYakin(e,t){let n=null,r=1/0;for(let s of this.binalar)if(t(s)){let a=gs(e.x,e.z,s);a<r&&(r=a,n=s)}return n}askerAdim(e){let t=dt[e.id];if(e.bekleme>0&&(e.bekleme-=ui),e.yavas>0&&(e.yavas-=ui),e.id==="sifaci"){this.sifaciAdim(e);return}let n=e.hedef!==null?this.binalar[e.hedef]:null;if(!n||n.yikildi){let h=this.hedefSec(e);if(e.hedef=h?this.binalar.indexOf(h):null,n=h,e.yol=[],!n){e.saldiriyor=!1;return}e.ucar||(e.yol=this.yolBul(e,n))}else!e.ucar&&e.yolSurum!==this.yolSurum&&!e.saldiriyor&&(e.yol=this.yolBul(e,n));if(gs(e.x,e.z,n)<=e.menzil){e.saldiriyor=!0,this.saldir(e,n,t.alan);return}e.saldiriyor=!1;let s=e.hiz*(e.yavas>0?.5:1)*ui,a=n.cx,o=n.cz;if(!e.ucar&&e.yol.length){let h=e.yol[0];a=h%ue+.5,o=Math.floor(h/ue)+.5;let d=this.izgara[h],f=d>=0?this.binalar[d]:null;if(f&&!f.yikildi&&f!==n){if(gs(e.x,e.z,f)<=Math.max(e.menzil,.6)){e.saldiriyor=!0,this.saldir(e,f,t.alan);return}}else if(Math.hypot(a-e.x,o-e.z)<.35){e.yol.shift();return}}let l=a-e.x,c=o-e.z,u=Math.hypot(l,c)||1;e.x+=l/u*Math.min(s,u),e.z+=c/u*Math.min(s,u),e.yon=Math.atan2(l,c)}saldir(e,t,n){if(e.yon=Math.atan2(t.cx-e.x,t.cz-e.z),e.bekleme>0)return;let r=dt[e.id];e.bekleme=r.vurusSn;let s=e.hasar;if(e.id==="kosucu"&&(t.tur==="kaynak"||t.tur==="depo")&&(s*=2),e.id==="kaya_kurdu"&&this.askerler.filter(a=>!a.olu&&a.id==="kaya_kurdu"&&Math.hypot(a.x-e.x,a.z-e.z)<3).length>=3&&(s*=1.2),e.id==="kazmaci"){for(let a of this.binalar)!a.yikildi&&!a.tuzak&&gs(e.x,e.z,a)<=n&&this.binaHasar(a,a.tur==="duvar"?s*30:s);this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:n,renk:"#ffb040"}),this.askerOl(e);return}if(e.menzil>1.2?this.olaylar.push({tur:"atis",kaynak:-e.no,hx:t.cx,hz:t.cz,renk:e.ucar?"#9fe3ff":"#ffe08a",sure:.25,yay:e.id==="mancinikci"}):this.olaylar.push({tur:"vurus",no:e.no,uid:t.uid}),n>0)for(let a of this.binalar)!a.yikildi&&!a.tuzak&&Math.hypot(a.cx-t.cx,a.cz-t.cz)<=n+a.boyut/2&&this.binaHasar(a,s);else this.binaHasar(t,s);if(e.id==="derin_dev"&&(e.dalga-=r.vurusSn,e.dalga<=0)){e.dalga=10,this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:3,renk:"#3fb6ff"});for(let a of this.binalar)!a.yikildi&&!a.tuzak&&gs(e.x,e.z,a)<=3&&this.binaHasar(a,s*2)}}sifaciAdim(e){let t=null,n=1/0;for(let s of this.askerler)if(!s.olu&&!s.ucar&&s!==e){let a=Math.hypot(s.x-e.x,s.z-e.z)+(s.can<s.maxCan?0:6);a<n&&(n=a,t=s)}if(!t)return;let r=Math.hypot(t.x-e.x,t.z-e.z);if(r>2){let s=e.hiz*ui;e.x+=(t.x-e.x)/r*s,e.z+=(t.z-e.z)/r*s,e.yon=Math.atan2(t.x-e.x,t.z-e.z)}if(e.bekleme<=0){e.bekleme=1;let s=35*1.08**(e.sv-1);for(let a of this.askerler)!a.olu&&!a.ucar&&Math.hypot(a.x-e.x,a.z-e.z)<=2.5&&(a.can=Math.min(a.maxCan,a.can+s));this.olaylar.push({tur:"sifa",x:e.x,z:e.z})}}askerHasar(e,t){e.olu||(e.id==="muhafiz"&&this.t-e.dogum<3&&(t*=.7),e.can-=t,e.can<=0&&this.askerOl(e))}askerOl(e){if(!e.olu&&(e.olu=!0,e.can=0,this.olaylar.push({tur:"olum",no:e.no}),e.id==="volt_golem")){this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:4,renk:"#6fe8ff"});for(let t of this.binalar)t.sav&&!t.yikildi&&gs(e.x,e.z,t)<=4&&(t.sersem=4)}}binaHasar(e,t){if(e.yikildi)return;let n=e.can;e.can=Math.max(0,e.can-t);let r=(n-e.can)/e.maxCan;for(let s of["altin","elektrik","petrol"]){if(!e.yagma[s])continue;let a=e.can<=0?e.yagma[s]-e.alinan[s]:Math.floor(e.yagma[s]*r);e.alinan[s]=Math.min(e.yagma[s],e.alinan[s]+a)}if(e.can<=0){e.yikildi=!0,this.olaylar.push({tur:"yikildi",uid:e.uid});let s=this.binalar.indexOf(e);for(let a=0;a<e.boyut;a++)for(let o=0;o<e.boyut;o++){let l=(e.z+o)*ue+e.x+a;this.izgara[l]===s&&(this.izgara[l]=-1)}this.yolSurum++}}uygunMu(e,t){if(t.olu)return!1;let n=e.sav;if(n.hedef==="yer"&&t.ucar||n.hedef==="hava"&&!t.ucar)return!1;let r=Math.hypot(t.x-e.cx,t.z-e.cz)-e.boyut/2+.5;return r<=n.menzil&&r>=n.minMenzil}savunmaAdim(e){if(e.sersem>0){e.sersem-=ui;return}e.bekleme>0&&(e.bekleme-=ui);let t=e.hedef!==null?this.askerler.find(r=>r.no===e.hedef)??null:null;if(!t||!this.uygunMu(e,t)){t=null;let r=1/0;for(let s of this.askerler)if(this.uygunMu(e,s)){let a=Math.hypot(s.x-e.cx,s.z-e.cz);a<r&&(r=a,t=s)}e.hedef=t?t.no:null}if(!t||e.bekleme>0)return;let n=e.sav;switch(e.bekleme=n.vurusSn,e.id){case"havan":case"dev_mancinik":{let s=.8+Math.hypot(t.x-e.cx,t.z-e.cz)*.08;this.gecikme.push({kalan:s,x:t.x,z:t.z,r:n.alan,hasar:n.hasar,hedef:n.hedef,renk:e.id==="havan"?"#ff9a3c":"#ff5a2a"}),this.olaylar.push({tur:"atis",kaynak:e.uid,hx:t.x,hz:t.z,renk:"#333",sure:s,yay:!0});break}case"simsek_kulesi":{let r=[t],s=t;for(;r.length<4;){let a=null,o=2.5;for(let l of this.askerler)if(!l.olu&&!r.includes(l)){let c=Math.hypot(l.x-s.x,l.z-s.z);c<o&&(o=c,a=l)}if(!a)break;r.push(a),s=a}r.forEach((a,o)=>this.askerHasar(a,n.hasar*.7**o)),this.olaylar.push({tur:"zincir",noktalar:[[e.cx,e.cz],...r.map(a=>[a.x,a.z])]});break}case"alev_kulesi":{for(let r of this.askerler)!r.olu&&!r.ucar&&Math.hypot(r.x-t.x,r.z-t.z)<=n.alan&&this.askerHasar(r,n.hasar);this.olaylar.push({tur:"alev",kaynak:e.uid,hx:t.x,hz:t.z});break}default:{this.olaylar.push({tur:"atis",kaynak:e.uid,hx:t.x,hz:t.z,renk:e.id==="hava_savar"?"#ff4040":e.id==="agir_top"?"#222":"#ffd36a",sure:.18});let r=t.no;this.gecikme.push({kalan:.18,x:t.x,z:t.z,r:0,hasar:n.hasar,hedef:n.hedef,renk:"yok",tek:r})}}}alanHasar(e,t,n,r,s,a){if(a!==void 0){let o=this.askerler.find(l=>l.no===a);o&&this.askerHasar(o,r);return}for(let o of this.askerler)o.olu||s==="yer"&&o.ucar||s==="hava"&&!o.ucar||Math.hypot(o.x-e,o.z-t)<=n&&this.askerHasar(o,r)}tuzakAdim(e){let t=Hr(e.id,e.sv);if(e.tetik>=0){if(e.tetik-=ui,e.tetik>0)return;if(e.yikildi=!0,e.acik=!0,this.olaylar.push({tur:"tuzak",uid:e.uid}),e.id==="yay_tuzagi"){let n=0;for(let r of this.askerler)!r.olu&&!r.ucar&&Math.hypot(r.x-e.cx,r.z-e.cz)<=1&&n+dt[r.id].kapasite<=10&&(n+=dt[r.id].kapasite,this.askerOl(r))}else if(e.id==="elektrik_agi"){for(let n of this.askerler)!n.olu&&Math.hypot(n.x-e.cx,n.z-e.cz)<=t.alan&&(n.yavas=8);this.olaylar.push({tur:"patlama",x:e.cx,z:e.cz,r:t.alan,renk:"#6fe8ff"})}else this.alanHasar(e.cx,e.cz,t.alan,t.hasar,t.hedef),this.olaylar.push({tur:"patlama",x:e.cx,z:e.cz,r:t.alan,renk:e.id==="hava_mayini"?"#ff6ad5":"#ffb040"});return}for(let n of this.askerler)if(!(n.olu||t.hedef==="yer"&&n.ucar||t.hedef==="hava"&&!n.ucar)&&Math.hypot(n.x-e.cx,n.z-e.cz)<=t.menzil){e.tetik=e.id==="mayin"?.5:.1;return}}yolBul(e,t){e.yolSurum=this.yolSurum;let n=Math.min(ue-1,Math.max(0,Math.floor(e.z)))*ue+Math.min(ue-1,Math.max(0,Math.floor(e.x))),r=this.binalar.indexOf(t),s=_=>gs(_%ue+.5,Math.floor(_/ue)+.5,t)<=Math.max(e.menzil,.5)&&(this.izgara[_]<0||this.izgara[_]===r||this.binalar[this.izgara[_]].yikildi),a=new Float32Array(ue*ue).fill(1/0),o=new Int32Array(ue*ue).fill(-1),l=new Uint8Array(ue*ue),c=[n];a[n]=0;let u=_=>Math.max(0,gs(_%ue+.5,Math.floor(_/ue)+.5,t)-e.menzil),h=new Float32Array(ue*ue).fill(1/0);h[n]=u(n);let d=-1,f=0;for(;c.length&&f++<4e3;){let _=0;for(let S=1;S<c.length;S++)h[c[S]]<h[c[_]]&&(_=S);let p=c.splice(_,1)[0];if(l[p])continue;if(l[p]=1,s(p)){d=p;break}let g=p%ue,x=Math.floor(p/ue);for(let[S,v,E]of uA){let A=g+S,y=x+v;if(A<0||y<0||A>=ue||y>=ue)continue;let b=y*ue+A;if(l[b])continue;let k=this.izgara[b],R=E;if(k>=0&&k!==r&&!this.binalar[k].yikildi){let B=this.binalar[k];if(R+=B.tur==="duvar"?6+B.can/400:25,S&&v)continue}let N=a[p]+R;N<a[b]&&(a[b]=N,o[b]=p,h[b]=N+u(b),c.push(b))}}if(d<0)return[];let m=[];for(let _=d;_!==n&&_>=0;_=o[_])m.push(_);return m.reverse()}},uA=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],hA=new Set(["gozcu_kulesi","agir_top","havan","hava_savar","simsek_kulesi","alev_kulesi","dev_mancinik","mayin","yay_tuzagi","hava_mayini","elektrik_agi"]);function gs(i,e,t){let n=Math.max(t.x-i,0,i-(t.x+t.boyut)),r=Math.max(t.z-e,0,e-(t.z+t.boyut));return Math.hypot(n,r)}var dA=ue,fA=2,F_=["havan","alev_kulesi","dev_mancinik","simsek_kulesi","hava_savar"],H_=["gozcu_kulesi","agir_top"];function Gh(i){let e=dA,t=i.rng,n=e/2,r=fA,s=new Uint8Array(e*e),a=[],o=(C,F,Z)=>{if(C<r||F<r||C+Z>e-r||F+Z>e-r)return!1;for(let re=0;re<Z;re++)for(let V=0;V<Z;V++)if(s[(F+V)*e+C+re])return!1;return!0},l=(C,F,Z,re=1)=>{let V=Be[C].boyut;for(let te=0;te<V;te++)for(let le=0;le<V;le++)s[(Z+le)*e+F+te]=re;a.push({id:C,x:F,z:Z,sv:i.seviye(C)})},c=C=>Be[C]?i.adet(C):0,u=["ev",...F_,...Fi.filter(C=>C.tur==="depo").map(C=>C.id),"belediye_merkezi",...H_],h=0;for(let C of u)h+=c(C)*(Be[C].boyut+.6)**2;for(let C of Fi.filter(F=>F.tur==="tuzak"))h+=c(C.id)*C.boyut*C.boyut;let d=0;for(let C of Fi)(C.tur==="kaynak"||C.tur==="asker"||C.id==="etkinlik_cadiri"||C.tur==="kesif")&&(d+=c(C.id)*(C.boyut+.6)**2);let f=(e-2*r)**2,m=Math.max(10,Math.ceil(Math.sqrt(h*1.12))+2);m=Math.min(m,Math.floor(Math.sqrt(Math.max(100,f-d*1.6))),e-2*r-6),m%2&&m--;let _=(e-m)/2,p=_+m-1,g=c("duvar"),x=new Set,S=(C,F,Z,re)=>{let V=[];for(let te=C;te<=Z;te++)V.push(F*e+te);for(let te=F+1;te<=re;te++)V.push(te*e+Z);for(let te=Z-1;te>=C;te--)V.push(re*e+te);for(let te=re-1;te>F;te--)V.push(te*e+C);return V},v=(C,F=!1)=>{let Z=C.filter(re=>!x.has(re));if(!Z.length)return!0;if(Z.length>g&&!F)return!1;for(let re of Z){if(g<=0)break;x.add(re),g--}return!0},E=C=>{let F=Math.floor((e-C)/2);return[F,F,F+C-1,F+C-1]};if(g>0){let C=S(_,_,p,p);if(g>=C.length){v(C);let F=Math.max(8,Math.round(m*.42)&-2),[Z,,re]=E(F),V=S(Z,Z,re,re);if(m-F>=6&&v(V)){let te=[[],[],[],[]],le=n-1-Math.floor(t()*3),oe=n+Math.floor(t()*3)-1;for(let Se=_+1;Se<Z;Se++)te[0].push(Se*e+le);for(let Se=re+1;Se<p;Se++)te[1].push(Se*e+oe);for(let Se=_+1;Se<Z;Se++)te[2].push(oe*e+Se);for(let Se=re+1;Se<p;Se++)te[3].push(le*e+Se);for(let Se of te)v(Se);let ae=Math.round((m+F)/2)&-2;if(m-ae>=4&&ae-F>=4){let[Se,,yt]=E(ae);v(S(Se,Se,yt,yt))}if(g>0)for(let[Se,yt]of[[_,_],[p,_],[_,p],[p,p]]){let Fe=[],_t=Se===_?1:-1,Tt=yt===_?1:-1;for(let tt=1;tt<(m-F)/2-1;tt++)Fe.push((yt+Tt*tt)*e+Se+_t*Math.ceil((m-F)/4));v(Fe)}}}else{let F=Math.max(7,Math.min(m,Math.floor(g/4)+1)),[Z,,re]=E(F);v(S(Z,Z,re,re),!0)}}if(g>0&&x.has(_*e+_)&&_>=2){let C=S(_-1,_-1,p+1,p+1).map(F=>{let Z=F%e,re=Math.floor(F/e);return{k:F,d:Math.min(Math.abs(Z-(_-1)),Math.abs(Z-(p+1)))+Math.min(Math.abs(re-(_-1)),Math.abs(re-(p+1)))}}).sort((F,Z)=>F.d-Z.d);for(let{k:F}of C){if(g<=0)break;x.has(F)||(x.add(F),g--)}}for(let C of x)s[C]=2;let A=(C,F=_+1,Z=p-1)=>{let re=Be[C].boyut,V=1/0,te=-1,le=-1;for(let oe=F;oe<=Z-re+1;oe++)for(let ae=F;ae<=Z-re+1;ae++){if(!o(oe,ae,re))continue;let Se=Math.hypot(oe+re/2-n,ae+re/2-n)+t()*1.4;Se<V&&(V=Se,te=oe,le=ae)}return te<0?!1:(l(C,te,le),!0)};l("ev",n-2,n-2);let y=C=>C.flatMap(F=>Array.from({length:c(F)},()=>F)),b=y(F_).sort(()=>t()-.5),k=y(Fi.filter(C=>C.tur==="depo").map(C=>C.id)).sort(()=>t()-.5),R=[];for(;b.length||k.length;)b.length&&R.push(b.shift()),k.length&&R.push(k.shift());let N=y(H_).sort(()=>t()-.5),B=[];for(let C of[...R,...y(["belediye_merkezi"]),...N])A(C)||B.push(C);for(let C of Fi.filter(F=>F.tur==="tuzak"))for(let F=0;F<c(C.id);F++)for(let Z=0;Z<200;Z++){let re=_+1+Math.floor(t()*(m-2-C.boyut+1)),V=_+1+Math.floor(t()*(m-2-C.boyut+1));if(o(re,V,C.boyut)){l(C.id,re,V);break}Z===199&&A(C.id,r,e-1-r)}let K=[...B,...y(Fi.filter(C=>C.tur==="kaynak"||C.tur==="asker"||C.id==="etkinlik_cadiri"||C.tur==="kesif").map(C=>C.id))];K.sort((C,F)=>Be[F].boyut-Be[C].boyut||t()-.5);let L=t()*Math.PI*2,U=[...K.keys()].sort(()=>t()-.5),z=(C,F,Z)=>Math.max(_-(C+Z),C-p,_-(F+Z),F-p,0),H=(C,F,Z)=>{let re=Be[C].boyut,V=1/0,te=-1,le=-1;for(let oe=r;oe<=e-r-re;oe++)for(let ae=r;ae<=e-r-re;ae++){if(oe+re>_-Z&&oe<p+1+Z&&ae+re>_-Z&&ae<p+1+Z||!o(oe,ae,re))continue;let Se=z(oe,ae,re)*1.2+t()*.8;if(F!==null){let yt=Math.atan2(ae+re/2-n,oe+re/2-n)-F;yt=Math.abs(Math.atan2(Math.sin(yt),Math.cos(yt))),Se+=yt*5}Se<V&&(V=Se,te=oe,le=ae)}return te<0?!1:(l(C,te,le),!0)};if(K.forEach((C,F)=>{H(C,L+U[F]/K.length*Math.PI*2,1)||H(C,null,0)||A(C,r,e-1-r)}),g>0){let C=e,F=e,Z=0,re=0;for(let le of a){let oe=Be[le.id];oe.tur!=="dekor"&&(C=Math.min(C,le.x),F=Math.min(F,le.z),Z=Math.max(Z,le.x+oe.boyut-1),re=Math.max(re,le.z+oe.boyut-1))}C=Math.max(r,C-1),F=Math.max(r,F-1),Z=Math.min(e-1-r,Z+1),re=Math.min(e-1-r,re+1);let V=S(C,F,Z,re),te=Math.floor(t()*V.length);for(let le=0;le<V.length&&g>0;le++){let oe=V[(te+le)%V.length];!s[oe]&&!x.has(oe)&&(x.add(oe),s[oe]=2,g--)}for(let le=0;le<3&&g>0;le++)for(let oe=0;oe<e*e&&g>0;oe++){let ae=oe%e,Se=Math.floor(oe/e);if(!(s[oe]||ae<r||Se<r||ae>e-1-r||Se>e-1-r)&&(x.has(oe-1)||x.has(oe+1)||x.has(oe-e)||x.has(oe+e))){if(t()<.5)continue;x.add(oe),s[oe]=2,g--}}}for(let C of["isci_kulubesi","cesme","deniz_feneri"])for(let F=0;F<c(C);F++)H(C,t()*Math.PI*2,2)||H(C,null,0);let Q=c("cit");if(Q>0){let C=S(r,r,e-1-r,e-1-r),F=Math.floor(t()*C.length);for(let Z=0;Z<C.length&&Q>0;Z++){let re=C[(F+Z)%C.length],V=re%e,te=Math.floor(re/e);!s[re]&&V>=1&&te>=1&&(l("cit",V,te),Q--)}}for(let C=0;C<c("palmiye");C++)for(let F=0;F<60;F++){let Z=r+Math.floor(t()*(e-2*r)),re=r+Math.floor(t()*(e-2*r));if(z(Z,re,1)>=3&&o(Z,re,1)){l("palmiye",Z,re);break}}let G=["engel_agac","engel_agac","engel_cam","engel_kaya","engel_cali","engel_kutuk","engel_buyuk_kaya"].filter(C=>Be[C]);for(let C=0;C<(i.engel??0)&&G.length;C++){let F=G[Math.floor(t()*G.length)],Z=Be[F].boyut;for(let re=0;re<60;re++){let V=r+Math.floor(t()*(e-2*r-Z)),te=r+Math.floor(t()*(e-2*r-Z));if(z(V,te,Z)>=3&&o(V,te,Z)){l(F,V,te);break}}}for(let C of x)s[C]=1,a.push({id:"duvar",x:C%e,z:Math.floor(C/e),sv:i.seviye("duvar")});return a}function G_(i){let e=0,t=20261212,r=Gh({rng:()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296),adet:h=>Be[h].engel?0:Be[h].sayi[qn-1]??0,seviye:h=>h==="ev"?qn:Be[h].maxSeviye}).map(h=>{let d={uid:++e,...h};return Be[h.id].tur==="kaynak"&&(d.uretimSon=i),d}),s=r.filter(h=>h.id==="ordu_kampi").reduce((h,d)=>h+dh(d.sv),0),a={},o=s,l=[...Zn];for(;o>0;){let h=!1;for(let d of l)d.kapasite<=o&&(a[d.id]=(a[d.id]??0)+1,o-=d.kapasite,h=!0);if(!h)break}let c={};for(let h of Zn)c[h.id]=uh;let u=999999999;return{surum:4,ev:qn,sonUid:e,kaynak:{altin:u,elektrik:u,petrol:u},yapilar:r,ordu:a,kuyruk:[],askerSv:c,kupa:0,savaslar:0,kristal:u,test:!0,engelSon:i,sonGorulme:i,kalkan:0}}var V_=44,pA=10,Vl=new Le,Vh=[],fm="",W_=0;function $_(i){i.add(Vl)}function K_(i){Vl.visible=i}function X_(i){i.hx=i.x0+Math.random()*(i.x1-i.x0),i.hz=i.z0+Math.random()*(i.z1-i.z0)}function Y_(i,e,t,n){let r=JSON.stringify(i)+"|"+e.map(s=>`${s.x},${s.z}`).join(";");if(r!==fm&&(fm=r,Vl.clear(),Vh=[],e.length)){let s=[];for(let[l,c]of Object.entries(i).sort((u,h)=>(dt[h[0]]?.kapasite??0)-(dt[u[0]]?.kapasite??0)))for(let u=0;u<c;u++)s.push(l);let a=Be.ordu_kampi.boyut,o=e.map(()=>0);s.forEach((l,c)=>{let u=c%e.length;if(o[u]>=pA||!dt[l])return;o[u]++;let h=Nl(l),d=e[u],f={g:h.grup,kol:h.kol,ctl:h.ctl,anim:h.anim,x:0,z:0,hx:0,hz:0,bekle:Math.random()*3,hiz:.35+dt[l].hiz*.12,faz:Math.random()*6,x0:d.x+.5,z0:d.z+.5,x1:d.x+a-.5,z1:d.z+a-.5};f.x=f.x0+Math.random()*(f.x1-f.x0),f.z=f.z0+Math.random()*(f.z1-f.z0),X_(f),dt[l].ucar&&(f.g.position.y=.9),f.ctl?f.hiz*=1.4:f.g.scale.multiplyScalar(.8),Vl.add(f.g),Vh.push(f)})}if(Vl.visible){W_++;for(let s of Vh){let a=s.hx-s.x,o=s.hz-s.z,l=Math.hypot(a,o);if(s.bekle>0)s.ctl?.durum("bekle"),s.bekle-=t,s.kol&&(s.kol.rotation.x*=.85),s.g.rotation.y+=Math.sin(n*.8+s.faz)*.004,s.bekle<=0&&X_(s);else if(l<.05)s.bekle=1+Math.random()*4;else{s.ctl?.durum("yuru");let c=Math.min(l,s.hiz*t);s.x+=a/l*c,s.z+=o/l*c;let h=Math.atan2(a,o)-s.g.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),s.g.rotation.y+=h*Math.min(1,t*8),s.kol&&(s.kol.rotation.x=Math.sin(n*8+s.faz)*.6)}if(s.ctl&&(Vh.length<16||(W_+s.faz*10|0)%2===0))for(let c of s.anim)c(n);s.g.position.x=s.x-V_/2,s.g.position.z=s.z-V_/2,!s.ctl&&s.g.position.y<.5&&(s.g.position.y=Math.abs(Math.sin(n*8+s.faz))*(s.bekle>0?0:.04))}}}function q_(){fm=""}var mA=72*36e5,pm=6*36e5;function gA(i){return i>=90?16:i>=40?12:0}function J_(i){let e=i*2654435761+977>>>0||1,t=()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296);return t(),t(),t}var Z_=["DemirKral","GeceKurdu","F\u0131rt\u0131naBey","K\u0131z\u0131lKartal","\xC7elikYumruk","DalgaK\u0131ran","Y\u0131ld\u0131zAvc\u0131","KayaBa\u015F\u0131","\u015Eim\u015FekHan","G\xF6lgeUstas\u0131","Alt\u0131nPen\xE7e","VolkanEr","MaviTayfun","KurtReis"];function yA(i){return i.yapilar.filter(e=>e.sv>0&&!e.id.startsWith("engel_")).map(e=>({uid:e.uid,id:e.id,x:e.x,z:e.z,sv:e.sv}))}function _A(i,e,t){let n=J_(e),r=Math.max(1,Math.min(20,i.ev+(i.ev<=2?0:n()<.3?1:n()<.5?-1:0))),s=Z_[Math.floor(n()*Z_.length)]+(10+Math.floor(n()*89)),a=Math.max(0,i.kupa+Math.round((n()-.5)*160)),o=Zn.filter(E=>E.acilis<=r&&!E.ucar||E.acilis<=r&&n()<.4),l=r<=2?12+6*r:20+12*(r-1),c={},u=Math.max(1,Math.min(15,Math.round(r*.7))),h=0;for(;l>0&&h++<200;){let E=o[Math.floor(n()*Math.min(o.length,3+Math.floor(r/2)))]??o[0];if(E.kapasite>l){if(E.kapasite===1)break;continue}c[E.id]=(c[E.id]??0)+1,l-=E.kapasite}let d=yA(i),f={...i.kaynak},m=new mo(d,f),_=()=>{for(let E=0;E<60;E++){let A=n(),y=Math.floor(n()*4),b=1+A*(ue-2),[k,R]=y===0?[b,1]:y===1?[b,ue-2]:y===2?[1,b]:[ue-2,b];if(m.birakilabilir(k,R))return[k,R]}return[1,1]},p=Array.from({length:1+Math.floor(n()*3)},_),g=[],x=0;for(let[E,A]of Object.entries(c).sort((y,b)=>Zn.findIndex(k=>k.id===y[0])-Zn.findIndex(k=>k.id===b[0]))){for(let y=0;y<A;y++){let[b,k]=p[(y+g.length)%p.length];g.push({id:E,tik:x,x:b+(n()-.5)*1.5,z:k+(n()-.5)*1.5}),x+=2+Math.floor(n()*3)}x+=15}let S=0;for(;!m.bitti;){for(;S<g.length&&g[S].tik<=m.tik;){let E=g[S++];m.birak(E.id,u,Math.max(.2,Math.min(ue-.2,E.x)),Math.max(.2,Math.min(ue-.2,E.z)))}if(m.adim(),S>=g.length&&m.hepsiOlduMu())break}let v=mh(a,i.kupa,m.yildiz);return{ad:s,ev:r,kupa:a,yapilar:d,kaynak:f,birakmalar:m.birakmalar,yildiz:m.yildiz,yuzde:m.yuzde,yagma:{...m.yagma},zaman:t,kupaFark:v.savunan,ordu:c}}function mm(i,e){if(i.savunmalar??(i.savunmalar=[]),i.sonGorulme===void 0)return i.sonGorulme=e,i.kalkan??(i.kalkan=e+mA),[];let t=[],n=i.sonGorulme;for(;e-n>=pm&&t.length<3;){if(n+=pm,(i.kalkan??0)>n)continue;let r=J_(Math.floor(n/1e3));if(r()>.6)continue;let s=_A(i,Math.floor(n/1e3)^i.sonUid,n+Math.floor(r()*pm*.5));for(let o of["altin","elektrik","petrol"])s.yagma[o]=Math.min(s.yagma[o],i.kaynak[o]),i.kaynak[o]-=s.yagma[o];i.kupa=Math.max(0,i.kupa+s.kupaFark);let a=gA(s.yuzde);a&&(i.kalkan=s.zaman+a*36e5),t.push(s)}return i.savunmalar=[...t.reverse(),...i.savunmalar].slice(0,10),i.sonGorulme=e,t}function Wl(i){i.ordu??(i.ordu={muhafiz:8,sapanci:6}),i.kuyruk??(i.kuyruk=[]),i.askerSv??(i.askerSv={}),i.kupa??(i.kupa=0),i.savaslar??(i.savaslar=0)}var Xh=(i,e)=>i.yapilar.filter(t=>t.id===e&&t.sv>0);function Wh(i){return Xh(i,"ordu_kampi").reduce((e,t)=>e+dh(t.sv),0)}var Xl=(i,e)=>i.askerSv[e]??1;function $h(i,e=!0){let t=0;for(let[n,r]of Object.entries(i.ordu))t+=(dt[n]?.kapasite??0)*r;if(e)for(let n of i.kuyruk)t+=dt[n.id]?.kapasite??0;return t}function $l(i,e){if(e.acilis>i.ev)return`Ev ${e.acilis}'te a\xE7\u0131l\u0131r`;let t=Xh(i,e.fabrika);if(!t.length)return`${Be[e.fabrika].ad} gerekli`;if(e.fabrika==="elektro_fabrika"){let n=Zn.filter(s=>s.fabrika==="elektro_fabrika").indexOf(e)+1;if(Math.max(...t.map(s=>s.sv))<n)return`${Be[e.fabrika].ad} seviye ${n} gerekli`}return null}function Kh(i,e){return wy(dt[e],Xl(i,e))}function j_(i,e,t){let n=dt[e];if(!n)return"Bilinmeyen asker.";let r=$l(i,n);if(r)return r;if($h(i)+n.kapasite>Wh(i))return Wh(i)?"Ordu kamplar\u0131 dolu.":"\xD6nce bir Ordu Kamp\u0131 kur.";let s=Kh(i,e);for(let u of["altin","elektrik","petrol"])if(i.kaynak[u]<s[u])return`Yeterli ${ir[u]} yok.`;for(let u of["altin","elektrik","petrol"])i.kaynak[u]-=s[u];let a=i.kuyruk.length?i.kuyruk[i.kuyruk.length-1].bitis:t,l=Xh(i,n.fabrika).reduce((u,h)=>u+1+.05*(h.sv-1),0)||1,c=Math.max(1,Math.round(n.egitimSure/l));return i.kuyruk.push({id:e,bitis:Math.max(a,t)+c*1e3,sure:c}),null}function Q_(i,e,t){let n=i.kuyruk.map(o=>o.id).lastIndexOf(e);if(n<0)return!1;let[r]=i.kuyruk.splice(n,1),s=Kh(i,e);for(let o of["altin","elektrik","petrol"])i.kaynak[o]+=s[o];let a=n>0?i.kuyruk[n-1].bitis:t;for(let o=n;o<i.kuyruk.length;o++)i.kuyruk[o].bitis=Math.max(a,t)+i.kuyruk[o].sure*1e3,a=i.kuyruk[o].bitis;return!0}function ex(i,e){let t=0;for(;i.kuyruk.length&&i.kuyruk[0].bitis<=e;){let n=i.kuyruk.shift();i.ordu[n.id]=(i.ordu[n.id]??0)+1,t++}if(i.kuyruk.length&&i.kuyruk[0].bitis-i.kuyruk[0].sure*1e3>e){let n=e;for(let r of i.kuyruk)r.bitis=n+r.sure*1e3,n=r.bitis}return t}function gm(i,e){return i.kuyruk.length?Math.max(0,Math.ceil((i.kuyruk[i.kuyruk.length-1].bitis-e)/1e3)):0}function tx(i,e,t){if(!i.kuyruk.length)return"E\u011Fitimde asker yok.";if((i.kristal??0)<t)return`Yeterli Kristal yok (${t} gerekli).`;i.kristal=(i.kristal??0)-t;for(let n of i.kuyruk)n.bitis=e;return null}function nx(i,e,t){return i.arastirma?(i.kristal??0)<t?`Yeterli Kristal yok (${t} gerekli).`:(i.kristal=(i.kristal??0)-t,i.arastirma.bitis=e,null):"Ara\u015Ft\u0131rma yok."}var ym=(i,e)=>rp(dt[e])[i.ev-1]||0;function _m(i){return Xh(i,"arge_merkezi").length>0}function xm(i,e){let t=dt[e];if(!t)return"Bilinmeyen asker.";if(!_m(i))return"\xD6nce Ar-Ge Merkezi kur (Ev 3).";if(i.arastirma)return`Ar-Ge me\u015Fgul: ${dt[i.arastirma.id].ad} geli\u015Ftiriliyor.`;if($l(i,t))return"\xD6nce bu askeri a\xE7.";let n=Xl(i,e);return n>=ym(i,e)?n>=15?"En y\xFCksek seviyede.":`Seviye ${n+1} i\xE7in Ev'i y\xFCkselt.`:null}function ix(i,e,t){let n=xm(i,e);if(n)return n;let r=Xl(i,e)+1,s=Al(dt[e],r);for(let o of["altin","elektrik","petrol"])if(i.kaynak[o]<s[o])return`Yeterli ${ir[o]} yok.`;for(let o of["altin","elektrik","petrol"])i.kaynak[o]-=s[o];let a=hh(dt[e],r);return i.arastirma={id:e,hedef:r,bitis:t+a*1e3,sure:a},null}function rx(i,e){let t=i.arastirma;return!t||t.bitis>e?null:(i.askerSv[t.id]=t.hedef,i.arastirma=null,t.id)}function xA(i){let e=i>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}var sx=["Demir","Kartal","F\u0131rt\u0131na","K\u0131z\u0131l","Y\u0131ld\u0131z","G\xF6lge","Alt\u0131n","\u015Eim\u015Fek","Kaya","Dalga","Kurt","Volkan","Mavi","Gece","\xC7elik"],ax=["Kale","K\xF6y\xFC","Obas\u0131","Yurdu","Liman\u0131","Vadisi","Tepesi","Oca\u011F\u0131","Burcu","Diyar\u0131"];function vm(i,e,t){let n=xA(i),r=n(),s=Math.max(1,Math.min(20,e+(e<=2?r<.5?0:-1:r<.25?1:r<.6?0:-1))),a=`${sx[Math.floor(n()*sx.length)]} ${ax[Math.floor(n()*ax.length)]}`,o=g=>{if(g==="ev")return s;let x=Be[g];if(x.tur==="dekor")return 1;let S=x.tavan[s-1]??1;return Math.max(1,S-Math.floor(n()*Math.min(3,S)))},l=2+Math.floor(n()*2),c=o("duvar"),h=Gh({rng:n,engel:6+Math.floor(n()*7),adet:g=>g==="isci_kulubesi"?l:g==="palmiye"?3+Math.floor(n()*3):g==="cit"?s<=2?16:0:Be[g].tur==="dekor"?0:Be[g].sayi[s-1]??0,seviye:g=>g==="duvar"?c:o(g)}).map((g,x)=>({uid:x+1,...g})),d=us(Math.max(1,s-1)),f=.5+n()*1.3,m=.5+n()*1.3,_={altin:Math.round(d*.9*f),elektrik:Math.round(d*.7*m),petrol:s>=6?Math.round(d*.03*(.5+n())):0},p=Math.max(0,t+Math.floor(n()*120)-50);return{tohum:i,ad:a,ev:s,kupa:p,yapilar:h,kaynak:_}}var Hi=null,Mm=null,ox=new P,Em=!1,Sm=0,bm=new P;function lx(i){Mm=i,Hi=document.createElement("div"),Hi.id="ad-etiket",Hi.hidden=!0,document.body.appendChild(Hi)}function Yh(i,e,t=1,n=0){if(!Hi)return;let[r,...s]=i.split(`
`);Hi.innerHTML=`<b>${r}</b>${s.length?`<small>${s.join("<br>")}</small>`:""}`,ox.set(e.x,t+.35,e.z),Em=!0,Hi.hidden=!1,Sm=n?performance.now()+n:0,qh()}function Kl(){Em=!1,Hi&&(Hi.hidden=!0)}function qh(){if(!(!Em||!Hi||!Mm)){if(Sm&&performance.now()>Sm){Kl();return}bm.copy(ox).project(Mm),Hi.style.transform=`translate(${(bm.x*.5+.5)*an()}px, ${(-bm.y*.5+.5)*jt()}px) translate(-50%, -100%)`}}var dx="ada_strateji_tekrar",at=i=>document.getElementById(i),gt,ca=!1,Vt=!1,fx=null,Ye=null,jn=null,fi=null,Dt="inceleme",td=!1,_s=0,Yl=0,Hn=null,di={},la={},ql=[],go=0,yo=1,ur=new Map,Zl=[],xs=new Map,ys=0,Tm=0,Jl=[],jl=null,jh=0,ua=()=>ca;function px(i){gt=i,wA()}var vA=new Us({color:1710618,depthTest:!1,transparent:!0,opacity:.75});function mx(i,e,t){let n=new Le;n.position.y=t,n.visible=!1;let r=new Ha(vA);r.scale.set(i+.06,.12,1),r.renderOrder=10;let s=new Ha(new Us({color:e,depthTest:!1}));return s.center.set(0,.5),s.position.x=-i/2,s.scale.set(i,.08,1),s.renderOrder=11,n.add(r,s),{kap:n,on:s,set:a=>{n.visible=a<.999&&a>0,s.scale.x=i*Math.max(0,a),s.material.color.setHex(a>.5?e:a>.25?15909424:15218255)}}}function gx(){let i=gt.D();if(!Object.values(i.ordu).some(t=>t>0)){gt.bildir("\xD6nce asker e\u011Fit: Elektro Fabrika'ya dokun \u2192 \u{1FA96} Asker E\u011Fit");return}let e=ph(i.ev);if(i.kaynak.altin<e){gt.bildir(`Rakip aramak i\xE7in ${gt.sayiF(e)} Alt\u0131n gerekli`);return}i.kaynak.altin-=e,(i.kalkan??0)>Date.now()&&(i.kalkan=0,gt.bildir("\u{1F6E1}\uFE0F Sald\u0131rd\u0131\u011F\u0131n i\xE7in kalkan\u0131n kalkt\u0131")),gt.kaydet(),gt.arayuzGuncelle(),Vt=!1,ca=!0,di={...i.ordu},la={},at("saldiri").hidden=!1,document.body.classList.add("savasta"),nd(vm((Date.now()^Math.random()*1e9)>>>0,i.ev,i.kupa))}function nd(i){fx=i,TA(),ia("savas"),lr(),Tm=0,Ye=new mo(i.yapilar,i.kaynak),globalThis.__sim=Ye,Dt="inceleme",_s=Cy,Yl=0,gt.evGrup.visible=!1,AA(i.yapilar),yx(),gt.odakla(ue/2,ue/2,27),at("s-ad").textContent=`${i.ad} \xB7 Ev ${i.ev} \xB7 \u{1F3C6} ${i.kupa}`;let e=t=>t>=1e6?`\u2248 ${(t/1e6).toFixed(1)} milyon`:t>=1e3?`\u2248 ${Math.round(t/1e3)} bin`:`\u2248 ${Math.round(t/10)*10}`;at("s-yagma").innerHTML=["altin","elektrik","petrol"].filter(t=>Ye.havuz[t]>0).map(t=>`<span class="m-${t}">${e(Ye.havuz[t])}</span>`).join(" "),at("s-sonraki").innerHTML=`Sonraki \u25B6<small><span class="m-altin">${gt.sayiF(ph(gt.D().ev))}</span></small>`,at("s-sonraki").hidden=Vt,at("s-bitir").textContent=Vt?"Tekrar\u0131 kapat":"Eve d\xF6n",ed(),Ql()}var Gi=null,bA=null;var Qh={uid:-1,t:0};function MA(i,e){if(!i.sav&&Be[i.id].tur!=="savunma")return null;let t=i.sav??Hr(i.id,Math.max(1,i.sv)),n=new Le;n.position.set(i.cx-ue/2,.05,i.cz-ue/2);let r=t.hedef==="hava"?9427199:t.hedef==="yer"?16777215:16773280,s=new ve(new Os(t.menzil,64),new mt({color:r,transparent:!0,opacity:e?.09:.05,depthWrite:!1})),a=new ve(new oi(t.menzil-(e?.1:.06),t.menzil,96),new mt({color:r,transparent:!0,opacity:e?.55:.4,depthWrite:!1}));for(let o of[s,a])o.rotation.x=-Math.PI/2,n.add(o);if(t.minMenzil>0){let o=new ve(new oi(t.minMenzil-.07,t.minMenzil,64),new mt({color:16734794,transparent:!0,opacity:.45,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=.005,n.add(o)}return n}function yx(){Gi&&(fi?.remove(Gi),Gi=null)}function SA(i){let e=performance.now();if(Qh.uid===i.uid&&e-Qh.t<1200)return;Qh={uid:i.uid,t:e};let t=Be[i.id];Gi&&(fi?.remove(Gi),Gi=null);let n=MA(i,!0);n&&(Gi=n,fi?.add(n)),Ah(i.id);let r=[`Seviye ${i.sv}`];i.sav&&r.push(`Menzil ${i.sav.menzil}${i.sav.minMenzil?` (en az ${i.sav.minMenzil})`:""} \xB7 ${i.sav.hedef==="yer"?"kara":i.sav.hedef==="hava"?"hava":"kara+hava"}`),i.yikildi?r.push("Y\u0131k\u0131ld\u0131"):r.push(`Can ${Math.ceil(i.can)}/${i.maxCan}`),Yh(`${t.ad}
${r.join(" \xB7 ")}`,new P(i.cx-ue/2,0,i.cz-ue/2),t.boyut>=3?2.2:t.boyut===2?1.5:.8,3500),setTimeout(()=>{Gi===n&&n&&(fi?.remove(n),Gi=null)},3500)}function EA(i,e){if(!Ye)return null;for(let t of Ye.binalar)if(!(t.tuzak&&!t.acik)&&i>=t.x&&i<t.x+t.boyut&&e>=t.z&&e<t.z+t.boyut)return t;return null}function TA(){Gi=null,bA=null,Kl(),jn&&gt.sahne.remove(jn),fi&&gt.sahne.remove(fi),jn=new Le,fi=new Le,gt.sahne.add(jn,fi),ur.clear(),xs.clear(),Zl.length=0,Jl.length=0}function AA(i){let e=new Set(i.filter(r=>r.id==="duvar").map(r=>`${r.x},${r.z}`));for(let r of Ye.binalar){let s=Be[r.id],a=new Le;a.position.set(r.cx-ue/2,0,r.cz-ue/2);let o;r.id==="duvar"?o=Pl(r.sv,e.has(`${r.x+1},${r.z}`),e.has(`${r.x},${r.z+1}`)):o=lo(r.id,r.sv,s.boyut,s.tur),a.add(o.grup),a.visible=!r.tuzak;let l=mx(Math.min(1.6,s.boyut*.5),5233754,new Kt().setFromObject(o.grup).max.y+.35);r.tur!=="duvar"&&a.add(l.kap),jn.add(a);let c=o.grup.getObjectByName("tarete")??null;ur.set(r.uid,{grup:a,tarete:c,anim:o.anim,bar:l,sb:r,geri:0,nkol:c?.getObjectByName("kol")??null})}for(let r of i)if(Be[r.id]?.tur==="dekor"){let s=Be[r.id],a=lo(r.id,1,s.boyut,s.tur);a.grup.position.set(r.x+s.boyut/2-ue/2,0,r.z+s.boyut/2-ue/2),jn.add(a.grup)}let t=[];for(let r=0;r<ue;r++)for(let s=0;s<ue;s++)if(!Ye.birakilabilir(r+.5,s+.5)){let a=r-ue/2,o=s-ue/2;t.push(a,0,o,a,0,o+1,a+1,0,o,a+1,0,o,a,0,o+1,a+1,0,o+1)}let n=new vt;n.setAttribute("position",new Ze(t,3)),jl=new ve(n,new mt({color:16722474,transparent:!0,opacity:0,depthWrite:!1})),jl.position.y=.025,jn.add(jl)}function wA(){at("s-muzik").addEventListener("click",()=>{uo(!ra().muzik),lr(),Et("tik")}),at("s-ses").addEventListener("click",()=>{wh(!ra().efekt),lr(),Et("tik")}),at("s-bitir").addEventListener("click",()=>{Dt==="savas"&&!Vt?bx():hx()}),at("s-sonraki").addEventListener("click",()=>{if(Dt!=="inceleme"||Vt)return;let i=gt.D(),e=ph(i.ev);if(i.kaynak.altin<e){gt.bildir(`Yeterli Alt\u0131n yok (${gt.sayiF(e)})`);return}i.kaynak.altin-=e,gt.kaydet(),gt.arayuzGuncelle(),nd(vm((Date.now()^Math.random()*1e9)>>>0,i.ev,i.kupa))}),at("s-sonuc-don").addEventListener("click",hx),at("s-sonuc-izle").addEventListener("click",()=>{let i=id();i.length&&Rm(i[0])}),at("s-hiz").addEventListener("click",()=>{yo=yo===1?2:yo===2?4:1,at("s-hiz").textContent=`${yo}\xD7`})}function ed(){let i=at("s-askerler");if(i.innerHTML="",Vt){i.innerHTML='<div class="s-tekrar-yazi">\u25B6 Sava\u015F tekrar\u0131</div>';return}let e=Object.keys(di).filter(t=>di[t]>0||la[t]);(!Hn||!di[Hn])&&(Hn=e.find(t=>di[t]>0)??null);for(let t of e){let n=document.createElement("button");n.className="s-asker"+(t===Hn?" sec":"")+(di[t]?"":" bos"),n.innerHTML=`<img src="ikon/asker_${t}.webp" alt=""><b>\xD7${di[t]}</b><span>${dt[t].ad}</span>`,n.onclick=()=>{di[t]&&(Hn=t,ed())},i.appendChild(n)}}function Ql(){if(!Ye)return;if(td){for(let t of["s-inceleme","s-sonraki","s-hiz"])at(t).hidden=!0;at("s-bitir").textContent="\u{1F3E1} Geri d\xF6n";return}let i=Math.max(0,Math.ceil(_s));at("s-sure").textContent=`${Dt==="inceleme"?"Sald\u0131r\u0131 ba\u015Fl\u0131yor":"Kalan"} ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,at("s-yuzde").textContent=`%${Ye.yuzde}`,Ye.yildiz>Tm&&(Tm=Ye.yildiz,Et("yildiz")),at("s-yildiz").innerHTML=[0,1,2].map(t=>`<i class="${t<Ye.yildiz?"dolu":""}">\u2605</i>`).join("");let e=Ye.yagma;at("s-kazanc").innerHTML=["altin","elektrik","petrol"].filter(t=>Ye.havuz[t]>0).map(t=>`<span class="m-${t}">${gt.sayiF(e[t])}</span>`).join(" "),at("s-inceleme").hidden=Dt!=="inceleme",at("s-sonraki").hidden=Dt!=="inceleme"||Vt,at("s-bitir").textContent=Vt?"Tekrar\u0131 kapat":Dt==="savas"?"Sava\u015F\u0131 bitir":"Eve d\xF6n",at("s-hiz").hidden=!Vt}function wm(i,e){if(!Ye)return;let t=EA(i,e);if(t){SA(t);return}if(td||Vt||Dt==="bitti"||!Hn||!di[Hn])return;if(i<0||e<0||i>ue||e>ue){if(i<-6||e<-6||i>ue+6||e>ue+6)return;i=Math.max(.35,Math.min(ue-.35,i)),e=Math.max(.35,Math.min(ue-.35,e))}if(!Ye.birakilabilir(i,e)){jh=1.6,gt.bildir("Buraya asker b\u0131rak\u0131lamaz \u2014 k\u0131rm\u0131z\u0131 alan\u0131n d\u0131\u015F\u0131na b\u0131rak");return}let n=Ye.birak(Hn,gt.D().askerSv[Hn]??1,i,e);n&&(di[Hn]--,la[Hn]=(la[Hn]??0)+1,Dt==="inceleme"&&(Dt="savas",_s=Qs-Ye.t),_x(n),ed(),di[Hn]||(Hn=null,ed()))}function _x(i){let e=Nl(i.id),t=new Le;t.add(e.grup);let n=mx(.5,5222655,i.ucar?2.4:.95);t.add(n.kap),t.position.set(i.x-ue/2,i.ucar?1.5:0,i.z-ue/2),jn.add(t),xs.set(i.no,{grup:t,govde:e.grup,kol:e.kol,anim:e.anim,ctl:e.ctl,bar:n,onceX:i.x,onceZ:i.z,ucar:i.ucar,id:i.id,vur:0,ac\u0131:0,can0:i.can}),Et("birak"),hi(Am(16777215,.2,.7),.35,(r,s)=>{s.scale.setScalar(.3+r*1.2),s.material.opacity=.6*(1-r)},i.x,i.z,.05)}var RA={altin:[16765498,16756736],elektrik:[8380671,3841279],petrol:[2760752,6965898]},kA={altin:new Ct(.09,.09,.035,10),elektrik:new ai(.08),petrol:new en(.075,8,6)};function CA(i){return i==="ev"?["altin","elektrik","petrol"]:/altin/.test(i)?["altin"]:/elektrik|turbin/.test(i)?["elektrik"]:/petrol/.test(i)?["petrol"]:[]}function IA(i,e){for(let t of ur.values()){let n=t.sb;if(n.tuzak)continue;let r=Be[n.id]?.tur;if(r!=="kaynak"&&r!=="depo"&&n.id!=="ev")continue;let s=n.can;if(t.sonCan===void 0){t.sonCan=s;continue}if(s<t.sonCan-.01&&!n.yikildi&&(t.zip=1,i-(t.sonSicra??-9)>.28)){t.sonSicra=i;let a=CA(n.id);for(let o=0;o<3&&a.length;o++){let l=a[Math.random()*a.length|0],c=RA[l],u=new ve(kA[l],new mt({color:c[o%2],transparent:!0})),h=Math.random()*Math.PI*2,d=.4+Math.random()*.7,f=1.1+Math.random()*.8,m=.6+Be[n.id].boyut*.25;hi(u,.75,(_,p)=>{p.position.set(n.cx-ue/2+Math.cos(h)*d*_,m+f*_*2.2-3.2*_*_,n.cz-ue/2+Math.sin(h)*d*_),p.rotation.set(_*9,_*7,0),p.material.opacity=_>.75?(1-_)*4:1})}}if(t.sonCan=s,t.zip&&t.zip>0){t.zip=Math.max(0,t.zip-e*5);let a=Math.sin((1-t.zip)*Math.PI);t.grup.position.y=a*.12,t.grup.scale.set(1+a*.04,1-a*.05,1+a*.04)}}}window.__askerKonum=()=>Ye?.askerler.map(i=>[i.x,i.z,i.id])??[];function xx(i,e){if(!ca||!Ye)return;if(jl&&(jh=Math.max(0,jh-e),jl.material.opacity=(Hn&&Dt!=="bitti"&&!Vt?.14:0)+Math.min(.35,jh*.3)),Dt==="inceleme"&&(_s-=e,_s<=0&&!Vt&&(Dt="savas",_s=Qs)),Dt==="savas"||Vt&&Dt!=="bitti")for(Yl+=Math.min(.5,e)*(Vt?yo:1);Yl>=ui&&Dt!=="bitti";){if(Yl-=ui,Vt){for(;go<ql.length&&ql[go].tik<=Ye.tik;){let s=ql[go++],a=Ye.birak(s.id,s.sv,s.x,s.z);a&&_x(a)}Dt==="inceleme"&&go>0&&(Dt="savas")}if(Dt!=="savas"&&!Vt)break;for(let s of Ye.askerler){let a=xs.get(s.no);a&&(a.onceX=s.x,a.onceZ=s.z)}for(let s of Ye.adim())NA(s);_s=Qs-Ye.t;let r=Vt?go>=ql.length:!Object.values(di).some(s=>s>0);if(Ye.bitti||r&&Ye.hepsiOlduMu()){bx();break}}let t=Math.min(1,Yl/ui),n=0;for(let r of Ye.askerler){let s=xs.get(r.no);if(!s)continue;let a=s.onceX+(r.x-s.onceX)*t,o=s.onceZ+(r.z-s.onceZ)*t,l=!r.saldiriyor&&Math.hypot(r.x-s.onceX,r.z-s.onceZ)>1e-4;l&&n++;let c=Math.sin(i*12+r.no);s.grup.position.set(a-ue/2,s.ucar?1.5+Math.sin(i*3+r.no)*.1:l?Math.abs(c)*.09:0,o-ue/2);let h=r.yon-s.grup.rotation.y;if(h=Math.atan2(Math.sin(h),Math.cos(h)),s.grup.rotation.y+=h*Math.min(1,e*12),s.vur=Math.max(0,s.vur-e*3.2),r.can<s.can0-.5&&(s.ac\u0131=1),s.can0=r.can,s.ac\u0131=Math.max(0,s.ac\u0131-e*5),s.ctl){s.ctl.durum(l?"yuru":"bekle"),s.ac\u0131>.95&&s.ctl.vurul();for(let m of s.anim)m(i);s.bar.set(r.can/r.maxCan);continue}let d=Math.sin(s.vur*Math.PI);s.govde.position.set(Math.sin(s.grup.rotation.y)*0,0,0),s.govde.position.z=d*.22,s.govde.rotation.x=(l?.12:0)+d*.25-s.ac\u0131*.2;let f=l?1-Math.abs(c)*.06:1+s.ac\u0131*.12;s.govde.scale.set(.8*(2-f),.8*f,.8*(2-f)),s.kol&&(s.kol.rotation.x=s.vur>0?-2.1*d:r.saldiriyor?-.5-Math.sin(i*4+r.no)*.25:l?c*.6:s.kol.rotation.x*.9);for(let m of s.anim)m(i);s.bar.set(r.can/r.maxCan)}for(let r=Zl.length-1;r>=0;r--){let s=Zl[r];s.kalan-=e;for(let a of s.anim)a(i);s.kalan<.3&&s.g.scale.setScalar(Math.max(.001,s.kalan/.3)),s.kalan<=0&&(jn?.remove(s.g),Zl.splice(r,1))}IA(i,e),n&&Dt==="savas"&&Et("adim"),ys=Math.max(0,ys-e*2.5);for(let r of ur.values())if(!r.sb.yikildi){if(r.geri>0&&(r.geri=Math.max(0,r.geri-e*4),r.tarete&&r.tarete.scale.set(1+r.geri*.12,1-r.geri*.1,1+r.geri*.12),r.nkol&&(r.nkol.rotation.x=-2.2*Math.sin(r.geri*Math.PI))),r.bar.set(r.sb.can/r.sb.maxCan),r.tarete&&r.sb.hedef!==null){let s=Ye.askerler.find(a=>a.no===r.sb.hedef);if(s&&!s.olu){let o=Math.atan2(s.x-r.sb.cx,s.z-r.sb.cz)-r.tarete.rotation.y;o=Math.atan2(Math.sin(o),Math.cos(o)),r.tarete.rotation.y+=o*Math.min(1,e*8)}}else r.tarete&&Dt==="inceleme"&&(r.tarete.rotation.y=Math.sin(i*.35+r.sb.uid)*1.2);for(let s of r.anim)r.tarete||s(i)}for(let r=Jl.length-1;r>=0;r--){let s=Jl[r];s.yas+=e;let a=s.yas/s.omur;if(a>=1){fi.remove(s.obje),Jl.splice(r,1);continue}s.guncelle(a)}Ql()}var vx=new en(.1,8,6);function cx(i){let e=ur.get(i);return e?new P(e.sb.cx-ue/2,e.bar.kap.position.y-.4,e.sb.cz-ue/2):null}function hi(i,e,t,n,r,s=0){n!==void 0&&r!==void 0&&i.position.set(n-ue/2,s,r-ue/2),fi.add(i);let a={obje:i,omur:e,yas:0,guncelle:o=>t(o,i)};Jl.push(a),t(0,i)}function Am(i,e,t){let n=new ve(new oi(e,t,24),new mt({color:i,transparent:!0,depthWrite:!1,side:vn}));return n.rotation.x=-Math.PI/2,n}var LA=new en(.2,7,5),PA=new Ke(.08,.08,.08),_o=(i,e=1)=>new mt({color:i,transparent:!0,opacity:e,depthWrite:!1});function oa(i,e,t,n=1,r=9276813,s=.8){let a=new ve(LA,_o(r,.55)),o=(Math.random()-.5)*.3,l=(Math.random()-.5)*.3;hi(a,s,(c,u)=>{u.position.set(i+o*c,e+c*.8*n,t+l*c),u.scale.setScalar(n*(.6+c*1.8)),u.material.opacity=.55*(1-c)}),a.position.set(i,e,t)}function Zh(i,e,t,n=1,r=16773808,s=.12){hi(new ve(vx,_o(r)),s,(a,o)=>{o.position.set(i,e,t),o.scale.setScalar(n*3*(1-a*.6)),o.material.opacity=1-a})}function Jh(i,e,t,n,r,s=1){for(let a=0;a<n;a++){let o=new ve(PA,_o(r)),l=Math.random()*Math.PI*2,c=(1+Math.random()*2)*s,u=(.6+Math.random())*s;hi(o,.45+Math.random()*.3,(h,d)=>{d.position.set(i+Math.cos(l)*u*h,e+c*h-4*h*h,t+Math.sin(l)*u*h),d.rotation.set(h*9,h*7,0),d.material.opacity=1-h})}}function NA(i){switch(i.tur){case"atis":{let e,t="";if(i.kaynak<0){let c=xs.get(-i.kaynak);e=c?c.grup.position.clone().add(new P(0,c.ucar?0:.5,0)):null,c&&(c.vur=1,c.ctl?.vur(),Et(Jp[c.id]??"sapan"))}else{let c=ur.get(i.kaynak);if(e=cx(i.kaynak),t=c?.sb.id??"",c&&(c.geri=1,Et(d_[t]??"ok"),c.tarete)){let u=new P;c.tarete.getWorldPosition(u),e=u.add(new P(0,t==="gozcu_kulesi"?.5:.25,0))}}if(!e)return;let n=new P(i.hx-ue/2,.35,i.hz-ue/2);(i.kaynak>0?Ye.askerler.find(c=>Math.abs(c.x-i.hx)<.01&&Math.abs(c.z-i.hz)<.01):void 0)?.ucar&&(n.y=1.6);let s=t==="agir_top"||t==="dev_mancinik"||t==="havan",a=new ve(vx,bt(new Ee(i.renk).getHex(),{isik:i.renk==="#222"||i.renk==="#333"?0:1.2}));a.scale.setScalar(t==="dev_mancinik"?3:i.yay?2:t==="agir_top"?1.9:t==="hava_savar"?.9:1.1);let o=i.yay?3+e.distanceTo(n)*.25:0,l=0;if(hi(a,i.sure,c=>{a.position.lerpVectors(e,n,c),a.position.y+=Math.sin(c*Math.PI)*o,c-l>.08&&(s||i.yay)&&(l=c,oa(a.position.x+ue/2,a.position.y,a.position.z+ue/2,s?.6:.4,11579568,.45)),c>.98&&!a.userData.bitti&&(a.userData.bitti=!0,Zh(n.x+ue/2,n.y,n.z+ue/2,s?1.4:.7,16765056),s&&Jh(n.x+ue/2,n.y,n.z+ue/2,6,16756800))}),i.kaynak>0&&(Zh(e.x+ue/2,e.y,e.z+ue/2,s?1.8:.9,16773808,s?.16:.1),s)){for(let c=0;c<3;c++)oa(e.x+ue/2,e.y,e.z+ue/2,.9);ys=Math.max(ys,t==="havan"?.25:.35)}break}case"patlama":{let e=new Ee(i.renk).getHex(),t=Math.max(.5,i.r);Et("patlama"),ys=Math.max(ys,.4+t*.15),hi(Am(e,.05,1),.5,(n,r)=>{r.scale.setScalar(t*(.3+n*1.2)),r.material.opacity=.9*(1-n)},i.x,i.z,.06),hi(new ve(new en(.5,12,10),_o(16773296)),.18,(n,r)=>{r.scale.setScalar(t*(.6+n*.8)),r.material.opacity=1-n},i.x,i.z,.4),hi(new ve(new en(.5,12,10),_o(e)),.45,(n,r)=>{r.scale.setScalar(t*(.5+n)),r.material.opacity=.8*(1-n)},i.x,i.z,.35);for(let n=0;n<5;n++)oa(i.x+(Math.random()-.5)*t,.3,i.z+(Math.random()-.5)*t,1.2,5920080,1.1);Jh(i.x,.3,i.z,10,16752688,1.3);break}case"zincir":{Et("simsek");let e=i.noktalar.map(([t,n],r)=>new P(t-ue/2,r===0?2.6:.5,n-ue/2));for(let t=0;t<3;t++){let n=[];for(let s=0;s<e.length-1;s++)for(let a=0;a<=6;a++){let o=e[s].clone().lerp(e[s+1],a/6);a%6&&o.add(new P((Math.random()-.5)*.45,(Math.random()-.5)*.45,(Math.random()-.5)*.45)),n.push(o)}let r=new Rr(new vt().setFromPoints(n),new wr({color:t?10482687:16777215,transparent:!0}));hi(r,.25,(s,a)=>{a.material.opacity=(1-s)*(Math.random()>.3?1:.2)})}for(let t of e)Zh(t.x+ue/2,t.y,t.z+ue/2,1.2,12581119,.2),Jh(t.x+ue/2,t.y,t.z+ue/2,4,10482687,.6);break}case"alev":{let e=cx(i.kaynak);if(!e)return;Et("alev");let t=ur.get(i.kaynak);t&&(t.geri=.6);let n=new P(i.hx-ue/2,.3,i.hz-ue/2);for(let r=0;r<6;r++){let s=new ve(new en(.22,8,6),_o(16756778,.9)),a=new P((Math.random()-.5)*.6,0,(Math.random()-.5)*.6),o=r*.04;hi(s,.42+o,l=>{let c=Math.max(0,(l*(.42+o)-o)/.42);s.visible=c>0,s.position.lerpVectors(e,n.clone().add(a),c),s.position.y+=Math.sin(c*Math.PI)*.3,s.scale.setScalar(.5+c*2.4),s.material.opacity=.9*(1-c),s.material.color.setHex(c<.3?16773248:c<.6?16752672:16726544)})}oa(i.hx,.5,i.hz,.8,3814704,.9);break}case"vurus":{let e=ur.get(i.uid);if(!e)return;let t=Ye.askerler.find(s=>s.no===i.no);if(!t)return;let n=xs.get(i.no);n&&(n.vur=1,n.ctl?.vur()),Et(e.sb.tur==="duvar"?"duvar":Jp[t.id]??"vurus");let r=new P((t.x*2+e.sb.cx)/3,.45,(t.z*2+e.sb.cz)/3);Zh(r.x,.5,r.z,.8),Jh(r.x,.5,r.z,3,e.sb.tur==="duvar"?11575424:16769152,.5),e.grup.position.y=.05,e.grup.rotation.z=(Math.random()-.5)*.04,setTimeout(()=>{e.grup.position.y=0,e.grup.rotation.z=0},70);break}case"yikildi":{let e=ur.get(i.uid);if(!e)return;let t=Be[e.sb.id],n=e.sb.tur==="duvar";t.tur==="savunma"&&Gi&&Qh.uid===e.sb.uid&&yx(),Et(n?"duvar":"yikim"),n||(ys=Math.max(ys,.3+t.boyut*.08)),e.grup.clear(),e.grup.add(c_(n?.9:t.boyut));let r=n?2:6+t.boyut*2;for(let s=0;s<r;s++)oa(e.sb.cx+(Math.random()-.5)*t.boyut,.3,e.sb.cz+(Math.random()-.5)*t.boyut,n?.6:1+t.boyut*.2,10129280,1.2);for(let s=0;s<(n?3:10);s++){let a=new ve(new Ke(.15,.15,.15),new tn({color:[9071172,9276036,6971221][s%3]})),o=Math.random()*Math.PI*2,l=1.5+Math.random()*2,c=.5+Math.random()*t.boyut*.5;hi(a,.9,(u,h)=>{h.position.set(e.sb.cx-ue/2+Math.cos(o)*c*u,Math.max(.05,.5+l*u-5*u*u),e.sb.cz-ue/2+Math.sin(o)*c*u),h.rotation.set(u*10,u*6,0)})}break}case"olum":{let e=xs.get(i.no);if(!e)return;xs.delete(i.no),Et("olum"),e.ctl&&!e.ucar?(e.ctl.ol(),e.bar.kap.visible=!1,Zl.push({g:e.grup,anim:e.anim,kalan:1.4})):jn.remove(e.grup);let t=e.grup.position;if(oa(t.x+ue/2,t.y+.3,t.z+ue/2,.8,15658734,.6),!e.ucar){let n=new Le,r=new ve(new Ke(.22,.28,.07),bt(10132122));r.position.y=.14,n.add(r);let s=new ve(new Ke(.12,.03,.08),bt(6974058));s.position.y=.2,n.add(s),n.position.set(t.x,0,t.z),n.rotation.y=Math.random()-.5,jn.add(n)}break}case"tuzak":{let e=ur.get(i.uid);if(!e)return;Et(e.sb.id==="yay_tuzagi"?"yay":e.sb.id==="elektrik_agi"?"simsek":"patlama"),e.grup.visible=!0,setTimeout(()=>{e.grup.visible=!1},700);break}case"sifa":{Et("sifa"),hi(Am(8388512,2.2,2.5),.6,(e,t)=>{t.scale.setScalar(.4+e*.6),t.material.opacity=.6*(1-e)},i.x,i.z,.05);for(let e=0;e<4;e++)oa(i.x+(Math.random()-.5)*2,.2,i.z+(Math.random()-.5)*2,.4,8388512,.8);break}}}function bx(){if(!Ye||Dt==="bitti")return;if(Dt="bitti",Ye.bitti=!0,Vt){Ql(),setTimeout(()=>{Vt&&ca&&ux(null)},800);return}dispatchEvent(new CustomEvent("ada-savas",{detail:{yildiz:Ye.yildiz}}));let i=gt.D(),e=fx,t=Ye.yagma,n={altin:0,elektrik:0,petrol:0};for(let l of["altin","elektrik","petrol"]){let c=Math.max(0,aa(i,l)-i.kaynak[l]);n[l]=Math.min(t[l],c),i.kaynak[l]+=n[l]}for(let[l,c]of Object.entries(la))i.ordu[l]=Math.max(0,(i.ordu[l]??0)-c);let r=mh(i.kupa,e.kupa,Ye.yildiz),s=i.kupa;i.kupa=Math.max(0,i.kupa+r.saldiran);let a=i.kupa-s;i.savaslar++,i.yildizToplam=(i.yildizToplam??0)+Ye.yildiz,i.yagmaToplam=(i.yagmaToplam??0)+n.altin+n.elektrik+n.petrol*10,gt.kaydet(),gt.arayuzGuncelle();let o={ad:e.ad,ev:e.ev,yapilar:e.yapilar,kaynak:e.kaynak,birakmalar:Ye.birakmalar,yildiz:Ye.yildiz,yuzde:Ye.yuzde,yagma:n,zaman:Date.now(),kupa:a};try{localStorage.setItem(dx,JSON.stringify([o,...id()].slice(0,5)))}catch{}setTimeout(()=>ux({...o,tam:t}),700)}function ux(i){let e=Ye;at("s-sonuc").hidden=!1,Et(e.yildiz>0?"zafer":"yenilgi"),at("s-sonuc-baslik").textContent=Vt?"Tekrar bitti":e.yildiz>0?"Zafer!":"Yenilgi",at("s-sonuc-yildiz").innerHTML=[0,1,2].map(n=>`<i class="${n<e.yildiz?"dolu":""}" style="animation-delay:${.25*n}s">\u2605</i>`).join("");let t=i?i.yagma:e.yagma;at("s-sonuc-bilgi").innerHTML=`Y\u0131k\u0131m <b>%${e.yuzde}</b>${e.evYikildi?" \xB7 Ev y\u0131k\u0131ld\u0131!":""}<br>Ya\u011Fma: ${["altin","elektrik","petrol"].map(n=>`<span class="m-${n}">${gt.sayiF(t[n])}</span>`).join(" ")}`+(i&&["altin","elektrik","petrol"].some(n=>i.tam[n]>i.yagma[n])?"<br><small>Depolar\u0131n dolu oldu\u011Fu i\xE7in bir k\u0131sm\u0131 al\u0131namad\u0131</small>":"")+(i?`<br>Kupa: <b>${i.kupa>=0?"+":""}${i.kupa}</b> \u{1F3C6} (toplam ${gt.D().kupa})`:"")+(i?`<br><small>Kullan\u0131lan askerler: ${Object.entries(la).map(([n,r])=>`${dt[n].ad} \xD7${r}`).join(", ")||"\u2014"}</small>`:""),at("s-sonuc-izle").hidden=Vt}function hx(){ca=!1,Vt=!1,Dt="bitti",td=!1,at("saldiri").classList.remove("ziyaret"),jn&&gt.sahne.remove(jn),fi&&gt.sahne.remove(fi),jn=fi=null,Ye=null,at("saldiri").hidden=!0,at("s-sonuc").hidden=!0,document.body.classList.remove("savasta"),gt.evGrup.visible=!0,gt.evDon(),ia("koy")}function Mx(i){td=!0,Vt=!1,ca=!0,di={},la={},at("saldiri").hidden=!1,at("saldiri").classList.add("ziyaret"),document.body.classList.add("savasta");let e=i.yapilar.filter(t=>Be[t[0]]).map((t,n)=>({uid:n+1,id:t[0],x:t[1],z:t[2],sv:t[3]}));nd({tohum:0,ad:`\u{1F3E1} @${i.ig}`,ev:i.ev,kupa:i.kupa,yapilar:e,kaynak:{altin:0,elektrik:0,petrol:0}}),Dt="bitti",ia("koy"),at("s-askerler").innerHTML='<div class="s-tekrar-yazi">\u{1F441}\uFE0F Ziyaret \u2014 binalara dokunup inceleyebilirsin, hi\xE7bir \u015Feyi de\u011Fi\u015Ftiremezsin</div>',Ql()}function id(){try{return JSON.parse(localStorage.getItem(dx)||"[]")}catch{return[]}}function Rm(i){at("s-sonuc").hidden=!0,ca=!0,Vt=!0,ql=i.birakmalar,go=0,yo=1,at("s-hiz").textContent="1\xD7",at("saldiri").hidden=!1,document.body.classList.add("savasta"),nd({tohum:0,ad:`${i.ad} (tekrar)`,ev:i.ev,kupa:0,yapilar:i.yapilar,kaynak:i.kaynak}),Dt="savas",_s=Qs,Ql()}var Xr,ki=i=>document.getElementById(i);function xo(i,e){let t=ki(i);t.dataset.h!==e&&(t.dataset.h=e,t.innerHTML=e)}var km=(i,e)=>Math.max(0,Math.ceil((i-e)/1e3)),vo="egit";function Sx(i){Xr=i,ki("ordu-kapat").addEventListener("click",()=>{ki("ordu").hidden=!0}),ki("ordu").addEventListener("click",e=>{let t=e.target.closest("button");if(!t||t.disabled)return;let n=Xr.D(),r=Date.now(),s=null,a="";if(t.dataset.s){vo=t.dataset.s,ec();return}if(t.id==="kuyruk-bitir")s=tx(n,r,rr(gm(n,r)));else if(t.id==="arge-bitir")s=n.arastirma?nx(n,r,rr(Math.max(1,km(n.arastirma.bitis,r)))):null;else if(t.dataset.iptal)if(Q_(n,t.dataset.iptal,r))a=`${dt[t.dataset.iptal].ad} iptal edildi, kaynak iade`;else return;else if(t.dataset.egit)s=j_(n,t.dataset.egit,r);else if(t.dataset.arge)s=ix(n,t.dataset.arge,r),s||(a=`\u{1F52C} ${dt[t.dataset.arge].ad} geli\u015Ftirmesi ba\u015Flad\u0131`);else return;s?Xr.bildir(s):(Xr.kaydet(),Xr.arayuzGuncelle(),a&&Xr.bildir(a)),ec()})}function Cm(i="egit"){vo=i,ki("ordu").hidden=!1,ec()}var Ex=()=>!ki("ordu").hidden;function ec(){let i=Xr.D(),e=Date.now();for(let r of document.querySelectorAll("#ordu-sekme button"))r.classList.toggle("aktif",r.dataset.s===vo);if(ki("ordu-egit-bolum").hidden=vo!=="egit",ki("ordu-arge-bolum").hidden=vo!=="arge",vo==="arge"){DA(i,e);return}let t=Wh(i),n=$h(i);if(xo("ordu-durum",t?`Ordu: <b>${$h(i,!1)}</b> haz\u0131r \xB7 kuyrukla <b>${n}/${t}</b>`:"<b>\xD6nce bir Ordu Kamp\u0131 kur</b> (\u0130n\u015Fa Et \u2192 Ordu) \u2014 askerler kampta bekler."),xo("ordu-hazir",Object.entries(i.ordu).filter(([,r])=>r>0).map(([r,s])=>`<span class="o-cip"><img src="ikon/asker_${r}.webp" alt="">\xD7${s}</span>`).join("")||"<small>Haz\u0131r asker yok</small>"),xo("ordu-kuyruk",i.kuyruk.length?i.kuyruk.map((r,s)=>`<button class="o-cip q" data-iptal="${r.id}"><img src="ikon/asker_${r.id}.webp" alt="">${s===0?'<em class="q-sure"></em>':""}<i>\u2715</i></button>`).join("")+' <button class="ana o-bitir" id="kuyruk-bitir">Hemen bitir <span class="ikon i-kristal"></span><b class="q-ucret"></b></button>':"<small>E\u011Fitim kuyru\u011Fu bo\u015F</small>"),i.kuyruk.length){let r=ki("ordu-kuyruk").querySelector(".q-sure");r&&(r.textContent=Nn(km(i.kuyruk[0].bitis,e)));let s=ki("ordu-kuyruk").querySelector(".q-ucret");s&&(s.textContent=String(rr(gm(i,e))))}xo("ordu-liste",Zn.map(r=>{let s=$l(i,r),a=Kh(i,r.id);return`<button class="o-kart ${s?"kilitli":""}" data-egit="${r.id}" data-id="${r.id}" ${s?"disabled":""}>
      <img src="ikon/asker_${r.id}.webp" alt=""><b>${r.ad}</b>
      <span class="o-alt">${s?"\u{1F512} "+s:`${Xr.malYazi(a)} \xB7 ${Nn(r.egitimSure)}`}</span>
      <span class="o-yer">\u{1F464}${r.kapasite}</span></button>`}).join(""))}function DA(i,e){let t=i.arastirma;if(xo("arge-durum",_m(i)?t?`\u{1F52C} <b>${dt[t.id].ad}</b> \u2192 seviye ${t.hedef} \xB7 kalan <b class="a-sure"></b> <button class="ana o-bitir" id="arge-bitir">Hemen bitir <span class="ikon i-kristal"></span><b class="a-ucret"></b></button>`:"Ar-Ge bo\u015Fta \u2014 geli\u015Ftirmek i\xE7in bir asker se\xE7. Seviye askerin can\u0131n\u0131 ve hasar\u0131n\u0131 art\u0131r\u0131r.":"<b>Ar-Ge Merkezi yok</b> \u2014 Ev 3'te a\xE7\u0131l\u0131r (\u0130n\u015Fa Et \u2192 Ordu)."),t){let n=km(t.bitis,e),r=ki("arge-durum").querySelector(".a-sure");r&&(r.textContent=Nn(n));let s=ki("arge-durum").querySelector(".a-ucret");s&&(s.textContent=String(rr(Math.max(1,n))))}xo("arge-liste",Zn.map(n=>{let r=Xl(i,n.id),s=ym(i,n.id),a=$l(i,n),o=xm(i,n.id),l=Tl(n,r),c=Tl(n,r+1),u=a?"\u{1F512} "+a:r>=s?r>=15?"En y\xFCksek":"Ev'i y\xFCkselt":`${Xr.malYazi(Al(n,r+1))} \xB7 ${Nn(hh(n,r+1))}<br><small>\u2764${l.can}\u2192${c.can} \u2694${l.hasar}\u2192${c.hasar}</small>`;return`<button class="o-kart ${o?"kilitli":""}" data-arge="${n.id}" data-id="${n.id}" ${o?"disabled":""}>
      <img src="ikon/asker_${n.id}.webp" alt=""><b>${n.ad}</b><span class="o-yer">Sv ${r}/${s||"-"}</span>
      <span class="o-alt">${u}</span></button>`}).join(""))}var qe=44,Ix="ada_strateji_v1",UA=5,OA=62;function Lx(){let i=Date.now(),e={surum:4,ev:1,sonUid:8,kaynak:{...My},yapilar:[{uid:1,id:"ev",x:20,z:20,sv:1},{uid:2,id:"altin_madeni",x:14,z:21,sv:1,uretimSon:i},{uid:3,id:"ruzgar_turbini",x:27,z:21,sv:1,uretimSon:i},{uid:4,id:"palmiye",x:19,z:26,sv:1},{uid:5,id:"ordu_kampi",x:24,z:27,sv:1},{uid:6,id:"elektro_fabrika",x:14,z:27,sv:1},{uid:7,id:"gozcu_kulesi",x:20,z:14,sv:1},{uid:8,id:"altin_deposu",x:25,z:15,sv:1}],ordu:{muhafiz:8,sapanci:6},kuyruk:[],askerSv:{},kupa:0,savaslar:0,kristal:lh,engelSon:i};for(let t=0;t<28;t++)Bl(e,7919*(t+1)+i%1e5);return e}var Px=!1;function zA(){try{let i=JSON.parse(localStorage.getItem(Ix)||"null"),e=um(i,Date.now());if(e)return e;i&&(Px=!0)}catch{}return Lx()}var ie=zA();Wl(ie);var Pm=mm(ie,Date.now());Gl(ie,"savunmaZafer",Pm.filter(i=>i.yildiz===0).length);var Im="",Lm=null;function BA(){if(ie.test||!M_())return;let i=()=>{let e=ie.yapilar.filter(t=>t.id!=="engel").map(t=>[t.id,t.x,t.z,Math.max(1,t.sv)]);return{yapilar:e,imza:JSON.stringify([ie.ev,ie.kupa,e])}};Lm||i().imza===Im||(Lm=setTimeout(()=>{if(Lm=null,ie.test)return;let e=i();Fn("koy_yaz",{p_ev:ie.ev,p_kupa:ie.kupa,p_yapilar:e.yapilar}).then(()=>{Im=e.imza}).catch(()=>{})},Im?2e4:3e3))}var Ut=()=>{ie.sonGorulme=Date.now();try{localStorage.setItem(Ix,JSON.stringify(ie))}catch{}BA()};Ut();var pi=document.getElementById("oyun"),$r=new no({canvas:pi,antialias:!0,powerPreference:"high-performance"});$r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));$r.shadowMap.enabled=!0;$r.shadowMap.type=Ws;$r.shadowMap.autoUpdate=!1;var nc=!0,Tx=0,fn=new Ds;fn.background=new Ee(2906668);fn.fog=new Vo(2906668,150,300);var Qn=new Ur(-1,1,1,-1,.1,500);lx(Qn);var bn=new P(0,0,0),FA=new P(1,1.25,1).normalize(),ei=9;fn.add(new Gs(16777215,6982234,1.35));var hr=new Or(16773846,1.6);hr.castShadow=!0;hr.shadow.mapSize.set(2048,2048);hr.shadow.bias=-5e-4;hr.shadow.normalBias=.03;fn.add(hr,hr.target);var xd=new ve(new Mi(700,700),new tn({color:4157237}));xd.rotation.x=-Math.PI/2;xd.position.y=-.03;xd.receiveShadow=!0;fn.add(xd);var vd=new ve(new Mi(qe+3,qe+3),new tn({color:11045468}));vd.rotation.x=-Math.PI/2;vd.position.y=-.015;vd.receiveShadow=!0;fn.add(vd);{let i=new Mi(qe,qe,qe,qe).toNonIndexed();i.rotateX(-Math.PI/2);let e=[],t=new Ee(7845967),n=new Ee(7319624),r=i.attributes.position;for(let a=0;a<r.count;a+=6){let o=Math.floor((r.getX(a)+r.getX(a+1)+r.getX(a+2))/3+qe/2),l=Math.floor((r.getZ(a)+r.getZ(a+1)+r.getZ(a+2))/3+qe/2),c=(o+l)%2?t:n;for(let u=0;u<6;u++)e.push(c.r,c.g,c.b)}i.setAttribute("color",new Ze(e,3));let s=new ve(i,new tn({vertexColors:!0}));s.position.y=.001,s.receiveShadow=!0,fn.add(s)}var bs=new cl(qe,qe,16777215,16777215);bs.material.transparent=!0;bs.material.opacity=.25;bs.position.y=.01;bs.visible=!1;fn.add(bs);{let i=7,e=()=>(i=i*16807%2147483647)/2147483647,t=[[],[],[]],n=[[],[],[]],r=new Ge,s=new _n,a=new si,o=new P,l=new P,c=qe/2+2.2,u=c+26,h=150,d=(x,S,v,E)=>{let A=e()<.55?0:e()<.6?1:2;a.set(0,e()*6.28,0),s.setFromEuler(a),l.setScalar(E*(.75+e()*.5)),l.y*=.85+e()*.4,x[A].push(r.compose(o.set(S,0,v),s,l).clone())};for(let[x,S,v,E,A]of[[1.55,c,u,t,1],[2.8,u,h,n,1.6]])for(let y=-v;y<=v;y+=x)for(let b=-v;b<=v;b+=x){let k=y+(e()-.5)*x*.8,R=b+(e()-.5)*x*.8,N=Math.max(Math.abs(k),Math.abs(R));N<S||N>=v||d(E,k,R,A)}let f=new Ct(.09,.13,.7,5).translate(0,.35,0),m=new Xn(.62,1.7,7).translate(0,1.35,0),_=new qi(.68,0).translate(0,1.2,0),p=[[m,3111482],[_,5216831],[m,2384698]],g=bt(7031342);for(let[x,S]of[[t,!0],[n,!1]])p.forEach(([v,E],A)=>{let y=x[A].length;if(!y)return;let b=new rs(v,bt(E),y),k=new rs(f,g,y);x[A].forEach((R,N)=>{b.setMatrixAt(N,R),k.setMatrixAt(N,R)}),b.castShadow=S,k.castShadow=!1,b.receiveShadow=S,fn.add(b,k)});for(let x=0;x<50;x++){let S=Math.floor(e()*4),v=(e()-.5)*(qe+2),E=qe/2+.6+e()*1.2,A=S<2?v:S===2?E:-E,y=S===0?E:S===1?-E:v,b=e()<.5?o_(.2+e()*.3):l_(.25+e()*.3);b.position.set(A,.08,y),b.rotation.y=e()*6,fn.add(b)}}var vs=new Le;fn.add(vs);$_(fn);globalThis.__odak=(i,e,t)=>{bn.set(i-qe/2,0,e-qe/2),ei=t,Ci()};var Zt=new Map,Wt=i=>Be[i],Nx=(i,e=new P)=>{let t=Wt(i.id).boyut;return e.set(i.x+t/2-qe/2,0,i.z+t/2-qe/2)};function da(i){nc=!0;let e=Zt.get(i.uid);e&&vs.remove(e.grup);let t=Wt(i.id),n=new Le,r=[],s=[];if(i.sv>0){let o=ic??ie.ev;i.id==="ev"&&!n_(o)&&Ll(o).then(c=>{c&&Zt.get(i.uid)?.yapi===i&&da(i)});let l=i.id==="duvar"?Pl(i.sv,Ax(i.x+1,i.z,i.uid),Ax(i.x,i.z+1,i.uid)):lo(i.id,i.id==="ev"?o:i.sv,t.boyut,t.tur);n.add(l.grup),r=l.anim}if(i.sv>0&&t.tur==="kaynak"){let o=t.kaynak==="altin"?16765773:t.kaynak==="elektrik"?3790335:5592415,l=t.kaynak==="elektrik"?new ai(.12):new Ct(.13,.13,.04,10),c=new Kt().setFromObject(n).max.y;for(let u=0;u<3;u++){let h=new ve(l,bt(o,{isik:.6}));n.add(h);let d=u/3,f=(u-1)*.35;r.push(m=>{let _=(m*.45+d)%1;h.position.set(f,c*.6+_*1.4,.2),h.rotation.y=m*4+u,h.scale.setScalar(_<.15?_/.15:1-Math.max(0,_-.7)/.3)})}}if(i.insa&&t.boyut>1){let o=Xp(t.boyut,i.sv===0);n.add(o.grup),s.push(...o.anim)}else if(i.insa){let o=Xp(1.2,!0);o.grup.scale.setScalar(.8),n.add(o.grup)}n.userData.uid=i.uid,Nx(i,n.position),vs.add(n);let a=new Kt().setFromObject(n).max.y;Zt.set(i.uid,{yapi:i,grup:n,anim:r,iskeleAnim:s,ust:a})}function Ax(i,e,t){return ie.yapilar.some(n=>n.id==="duvar"&&n.uid!==t&&n.sv>0&&n.x===i&&n.z===e)}function ad(i,e){for(let t of ie.yapilar)t.id==="duvar"&&(t.x===i-1&&t.z===e||t.x===i&&t.z===e-1||t.x===i&&t.z===e)&&da(t)}var ic=null;function pr(){nc=!0,vs.clear(),Zt.clear();for(let i of ie.yapilar)da(i)}function fd(i,e,t,n=-1){let r=Wt(i).boyut;if(e<0||t<0||e+r>qe||t+r>qe)return!1;for(let s of ie.yapilar){if(s.uid===n)continue;let a=Wt(s.id).boyut;if(e<s.x+a&&s.x<e+r&&t<s.z+a&&s.z<t+r)return!1}return!0}function HA(i,e,t,n=-1){for(let r of ie.yapilar){if(r.uid===n)continue;let s=Wt(r.id).boyut;if(i<r.x+s&&r.x<i+t&&e<r.z+s&&r.z<e+t)return!1}return!0}var Dx=i=>ie.yapilar.filter(e=>e.id===i).length,Ux=i=>Wt(i).sayi[ie.ev-1]??0,Bm=new mt({color:16777215,transparent:!0,opacity:.55,depthWrite:!1}),dr=new ve(new Mi(1,1),Bm);dr.rotation.x=-Math.PI/2;dr.position.y=.02;dr.visible=!1;fn.add(dr);function Ox(i,e,t,n){let r=Wt(i).boyut;dr.scale.set(r,r,1),dr.position.set(e+r/2-qe/2,.02,t+r/2-qe/2),Bm.color.setHex(n),dr.visible=!0}function Ci(){nc=!0;let i=pi.clientWidth||1,e=pi.clientHeight||1,t=ei/Math.min(i,e),n=i*t/2,r=e*t/2;Qn.left=-n,Qn.right=n,Qn.top=r,Qn.bottom=-r,Qn.updateProjectionMatrix();let s=qe/2+2;bn.x=Math.max(-s,Math.min(s,bn.x)),bn.z=Math.max(-s,Math.min(s,bn.z)),Qn.position.copy(bn).addScaledVector(FA,120),Qn.lookAt(bn),hr.position.copy(bn).add(new P(-18,40,12)),hr.target.position.copy(bn);let a=Math.min(45,ei*.9+6);Object.assign(hr.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:200}),hr.shadow.camera.updateProjectionMatrix()}function Fm(){let i=an(),e=jt();$r.setSize(i,e,!1),pi.style.width=i+"px",pi.style.height=e+"px",Ci()}window.addEventListener("resize",()=>{cc(),Fm()});window.addEventListener("orientationchange",()=>setTimeout(()=>{cc(),Fm()},250));var GA=new ii(new P(0,1,0),0),pd=new ll,md=new Ue;function fr(i,e){let t=Eo(pi);md.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),pd.setFromCamera(md,Qn);let n=new P;return pd.ray.intersectPlane(GA,n),n}function VA(i,e){let t=Eo(pi);md.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),pd.setFromCamera(md,Qn);let r=pd.intersectObjects(vs.children,!0)[0]?.object??null;for(;r&&r.userData.uid===void 0;)r=r.parent;return r?r.userData.uid:null}function zx(i,e,t){let n=fr(e,t);ei=Math.max(UA,Math.min(OA,i)),Ci();let r=fr(e,t);bn.add(n.sub(r)),Ci()}var et=null,Mt=null,ha=new Le;ha.visible=!1;fn.add(ha);function bd(i,e,t,n){ha.clear();let r=i?Wt(i):null;if(!r||r.tur!=="savunma"){ha.visible=!1;return}let s=Hr(i,Math.max(1,e)),a=t+r.boyut/2-qe/2,o=n+r.boyut/2-qe/2,l=new ve(new Os(s.menzil,64),new mt({color:16777215,transparent:!0,opacity:.13,depthWrite:!1})),c=new ve(new oi(s.menzil-.09,s.menzil,96),new mt({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}));for(let u of[l,c])u.rotation.x=-Math.PI/2,u.position.set(a,.04,o),u.renderOrder=5,ha.add(u);if(s.minMenzil>0){let u=new ve(new oi(s.minMenzil-.07,s.minMenzil,64),new mt({color:16734794,transparent:!0,opacity:.85,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(a,.045,o),ha.add(u)}ha.visible=!0}function ac(i,e){if(!et)return;let t=Wt(et.id).boyut;et.x=Math.max(0,Math.min(qe-t,i)),et.z=Math.max(0,Math.min(qe-t,e)),et.grup.position.set(et.x+t/2-qe/2,.15,et.z+t/2-qe/2);let n=fd(et.id,et.x,et.z,et.uid??-1);Ox(et.id,et.x,et.z,n?4063086:16730955),bd(et.id,et.uid!==null?Zt.get(et.uid)?.yapi.sv??1:1,et.x,et.z),$x.disabled=!n}function Hm(i){Un(),Kr();let e=Wt(i),t=lo(i,1,e.boyut,e.tur);fn.add(t.grup),et={id:i,x:0,z:0,uid:null,grup:t.grup,anim:t.anim};let n=fr(an()/2,jt()/2),r=Math.round(n.x+qe/2-e.boyut/2),s=Math.round(n.z+qe/2-e.boyut/2),a=e.tur==="duvar"||e.tur==="dekor"?0:1,o=!1;for(let l of a?[1,0]:[0]){e:for(let c=0;c<qe;c++)for(let u=-c;u<=c;u++)for(let h=-c;h<=c;h++)if(Math.max(Math.abs(u),Math.abs(h))===c&&fd(i,r+u,s+h)&&(l===0||HA(r+u-1,s+h-1,e.boyut+2))){r+=u,s+=h,o=!0;break e}if(o)break}ac(r,s),bs.visible=!0,Vm.hidden=!1,se("alt").hidden=!0,Xx.textContent=e.ad}function Bx(i){let e=Zt.get(i);e&&(et={id:e.yapi.id,x:e.yapi.x,z:e.yapi.z,uid:i,grup:e.grup,anim:e.anim,eskiX:e.yapi.x,eskiZ:e.yapi.z},bs.visible=!0,Vm.hidden=!1,se("alt").hidden=!0,Xx.textContent=Wt(e.yapi.id).ad+" \u2014 ta\u015F\u0131",ac(e.yapi.x,e.yapi.z))}function Fx(i){if(!et)return;let e=et;if(et=null,bs.visible=!1,Vm.hidden=!0,dr.visible=!1,se("alt").hidden=!1,bd(null,0,0,0),e.uid===null){if(fn.remove(e.grup),i&&fd(e.id,e.x,e.z)){let t=P_(ie,e.id,e.x,e.z,Date.now());if(!t.yapi){Ot(t.hata),qt();return}let n=t.yapi;Ut(),da(n),n.id==="duvar"&&ad(n.x,n.z),n.insa?f_():Et("tik"),Ot(n.insa?`${Wt(e.id).ad} in\u015Faat\u0131 ba\u015Flad\u0131 \xB7 ${Nn(n.insa.sure)}`:`${Wt(e.id).ad} yerle\u015Ftirildi`),Wt(e.id).tur==="duvar"&&Dx(e.id)<Ux(e.id)&&(Hm(e.id),ac(e.x+1,e.z))}}else{let t=Zt.get(e.uid);if(i&&fd(e.id,e.x,e.z,e.uid)){let n=t.yapi.x,r=t.yapi.z;t.yapi.x=e.x,t.yapi.z=e.z,Ut(),e.id==="duvar"&&(ad(n,r),ad(e.x,e.z))}Nx(t.yapi,t.grup.position),fa(e.uid)}qt()}var An=new Map,od=null,ld=null,rc=!1,cd={x:0,y:0},gd=()=>{od&&clearTimeout(od),ld&&clearInterval(ld),od=ld=null},sc={x:0,y:0,t:0},bo=!1,ud=!1,Nm=0,Hx=ei;pi.addEventListener("pointerdown",i=>{if(pi.setPointerCapture(i.pointerId),An.set(i.pointerId,{x:Nt(i).x,y:Nt(i).y}),An.size===1){if(sc={x:Nt(i).x,y:Nt(i).y,t:performance.now()},bo=!1,ud=!1,rc=!1,cd={x:Nt(i).x,y:Nt(i).y},gd(),ua()&&(od=setTimeout(()=>{rc=!0,ld=setInterval(()=>{if(bo||An.size!==1){gd();return}let e=fr(cd.x,cd.y);wm(e.x+qe/2+(Math.random()-.5)*.6,e.z+qe/2+(Math.random()-.5)*.6)},140)},320)),et){let e=fr(Nt(i).x,Nt(i).y),t=Wt(et.id).boyut,n=e.x+qe/2,r=e.z+qe/2;ud=n>=et.x-.5&&n<=et.x+t+.5&&r>=et.z-.5&&r<=et.z+t+.5}}else if(An.size===2){let[e,t]=[...An.values()];Nm=Math.hypot(e.x-t.x,e.y-t.y),Hx=ei,ud=!1}});pi.addEventListener("pointermove",i=>{let e=An.get(i.pointerId);if(!e)return;let t={x:Nt(i).x,y:Nt(i).y};if(An.size===1){if(Math.hypot(t.x-sc.x,t.y-sc.y)>8&&(bo=!0,rc||gd()),cd=t,rc){An.set(i.pointerId,t);return}if(bo)if(ud&&et){let n=fr(t.x,t.y),r=Wt(et.id).boyut;ac(Math.round(n.x+qe/2-r/2),Math.round(n.z+qe/2-r/2))}else{let n=fr(e.x,e.y),r=fr(t.x,t.y);bn.add(n.sub(r)),Ci()}}else if(An.size===2){An.set(i.pointerId,t);let[n,r]=[...An.values()],s=Math.hypot(n.x-r.x,n.y-r.y);Nm>0&&zx(Hx*(Nm/s),(n.x+r.x)/2,(n.y+r.y)/2);return}An.set(i.pointerId,t)});function Gx(i){let e=An.has(i.pointerId);if(An.delete(i.pointerId),gd(),!!e){if(An.size===1){let t=[...An.values()][0];sc={x:t.x,y:t.y,t:performance.now()},bo=!0;return}An.size===0&&!bo&&performance.now()-sc.t<500&&WA(Nt(i).x,Nt(i).y)}}pi.addEventListener("pointerup",Gx);pi.addEventListener("pointercancel",Gx);pi.addEventListener("wheel",i=>{i.preventDefault(),zx(ei*Math.exp(i.deltaY*.0015),Nt(i).x,Nt(i).y)},{passive:!1});for(let i of["gesturestart","gesturechange","gestureend"])document.addEventListener(i,e=>e.preventDefault(),{passive:!1});document.addEventListener("dblclick",i=>i.preventDefault());function WA(i,e){if(ua()){if(!rc){let n=fr(i,e);wm(n.x+qe/2,n.z+qe/2)}return}if(et){let n=fr(i,e),r=Wt(et.id).boyut;ac(Math.round(n.x+qe/2-r/2),Math.round(n.z+qe/2-r/2));return}let t=VA(i,e);if(t===null){Un();return}if(Mt===t){Bx(t);return}fa(t)}var se=i=>document.getElementById(i),hd={altin:se("k-altin"),elektrik:se("k-elektrik"),petrol:se("k-petrol")},XA=se("ev-sv"),Vx=se("isci"),$A={altin:se("c-altin"),elektrik:se("c-elektrik"),petrol:se("c-petrol")},Gm=se("secim"),KA=se("secim-ad"),YA=se("secim-bilgi"),Dm=se("insa"),Wx=se("insa-liste"),Vm=se("yerlestir"),Xx=se("yerlestir-ad"),$x=se("onay"),Dn=i=>i.toLocaleString("tr-TR"),yd=i=>["altin","elektrik","petrol"].filter(e=>i[e]>0).map(e=>`<span class="m-${e}">${Dn(i[e])}</span>`).join(" ")||"\xDCcretsiz";function Ot(i){let e=document.createElement("div");e.className="bildirim",e.textContent=i,se("bildirimler").appendChild(e),setTimeout(()=>e.remove(),2600)}function qt(){for(let n of["altin","elektrik","petrol"])hd[n].textContent=Dn(ie.kaynak[n]);let i=(ie.kalkan??0)-Date.now();se("kalkan-rozet").hidden=i<=0,i>0&&(se("kalkan").textContent=Nn(Math.ceil(i/1e3)).split(" ").slice(0,2).join(" "));let e=O_(ie)+(Hh(ie,Date.now()).alinabilir?1:0);se("basarim-sayi").hidden=!e,se("basarim-sayi").textContent=String(e);let t=(ie.savunmalar??[]).filter(n=>!n.izlendi).length;se("kayit-sayi").hidden=!t,se("kayit-sayi").textContent=String(t),XA.textContent=String(ie.ev),se("kupa").textContent=String(ie.kupa),se("kristal").textContent=Dn(ie.kristal??0),Vx.textContent=`${Fl(ie)-Oh(ie)}/${Fl(ie)}`;for(let n of["altin","elektrik","petrol"]){let r=aa(ie,n);$A[n].style.width=`${Math.min(100,ie.kaynak[n]/r*100)}%`,hd[n].parentElement.title=`${Dn(ie.kaynak[n])} / ${Dn(r)}`,hd[n].parentElement.classList.toggle("dolu",ie.kaynak[n]>=r)}}function fa(i){Mt=i;let e=Zt.get(i),t=e.yapi,n=Wt(t.id),r=Date.now();if(Ox(t.id,t.x,t.z,16777215),bd(t.id,t.sv,t.x,t.z),Ah(t.id),Yh(`${n.ad} \xB7 Seviye ${t.sv}`,e.grup.position,e.ust),n.tur==="savunma"){let l=Hr(t.id,Math.max(1,t.sv));rd=`Menzil: <b>${l.menzil}</b> kare${l.minMenzil?` (en az ${l.minMenzil})`:""} \xB7 Hasar: <b>${Math.round(l.hasar/l.vurusSn)}/sn</b> \xB7 Hedef: ${l.hedef==="yer"?"kara":l.hedef==="hava"?"hava":"kara + hava"}`}else rd="";KA.textContent=`${n.ad} \xB7 Seviye ${t.sv}`;let s=[n.aciklama+(n.id==="ev"?` <b>${sr[ie.ev-1].asama}</b>`:"")];rd&&s.push(rd);let a=po(t,r);if(a&&s.push(`\xDCretim: <b>${Dn(a.saatlik)}/saat</b> ${ir[a.kaynak]} \xB7 Birikmi\u015F: ${Dn(a.miktar)} / ${Dn(a.tampon)}${t.insa?" (y\xFCkseltmede \xFCretim durur)":""}`),n.tur==="depo"&&t.sv>0&&s.push(`Kapasite: <b>${Dn(El(n,t.sv))}</b>${t.insa?" (y\xFCkseltme bitene kadar devre d\u0131\u015F\u0131)":""}`),t.insa?s.push(`\u{1F528} Seviye ${t.insa.hedef} in\u015Fa ediliyor \u2014 kalan <b id="secim-kalan">${Nn(Math.ceil((t.insa.bitis-r)/1e3))}</b>`):t.sv<n.maxSeviye&&n.tur!=="dekor"?s.push(`<small>Seviye ${t.sv+1}: ${yd(js(n,t.sv+1))} \xB7 ${Nn(ch(n,t.sv+1))}</small>`):n.tur!=="dekor"&&s.push("<small>En y\xFCksek seviyede</small>"),zl(t.id)){s.length=0;let l=Nh[t.id];s.push(t.temiz?`\u{1FA93} Temizleniyor \u2014 kalan <b id="secim-kalan">${Nn(Math.ceil((t.temiz.bitis-r)/1e3))}</b>`:`Temizlemek i\xE7in: ${yd(l.maliyet)} \xB7 ${Nn(l.sure)} \xB7 1 i\u015F\xE7i<br><small>Temizlenen engelden <b>Kristal</b> \xE7\u0131kabilir.</small>`)}let o=t.insa?Math.ceil((t.insa.bitis-r)/1e3):0;se("hizlandir").hidden=!t.insa,t.insa&&(se("hizlandir").innerHTML=`Bitir <span class="ikon i-kristal"></span>${rr(o)}`),se("temizle").hidden=!zl(t.id)||!!t.temiz,YA.innerHTML=s.join("<br>"),se("kaldir").hidden=!(n.tur==="dekor"||n.tur==="duvar")||!!n.magaza,se("yukselt").hidden=!!t.insa||n.tur==="dekor"||t.sv>=n.maxSeviye,se("tasi").hidden=zl(t.id),se("topla").hidden=!(a&&a.miktar>=1),se("egit").hidden=!((t.id==="elektro_fabrika"||t.id==="ordu_kampi"||t.id==="agir_sanayi"||t.id==="yaratik_agili"||t.id==="arge_merkezi")&&t.sv>0),se("egit").textContent=t.id==="arge_merkezi"?"\u{1F52C} Geli\u015Ftir":"\u{1FA96} Asker E\u011Fit",se("bld-ac").hidden=!(t.id==="belediye_merkezi"&&t.sv>0),Gm.hidden=!1}var rd="";function Un(){Kl(),Mt=null,et||(dr.visible=!1,bd(null,0,0,0)),Gm.hidden=!0}function Kr(){Dm.hidden=!0}var wx=[["Kaynak",["kaynak","depo"]],["Ordu",["asker"]],["Savunma",["savunma","tuzak","duvar"]],["Di\u011Fer",["sosyal","kesif","dekor"]]],Um=0;function Kx(){se("insa-sekmeler").innerHTML=wx.map(([e],t)=>`<button class="${t===Um?"aktif":""}" data-k="${t}">${e}</button>`).join("");let i=wx[Um][1];Wx.innerHTML=Fi.filter(e=>i.includes(e.tur)&&!e.magaza).map(e=>{let t=Ux(e.id),n=Dx(e.id),r=t===0,s=!r&&n>=t;return`<button class="kart ${r||s?"kapali":""}" data-id="${e.id}" ${r||s?"disabled":""}>
      <b>${e.ad}</b><span class="adet">${r?`Ev ${e.acilis}'te a\xE7\u0131l\u0131r`:`${n}/${t}`}</span>
      <span class="fiyat">${r?"":yd(js(e,1))}</span></button>`}).join("")}se("insa-sekmeler").addEventListener("click",i=>{let e=i.target.dataset.k;e&&(Um=+e,Kx())});Wx.addEventListener("click",i=>{let e=i.target.closest("button.kart");e?.dataset.id&&(Kr(),Hm(e.dataset.id))});se("insa-ac").addEventListener("click",()=>{et||(Un(),Kx(),Dm.hidden=!Dm.hidden)});se("insa-kapat").addEventListener("click",Kr);$x.addEventListener("click",()=>Fx(!0));se("iptal").addEventListener("click",()=>Fx(!1));se("tasi").addEventListener("click",()=>{if(Mt!==null){let i=Mt;Gm.hidden=!0,Bx(i)}});se("yukselt").addEventListener("click",()=>{if(Mt===null)return;let i=Zt.get(Mt),e=cm(ie,i.yapi,Date.now());if(e){Ot(e);return}Ut(),da(i.yapi),i.yapi.id==="ev"&&pr(),Ot(i.yapi.insa?`${Wt(i.yapi.id).ad} seviye ${i.yapi.insa.hedef} in\u015Faat\u0131 ba\u015Flad\u0131 \xB7 ${Nn(i.yapi.insa.sure)}`:"Y\xFCkseltildi"),fa(Mt),qt()});se("topla").addEventListener("click",()=>{Mt!==null&&jx(Mt)});se("temizle").addEventListener("click",()=>{if(Mt===null)return;let i=Zt.get(Mt),e=D_(ie,i.yapi,Date.now());if(e){Ot(e);return}Ut(),Ot(`\u{1FA93} ${Wt(i.yapi.id).ad} temizleniyor`),fa(Mt),qt()});se("hizlandir").addEventListener("click",()=>{if(Mt===null)return;let i=Zt.get(Mt),e=N_(ie,i.yapi,Date.now());if(e){Ot(e);return}Ut(),pr(),Ot(`\u2705 ${Wt(i.yapi.id).ad} seviye ${i.yapi.sv} tamamland\u0131`),qt(),Zt.has(Mt)&&fa(Mt)});se("kaldir").addEventListener("click",()=>{if(Mt===null)return;let i=Zt.get(Mt);ie.yapilar=ie.yapilar.filter(e=>e.uid!==Mt),vs.remove(i.grup),Zt.delete(Mt),Ut(),Un(),qt()});se("bld-ac").addEventListener("click",()=>{Un(),rm("bld")});E_({kupa:()=>ie.kupa??0,ev:()=>ie.ev,bildir:Ot,altinHarca:i=>i<0?(ie.kaynak.altin+=-i,Ut(),qt(),!0):ie.kaynak.altin<i?!1:(ie.kaynak.altin-=i,Ut(),qt(),!0)});{let i=ra(),e=se("ses-efekt"),t=se("ses-muzik");e.checked=i.efekt,t.checked=i.muzik,e.addEventListener("change",()=>jp(e.checked)),t.addEventListener("change",()=>{uo(t.checked),lr()}),se("muzik-dg").addEventListener("click",()=>{uo(!ra().muzik),lr(),Et("tik")}),se("ses-dg").addEventListener("click",()=>{let n=!ra().efekt;wh(n),lr(),Et("tik"),Ot(n?"\u{1F50A} B\xFCt\xFCn sesler a\xE7\u0131k":"\u{1F508} B\xFCt\xFCn sesler kapal\u0131")}),e.addEventListener("change",()=>lr()),lr()}ia("koy");Sx({D:()=>ie,kaydet:()=>Ut(),bildir:Ot,arayuzGuncelle:()=>qt(),malYazi:yd});px({kamera:Qn,sahne:fn,evGrup:vs,D:()=>ie,kaydet:()=>Ut(),bildir:Ot,arayuzGuncelle:()=>qt(),sayiF:Dn,odakla:(i,e,t)=>{bn.set(i-qe/2,0,e-qe/2),ei=t,Ci()},evDon:()=>{bn.set(0,0,0),ei=9,Ci(),qt()}});se("saldir-ac").addEventListener("click",()=>{Un(),Kr(),se("ordu").hidden=!0,gx()});se("ordu-ac").addEventListener("click",()=>{Un(),Kr(),Cm()});se("egit").addEventListener("click",()=>{let i=Mt!==null?Zt.get(Mt)?.yapi:null;Un(),Cm(i?.id==="arge_merkezi"?"arge":"egit")});se("kesfet").addEventListener("click",()=>{Un(),Kr(),w_(Ot,i=>Mx(i))});se("merkez").addEventListener("click",()=>{bn.set(0,0,0),ei=9,Ci()});var Wm=()=>{ic!==null&&(ic=null,pr())};se("ayar-ac").addEventListener("click",()=>{se("ayar").hidden=!se("ayar").hidden,Zx(),se("yedek-don").hidden=!localStorage.getItem(_d),se("ev-bak").value=String(ie.ev),se("ev-bak-deger").textContent=String(ie.ev),se("ayar").hidden&&Wm()});se("ev-bak").addEventListener("input",i=>{ic=+i.target.value,se("ev-bak-deger").textContent=String(ic);let e=ie.yapilar.find(t=>t.id==="ev");e&&(da(e),bn.set(0,0,0),ei=11,Ci())});function qA(){let i=Dh(ie),e=Uh(ie);se("magaza-liste").innerHTML=`<div class="kart urun"><b>\u{1F477} \u0130\u015F\xE7i Kul\xFCbesi</b>
    <span class="adet">+1 i\u015F\xE7i \xB7 ${2+i}/6 i\u015F\xE7i</span>
    <span class="fiyat">${e!==null?`<span class="ikon i-kristal"></span>${Dn(e)}`:"Tamam\u0131 al\u0131nd\u0131"}</span>
    <button class="ana" id="isci-al" ${e?"":"disabled"}>${e?"Sat\u0131n al ve yerle\u015Ftir":"En fazla i\u015F\xE7i"}</button></div>
    <div class="ipucu">\u0130\u015F\xE7i say\u0131s\u0131 Ev seviyesiyle artmaz; her yeni i\u015F\xE7i i\xE7in kul\xFCbe al\u0131n\u0131r. Kul\xFCbeler <b>Kristal</b>'le al\u0131n\u0131r. Kristal; a\u011Fa\xE7/kaya temizleyerek ve ba\u015Far\u0131mlarla kazan\u0131l\u0131r (ger\xE7ek para yok).</div>`;let t=document.getElementById("isci-al");t&&(t.onclick=()=>{let n=Uh(ie);if(n!==null){if((ie.kristal??0)<n){Ot(`Yeterli Kristal yok (${Dn(n)} gerekli)`);return}se("magaza").hidden=!0,Hm("isci_kulubesi")}})}var Yx=()=>{Un(),Kr(),qA(),se("magaza").hidden=!1};se("magaza-ac").addEventListener("click",Yx);Vx.parentElement.addEventListener("click",Yx);se("magaza-kapat").addEventListener("click",()=>{se("magaza").hidden=!0});se("sifirla").addEventListener("click",()=>{ie=Lx(),Wl(ie),mm(ie,Date.now()),Ut(),pr(),Un(),qt(),se("ayar").hidden=!0,bn.set(0,0,0),ei=9,Ci(),Ot("Bah\xE7e s\u0131f\u0131rland\u0131")});function qx(){if(ie.test){for(let i of["altin","elektrik","petrol"])ie.kaynak[i]=ms;ie.kristal=ms}}function Zx(){se("test-modu").textContent=ie.test?"Test modunu kapat":"Test modunu a\xE7"}se("test-modu").addEventListener("click",()=>{if(ie.test=!ie.test,ie.test)qx();else{for(let i of["altin","elektrik","petrol"])ie.kaynak[i]=Math.min(ie.kaynak[i],aa(ie,i));ie.kristal=Math.min(ie.kristal??0,5e3)}Ut(),qt(),Zx(),Ot(ie.test?"\u{1F9EA} Test modu a\xE7\u0131k: s\u0131n\u0131rs\u0131z kaynak ve kristal":"Test modu kapand\u0131")});var _d="ada_strateji_yedek";se("tam-hesap").addEventListener("click",()=>{if(!ie.tam)try{localStorage.setItem(_d,JSON.stringify(ie))}catch{}ie=G_(Date.now()),ie.tam=!0,Wl(ie),Ut(),se("ayar").hidden=!0,Wm(),Un(),Ot("\u{1F451} Tam hesap y\xFCkleniyor \u2014 Ev 20, her \u015Fey a\xE7\u0131k\u2026"),Ll(20).catch(()=>0).finally(()=>{pr(),qt(),bn.set(0,0,0),ei=22,Ci()})});se("yedek-don").addEventListener("click",()=>{let i=localStorage.getItem(_d);if(!i)return;let e=um(JSON.parse(i),Date.now());e&&(ie=e,Wl(ie),Ut(),localStorage.removeItem(_d),se("ayar").hidden=!0,Un(),Ll(ie.ev).catch(()=>0).finally(()=>{pr(),qt(),bn.set(0,0,0),ei=9,Ci()}),Ot("\u21A9 \xD6nceki bah\xE7ene d\xF6n\xFCld\xFC"))});se("ayar-kapat").addEventListener("click",()=>{se("ayar").hidden=!0,Wm()});var Jx=i=>"\u2605".repeat(i)+"\u2606".repeat(3-i),ZA=i=>{let e=Math.floor((Date.now()-i)/6e4);return e<60?`${Math.max(1,e)} dk \xF6nce`:e<1440?`${Math.floor(e/60)} sa \xF6nce`:`${Math.floor(e/1440)} g\xFCn \xF6nce`},Xm=i=>["altin","elektrik","petrol"].filter(e=>i[e]>0).map(e=>`<span class="m-${e}">${Dn(i[e])}</span>`).join(" ")||"0",dd="savunma";function $m(){for(let t of document.querySelectorAll("#kayit-sekme button"))t.classList.toggle("aktif",t.dataset.s===dd),t.onclick=()=>{dd=t.dataset.s,$m()};let i=dd==="savunma",e=i?ie.savunmalar??[]:id();se("kayit-liste").innerHTML=e.length?e.map((t,n)=>`<div class="k-satir ${i?t.yildiz?"kayip":"kazanc":t.yildiz?"kazanc":"kayip"}">
      <div><b>${t.ad}</b> \xB7 Ev ${t.ev} <small>${ZA(t.zaman)}</small><br>
      <span class="k-yildiz">${Jx(t.yildiz)}</span> %${t.yuzde} \xB7 ${i?"Kaybedilen":"Kazan\u0131lan"}: ${Xm(t.yagma)} \xB7 \u{1F3C6} ${(i?t.kupaFark:t.kupa)>=0?"+":""}${i?t.kupaFark:t.kupa}
      ${i?`<br><small>Ordusu: ${Object.entries(t.ordu).map(([r,s])=>`${dt[r].ad} \xD7${s}`).join(", ")}</small>`:""}</div>
      <button class="ana" data-i="${n}">\u25B6 \u0130zle</button></div>`).join(""):`<div class="ipucu">${i?"Hen\xFCz k\xF6y\xFCne sald\u0131r\u0131 olmad\u0131. Sen yokken sald\u0131rganlar gelebilir \u2014 kalkan\u0131n varken gelemezler.":"Hen\xFCz sald\u0131r\u0131 yapmad\u0131n. \u2694\uFE0F Sald\u0131r ile ba\u015Fla."}</div>`;for(let t of document.querySelectorAll("#kayit-liste button[data-i]"))t.onclick=()=>{let n=e[+t.dataset.i];i&&(n.izlendi=!0,Ut(),qt()),se("kayitlar").hidden=!0,Rm(n)}}se("kayit-ac").addEventListener("click",()=>{Un(),Kr(),$m(),se("kayitlar").hidden=!1});se("kayit-kapat").addEventListener("click",()=>{se("kayitlar").hidden=!0});function Om(){let i=Hh(ie,Date.now()),e=dm(ie,i.gun);se("gunluk").innerHTML=`<div class="g-gunler">${[1,2,3,4,5,6,7].map(n=>`<i class="${n<i.gun||!i.alinabilir&&n===i.gun?"alindi":n===i.gun?"bugun":""}">${n}</i>`).join("")}</div>
    <div>\u{1F381} <b>G\xFCnl\xFCk \xF6d\xFCl \xB7 G\xFCn ${i.gun}</b><br>${Xm(e)} \xB7 <span class="ikon i-kristal"></span>${e.kristal}</div>
    <button class="ana" id="gunluk-al" ${i.alinabilir?"":"disabled"}>${i.alinabilir?"Al":"Yar\u0131n gel"}</button>`;let t=document.getElementById("gunluk-al");t&&(t.onclick=()=>{let n=B_(ie,Date.now(),r=>aa(ie,r));n&&(Ut(),Ot(`\u{1F381} G\xFCnl\xFCk \xF6d\xFCl al\u0131nd\u0131 \xB7 +${n.kristal} Kristal`),qt(),Om())}),se("basarim-liste").innerHTML=zh.map(n=>{let r=Bh(ie,n.id),s=r>=3,a=n.hedef[Math.min(2,r)],o=n.deger(ie),l=Fh(ie,n);return`<div class="b-satir ${l?"hazir":""}"><div class="b-yildiz">${"\u2605".repeat(r)}${"\u2606".repeat(3-r)}</div>
      <div class="b-orta"><b>${n.ad}</b><br><small>${s?"Tamamland\u0131!":n.aciklama(a)}</small>
      <div class="b-bar"><i style="width:${s?100:Math.min(100,o/a*100)}%"></i></div><small>${s?"":`${Dn(Math.min(o,a))} / ${Dn(a)}`}</small></div>
      ${s?"":`<button class="ana" data-b="${n.id}" ${l?"":"disabled"}><span class="ikon i-kristal"></span>${n.odul[r]}</button>`}</div>`}).join("");for(let n of document.querySelectorAll("#basarim-liste button[data-b]"))n.onclick=()=>{let r=z_(ie,n.dataset.b);r&&(Ut(),Ot(`\u{1F3C5} Ba\u015Far\u0131m \xF6d\xFCl\xFC \xB7 +${r} Kristal`),qt(),Om())}}se("basarim-ac").addEventListener("click",()=>{Un(),Kr(),Om(),se("basarimlar").hidden=!1});se("basarim-kapat").addEventListener("click",()=>{se("basarimlar").hidden=!0});function JA(i){let e={altin:0,elektrik:0,petrol:0},t=0;for(let n of i){for(let r of["altin","elektrik","petrol"])e[r]+=n.yagma[r];t+=n.kupaFark}se("yokken-bilgi").innerHTML=`Sen yokken k\xF6y\xFCne <b>${i.length}</b> sald\u0131r\u0131 oldu.<br>`+i.map(n=>`<div class="k-mini"><b>${n.ad}</b> <span class="k-yildiz">${Jx(n.yildiz)}</span> %${n.yuzde}</div>`).join("")+`<br>Kaybedilen: ${Xm(e)} \xB7 \u{1F3C6} ${t>=0?"+":""}${t}`+((ie.kalkan??0)>Date.now()?`<br>\u{1F6E1}\uFE0F Kalkan\u0131n var: ${Nn(Math.ceil(((ie.kalkan??0)-Date.now())/1e3))}`:""),se("yokken").hidden=!1}se("yokken-izle").addEventListener("click",()=>{se("yokken").hidden=!0,dd="savunma",$m(),se("kayitlar").hidden=!1});se("yokken-kapat").addEventListener("click",()=>{se("yokken").hidden=!0});Fm();qt();var Mo=se("etiketler"),sd=new Map,zm={altin:"altin",elektrik:"elektrik",petrol:"petrol"},tc=new P;function jx(i,e){let t=Zt.get(i);if(!t)return;let n=L_(ie,t.yapi,Date.now());n&&(Et("para"),n.alinan>0&&jA(t,n.kaynak,n.alinan),n.dolu&&Ot(`${ir[n.kaynak]} deposu dolu \u2014 yeni depo kur ya da y\xFCkselt`),Ut(),qt(),Mt===i&&fa(i))}function Km(i,e=.3){return tc.copy(i.grup.position),tc.y=i.ust+e,tc.project(Qn),{x:(tc.x*.5+.5)*an(),y:(-tc.y*.5+.5)*jt()}}function jA(i,e,t){let n=Km(i),r=Eo(hd[e].parentElement),s=document.createElement("div");s.className=`artis m-${zm[e]}`,s.textContent=`+${Dn(t)}`,s.style.left=n.x+"px",s.style.top=n.y+"px",Mo.appendChild(s),setTimeout(()=>s.remove(),1200);for(let a=0;a<6;a++){let o=document.createElement("div");o.className=`ucan i-${zm[e]}`,o.style.left=n.x+(Math.random()-.5)*30+"px",o.style.top=n.y+(Math.random()-.5)*20+"px",Mo.appendChild(o),requestAnimationFrame(()=>requestAnimationFrame(()=>{o.style.transitionDelay=a*60+"ms",o.style.transform=`translate(${r.left+12-parseFloat(o.style.left)}px, ${r.top+12-parseFloat(o.style.top)}px) scale(.6)`,o.style.opacity="0.2"})),setTimeout(()=>o.remove(),1100)}}function QA(i,e){let t=Km(i),n=Eo(se("kristal").parentElement),r=document.createElement("div");r.className="artis m-kristal",r.textContent=`+${e}`,r.style.left=t.x+"px",r.style.top=t.y+"px",Mo.appendChild(r),setTimeout(()=>r.remove(),1200);for(let s=0;s<Math.min(6,e+1);s++){let a=document.createElement("div");a.className="ucan i-kristal",a.style.left=t.x+(Math.random()-.5)*30+"px",a.style.top=t.y+(Math.random()-.5)*20+"px",Mo.appendChild(a),requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.transitionDelay=s*70+"ms",a.style.transform=`translate(${n.left+12-parseFloat(a.style.left)}px, ${n.top+12-parseFloat(a.style.top)}px) scale(.6)`,a.style.opacity="0.2"})),setTimeout(()=>a.remove(),1100)}}Mo.addEventListener("pointerdown",i=>{let e=i.target.closest(".kabarcik");e&&(i.stopPropagation(),jx(+e.dataset.uid))});function ew(i){let e=new Set;for(let t of Zt.values()){let n=t.yapi,r="",s="",a=n.insa??n.temiz;if(a){let c=Math.max(0,Math.ceil((a.bitis-i)/1e3)),u=1-c/Math.max(1,a.sure);s="sayac",r=`<span>${Nn(c)||"\u2026"}</span><i style="width:${Math.min(100,u*100)}%"></i>`}else{let c=po(n,i);c&&c.miktar>=Math.max(10,c.saatlik/60)&&(s=`kabarcik i-${zm[c.kaynak]}${c.miktar>=c.tampon?" tam":""}`,r="")}if(!s)continue;e.add(n.uid);let o=sd.get(n.uid);o||(o=document.createElement("div"),Mo.appendChild(o),sd.set(n.uid,o)),o.className="etiket "+s,o.dataset.uid=String(n.uid),o.innerHTML!==r&&(o.innerHTML=r);let l=Km(t);o.style.transform=`translate(${l.x}px, ${l.y}px) translate(-50%, -100%)`}for(let[t,n]of sd)e.has(t)||(n.remove(),sd.delete(t))}var Rx=0,kx=Date.now();Hl(ie,Date.now()).length&&(Ut(),pr());var Cx=performance.now();$r.setAnimationLoop(()=>{let i=performance.now()/1e3,e=Date.now(),t=Math.min(.5,(performance.now()-Cx)/1e3);if(Cx=performance.now(),e-Rx>250){Rx=e;let n=Hl(ie,e);if(n.length){if(Ut(),n.some(l=>l.id==="ev"))pr();else for(let l of n)da(l),l.id==="duvar"&&ad(l.x,l.z);n.length&&Et("yildiz");for(let l of n)Ot(`\u2705 ${Wt(l.id).ad} seviye ${l.sv} tamamland\u0131`);qt(),Mt!==null&&fa(Mt)}ie.test&&((ie.kristal??0)<ms||ie.kaynak.altin<ms||ie.kaynak.elektrik<ms||ie.kaynak.petrol<ms)&&(qx(),qt());let r=U_(ie,e);r.length&&Gl(ie,"engel",r.length);for(let{yapi:l,kristal:c}of r){let u=Zt.get(l.uid);u&&(c>0&&QA(u,c),vs.remove(u.grup),Zt.delete(l.uid)),Mt===l.uid&&Un(),Ot(c>0?`${Wt(l.id).ad} temizlendi \xB7 +${c} Kristal`:`${Wt(l.id).ad} temizlendi`)}r.length&&(Ut(),qt()),I_(ie,e)&&(Ut(),pr());let s=document.getElementById("secim-kalan");if(s&&Mt!==null){let l=Zt.get(Mt)?.yapi,c=l?.insa??l?.temiz;c&&(s.textContent=Nn(Math.ceil((c.bitis-e)/1e3)))}if(Mt!==null&&!se("hizlandir").hidden){let l=Zt.get(Mt)?.yapi;l?.insa&&(se("hizlandir").innerHTML=`Bitir <span class="ikon i-kristal"></span>${rr(Math.ceil((l.insa.bitis-e)/1e3))}`)}let a=rx(ie,e);a&&(Gl(ie,"arge"),Ut(),Ot(`\u{1F52C} ${dt[a].ad} seviye ${ie.askerSv[a]} oldu!`));let o=ex(ie,e);o&&(Gl(ie,"egitim",o),Ut(),ua()||Ot(`\u{1FA96} ${o} asker haz\u0131r`)),Ex()&&ec(),e-kx>5e3&&(kx=e,Ut())}if(!A_()){if(Tx++,$r.shadowMap.needsUpdate=ua()||nc||Tx%8===0,nc=!1,K_(!ua()),ua()){xx(i,t),qh(),$r.render(fn,Qn);return}Y_(ie.ordu,ie.yapilar.filter(n=>n.id==="ordu_kampi"&&n.sv>0&&(!et||et.uid!==n.uid)).map(n=>({x:n.x,z:n.z})),t,i);for(let n of Zt.values()){for(let s of n.iskeleAnim)s(i);if(n.yapi.insa)continue;let r=po(n.yapi,e);if(!(r&&r.miktar>=r.tampon))for(let s of n.anim)s(i)}if(s_(i),et&&et.uid===null)for(let n of et.anim)n(i);dr.visible&&(Bm.opacity=.4+Math.sin(i*5)*.15),ew(e),qh(),$r.render(fn,Qn)}});Pm.length&&setTimeout(()=>JA(Pm),1200);Px&&setTimeout(()=>Ot("Yeni s\xFCr\xFCm: deneme bah\xE7esi s\u0131f\u0131rland\u0131 \u2014 Ev art\u0131k yaln\u0131z kaynakla y\xFCkselir"),1500);t_("./",i=>{let e=document.getElementById("yukleniyor");e&&(e.textContent=`Ada y\xFCkleniyor\u2026 %${Math.round(i*100)}`)},[ie.ev]).catch(()=>0).finally(()=>{pr(),q_(),document.getElementById("yukleniyor")?.remove(),ie.ev<20&&Ll(ie.ev+1)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
