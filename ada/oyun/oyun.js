var rv=Object.defineProperty;var sv=(i,e,t)=>e in i?rv(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var ri=(i,e,t)=>sv(i,typeof e!="symbol"?e+"":e,t);var tr=!1,av=matchMedia("(pointer: coarse)").matches,gi=()=>tr?innerHeight:innerWidth,si=()=>tr?innerWidth:innerHeight;function gn(i){return tr?{x:i.clientY,y:innerWidth-i.clientX}:{x:i.clientX,y:i.clientY}}function Uo(i){let e=i.getBoundingClientRect();return tr?{left:e.top,top:innerWidth-e.right,width:e.height,height:e.width}:{left:e.left,top:e.top,width:e.width,height:e.height}}function Mc(){let i=tr;tr=av&&innerHeight>innerWidth,document.body.classList.toggle("donuk",tr),document.body.style.width=tr?innerHeight+"px":"",document.body.style.height=tr?innerWidth+"px":"";let e=document.documentElement.style;return e.setProperty("--eh",si()/100+"px"),e.setProperty("--ew",gi()/100+"px"),document.body.classList.toggle("alcak",si()<=430),i!==tr}Mc();addEventListener("pointerdown",function i(){removeEventListener("pointerdown",i,!0);let e=document.documentElement;!matchMedia("(pointer: coarse)").matches||!e.requestFullscreen||document.fullscreenElement||e.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape").catch(()=>0)).catch(()=>0)},!0);var Z0=0,gf=1,J0=2;var na=1,j0=2,co=3,cr=0,Pn=1,Rn=2,ia=0,uo=1,bl=2,yf=3,xf=4,Q0=5;var ra=100,eg=101,tg=102,ng=103,ig=104,rg=200,sg=201,ag=202,og=203,_f=204,vf=205,lg=206,cg=207,ug=208,hg=209,dg=210,fg=211,pg=212,mg=213,gg=214,Qc=0,eu=1,tu=2,Ya=3,nu=4,iu=5,ru=6,su=7,Ml=0,yg=1,xg=2,ur=0,bf=1,Mf=2,Ef=3,Sf=4,Tf=5,wf=6,Af=7,af="attached",_g="detached",Rf=300,sa=301,ho=302,Tu=303,wu=304,ds=1e3,Ii=1001,qa=1002,Vt=1003,Au=1004;var aa=1005;var xn=1006,fo=1007;var Ni=1008;var li=1009,kf=1010,Cf=1011,po=1012,Ru=1013,qi=1014,Ei=1015,Zi=1016,ku=1017,Cu=1018,oa=1020,If=35902,Lf=35899,Pf=1021,Nf=1022,Hn=1023,Nr=1026,Yr=1027,Iu=1028,Lu=1029,ys=1030,Pu=1031;var Nu=1033,El=33776,Sl=33777,Tl=33778,wl=33779,Du=35840,zu=35841,Uu=35842,Ou=35843,Bu=36196,Fu=37492,Hu=37496,Gu=37488,Vu=37489,Al=37490,Wu=37491,Xu=37808,$u=37809,Ku=37810,Yu=37811,qu=37812,Zu=37813,Ju=37814,ju=37815,Qu=37816,eh=37817,th=37818,nh=37819,ih=37820,rh=37821,sh=36492,ah=36494,oh=36495,lh=36283,ch=36284,Rl=36285,uh=36286,hh=2200,vg=2201,bg=2202,Gs=2300,Vs=2301,Jc=2302,of=2303,Bs=2400,Fs=2401,jo=2402,dh=2500,Mg=2501,Df=0,kl=1,mo=2,Eg=3200;var la=0,Sg=1,qr="",Ft="srgb",Ln="srgb-linear",Qo="linear",Dt="srgb";var jc=7680;var Tg=519,wg=512,Ag=513,Rg=514,zf=515,kg=516,Cg=517,Uf=518,Of=519,Bf=35044;var Ff="300 es",Li=2e3,Za=2001;function ov(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function lv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ig(){let i=Ja("canvas");return i.style.display="block",i}var a0={},ja=null;function el(...i){let e="THREE."+i.shift();ja?ja("log",e,...i):console.log(e,...i)}function Lg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Lg(i);let e="THREE."+i.shift();if(ja)ja("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=Lg(i);let e="THREE."+i.shift();if(ja)ja("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hs(...i){let e=i.join(" ");e in a0||(a0[e]=!0,Fe(...i))}function Pg(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ng={[Qc]:Qc,[tu]:ru,[nu]:nu,[Ya]:iu,[eu]:eu,[ru]:tu,[su]:su,[iu]:Ya},Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],o0=1234567,Zo=Math.PI/180,Ws=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Hf(i,e){return(i%e+e)%e}function cv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function uv(i,e,t){return i!==e?(t-i)/(e-i):0}function Jo(i,e,t){return(1-t)*i+t*e}function hv(i,e,t,n){return Jo(i,e,1-Math.exp(-t*n))}function dv(i,e=1){return e-Math.abs(Hf(i,e*2)-e)}function fv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gv(i,e){return i+Math.random()*(e-i)}function yv(i){return i*(.5-Math.random())}function xv(i){i!==void 0&&(o0=i);let e=o0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _v(i){return i*Zo}function vv(i){return i*Ws}function bv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Mv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ev(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),p=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*u,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vf(i,e){if(e.constructor===Float32Array)return i;let t=fh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wf(i,e){if(e.constructor===Float32Array)return i;let t=fh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var go={DEG2RAD:Zo,RAD2DEG:Ws,generateUUID:hr,clamp:pt,euclideanModulo:Hf,mapLinear:cv,inverseLerp:uv,lerp:Jo,damp:hv,pingpong:dv,smoothstep:fv,smootherstep:pv,randInt:mv,randFloat:gv,randFloatSpread:yv,seededRandom:xv,degToRad:_v,radToDeg:vv,isPowerOfTwo:bv,ceilPowerOfTwo:Mv,floorPowerOfTwo:Gf,setQuaternionFromProperEuler:Ev,normalize:Wf,denormalize:Vf},qf=class qf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qf.prototype.isVector2=!0;var Oe=qf,fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[a+0],f=s[a+1],p=s[a+2],x=s[a+3];if(h!==x||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),E=Math.sin(_);g=Math.sin(g*_)/E,o=Math.sin(o*_)/E,l=l*g+d*o,c=c*g+f*o,u=u*g+p*o,h=h*g+x*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+p*o,h=h*g+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-o*f,e[t+2]=c*p+u*f+o*d-l*h,e[t+3]=u*p-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),d=l(n/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zf=class Zf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(l0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(l0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nd.copy(this).projectOnVector(e),this.sub(Nd)}reflect(e){return this.sub(Nd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zf.prototype.isVector3=!0;var L=Zf,Nd=new L,l0=new fn,Jf=class Jf{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=r[0],m=r[3],g=r[6],_=r[1],E=r[4],M=r[7],S=r[2],A=r[5],y=r[8];return s[0]=a*x+o*_+l*S,s[3]=a*m+o*E+l*A,s[6]=a*g+o*M+l*y,s[1]=c*x+u*_+h*S,s[4]=c*m+u*E+h*A,s[7]=c*g+u*M+h*y,s[2]=d*x+f*_+p*S,s[5]=d*m+f*E+p*A,s[8]=d*g+f*M+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,f=c*s-a*l,p=t*h+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(o*n-r*a)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dd.makeScale(e,t)),this}rotate(e){return Hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dd.makeRotation(-e)),this}translate(e,t){return Hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jf.prototype.isMatrix3=!0;var je=Jf,Dd=new je,c0=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),u0=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sv(){let i={enabled:!0,workingColorSpace:Ln,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Dt&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(r.r=Ka(r.r),r.g=Ka(r.g),r.b=Ka(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qr?Qo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ln]:{primaries:e,whitePoint:n,transfer:Qo,toXYZ:c0,fromXYZ:u0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:c0,fromXYZ:u0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var st=Sv();function Pr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ka(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ka,au=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ka===void 0&&(ka=Ja("canvas")),ka.width=e.width,ka.height=e.height;let r=ka.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ka}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ja("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Pr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pr(t[n]/255)*255):t[n]=Pr(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tv=0,Qa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(zd(r[a].image)):s.push(zd(r[a]))}else s=zd(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function zd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?au.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var wv=0,Ud=new L,_n=class i extends Yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ii,r=Ii,s=xn,a=Ni,o=Hn,l=li,c=i.DEFAULT_ANISOTROPY,u=qr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=hr(),this.name="",this.source=new Qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ud).x}get height(){return this.source.getSize(Ud).y}get depth(){return this.source.getSize(Ud).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ds:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ds:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Rf;_n.DEFAULT_ANISOTROPY=1;var jf=class jf{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(f+1)/2,S=(g+1)/2,A=(u+d)/4,y=(h+x)/4,v=(p+m)/4;return E>M&&E>S?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=A/n,s=y/n):M>S?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=A/r,s=v/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=y/s,r=v/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jf.prototype.isVector4=!0;var Ot=jf,ou=class extends Yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new _n({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Qa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends ou{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tl=class extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lu=class extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Su=class Su{constructor(e,t,n,r,s,a,o,l,c,u,h,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,d,f,p,x,m)}set(e,t,n,r,s,a,o,l,c,u,h,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Su().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ca.setFromMatrixColumn(e,0).length(),s=1/Ca.setFromMatrixColumn(e,1).length(),a=1/Ca.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Av,e,Rv)}lookAt(e,t,n){let r=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),as.crossVectors(n,yi),as.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),as.crossVectors(n,yi)),as.normalize(),Ec.crossVectors(yi,as),r[0]=as.x,r[4]=Ec.x,r[8]=yi.x,r[1]=as.y,r[5]=Ec.y,r[9]=yi.y,r[2]=as.z,r[6]=Ec.z,r[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],E=n[7],M=n[11],S=n[15],A=r[0],y=r[4],v=r[8],C=r[12],R=r[1],D=r[5],B=r[9],Z=r[13],P=r[2],j=r[6],te=r[10],K=r[14],ce=r[3],Q=r[7],I=r[11],F=r[15];return s[0]=a*A+o*R+l*P+c*ce,s[4]=a*y+o*D+l*j+c*Q,s[8]=a*v+o*B+l*te+c*I,s[12]=a*C+o*Z+l*K+c*F,s[1]=u*A+h*R+d*P+f*ce,s[5]=u*y+h*D+d*j+f*Q,s[9]=u*v+h*B+d*te+f*I,s[13]=u*C+h*Z+d*K+f*F,s[2]=p*A+x*R+m*P+g*ce,s[6]=p*y+x*D+m*j+g*Q,s[10]=p*v+x*B+m*te+g*I,s[14]=p*C+x*Z+m*K+g*F,s[3]=_*A+E*R+M*P+S*ce,s[7]=_*y+E*D+M*j+S*Q,s[11]=_*v+E*B+M*te+S*I,s[15]=_*C+E*Z+M*K+S*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=l*f-c*d,E=o*f-c*h,M=o*d-l*h,S=a*f-c*u,A=a*d-l*u,y=a*h-o*u;return t*(x*_-m*E+g*M)-n*(p*_-m*S+g*A)+r*(p*E-x*S+g*y)-s*(p*M-x*A+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=t*o-n*a,E=t*l-r*a,M=t*c-s*a,S=n*l-r*o,A=n*c-s*o,y=r*c-s*l,v=u*x-h*p,C=u*m-d*p,R=u*g-f*p,D=h*m-d*x,B=h*g-f*x,Z=d*g-f*m,P=_*Z-E*B+M*D+S*R-A*C+y*v;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/P;return e[0]=(o*Z-l*B+c*D)*j,e[1]=(r*B-n*Z-s*D)*j,e[2]=(x*y-m*A+g*S)*j,e[3]=(d*A-h*y-f*S)*j,e[4]=(l*R-a*Z-c*C)*j,e[5]=(t*Z-r*R+s*C)*j,e[6]=(m*M-p*y-g*E)*j,e[7]=(u*y-d*M+f*E)*j,e[8]=(a*B-o*R+c*v)*j,e[9]=(n*R-t*B-s*v)*j,e[10]=(p*A-x*M+g*_)*j,e[11]=(h*M-u*A-f*_)*j,e[12]=(o*C-a*D-l*v)*j,e[13]=(t*D-n*C+r*v)*j,e[14]=(x*E-p*S-m*_)*j,e[15]=(u*S-h*E+d*_)*j,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,f=s*u,p=s*h,x=a*u,m=a*h,g=o*h,_=l*c,E=l*u,M=l*h,S=n.x,A=n.y,y=n.z;return r[0]=(1-(x+g))*S,r[1]=(f+M)*S,r[2]=(p-E)*S,r[3]=0,r[4]=(f-M)*A,r[5]=(1-(d+g))*A,r[6]=(m+_)*A,r[7]=0,r[8]=(p+E)*y,r[9]=(m-_)*y,r[10]=(1-(d+x))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Ca.set(r[0],r[1],r[2]).length(),o=Ca.set(r[4],r[5],r[6]).length(),l=Ca.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Xi.copy(this);let c=1/a,u=1/o,h=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=h,Xi.elements[9]*=h,Xi.elements[10]*=h,t.setFromRotationMatrix(Xi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Li,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===Li)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Za)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Li,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===Li)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===Za)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Su.prototype.isMatrix4=!0;var Ke=Su,Ca=new L,Xi=new Ke,Av=new L(0,0,0),Rv=new L(1,1,1),as=new L,Ec=new L,yi=new L,h0=new Ke,d0=new fn,Jn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return h0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(h0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return d0.setFromEuler(this),this.setFromQuaternion(d0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kv=0,f0=new L,Ia=new fn,wr=new Ke,Sc=new L,Oo=new L,Cv=new L,Iv=new fn,p0=new L(1,0,0),m0=new L(0,1,0),g0=new L(0,0,1),y0={type:"added"},Lv={type:"removed"},La={type:"childadded",child:null},Od={type:"childremoved",child:null},qt=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Jn,n=new fn,r=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ke},normalMatrix:{value:new je}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ia.setFromAxisAngle(e,t),this.quaternion.multiply(Ia),this}rotateOnWorldAxis(e,t){return Ia.setFromAxisAngle(e,t),this.quaternion.premultiply(Ia),this}rotateX(e){return this.rotateOnAxis(p0,e)}rotateY(e){return this.rotateOnAxis(m0,e)}rotateZ(e){return this.rotateOnAxis(g0,e)}translateOnAxis(e,t){return f0.copy(e).applyQuaternion(this.quaternion),this.position.add(f0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(p0,e)}translateY(e){return this.translateOnAxis(m0,e)}translateZ(e){return this.translateOnAxis(g0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sc.copy(e):Sc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Oo,Sc,this.up):wr.lookAt(Sc,Oo,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Ia.setFromRotationMatrix(wr),this.quaternion.premultiply(Ia.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(y0),La.child=e,this.dispatchEvent(La),La.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lv),Od.child=e,this.dispatchEvent(Od),Od.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(y0),La.child=e,this.dispatchEvent(La),La.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,e,Cv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,Iv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qt.DEFAULT_UP=new L(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Le=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pv={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pv)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Tc={h:0,s:0,l:0};function Bd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=st.workingColorSpace){if(e=Hf(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Bd(a,s,e+1/3),this.g=Bd(a,s,e),this.b=Bd(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Ft){function n(s){s!==void 0&&parseFloat(s)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Dg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}copyLinearToSRGB(e){return this.r=Ka(e.r),this.g=Ka(e.g),this.b=Ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return st.workingToColorSpace(Bn.copy(this),e),Math.round(pt(Bn.r*255,0,255))*65536+Math.round(pt(Bn.g*255,0,255))*256+Math.round(pt(Bn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Bn.copy(this),t);let n=Bn.r,r=Bn.g,s=Bn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Ft){st.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,n=Bn.g,r=Bn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(Tc);let n=Jo(os.h,Tc.h,t),r=Jo(os.s,Tc.s,t),s=Jo(os.l,Tc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new be;be.NAMES=Dg;var Xs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$s=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$i=new L,Ar=new L,Fd=new L,Rr=new L,Pa=new L,Na=new L,x0=new L,Hd=new L,Gd=new L,Vd=new L,Wd=new Ot,Xd=new Ot,$d=new Ot,Lr=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),$i.subVectors(e,t),r.cross($i);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){$i.subVectors(r,t),Ar.subVectors(n,t),Fd.subVectors(e,t);let a=$i.dot($i),o=$i.dot(Ar),l=$i.dot(Fd),c=Ar.dot(Ar),u=Ar.dot(Fd),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Rr)===null?!1:Rr.x>=0&&Rr.y>=0&&Rr.x+Rr.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Rr.x),l.addScaledVector(a,Rr.y),l.addScaledVector(o,Rr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Wd.setScalar(0),Xd.setScalar(0),$d.setScalar(0),Wd.fromBufferAttribute(e,t),Xd.fromBufferAttribute(e,n),$d.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Wd,s.x),a.addScaledVector(Xd,s.y),a.addScaledVector($d,s.z),a}static isFrontFacing(e,t,n,r){return $i.subVectors(n,t),Ar.subVectors(e,t),$i.cross(Ar).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),Ar.subVectors(this.a,this.b),$i.cross(Ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Pa.subVectors(r,n),Na.subVectors(s,n),Hd.subVectors(e,n);let l=Pa.dot(Hd),c=Na.dot(Hd);if(l<=0&&c<=0)return t.copy(n);Gd.subVectors(e,r);let u=Pa.dot(Gd),h=Na.dot(Gd);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Pa,a);Vd.subVectors(e,s);let f=Pa.dot(Vd),p=Na.dot(Vd);if(p>=0&&f<=p)return t.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Na,o);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return x0.subVectors(s,r),o=(h-u)/(h-u+(f-p)),t.copy(r).addScaledVector(x0,o);let g=1/(m+x+d);return a=x*g,o=d*g,t.copy(n).addScaledVector(Pa,a).addScaledVector(Na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},en=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ki):Ki.fromBufferAttribute(s,a),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wc.copy(n.boundingBox)),wc.applyMatrix4(e.matrixWorld),this.union(wc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),Ac.subVectors(this.max,Bo),Da.subVectors(e.a,Bo),za.subVectors(e.b,Bo),Ua.subVectors(e.c,Bo),ls.subVectors(za,Da),cs.subVectors(Ua,za),Ds.subVectors(Da,Ua);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ds.z,Ds.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ds.z,0,-Ds.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ds.y,Ds.x,0];return!Kd(t,Da,za,Ua,Ac)||(t=[1,0,0,0,1,0,0,0,1],!Kd(t,Da,za,Ua,Ac))?!1:(Rc.crossVectors(ls,cs),t=[Rc.x,Rc.y,Rc.z],Kd(t,Da,za,Ua,Ac))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},kr=[new L,new L,new L,new L,new L,new L,new L,new L],Ki=new L,wc=new en,Da=new L,za=new L,Ua=new L,ls=new L,cs=new L,Ds=new L,Bo=new L,Ac=new L,Rc=new L,zs=new L;function Kd(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){zs.fromArray(i,s);let o=r.x*Math.abs(zs.x)+r.y*Math.abs(zs.y)+r.z*Math.abs(zs.z),l=e.dot(zs),c=t.dot(zs),u=n.dot(zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var dn=new L,kc=new Oe,Nv=0,Gt=class extends Yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=e!==void 0?fh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kc.fromBufferAttribute(this,t),kc.applyMatrix3(e),this.setXY(t,kc.x,kc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wf(e,this.array)}};var nl=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var il=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dv=new en,Fo=new L,Yd=new L,ai=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dv.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fo.subVectors(e,this.center);let t=Fo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Fo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fo.copy(e.center).add(Yd)),this.expandByPoint(Fo.copy(e.center).sub(Yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zv=0,Ci=new Ke,qd=new qt,Oa=new L,xi=new en,Ho=new en,wn=new L,Lt=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ov(e)?il:nl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ci.makeRotationFromQuaternion(e),this.applyMatrix4(Ci),this}rotateX(e){return Ci.makeRotationX(e),this.applyMatrix4(Ci),this}rotateY(e){return Ci.makeRotationY(e),this.applyMatrix4(Ci),this}rotateZ(e){return Ci.makeRotationZ(e),this.applyMatrix4(Ci),this}translate(e,t,n){return Ci.makeTranslation(e,t,n),this.applyMatrix4(Ci),this}scale(e,t,n){return Ci.makeScale(e,t,n),this.applyMatrix4(Ci),this}lookAt(e){return qd.lookAt(e),qd.updateMatrix(),this.applyMatrix4(qd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oa).negate(),this.translate(Oa.x,Oa.y,Oa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];xi.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ho.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(xi.min,Ho.min),xi.expandByPoint(wn),wn.addVectors(xi.max,Ho.max),xi.expandByPoint(wn)):(xi.expandByPoint(Ho.min),xi.expandByPoint(Ho.max))}xi.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)wn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(wn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)wn.fromBufferAttribute(o,c),l&&(Oa.fromBufferAttribute(e,c),wn.add(Oa)),r=Math.max(r,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;let u=new L,h=new L,d=new L,f=new Oe,p=new Oe,x=new Oe,m=new L,g=new L;function _(C,R,D){c[C]=c[R]=c[D]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,R),x.fromBufferAttribute(s,D),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(B),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(B),o[C].add(m),o[R].add(m),o[D].add(m),l[C].add(g),l[R].add(g),l[D].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,R=E.length;C<R;++C){let D=E[C],B=D.start,Z=D.count;for(let P=B,j=B+Z;P<j;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new L,S=new L,A=new L,y=new L;function v(C){A.fromBufferAttribute(r,C),y.copy(A);let R=o[C];M.copy(R),M.sub(A.multiplyScalar(A.dot(R))).normalize(),S.crossVectors(y,R);let B=S.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,B)}for(let C=0,R=n.count;C<R;++C)c[C]&&v(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new L,s=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new Gt(d,u,h)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bf,this.updateRanges=[],this.version=0,this.uuid=hr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qn=new L,rr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?fh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){el("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){el("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wf(e,this.data.array)}},Zd=new L,Uv=new L,Ov=new je,Zn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Zd.subVectors(n,t).cross(Uv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Zd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ov.getNormalMatrix(e),r=this.coplanarPoint(Zd).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bv=0,An=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=uo,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_f,this.blendDst=vf,this.blendEquation=ra,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jc,this.stencilZFail=jc,this.stencilZPass=jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ks=class extends An{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ba,Go=new L,Fa=new L,Ha=new L,Ga=new Oe,Vo=new Oe,zg=new Ke,Cc=new L,Wo=new L,Ic=new L,v0=new Oe,Jd=new Oe,b0=new Oe,no=class extends qt{constructor(e=new Ks){if(super(),this.isSprite=!0,this.type="Sprite",Ba===void 0){Ba=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dr(t,5);Ba.setIndex([0,1,2,0,2,3]),Ba.setAttribute("position",new rr(n,3,0,!1)),Ba.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=Ba,this.material=e,this.center=new Oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fa.setFromMatrixScale(this.matrixWorld),zg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ha.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fa.multiplyScalar(-Ha.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let a=this.center;Lc(Cc.set(-.5,-.5,0),Ha,a,Fa,r,s),Lc(Wo.set(.5,-.5,0),Ha,a,Fa,r,s),Lc(Ic.set(.5,.5,0),Ha,a,Fa,r,s),v0.set(0,0),Jd.set(1,0),b0.set(1,1);let o=e.ray.intersectTriangle(Cc,Wo,Ic,!1,Go);if(o===null&&(Lc(Wo.set(-.5,.5,0),Ha,a,Fa,r,s),Jd.set(0,1),o=e.ray.intersectTriangle(Cc,Ic,Wo,!1,Go),o===null))return;let l=e.ray.origin.distanceTo(Go);l<e.near||l>e.far||t.push({distance:l,point:Go.clone(),uv:Lr.getInterpolation(Go,Cc,Wo,Ic,v0,Jd,b0,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Lc(i,e,t,n,r,s){Ga.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Vo.x=s*Ga.x-r*Ga.y,Vo.y=r*Ga.x+s*Ga.y):Vo.copy(Ga),i.copy(e),i.x+=Vo.x,i.y+=Vo.y,i.applyMatrix4(zg)}var Cr=new L,jd=new L,Pc=new L,Nc=new L,fs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cr.copy(this.origin).addScaledVector(this.direction,t),Cr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){jd.copy(e).add(t).multiplyScalar(.5),Pc.copy(t).sub(e).normalize(),Nc.copy(this.origin).sub(jd);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Pc),o=Nc.dot(this.direction),l=-Nc.dot(Pc),c=Nc.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=s*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(jd).addScaledVector(Pc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Cr.subVectors(e.center,this.origin);let n=Cr.dot(this.direction),r=Cr.dot(Cr)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Cr)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,_=n.y-a.y,E=n.z-a.z,M=Math.abs(l),S=Math.abs(c),A=Math.abs(u),y,v,C,R,D,B,Z,P,j,te,K,ce;if(M>=S&&M>=A?(C=l,B=h,j=p,ce=g,l>=0?(y=c,v=u,R=d,D=f,Z=x,P=m,te=_,K=E):(y=u,v=c,R=f,D=d,Z=m,P=x,te=E,K=_)):S>=A?(C=c,B=d,j=x,ce=_,c>=0?(y=u,v=l,R=f,D=h,Z=m,P=p,te=E,K=g):(y=l,v=u,R=h,D=f,Z=p,P=m,te=g,K=E)):(C=u,B=f,j=m,ce=E,u>=0?(y=l,v=c,R=h,D=d,Z=p,P=x,te=g,K=_):(y=c,v=l,R=d,D=h,Z=x,P=p,te=_,K=g)),C===0)return null;let Q=y/C,I=v/C,F=1/C,ne=R-Q*B,oe=D-I*B,W=Z-Q*j,re=P-I*j,_e=te-Q*ce,ge=K-I*ce,pe=_e*re-ge*W,Se=ne*ge-oe*_e,mt=W*oe-re*ne;if(r){if(pe<0||Se<0||mt<0)return null}else if((pe<0||Se<0||mt<0)&&(pe>0||Se>0||mt>0))return null;let Ve=pe+Se+mt;if(Ve===0)return null;let lt=F*(pe*B+Se*j+mt*ce);return(Ve>0?lt<0:lt>0)?null:this.at(lt/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},M0=new Ke,Us=new fs,Dc=new ai,E0=new L,zc=new L,Uc=new L,Oc=new L,Qd=new L,Bc=new L,S0=new L,Fc=new L,ye=class extends qt{constructor(e=new Lt,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Bc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(Qd.fromBufferAttribute(h,e),a?Bc.addScaledVector(Qd,u):Bc.addScaledVector(Qd.sub(t),u))}t.add(Bc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(s),Us.copy(e.ray).recast(e.near),!(Dc.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Dc,E0)===null||Us.origin.distanceToSquared(E0)>(e.far-e.near)**2))&&(M0.copy(s).invert(),Us.copy(e.ray).applyMatrix4(M0),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,S=E;M<S;M+=3){let A=o.getX(M),y=o.getX(M+1),v=o.getX(M+2);r=Hc(this,g,e,n,c,u,h,A,y,v),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);r=Hc(this,a,e,n,c,u,h,_,E,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,S=E;M<S;M+=3){let A=M,y=M+1,v=M+2;r=Hc(this,g,e,n,c,u,h,A,y,v),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,E=m+1,M=m+2;r=Hc(this,a,e,n,c,u,h,_,E,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Fv(i,e,t,n,r,s,a,o){let l;if(e.side===Pn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===cr,o),l===null)return null;Fc.copy(o),Fc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fc);return c<t.near||c>t.far?null:{distance:c,point:Fc.clone(),object:i}}function Hc(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,zc),i.getVertexPosition(l,Uc),i.getVertexPosition(c,Oc);let u=Fv(i,e,t,n,zc,Uc,Oc,S0);if(u){let h=new L;Lr.getBarycoord(S0,zc,Uc,Oc,h),r&&(u.uv=Lr.getInterpolatedAttribute(r,o,l,c,h,new Oe)),s&&(u.uv1=Lr.getInterpolatedAttribute(s,o,l,c,h,new Oe)),a&&(u.normal=Lr.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Lr.getNormal(zc,Uc,Oc,d.normal),u.face=d,u.barycoord=h}return u}var Xo=new Ot,T0=new Ot,w0=new Ot,Hv=new Ot,A0=new Ke,Gc=new L,ef=new ai,R0=new Ke,tf=new fs,rl=class extends ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=af,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new en),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gc),this.boundingBox.expandByPoint(Gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gc),this.boundingSphere.expandByPoint(Gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ef.copy(this.boundingSphere),ef.applyMatrix4(r),e.ray.intersectsSphere(ef)!==!1&&(R0.copy(r).invert(),tf.copy(e.ray).applyMatrix4(R0),!(this.boundingBox!==null&&tf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,tf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ot,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===af?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_g?this.bindMatrixInverse.copy(this.bindMatrix).invert():Fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;T0.fromBufferAttribute(r.attributes.skinIndex,e),w0.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Xo.copy(t),t.set(0,0,0,0)):(Xo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=w0.getComponent(s);if(a!==0){let o=T0.getComponent(s);A0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Hv.copy(Xo).applyMatrix4(A0),a)}}return t.isVector4&&(t.w=Xo.w),t.applyMatrix4(this.bindMatrixInverse)}},io=class extends qt{constructor(){super(),this.isBone=!0,this.type="Bone"}},sr=class extends _n{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Vt,u=Vt,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},k0=new Ke,Gv=new Ke,sl=class i{constructor(e=[],t=[]){this.uuid=hr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Gv;k0.multiplyMatrices(o,t[s]),k0.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new sr(t,e,e,Hn,Ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(Fe("Skeleton: No bone found with UUID:",s),a=new io),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},zr=class extends Gt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Va=new Ke,C0=new Ke,Vc=[],I0=new en,Vv=new Ke,$o=new ye,Ko=new ai,jn=class extends ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Vv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new en),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Va),I0.copy(e.boundingBox).applyMatrix4(Va),this.boundingBox.union(I0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Va),Ko.copy(e.boundingSphere).applyMatrix4(Va),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),e.ray.intersectsSphere(Ko)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Va),C0.multiplyMatrices(n,Va),$o.matrixWorld=C0,$o.raycast(e,Vc);for(let a=0,o=Vc.length;a<o;a++){let l=Vc[a];l.instanceId=s,l.object=this,t.push(l)}Vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(r*this.count),r,this.count,Iu,Ei));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Os=new ai,Wv=new Oe(.5,.5),Wc=new L,ps=class{constructor(e=new Zn,t=new Zn,n=new Zn,r=new Zn,s=new Zn,a=new Zn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Li,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],p=s[8],x=s[9],m=s[10],g=s[11],_=s[12],E=s[13],M=s[14],S=s[15];if(r[0].setComponents(c-a,f-u,g-p,S-_).normalize(),r[1].setComponents(c+a,f+u,g+p,S+_).normalize(),r[2].setComponents(c+o,f+h,g+x,S+E).normalize(),r[3].setComponents(c-o,f-h,g-x,S-E).normalize(),n)r[4].setComponents(l,d,m,M).normalize(),r[5].setComponents(c-l,f-d,g-m,S-M).normalize();else if(r[4].setComponents(c-l,f-d,g-m,S-M).normalize(),t===Li)r[5].setComponents(c+l,f+d,g+m,S+M).normalize();else if(t===Za)r[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);let t=Wv.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Wc.x=r.normal.x>0?e.max.x:e.min.x,Wc.y=r.normal.y>0?e.max.y:e.min.y,Wc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},L0=new Ke,cu=class i{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];L0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ps),n[r].setFromProjectionMatrix(L0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ps),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ur=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uu=new L,hu=new L,P0=new Ke,Yo=new fs,Xc=new ai,nf=new L,N0=new L,Or=class extends qt{constructor(e=new Lt,t=new Ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)uu.fromBufferAttribute(t,r-1),hu.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=uu.distanceTo(hu);e.setAttribute("lineDistance",new it(n,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(r),Xc.radius+=s,e.ray.intersectsSphere(Xc)===!1)return;P0.copy(r).invert(),Yo.copy(e.ray).applyMatrix4(P0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=u.getX(x),_=u.getX(x+1),E=$c(this,e,Yo,l,g,_,x);E&&t.push(E)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(f),g=$c(this,e,Yo,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=$c(this,e,Yo,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=$c(this,e,Yo,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function $c(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(uu.fromBufferAttribute(o,r),hu.fromBufferAttribute(o,s),t.distanceSqToSegment(uu,hu,nf,N0)>n)return;nf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nf);if(!(c<e.near||c>e.far))return{distance:c,point:N0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var D0=new L,z0=new L,ro=class extends Or{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)D0.fromBufferAttribute(t,r),z0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+D0.distanceTo(z0);e.setAttribute("lineDistance",new it(n,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},al=class extends Or{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},so=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},U0=new Ke,lf=new fs,Kc=new ai,Yc=new L,ol=class extends qt{constructor(e=new Lt,t=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kc.copy(n.boundingSphere),Kc.applyMatrix4(r),Kc.radius+=s,e.ray.intersectsSphere(Kc)===!1)return;U0.copy(r).invert(),lf.copy(e.ray).applyMatrix4(U0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Yc.fromBufferAttribute(h,m),O0(Yc,m,l,r,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Yc.fromBufferAttribute(h,p),O0(Yc,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function O0(i,e,t,n,r,s,a){let o=lf.distanceSqToPoint(i);if(o<t){let l=new L;lf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ll=class extends _n{constructor(e=[],t=sa,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cl=class extends _n{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Br=class extends _n{constructor(e,t,n=qi,r,s,a,o=Vt,l=Vt,c,u=Nr,h=1){if(u!==Nr&&u!==Yr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ul=class extends Br{constructor(e,t=qi,n=sa,r,s,a=Vt,o=Vt,l,c=Nr){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hl=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ge=class i extends Lt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,r,a,2),p("x","z","y",1,-1,e,n,-t,r,a,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2));function p(x,m,g,_,E,M,S,A,y,v,C){let R=M/y,D=S/v,B=M/2,Z=S/2,P=A/2,j=y+1,te=v+1,K=0,ce=0,Q=new L;for(let I=0;I<te;I++){let F=I*D-Z;for(let ne=0;ne<j;ne++){let oe=ne*R-B;Q[x]=oe*_,Q[m]=F*E,Q[g]=P,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[g]=A>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(ne/y),h.push(1-I/v),K+=1}}for(let I=0;I<v;I++)for(let F=0;F<y;F++){let ne=d+F+j*I,oe=d+F+j*(I+1),W=d+(F+1)+j*(I+1),re=d+(F+1)+j*I;l.push(ne,oe,re),l.push(oe,W,re),ce+=6}o.addGroup(f,ce,C),f+=ce,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},dl=class i extends Lt{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,p=n*2+s,x=r+1,m=new L,g=new L;for(let _=0;_<=p;_++){let E=0,M=0,S=0,A=0;if(_<=n){let C=_/n,R=C*Math.PI/2;M=-u-e*Math.cos(R),S=e*Math.sin(R),A=-e*Math.cos(R),E=C*h}else if(_<=n+s){let C=(_-n)/s;M=-u+C*t,S=e,A=0,E=h+C*d}else{let C=(_-n-s)/n,R=C*Math.PI/2;M=u+e*Math.sin(R),S=e*Math.cos(R),A=e*Math.sin(R),E=h+d+C*h}let y=Math.max(0,Math.min(1,E/f)),v=0;_===0?v=.5/r:_===p&&(v=-.5/r);for(let C=0;C<=r;C++){let R=C/r,D=R*Math.PI*2,B=Math.sin(D),Z=Math.cos(D);g.x=-S*Z,g.y=M,g.z=S*B,o.push(g.x,g.y,g.z),m.set(-S*Z,A,S*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+v,y)}if(_>0){let C=(_-1)*x;for(let R=0;R<r;R++){let D=C+R,B=C+R+1,Z=_*x+R,P=_*x+R+1;a.push(D,B,Z),a.push(B,P,Z)}}}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ys=class i extends Lt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new L,u=new Oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class i extends Lt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],p=0,x=[],m=n/2,g=0;_(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function _(){let M=new L,S=new L,A=0,y=(t-e)/n;for(let v=0;v<=s;v++){let C=[],R=v/s,D=R*(t-e)+e;for(let B=0;B<=r;B++){let Z=B/r,P=Z*l+o,j=Math.sin(P),te=Math.cos(P);S.x=D*j,S.y=-R*n+m,S.z=D*te,h.push(S.x,S.y,S.z),M.set(j,y,te).normalize(),d.push(M.x,M.y,M.z),f.push(Z,1-R),C.push(p++)}x.push(C)}for(let v=0;v<r;v++)for(let C=0;C<s;C++){let R=x[C][v],D=x[C+1][v],B=x[C+1][v+1],Z=x[C][v+1];(e>0||C!==0)&&(u.push(R,D,Z),A+=3),(t>0||C!==s-1)&&(u.push(D,B,Z),A+=3)}c.addGroup(g,A,0),g+=A}function E(M){let S=p,A=new Oe,y=new L,v=0,C=M===!0?e:t,R=M===!0?1:-1;for(let B=1;B<=r;B++)h.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let D=p;for(let B=0;B<=r;B++){let P=B/r*l+o,j=Math.cos(P),te=Math.sin(P);y.x=C*te,y.y=m*R,y.z=C*j,h.push(y.x,y.y,y.z),d.push(0,R,0),A.x=j*.5+.5,A.y=te*.5*R+.5,f.push(A.x,A.y),p++}for(let B=0;B<r;B++){let Z=S+B,P=D+B;M===!0?u.push(P,P+1,Z):u.push(P+1,P,Z),v+=3}c.addGroup(g,v,M===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cn=class i extends bt{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ao=class i extends Lt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(s.slice(),3)),this.setAttribute("uv",new it(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let E=new L,M=new L,S=new L;for(let A=0;A<t.length;A+=3)f(t[A+0],E),f(t[A+1],M),f(t[A+2],S),l(E,M,S,_)}function l(_,E,M,S){let A=S+1,y=[];for(let v=0;v<=A;v++){y[v]=[];let C=_.clone().lerp(M,v/A),R=E.clone().lerp(M,v/A),D=A-v;for(let B=0;B<=D;B++)B===0&&v===A?y[v][B]=C:y[v][B]=C.clone().lerp(R,B/D)}for(let v=0;v<A;v++)for(let C=0;C<2*(A-v)-1;C++){let R=Math.floor(C/2);C%2===0?(d(y[v][R+1]),d(y[v+1][R]),d(y[v][R])):(d(y[v][R+1]),d(y[v+1][R+1]),d(y[v+1][R]))}}function c(_){let E=new L;for(let M=0;M<s.length;M+=3)E.x=s[M+0],E.y=s[M+1],E.z=s[M+2],E.normalize().multiplyScalar(_),s[M+0]=E.x,s[M+1]=E.y,s[M+2]=E.z}function u(){let _=new L;for(let E=0;E<s.length;E+=3){_.x=s[E+0],_.y=s[E+1],_.z=s[E+2];let M=m(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;a.push(M,1-S)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let E=a[_+0],M=a[_+2],S=a[_+4],A=Math.max(E,M,S),y=Math.min(E,M,S);A>.9&&y<.1&&(E<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,E){let M=_*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function p(){let _=new L,E=new L,M=new L,S=new L,A=new Oe,y=new Oe,v=new Oe;for(let C=0,R=0;C<s.length;C+=9,R+=6){_.set(s[C+0],s[C+1],s[C+2]),E.set(s[C+3],s[C+4],s[C+5]),M.set(s[C+6],s[C+7],s[C+8]),A.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),v.set(a[R+4],a[R+5]),S.copy(_).add(E).add(M).divideScalar(3);let D=m(S);x(A,R+0,_,D),x(y,R+2,E,D),x(v,R+4,M,D)}}function x(_,E,M,S){S<0&&_.x===1&&(a[E]=_.x-1),M.x===0&&M.z===0&&(a[E]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},ms=class i extends ao{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ar=class i extends ao{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var vi=class i extends ao{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fn=class i extends Lt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*d-a;for(let E=0;E<c;E++){let M=E*h-s;p.push(M,-_,0),x.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let E=_+c*g,M=_+c*(g+1),S=_+1+c*(g+1),A=_+1+c*g;f.push(E,M,A),f.push(M,S,A)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},bi=class i extends Lt{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/r,f=new L,p=new Oe;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let g=s+m/n*a;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<r;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,E=_,M=_+n+1,S=_+n+2,A=_+1;o.push(E,M,A),o.push(M,S,A)}}this.setIndex(o),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var an=class i extends Lt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new L,d=new L,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],E=g/n,M=a+E*o,S=e*Math.cos(M),A=Math.sqrt(e*e-S*S),y=0;g===0&&a===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let v=0;v<=t;v++){let C=v/t,R=r+C*s;h.x=-A*Math.cos(R),h.y=S,h.z=A*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(C+y,1-E),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let E=u[g][_+1],M=u[g][_],S=u[g+1][_],A=u[g+1][_+1];(g!==0||a>0)&&f.push(E,M,A),(g!==n-1||l<Math.PI)&&f.push(M,S,A)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qs=class i extends Lt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],c=[],u=[],h=[],d=new L,f=new L,p=new L;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=r;g++){let _=g/r*s;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/r),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=r;m++){let g=(r+1)*x+m-1,_=(r+1)*(x-1)+m-1,E=(r+1)*(x-1)+m,M=(r+1)*x+m;l.push(g,_,M),l.push(_,E,M)}this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ca(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(B0(r))r.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(B0(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Gn(i){let e={};for(let t=0;t<i.length;t++){let n=ca(i[t]);for(let r in n)e[r]=n[r]}return e}function B0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Ug={clone:ca,merge:Gn},$v=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,or=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$v,this.fragmentShader=Kv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ca(e.uniforms),this.uniformsGroups=Xv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new be().setHex(r.value);break;case"v2":this.uniforms[n].value=new Oe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new L().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[n].value=new je().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},du=class extends or{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zs=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qn=class extends Zs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ei=class extends An{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new be(16777215),this.specular=new be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fr=class extends An{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new be(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var rt=class extends An{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fu=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pu=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Yv(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function F0(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function qv(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var lr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mu=class extends lr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bs,endingEnd:Bs}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fs:s=e,o=2*t-n;break;case jo:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fs:a=e,l=2*n-t;break;case jo:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,E=(-1-f)*m+(1.5+f)*x+.5*p,M=f*m-f*x;for(let S=0;S!==o;++S)s[S]=g*a[u+S]+_*a[c+S]+E*a[l+S]+M*a[h+S];return s}},fl=class extends lr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[c+d]*h+a[l+d]*u;return s}},gu=class extends lr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yu=class extends lr{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(r-t),x=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,_=h[g],E=h[g+1],M=e*d+p*2,S=u[M],A=u[M+1],y=Jv(n,t,_,S,r);s[p]=Og(y,x,E,A,m)}return s}};function Og(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Zv(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Jv(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Og(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=Zv(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var oi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),qo(e.settings)&&(n.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Vs:t=this.InterpolantFactoryMethodLinear;break;case Jc:t=this.InterpolantFactoryMethodSmooth;break;case of:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return Jc;case this.InterpolantFactoryMethodBezier:return of}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;qo(this.settings)&&(H0(this.settings.inTangents,e),H0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;qo(this.settings)&&(G0(this.settings.inTangents,e),G0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&lv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Jc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,qo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function H0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function G0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Vs;var Hr=class extends oi{constructor(e,t,n){super(e,t,n)}};Hr.prototype.ValueTypeName="bool";Hr.prototype.ValueBufferType=Array;Hr.prototype.DefaultInterpolation=Gs;Hr.prototype.InterpolantFactoryMethodLinear=void 0;Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends oi{constructor(e,t,n,r){super(e,t,n,r)}};pl.prototype.ValueTypeName="color";var Gr=class extends oi{constructor(e,t,n,r){super(e,t,n,r)}};Gr.prototype.ValueTypeName="number";var xu=class extends lr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)fn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Vr=class extends oi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xu(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends oi{constructor(e,t,n){super(e,t,n)}};Wr.prototype.ValueTypeName="string";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=Gs;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends oi{constructor(e,t,n,r){super(e,t,n,r)}};gs.prototype.ValueTypeName="vector";var Js=class{constructor(e="",t=-1,n=[],r=dh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=hr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Qv(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(oi.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=Yv(l);l=F0(l,1,u),c=F0(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Gr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let h=u[1],d=r[h];d||(r[h]=d=[]),d.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function jv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gr;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return pl;case"quaternion":return Vr;case"bool":case"boolean":return Hr;case"string":return Wr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Qv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=jv(i.type);if(i.times===void 0){let n=[],r=[];qv(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),qo(i.settings)&&(t.settings={inTangents:hs(i.settings.inTangents,Float32Array),outTangents:hs(i.settings.outTangents,Float32Array)}),t}var ir={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(V0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!V0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function V0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var _u=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bg=new _u,Pi=class{constructor(e){this.manager=e!==void 0?e:Bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir={},cf=class extends Error{constructor(e,t){super(e),this.response=t}},Xr=class extends Pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ir.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Ir[e]!==void 0){Ir[e].push({onLoad:t,onProgress:n,onError:r});return}Ir[e]=[],Ir[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ir[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){_();function _(){h.read().then(({done:E,value:M})=>{if(E)g.close();else{x+=M.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let A=0,y=u.length;A<y;A++){let v=u[A];v.onProgress&&v.onProgress(S)}g.enqueue(M),_()}},E=>{g.error(E)})}}});return new Response(m)}else throw new cf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ir.add(`file:${e}`,c);let u=Ir[e];delete Ir[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Ir[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ir[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wa=new WeakMap,vu=class extends Pi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ir.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=Wa.get(a);h===void 0&&(h=[],Wa.set(a,h)),h.push({onLoad:t,onError:r})}return a}let o=Ja("img");function l(){u(),t&&t(this);let h=Wa.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Wa.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),ir.remove(`image:${e}`);let d=Wa.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}Wa.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ir.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ml=class extends Pi{constructor(e){super(e)}load(e,t,n,r){let s=new _n,a=new vu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},js=class extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qs=class extends js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rf=new Ke,W0=new L,X0=new L,oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;W0.setFromMatrixPosition(e.matrixWorld),t.position.copy(W0),X0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(X0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rf,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Za||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qc=new L,Zc=new fn,nr=new L,gl=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qc,Zc,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qc,Zc,nr.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(qc,Zc,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qc,Zc,nr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new L,$0=new Oe,K0=new Oe,yn=class extends gl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,$0,K0),t.subVectors(K0,$0)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uf=class extends oo{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ws*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},yl=class extends js{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new uf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hf=class extends oo{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},ea=class extends js{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new hf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$r=class extends gl{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},df=class extends oo{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new df}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Mi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var sf=new WeakMap,xl=class extends Pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Fe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Fe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ir.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{sf.has(a)===!0?(r&&r(sf.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return ir.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),sf.set(l,c),ir.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ir.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xa=-90,$a=1,lo=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yn(Xa,$a,e,t);r.layers=this.layers,this.add(r);let s=new yn(Xa,$a,e,t);s.layers=this.layers,this.add(s);let a=new yn(Xa,$a,e,t);a.layers=this.layers,this.add(a);let o=new yn(Xa,$a,e,t);o.layers=this.layers,this.add(o);let l=new yn(Xa,$a,e,t);l.layers=this.layers,this.add(l);let c=new yn(Xa,$a,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Li)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Za)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bu=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Mu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,a;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==r;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,a=r;s!==a;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,r){fn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let a=this._workIndex*s;fn.multiplyQuaternionsFlat(e,a,e,t,e,n),fn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,s){let a=1-r;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*r}}},$f="\\[\\]\\.:\\/",eb=new RegExp("["+$f+"]","g"),Kf="[^"+$f+"]",tb="[^"+$f.replace("\\.","")+"]",nb=/((?:WC+[\/:])*)/.source.replace("WC",Kf),ib=/(WCOD+)?/.source.replace("WCOD",tb),rb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kf),sb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kf),ab=new RegExp("^"+nb+ib+rb+sb+"$"),ob=["material","materials","bones","map"],ff=class{constructor(e,t,n){let r=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(eb,"")}static parseTrackName(e){let t=ab.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ob.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=ff;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Eu=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:Bs,endingEnd:Bs};for(let c=0;c!==a;++c){let u=s[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=vg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let r=this._clip.duration,s=e._clip.duration,a=s/r,o=r/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Mg:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case dh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,a=n===bg;if(e===0)return s===-1?r:a&&(s&1)===1?t-r:r;if(n===hh){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let o=Math.floor(r/t);r-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=r;if(a&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Fs,r.endingEnd=Fs):(e?r.endingStart=this.zeroSlopeAtStart?Fs:Bs:r.endingStart=jo,t?r.endingEnd=this.zeroSlopeAtEnd?Fs:Bs:r.endingEnd=jo)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},lb=new Float32Array(1),_l=class extends Yi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){let d=r[h],f=d.name,p=u[f];if(p!==void 0)++p.referenceCount,a[h]=p;else{if(p=a[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;p=new Mu(Bt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[h]=p}o[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new fl(new Float32Array(2),new Float32Array(2),1,lb),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,a=typeof e=="string"?Js.findByName(r,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=dh),l!==void 0){let h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new Eu(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,s),u}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?Js.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Y0=new Ke,ta=class{constructor(e,t,n=0,r=1/0){this.ray=new fs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Y0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Y0),this}intersectObject(e,t=!0,n=[]){return pf(e,this,n,t),n.sort(q0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)pf(e[r],this,n,t);return n.sort(q0),n}};function q0(i,e){return i.distance-e.distance}function pf(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)pf(s[a],e,t,!0)}}var Qf=class Qf{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Qf.prototype.isMatrix2=!0;var mf=Qf;var vl=class extends ro{constructor(e=10,t=10,n=4473924,r=8947848){n=new be(n),r=new be(r);let s=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,p=-o;d<=t;d++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=d===s?n:r;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let u=new Lt;u.setAttribute("position",new it(l,3)),u.setAttribute("color",new it(c,3));let h=new Ur({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Yf(i,e,t,n){let r=cb(n);switch(t){case Pf:return i*e;case Iu:return i*e/r.components*r.byteLength;case Lu:return i*e/r.components*r.byteLength;case ys:return i*e*2/r.components*r.byteLength;case Pu:return i*e*2/r.components*r.byteLength;case Nf:return i*e*3/r.components*r.byteLength;case Hn:return i*e*4/r.components*r.byteLength;case Nu:return i*e*4/r.components*r.byteLength;case El:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zu:case Ou:return Math.max(i,16)*Math.max(e,8)/4;case Du:case Uu:return Math.max(i,8)*Math.max(e,8)/2;case Bu:case Fu:case Gu:case Vu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hu:case Al:case Wu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $u:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ku:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ju:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ju:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sh:case ah:case oh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lh:case ch:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Rl:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cb(i){switch(i){case li:case kf:return{byteLength:1,components:1};case po:case Cf:case Zi:return{byteLength:2,components:1};case ku:case Cu:return{byteLength:2,components:4};case qi:case Ru:case Ei:return{byteLength:4,components:1};case If:case Lf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function oy(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function hb(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var db=`#ifdef USE_ALPHAHASH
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
#endif`,xb=`#ifdef USE_AOMAP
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
#endif`,_b=`#ifdef USE_AOMAP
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
#endif`,Eb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sb=`float G_BlinnPhong_Implicit( ) {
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
#endif`,wb=`#ifdef USE_BUMPMAP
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
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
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
} // validated`,zb=`vec3 transformedNormal = objectNormal;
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
#endif`,Ub=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ob=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,xM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_M=`#ifdef USE_MAP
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
#endif`,EM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SM=`#ifdef USE_INSTANCING_MORPH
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
#endif`,wM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AM=`#ifdef USE_MORPHTARGETS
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
#endif`,zM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,UM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OM=`#ifdef USE_IRIDESCENCEMAP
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
#endif`,eE=`#ifdef USE_SKINNING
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
#endif`,tE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sE=`#ifdef USE_TRANSMISSION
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
#endif`,aE=`#ifdef USE_TRANSMISSION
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
#endif`,oE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dE=`uniform sampler2D t2D;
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
}`,fE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pE=`uniform float backgroundBlurriness;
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
}`,mE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yE=`#include <common>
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
}`,xE=`#if DEPTH_PACKING == 3200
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
}`,_E=`#define DISTANCE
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
}`,vE=`#define DISTANCE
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
}`,bE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ME=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EE=`uniform float scale;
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
}`,SE=`uniform vec3 diffuse;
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
}`,TE=`#include <common>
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
}`,wE=`uniform vec3 diffuse;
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
}`,AE=`#define LAMBERT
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
}`,RE=`#define LAMBERT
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
}`,kE=`#define MATCAP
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
}`,CE=`#define MATCAP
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
}`,IE=`#define NORMAL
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
}`,LE=`#define NORMAL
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
}`,PE=`#define PHONG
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
}`,NE=`#define PHONG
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
}`,DE=`#define STANDARD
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
}`,zE=`#define STANDARD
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
}`,UE=`#define TOON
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
}`,OE=`#define TOON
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
}`,BE=`uniform float size;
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
}`,FE=`uniform vec3 diffuse;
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
}`,HE=`#include <common>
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
}`,GE=`uniform vec3 color;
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
}`,VE=`uniform float rotation;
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
}`,WE=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:db,alphahash_pars_fragment:fb,alphamap_fragment:pb,alphamap_pars_fragment:mb,alphatest_fragment:gb,alphatest_pars_fragment:yb,aomap_fragment:xb,aomap_pars_fragment:_b,batching_pars_vertex:vb,batching_vertex:bb,begin_vertex:Mb,beginnormal_vertex:Eb,bsdfs:Sb,iridescence_fragment:Tb,bumpmap_pars_fragment:wb,clipping_planes_fragment:Ab,clipping_planes_pars_fragment:Rb,clipping_planes_pars_vertex:kb,clipping_planes_vertex:Cb,color_fragment:Ib,color_pars_fragment:Lb,color_pars_vertex:Pb,color_vertex:Nb,common:Db,defaultnormal_vertex:zb,displacementmap_pars_vertex:Ub,displacementmap_vertex:Ob,emissivemap_fragment:Bb,emissivemap_pars_fragment:Fb,colorspace_fragment:Hb,colorspace_pars_fragment:Gb,envmap_fragment:Vb,envmap_common_pars_fragment:Wb,envmap_pars_fragment:Xb,envmap_pars_vertex:$b,envmap_physical_pars_fragment:iM,envmap_vertex:Kb,fog_vertex:Yb,fog_pars_vertex:qb,fog_fragment:Zb,fog_pars_fragment:Jb,gradientmap_pars_fragment:jb,lightmap_pars_fragment:Qb,lights_lambert_fragment:eM,lights_lambert_pars_fragment:tM,lights_pars_begin:nM,lights_toon_fragment:rM,lights_toon_pars_fragment:sM,lights_phong_fragment:aM,lights_phong_pars_fragment:oM,lights_physical_fragment:lM,lights_physical_pars_fragment:cM,lights_fragment_begin:uM,lights_fragment_maps:hM,lights_fragment_end:dM,lightprobes_pars_fragment:fM,logdepthbuf_fragment:pM,logdepthbuf_pars_fragment:mM,logdepthbuf_pars_vertex:gM,logdepthbuf_vertex:yM,map_fragment:xM,map_pars_fragment:_M,map_particle_fragment:vM,map_particle_pars_fragment:bM,metalnessmap_fragment:MM,metalnessmap_pars_fragment:EM,morphinstance_vertex:SM,morphcolor_vertex:TM,morphnormal_vertex:wM,morphtarget_pars_vertex:AM,morphtarget_vertex:RM,normal_fragment_begin:kM,normal_fragment_maps:CM,normal_pars_fragment:IM,normal_pars_vertex:LM,normal_vertex:PM,normalmap_pars_fragment:NM,clearcoat_normal_fragment_begin:DM,clearcoat_normal_fragment_maps:zM,clearcoat_pars_fragment:UM,iridescence_pars_fragment:OM,opaque_fragment:BM,packing:FM,premultiplied_alpha_fragment:HM,project_vertex:GM,dithering_fragment:VM,dithering_pars_fragment:WM,roughnessmap_fragment:XM,roughnessmap_pars_fragment:$M,shadowmap_pars_fragment:KM,shadowmap_pars_vertex:YM,shadowmap_vertex:qM,shadowmask_pars_fragment:ZM,skinbase_vertex:JM,skinning_pars_vertex:jM,skinning_vertex:QM,skinnormal_vertex:eE,specularmap_fragment:tE,specularmap_pars_fragment:nE,tonemapping_fragment:iE,tonemapping_pars_fragment:rE,transmission_fragment:sE,transmission_pars_fragment:aE,uv_pars_fragment:oE,uv_pars_vertex:lE,uv_vertex:cE,worldpos_vertex:uE,background_vert:hE,background_frag:dE,backgroundCube_vert:fE,backgroundCube_frag:pE,cube_vert:mE,cube_frag:gE,depth_vert:yE,depth_frag:xE,distance_vert:_E,distance_frag:vE,equirect_vert:bE,equirect_frag:ME,linedashed_vert:EE,linedashed_frag:SE,meshbasic_vert:TE,meshbasic_frag:wE,meshlambert_vert:AE,meshlambert_frag:RE,meshmatcap_vert:kE,meshmatcap_frag:CE,meshnormal_vert:IE,meshnormal_frag:LE,meshphong_vert:PE,meshphong_frag:NE,meshphysical_vert:DE,meshphysical_frag:zE,meshtoon_vert:UE,meshtoon_frag:OE,points_vert:BE,points_frag:FE,shadow_vert:HE,shadow_frag:GE,sprite_vert:VE,sprite_frag:WE},Ae={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},fr={basic:{uniforms:Gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Gn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Gn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new be(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Gn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Gn([Ae.points,Ae.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Gn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Gn([Ae.common,Ae.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Gn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Gn([Ae.sprite,Ae.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Gn([Ae.common,Ae.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Gn([Ae.lights,Ae.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};fr.physical={uniforms:Gn([fr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var ph={r:0,b:0,g:0},XE=new Ke,ly=new je;ly.set(-1,0,0,0,1,0,0,0,1);function $E(i,e,t,n,r,s){let a=new be(0),o=r===!0?0:1,l,c,u=null,h=0,d=null;function f(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){let M=_.backgroundBlurriness>0;E=e.get(E,M)}return E}function p(_){let E=!1,M=f(_);M===null?m(a,o):M&&M.isColor&&(m(M,1),E=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,E){let M=f(E);M&&M.isCubeTexture?(c===void 0&&(c=new ye(new Ge(1,1,1),new or({name:"BackgroundCubeMaterial",uniforms:ca(fr.backgroundCube.uniforms),vertexShader:fr.backgroundCube.vertexShader,fragmentShader:fr.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(XE.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ly),c.material.toneMapped=st.getTransfer(M.colorSpace)!==Dt,(u!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ye(new Fn(2,2),new or({name:"BackgroundMaterial",uniforms:ca(fr.background.uniforms),vertexShader:fr.background.vertexShader,fragmentShader:fr.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=st.getTransfer(M.colorSpace)!==Dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,E){_.getRGB(ph,Xf(i)),t.buffers.color.setClear(ph.r,ph.g,ph.b,E,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,E=1){a.set(_),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:x,dispose:g}}function KE(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(D,B,Z,P,j){let te=!1,K=h(D,P,Z,B);s!==K&&(s=K,c(s.object)),te=f(D,P,Z,j),te&&p(D,P,Z,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,M(D,B,Z,P),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,B,Z,P){let j=P.wireframe===!0,te=n[B.id];te===void 0&&(te={},n[B.id]=te);let K=D.isInstancedMesh===!0?D.id:0,ce=te[K];ce===void 0&&(ce={},te[K]=ce);let Q=ce[Z.id];Q===void 0&&(Q={},ce[Z.id]=Q);let I=Q[j];return I===void 0&&(I=d(l()),Q[j]=I),I}function d(D){let B=[],Z=[],P=[];for(let j=0;j<t;j++)B[j]=0,Z[j]=0,P[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Z,attributeDivisors:P,object:D,attributes:{},index:null}}function f(D,B,Z,P){let j=s.attributes,te=B.attributes,K=0,ce=Z.getAttributes();for(let Q in ce)if(ce[Q].location>=0){let F=j[Q],ne=te[Q];if(ne===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor)),F===void 0||F.attribute!==ne||ne&&F.data!==ne.data)return!0;K++}return s.attributesNum!==K||s.index!==P}function p(D,B,Z,P){let j={},te=B.attributes,K=0,ce=Z.getAttributes();for(let Q in ce)if(ce[Q].location>=0){let F=te[Q];F===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(F=D.instanceColor));let ne={};ne.attribute=F,F&&F.data&&(ne.data=F.data),j[Q]=ne,K++}s.attributes=j,s.attributesNum=K,s.index=P}function x(){let D=s.newAttributes;for(let B=0,Z=D.length;B<Z;B++)D[B]=0}function m(D){g(D,0)}function g(D,B){let Z=s.newAttributes,P=s.enabledAttributes,j=s.attributeDivisors;Z[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),j[D]!==B&&(i.vertexAttribDivisor(D,B),j[D]=B)}function _(){let D=s.newAttributes,B=s.enabledAttributes;for(let Z=0,P=B.length;Z<P;Z++)B[Z]!==D[Z]&&(i.disableVertexAttribArray(Z),B[Z]=0)}function E(D,B,Z,P,j,te,K){K===!0?i.vertexAttribIPointer(D,B,Z,j,te):i.vertexAttribPointer(D,B,Z,P,j,te)}function M(D,B,Z,P){x();let j=P.attributes,te=Z.getAttributes(),K=B.defaultAttributeValues;for(let ce in te){let Q=te[ce];if(Q.location>=0){let I=j[ce];if(I===void 0&&(ce==="instanceMatrix"&&D.instanceMatrix&&(I=D.instanceMatrix),ce==="instanceColor"&&D.instanceColor&&(I=D.instanceColor)),I!==void 0){let F=I.normalized,ne=I.itemSize,oe=e.get(I);if(oe===void 0)continue;let W=oe.buffer,re=oe.type,_e=oe.bytesPerElement,ge=re===i.INT||re===i.UNSIGNED_INT||I.gpuType===Ru;if(I.isInterleavedBufferAttribute){let pe=I.data,Se=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,mt=I.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ve=0;Ve<Q.locationSize;Ve++)g(Q.location+Ve,pe.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ve=0;Ve<Q.locationSize;Ve++)m(Q.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Ve=0;Ve<Q.locationSize;Ve++)E(Q.location+Ve,ne/Q.locationSize,re,F,Se*_e,(mt+ne/Q.locationSize*Ve)*_e,ge)}else{if(I.isInstancedBufferAttribute){for(let pe=0;pe<Q.locationSize;pe++)g(Q.location+pe,I.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let pe=0;pe<Q.locationSize;pe++)m(Q.location+pe);i.bindBuffer(i.ARRAY_BUFFER,W);for(let pe=0;pe<Q.locationSize;pe++)E(Q.location+pe,ne/Q.locationSize,re,F,ne*_e,ne/Q.locationSize*pe*_e,ge)}}else if(K!==void 0){let F=K[ce];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(Q.location,F);break;case 3:i.vertexAttrib3fv(Q.location,F);break;case 4:i.vertexAttrib4fv(Q.location,F);break;default:i.vertexAttrib1fv(Q.location,F)}}}}_()}function S(){C();for(let D in n){let B=n[D];for(let Z in B){let P=B[Z];for(let j in P){let te=P[j];for(let K in te)u(te[K].object),delete te[K];delete P[j]}}delete n[D]}}function A(D){if(n[D.id]===void 0)return;let B=n[D.id];for(let Z in B){let P=B[Z];for(let j in P){let te=P[j];for(let K in te)u(te[K].object),delete te[K];delete P[j]}}delete n[D.id]}function y(D){for(let B in n){let Z=n[B];for(let P in Z){let j=Z[P];if(j[D.id]===void 0)continue;let te=j[D.id];for(let K in te)u(te[K].object),delete te[K];delete j[D.id]}}}function v(D){for(let B in n){let Z=n[B],P=D.isInstancedMesh===!0?D.id:0,j=Z[P];if(j!==void 0){for(let te in j){let K=j[te];for(let ce in K)u(K[ce].object),delete K[ce];delete j[te]}delete Z[P],Object.keys(Z).length===0&&delete n[B]}}}function C(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfObject:v,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function YE(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function qE(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==Hn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let v=y===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==li&&y!==Ei&&!v&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:M,maxSamples:S,samples:A}}function ZE(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Zn,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let _=s?0:n,E=_*4,M=g.clippingState||null;l.value=M,M=u(p,d,E,f);for(let S=0;S!==E;++S)M[S]=t[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,M=f;E!==x;++E,M+=4)a.copy(h[E]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Ll=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ll(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ge(5,5,5),s=new or({name:"CubemapFromEquirect",uniforms:ca(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:ia});s.uniforms.tEquirect.value=t;let a=new ye(r,s),o=t.minFilter;return t.minFilter===Ni&&(t.minFilter=xn),new lo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Fg=256,JE=3,jE=20,cy=256,uy=16,QE=3,eS=new L,tS=new be,gh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lo(1,10,null),this._boxMesh=new ye(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=eS}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(tS));let m=new lo(n,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fg,Gf(e))}_fromTexture(e,t){e.mapping===sa||e.mapping===ho?this._setSize(e.image.length===0?Fg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Hg(e,!1,!1),n=Math.log2(e)-JE;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===sa||e.mapping===ho?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nS(),this._integrationMaterial=iS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/uy);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-QE)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(cy*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rS());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function Hg(i,e,t){return new Ll(i,{minFilter:Ni,generateMipmaps:e,type:Zi,colorSpace:Ln,depthBuffer:t})}function Pl(i,e,t){return new or({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Pn,blending:ia,depthTest:!1,depthWrite:!1})}function nS(){return Pl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cy}u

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
	`)}function iS(){return Pl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uy}},`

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
	`)}function rS(){return Pl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jE}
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
	`)}function Gg(){return Pl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vg(){return Pl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sS(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Tu||f===wu)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ll(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Tu||f===wu,x=f===sa||f===ho;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new gh(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new gh(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===Tu?d.mapping=sa:f===wu&&(d.mapping=ho),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function aS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Hs("WebGLRenderer: "+n+" extension not supported."),r}}}function oS(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,E=m.count>=65535?il:nl,M=new E(Math.ceil(_/3)*6,1),S=M.array;if(x!==null){let y=x.array;g=x.version;for(let v=0,C=0;v<_;v+=3){let R=y[v+0],D=y[v+1],B=y[v+2];S[C++]=R,S[C++]=D,S[C++]=D,S[C++]=B,S[C++]=B,S[C++]=R}}else{g=m.version;for(let y=0,v=0;y<_;y+=3){let C=y+0,R=y+1,D=y+2;S[v++]=C,S[v++]=R,S[v++]=R,S[v++]=D,S[v++]=D,S[v++]=C}}M.version=g;let A=s.get(p);A&&e.remove(A),s.set(p,M)}function d(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return s.get(p)}function f(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function lS(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,s,h*a),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,s,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function cS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function uS(i,e,t){let n=new WeakMap,r=new Ot;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let C=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let M=o.attributes.position.count*E,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*S*4*h),y=new tl(A,M,S,h);y.type=Ei,y.needsUpdate=!0;let v=E*4;for(let R=0;R<h;R++){let D=m[R],B=g[R],Z=_[R],P=M*S*4*R;for(let j=0;j<D.count;j++){let te=j*v;f===!0&&(r.fromBufferAttribute(D,j),A[P+te+0]=r.x,A[P+te+1]=r.y,A[P+te+2]=r.z,A[P+te+3]=0),p===!0&&(r.fromBufferAttribute(B,j),A[P+te+4]=r.x,A[P+te+5]=r.y,A[P+te+6]=r.z,A[P+te+7]=0),x===!0&&(r.fromBufferAttribute(Z,j),A[P+te+8]=r.x,A[P+te+9]=r.y,A[P+te+10]=r.z,A[P+te+11]=Z.itemSize===4?r.w:1)}}d={count:h,texture:y,size:new Oe(M,S)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function hS(i,e,t,n,r){let s=new WeakMap;function a(c){let u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var dS={[bf]:"LINEAR_TONE_MAPPING",[Mf]:"REINHARD_TONE_MAPPING",[Ef]:"CINEON_TONE_MAPPING",[Sf]:"ACES_FILMIC_TONE_MAPPING",[wf]:"AGX_TONE_MAPPING",[Af]:"NEUTRAL_TONE_MAPPING",[Tf]:"CUSTOM_TONE_MAPPING"};function fS(i,e,t,n,r,s){let a=new _i(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Lt;u.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new it([0,2,0,0,2,0],2));let h=new du({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ye(u,h),f=new $r(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,E=[],M=!1;this.setSize=function(S,A){a.setSize(S,A),o!==null&&o.setSize(S,A),l!==null&&l.setSize(S,A);for(let y=0;y<E.length;y++){let v=E[y];v.setSize&&v.setSize(S,A)}},this.setEffects=function(S){E=S,M=E.length>0&&E[0].isRenderPass===!0;let A=a.width,y=a.height;E.length>0&&o===null&&(o=new _i(A,y,{type:Zi,depthBuffer:!1,stencilBuffer:!1}),l=new _i(A,y,{type:Zi,depthBuffer:!1,stencilBuffer:!1}));let v=r===!0&&E.some(C=>C.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new Br(A,y),s===!0&&(c.format=Yr,c.type=oa)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let C=0;C<E.length;C++){let R=E[C];R.setSize&&R.setSize(A,y),v&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,A){if(m||S.toneMapping===ur&&E.length===0)return!1;if(_=A,A!==null){let y=A.width,v=A.height;(a.width!==y||a.height!==v)&&this.setSize(y,v)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=ur,!0},this.hasRenderPass=function(){return M},this.end=function(S,A){S.toneMapping=g,m=!0;let y=a,v=o;for(let C=0;C<E.length;C++){let R=E[C];R.enabled!==!1&&(R.render(S,v,y,A),R.needsSwap!==!1&&(y=v,v=v===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,h.defines={},st.getTransfer(p)===Dt&&(h.defines.SRGB_TRANSFER="");let C=dS[x];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(_),S.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var hy=new _n,dy=new Br(1,1),fy=new ul(1),py=new tl,my=new lu,gy=new ll,Wg=[],Xg=[],$g=new Float32Array(16),Kg=new Float32Array(9),Yg=new Float32Array(4);function _o(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Wg[r];if(s===void 0&&(s=new Float32Array(r),Wg[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yh(i,e){let t=Xg[e];t===void 0&&(t=new Int32Array(e),Xg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),bn(t,e)}}function gS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),bn(t,e)}}function yS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),bn(t,e)}}function xS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(vn(t,n))return;Yg.set(n),i.uniformMatrix2fv(this.addr,!1,Yg),bn(t,n)}}function _S(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(vn(t,n))return;Kg.set(n),i.uniformMatrix3fv(this.addr,!1,Kg),bn(t,n)}}function vS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(vn(t,n))return;$g.set(n),i.uniformMatrix4fv(this.addr,!1,$g),bn(t,n)}}function bS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function MS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),bn(t,e)}}function ES(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),bn(t,e)}}function SS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),bn(t,e)}}function TS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),bn(t,e)}}function AS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),bn(t,e)}}function RS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),bn(t,e)}}function xh(i){return i.version===0&&(i.compareFunction=Of,i.needsUpdate=!0),i}function kS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=xh(dy):s=hy,t.setTexture2D(e||s,r)}function CS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||my,r)}function IS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=xh(fy):s=gy,t.setTextureCube(e||s,r)}function LS(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||py,r)}function PS(i){switch(i){case 5126:return pS;case 35664:return mS;case 35665:return gS;case 35666:return yS;case 35674:return xS;case 35675:return _S;case 35676:return vS;case 5124:case 35670:return bS;case 35667:case 35671:return MS;case 35668:case 35672:return ES;case 35669:case 35673:return SS;case 5125:return TS;case 36294:return wS;case 36295:return AS;case 36296:return RS;case 35678:case 36198:case 36298:case 36306:case 35682:return kS;case 35679:case 36299:case 36307:return CS;case 35680:case 36300:case 36308:case 36293:return IS;case 36289:case 36303:case 36311:case 36292:return LS}}function NS(i,e){i.uniform1fv(this.addr,e)}function DS(i,e){let t=_o(e,this.size,2);i.uniform2fv(this.addr,t)}function zS(i,e){let t=_o(e,this.size,3);i.uniform3fv(this.addr,t)}function US(i,e){let t=_o(e,this.size,4);i.uniform4fv(this.addr,t)}function OS(i,e){let t=_o(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function BS(i,e){let t=_o(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function FS(i,e){let t=_o(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function HS(i,e){i.uniform1iv(this.addr,e)}function GS(i,e){i.uniform2iv(this.addr,e)}function VS(i,e){i.uniform3iv(this.addr,e)}function WS(i,e){i.uniform4iv(this.addr,e)}function XS(i,e){i.uniform1uiv(this.addr,e)}function $S(i,e){i.uniform2uiv(this.addr,e)}function KS(i,e){i.uniform3uiv(this.addr,e)}function YS(i,e){i.uniform4uiv(this.addr,e)}function qS(i,e,t){let n=this.cache,r=e.length,s=yh(t,r);vn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=xh(dy):a=hy;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function ZS(i,e,t){let n=this.cache,r=e.length,s=yh(t,r);vn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||my,s[a])}function JS(i,e,t){let n=this.cache,r=e.length,s=yh(t,r);vn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=xh(fy):a=gy;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function jS(i,e,t){let n=this.cache,r=e.length,s=yh(t,r);vn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||py,s[a])}function QS(i){switch(i){case 5126:return NS;case 35664:return DS;case 35665:return zS;case 35666:return US;case 35674:return OS;case 35675:return BS;case 35676:return FS;case 5124:case 35670:return HS;case 35667:case 35671:return GS;case 35668:case 35672:return VS;case 35669:case 35673:return WS;case 5125:return XS;case 36294:return $S;case 36295:return KS;case 36296:return YS;case 35678:case 36198:case 36298:case 36306:case 35682:return qS;case 35679:case 36299:case 36307:return ZS;case 35680:case 36300:case 36308:case 36293:return JS;case 36289:case 36303:case 36311:case 36292:return jS}}var np=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=PS(t.type)}},ip=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=QS(t.type)}},rp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},ep=/(\w+)(\])?(\[|\.)?/g;function qg(i,e){i.seq.push(e),i.map[e.id]=e}function e1(i,e,t){let n=i.name,r=n.length;for(ep.lastIndex=0;;){let s=ep.exec(n),a=ep.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){qg(t,c===void 0?new np(o,i,e):new ip(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new rp(o),qg(t,h)),t=h}}}var yo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);e1(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Zg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var t1=37297,n1=0;function i1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Jg=new je;function r1(i){st._getMatrix(Jg,st.workingColorSpace,i);let e=`mat3( ${Jg.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Qo:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+i1(i.getShaderSource(e),o)}else return s}function s1(i,e){let t=r1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var a1={[bf]:"Linear",[Mf]:"Reinhard",[Ef]:"Cineon",[Sf]:"ACESFilmic",[wf]:"AgX",[Af]:"Neutral",[Tf]:"Custom"};function o1(i,e){let t=a1[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mh=new L;function l1(){st.getLuminanceCoefficients(mh);let i=mh.x.toFixed(4),e=mh.y.toFixed(4),t=mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function u1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Il(i){return i!==""}function Qg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ey(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function sp(i){return i.replace(d1,f1)}function f1(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sp(t)}var p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ty(i){return i.replace(p1,m1)}function m1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ny(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var g1={[na]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};function y1(i){return g1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x1={[ho]:"ENVMAP_MODE_REFRACTION"};function _1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v1={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[yg]:"ENVMAP_BLENDING_MIX",[xg]:"ENVMAP_BLENDING_ADD"};function b1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v1[i.combine]||"ENVMAP_BLENDING_NONE"}function M1(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=y1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_1(t),h=b1(t),d=c1(t),f=u1(s),p=r.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Il).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Il).join(`
`),m.length>0&&(m+=`
`)):(x=[ny(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),m=[ny(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ur?"#define TONE_MAPPING":"",t.toneMapping!==ur?ct.tonemapping_pars_fragment:"",t.toneMapping!==ur?o1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,s1("linearToOutputTexel",t.outputColorSpace),l1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Il).join(`
`)),a=sp(a),a=Qg(a,t),a=ey(a,t),o=sp(o),o=Qg(o,t),o=ey(o,t),a=ty(a),o=ty(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,E=g+m+o,M=Zg(r,r.VERTEX_SHADER,_),S=Zg(r,r.FRAGMENT_SHADER,E);r.attachShader(p,M),r.attachShader(p,S),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function A(R){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(p)||"",B=r.getShaderInfoLog(M)||"",Z=r.getShaderInfoLog(S)||"",P=D.trim(),j=B.trim(),te=Z.trim(),K=!0,ce=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,M,S);else{let Q=jg(r,M,"vertex"),I=jg(r,S,"fragment");Ye("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+Q+`
`+I)}else P!==""?Fe("WebGLProgram: Program Info Log:",P):(j===""||te==="")&&(ce=!1);ce&&(R.diagnostics={runnable:K,programLog:P,vertexShader:{log:j,prefix:x},fragmentShader:{log:te,prefix:m}})}r.deleteShader(M),r.deleteShader(S),y=new yo(r,p),v=h1(r,p)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(p,t1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var E1=0,ap=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new op(e),t.set(e,n)),n}},op=class{constructor(e){this.id=E1++,this.code=e,this.usedTimes=0}};function S1(i){return i===ys||i===Al||i===Rl}function T1(i,e,t,n,r,s){let a=new eo,o=new ap,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,v,C,R,D,B){let Z=R.fog,P=D.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,te=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,K=e.get(y.envMap||j,te),ce=d[y.type],Q=n.precision;y.precision!==null&&(Q=n.getMaxPrecision(y.precision),Q!==y.precision&&Fe("WebGLProgram.getParameters:",y.precision,"not supported, using",Q,"instead."));let I=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,F=I!==void 0?I.length:0,ne=0;P.morphAttributes.position!==void 0&&(ne=1),P.morphAttributes.normal!==void 0&&(ne=2),P.morphAttributes.color!==void 0&&(ne=3);let oe,W,re,_e;if(ce){let Te=fr[ce];oe=Te.vertexShader,W=Te.fragmentShader}else{oe=y.vertexShader,W=y.fragmentShader;let Te=o.getVertexShaderStage(y),xt=o.getFragmentShaderStage(y);o.update(y,Te,xt),re=Te.id,_e=xt.id}let ge=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Se=D.isInstancedMesh===!0,mt=D.isBatchedMesh===!0,Ve=!!y.map,lt=!!y.matcap,vt=!!K,Je=vt&&K.isPMREMTexture===!0,Rt=!!y.aoMap,rn=!!y.lightMap,Cn=!!y.bumpMap&&y.wireframe===!1,Yt=!!y.normalMap,mi=!!y.displacementMap,un=!!y.emissiveMap,Kn=!!y.metalnessMap,ii=!!y.roughnessMap,Dn=y.anisotropy>0,U=y.clearcoat>0,Sn=y.diffuseRoughness>0,Ct=y.dispersion>0,Ut=y.retroreflectivity>0,Ee=y.iridescence>0,sn=y.sheen>0,We=y.transmission>0,ie=Dn&&!!y.anisotropyMap,w=U&&!!y.clearcoatMap,b=U&&!!y.clearcoatNormalMap,N=U&&!!y.clearcoatRoughnessMap,V=Sn&&!!y.diffuseRoughnessMap,O=Ee&&!!y.iridescenceMap,$=Ee&&!!y.iridescenceThicknessMap,ae=sn&&!!y.sheenColorMap,H=sn&&!!y.sheenRoughnessMap,Y=!!y.specularMap,he=!!y.specularColorMap,k=!!y.specularIntensityMap,q=We&&!!y.transmissionMap,J=We&&!!y.thicknessMap,ue=!!y.gradientMap,me=!!y.alphaMap,se=y.alphaTest>0,Re=!!y.alphaHash,Ze=!!y.extensions,fe=ur;y.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Ue=Je?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,qe={shaderID:ce,shaderType:y.type,shaderName:y.name,vertexShader:oe,fragmentShader:W,defines:y.defines,customVertexShaderID:re,customFragmentShaderID:_e,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Q,batching:mt,batchingColor:mt&&D._colorsTexture!==null,instancing:Se,instancingColor:Se&&D.instanceColor!==null,instancingMorph:Se&&D.morphTexture!==null,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ve,matcap:lt,envMap:vt,envMapMode:vt&&K.mapping,envMapPMREM:Je,envMapMaxLod:Je?Ue.length-1:null,envMapSize:Je?Ue[0].width:null,aoMap:Rt,lightMap:rn,bumpMap:Cn,normalMap:Yt,displacementMap:mi,emissiveMap:un,normalMapObjectSpace:Yt&&y.normalMapType===Sg,normalMapTangentSpace:Yt&&y.normalMapType===la,packedNormalMap:Yt&&y.normalMapType===la&&S1(y.normalMap.format),metalnessMap:Kn,roughnessMap:ii,anisotropy:Dn,anisotropyMap:ie,clearcoat:U,clearcoatMap:w,clearcoatNormalMap:b,clearcoatRoughnessMap:N,diffuseRoughness:Sn,diffuseRoughnessMap:V,dispersion:Ct,retroreflection:Ut,iridescence:Ee,iridescenceMap:O,iridescenceThicknessMap:$,sheen:sn,sheenColorMap:ae,sheenRoughnessMap:H,specularMap:Y,specularColorMap:he,specularIntensityMap:k,transmission:We,transmissionMap:q,thicknessMap:J,gradientMap:ue,opaque:y.transparent===!1&&y.blending===uo&&y.alphaToCoverage===!1,alphaMap:me,alphaTest:se,alphaHash:Re,combine:y.combine,mapUv:Ve&&f(y.map.channel),aoMapUv:Rt&&f(y.aoMap.channel),lightMapUv:rn&&f(y.lightMap.channel),bumpMapUv:Cn&&f(y.bumpMap.channel),normalMapUv:Yt&&f(y.normalMap.channel),displacementMapUv:mi&&f(y.displacementMap.channel),emissiveMapUv:un&&f(y.emissiveMap.channel),metalnessMapUv:Kn&&f(y.metalnessMap.channel),roughnessMapUv:ii&&f(y.roughnessMap.channel),anisotropyMapUv:ie&&f(y.anisotropyMap.channel),clearcoatMapUv:w&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:O&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:$&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:H&&f(y.sheenRoughnessMap.channel),specularMapUv:Y&&f(y.specularMap.channel),specularColorMapUv:he&&f(y.specularColorMap.channel),specularIntensityMapUv:k&&f(y.specularIntensityMap.channel),transmissionMapUv:q&&f(y.transmissionMap.channel),thicknessMapUv:J&&f(y.thicknessMap.channel),alphaMapUv:me&&f(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Yt||Dn),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Ve||me),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&Yt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:ne,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:B.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ve&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===Dt,decodeVideoTextureEmissive:un&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===Dt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Rn,flipSided:y.side===Pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ze&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&y.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function x(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)v.push(C),v.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(v,y),g(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function m(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapPMREM),y.push(v.envMapMaxLod),y.push(v.envMapSize),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.diffuseRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.numLightProbeGrids),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function g(y,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let v=d[y.type],C;if(v){let R=fr[v];C=Ug.clone(R.uniforms)}else C=y.uniforms;return C}function E(y,v){let C=u.get(v);return C!==void 0?++C.usedTimes:(C=new M1(i,v,y,r),c.push(C),u.set(v,C)),C}function M(y){if(--y.usedTimes===0){let v=c.indexOf(y);c[v]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:A}}function w1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function A1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function iy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ry(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),e++,_}function l(d,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let E=o(d,f,p,x,m,g);p.transmission>0?n.push(E):p.transparent===!0?r.push(E):t.push(E)}function c(d,f,p,x,m,g){let _=o(d,f,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function u(d,f){t.length>1&&t.sort(d||A1),n.length>1&&n.sort(f||iy),r.length>1&&r.sort(f||iy)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function R1(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new ry,i.set(n,[a])):r>=s.length?(a=new ry,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function k1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new be};break;case"SpotLight":t={position:new L,direction:new L,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function C1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var I1=0;function L1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P1(i){let e=new k1,t=C1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let r=new L,s=new Ke,a=new Ke;function o(c){let u=0,h=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,_=0,E=0,M=0,S=0,A=0,y=0,v=0,C=0,R=0;c.sort(L1);for(let B=0,Z=c.length;B<Z;B++){let P=c[B],j=P.color,te=P.intensity,K=P.distance,ce=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ys?ce=P.shadow.map.texture:ce=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=j.r*te,h+=j.g*te,d+=j.b*te;else if(P.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(P.sh.coefficients[Q],te);R++}else if(P.isSunLight){let Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let I=P.shadow,F=t.get(P);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[p]=F,n.sunShadowMap[p]=ce;let ne=I.getViewportCount();for(let oe=0;oe<ne;oe++)n.sunShadowMatrix[x+oe]=I.getMatrix(oe),n.sunShadowCascade[x+oe]=I._cascadeData[oe];x+=ne,p++}n.sun[f]=Q,f++}else if(P.isDirectionalLight){let Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let I=P.shadow,F=t.get(P);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,n.directionalShadow[m]=F,n.directionalShadowMap[m]=ce,n.directionalShadowMatrix[m]=P.shadow.matrix,S++}n.directional[m]=Q,m++}else if(P.isSpotLight){let Q=e.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(j).multiplyScalar(te),Q.distance=K,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,n.spot[_]=Q;let I=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,I.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[_]=I.matrix,P.castShadow){let F=t.get(P);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=ce,y++}_++}else if(P.isRectAreaLight){let Q=e.get(P);Q.color.copy(j).multiplyScalar(te),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=Q,E++}else if(P.isPointLight){let Q=e.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){let I=P.shadow,F=t.get(P);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,F.shadowCameraNear=I.camera.near,F.shadowCameraFar=I.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=ce,n.pointShadowMatrix[g]=P.shadow.matrix,A++}n.point[g]=Q,g++}else if(P.isHemisphereLight){let Q=e.get(P);Q.skyColor.copy(P.color).multiplyScalar(te),Q.groundColor.copy(P.groundColor).multiplyScalar(te),n.hemi[M]=Q,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==E||D.hemiLength!==M||D.numSunShadows!==p||D.numDirectionalShadows!==S||D.numPointShadows!==A||D.numSpotShadows!==y||D.numSpotMaps!==v||D.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=E,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+v-C,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=_,D.rectAreaLength=E,D.hemiLength=M,D.numSunShadows=p,D.numDirectionalShadows=S,D.numPointShadows=A,D.numSpotShadows=y,D.numSpotMaps=v,D.numLightProbes=R,n.version=I1++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){let M=c[_];if(M.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),d++}else if(M.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function sy(i){let e=new P1(i),t=[],n=[],r=[];function s(h){u.camera=h,t.length=0,n.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function N1(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new sy(i),e.set(r,[o])):s>=a.length?(o=new sy(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var D1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`,U1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],O1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],ay=new Ke,Cl=new L,tp=new L;function B1(i,e,t){let n=new ps,r=new Oe,s=new Oe,a=new Ot,o=new fu,l=new pu,c={},u=t.maxTextureSize,h={[cr]:Pn,[Pn]:cr,[Rn]:Rn},d=new or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:D1,fragmentShader:z1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let g=this.type;this.render=function(A,y,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===j0&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ia),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let Z=g!==this.type;Z&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(j=>j.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,j=A.length;P<j;P++){let te=A[P],K=te.shadow;if(K===void 0){Fe("WebGLShadowMap:",te,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let ce=K.getFrameExtents();r.multiply(ce),s.copy(K.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ce.x),r.x=s.x*ce.x,K.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ce.y),r.y=s.y*ce.y,K.mapSize.y=s.y));let Q=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=Q,K.map===null||Z===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===co){if(te.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new _i(r.x,r.y,{format:ys,type:Zi,minFilter:xn,magFilter:xn,generateMipmaps:!1}),K.map.texture.name=te.name+".shadowMap",K.map.depthTexture=new Br(r.x,r.y,Ei),K.map.depthTexture.name=te.name+".shadowMapDepth",K.map.depthTexture.format=Nr,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Vt,K.map.depthTexture.magFilter=Vt}else te.isPointLight?(K.map=new Ll(r.x),K.map.depthTexture=new ul(r.x,qi)):(K.map=new _i(r.x,r.y),K.map.depthTexture=new Br(r.x,r.y,qi)),K.map.depthTexture.name=te.name+".shadowMap",K.map.depthTexture.format=Nr,this.type===na?(K.map.depthTexture.compareFunction=Q?Uf:zf,K.map.depthTexture.minFilter=xn,K.map.depthTexture.magFilter=xn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Vt,K.map.depthTexture.magFilter=Vt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==r.x||K.map.height!==r.y)&&K.map.setSize(r.x,r.y);let I=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();te.isPointLight!==!0&&K.updateMatrices(te,v);let F=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:v.layers;for(let ne=0;ne<I;ne++){let oe=K.getCamera(ne);if(te.isPointLight){let W=K.camera,re=K.matrix,_e=te.distance||W.far;_e!==W.far&&(W.far=_e,W.updateProjectionMatrix()),Cl.setFromMatrixPosition(te.matrixWorld),W.position.copy(Cl),tp.copy(W.position),tp.add(U1[ne]),W.up.copy(O1[ne]),W.lookAt(tp),W.updateMatrixWorld(),re.makeTranslation(-Cl.x,-Cl.y,-Cl.z),ay.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),K._frustum.setFromProjectionMatrix(ay,W.coordinateSystem,W.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(K.map),i.clear());let W=K.getViewport(ne);a.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),B.viewport(a)}n=K.getFrustum(ne),M(y,v,oe,te,F,this.type)}K.isPointLightShadow!==!0&&this.type===co&&_(K,v),K.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,D)};function _(A,y){let v=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new _i(r.x,r.y,{format:ys,type:Zi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(y,null,v,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(y,null,v,f,x,null)}function E(A,y,v,C){let R=null,D=v.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)R=D;else if(R=v.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let B=R.uuid,Z=y.uuid,P=c[B];P===void 0&&(P={},c[B]=P);let j=P[Z];j===void 0&&(j=R.clone(),P[Z]=j,y.addEventListener("dispose",S)),R=j}if(R.visible=y.visible,R.wireframe=y.wireframe,C===co?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:h[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=v}return R}function M(A,y,v,C,R,D){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===co)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld);let P=e.update(A),j=A.material;if(Array.isArray(j)){let te=P.groups;for(let K=0,ce=te.length;K<ce;K++){let Q=te[K],I=j[Q.materialIndex];if(I&&I.visible){let F=E(A,I,C,D);A.onBeforeShadow(i,A,y,v,P,F,Q),i.renderBufferDirect(v,null,P,F,A,Q),A.onAfterShadow(i,A,y,v,P,F,Q)}}}else if(j.visible){let te=E(A,j,C,D);A.onBeforeShadow(i,A,y,v,P,te,null),i.renderBufferDirect(v,null,P,te,A,null),A.onAfterShadow(i,A,y,v,P,te,null)}}let Z=A.children;for(let P=0,j=Z.length;P<j;P++)M(Z[P],y,v,C,R,D)}function S(A){A.target.removeEventListener("dispose",S);for(let v in c){let C=c[v],R=A.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function F1(i,e){function t(){let k=!1,q=new Ot,J=null,ue=new Ot(0,0,0,0);return{setMask:function(me){J!==me&&!k&&(i.colorMask(me,me,me,me),J=me)},setLocked:function(me){k=me},setClear:function(me,se,Re,Ze,fe){fe===!0&&(me*=Ze,se*=Ze,Re*=Ze),q.set(me,se,Re,Ze),ue.equals(q)===!1&&(i.clearColor(me,se,Re,Ze),ue.copy(q))},reset:function(){k=!1,J=null,ue.set(-1,0,0,0)}}}function n(){let k=!1,q=!1,J=null,ue=null,me=null;return{setReversed:function(se){if(q!==se){let Re=e.get("EXT_clip_control");se?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),q=se;let Ze=me;me=null,this.setClear(Ze)}},getReversed:function(){return q},setTest:function(se){se?pe(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(se){J!==se&&!k&&(i.depthMask(se),J=se)},setFunc:function(se){if(q&&(se=Ng[se]),ue!==se){switch(se){case Qc:i.depthFunc(i.NEVER);break;case eu:i.depthFunc(i.ALWAYS);break;case tu:i.depthFunc(i.LESS);break;case Ya:i.depthFunc(i.LEQUAL);break;case nu:i.depthFunc(i.EQUAL);break;case iu:i.depthFunc(i.GEQUAL);break;case ru:i.depthFunc(i.GREATER);break;case su:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=se}},setLocked:function(se){k=se},setClear:function(se){me!==se&&(me=se,q&&(se=1-se),i.clearDepth(se))},reset:function(){k=!1,J=null,ue=null,me=null,q=!1}}}function r(){let k=!1,q=null,J=null,ue=null,me=null,se=null,Re=null,Ze=null,fe=null;return{setTest:function(Ue){k||(Ue?pe(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(Ue){q!==Ue&&!k&&(i.stencilMask(Ue),q=Ue)},setFunc:function(Ue,qe,Te){(J!==Ue||ue!==qe||me!==Te)&&(i.stencilFunc(Ue,qe,Te),J=Ue,ue=qe,me=Te)},setOp:function(Ue,qe,Te){(se!==Ue||Re!==qe||Ze!==Te)&&(i.stencilOp(Ue,qe,Te),se=Ue,Re=qe,Ze=Te)},setLocked:function(Ue){k=Ue},setClear:function(Ue){fe!==Ue&&(i.clearStencil(Ue),fe=Ue)},reset:function(){k=!1,q=null,J=null,ue=null,me=null,se=null,Re=null,Ze=null,fe=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,E=null,M=null,S=null,A=null,y=null,v=new be(0,0,0),C=0,R=!1,D=null,B=null,Z=null,P=null,j=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ce=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(Q)[1]),K=ce>=1):Q.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),K=ce>=2);let I=null,F={},ne=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),W=new Ot().fromArray(ne),re=new Ot().fromArray(oe);function _e(k,q,J,ue){let me=new Uint8Array(4),se=i.createTexture();i.bindTexture(k,se),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<J;Re++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(q+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return se}let ge={};ge[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Ya),Cn(!1),Yt(gf),pe(i.CULL_FACE),Rt(ia);function pe(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Se(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function mt(k,q){return d[k]!==q?(i.bindFramebuffer(k,q),d[k]=q,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=q),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=q),!0):!1}function Ve(k,q){let J=p,ue=!1;if(k){J=f.get(q),J===void 0&&(J=[],f.set(q,J));let me=k.textures;if(J.length!==me.length||J[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Re=me.length;se<Re;se++)J[se]=i.COLOR_ATTACHMENT0+se;J.length=me.length,ue=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,ue=!0);ue&&i.drawBuffers(J)}function lt(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let vt={[ra]:i.FUNC_ADD,[eg]:i.FUNC_SUBTRACT,[tg]:i.FUNC_REVERSE_SUBTRACT};vt[ng]=i.MIN,vt[ig]=i.MAX;let Je={[rg]:i.ZERO,[sg]:i.ONE,[ag]:i.SRC_COLOR,[_f]:i.SRC_ALPHA,[dg]:i.SRC_ALPHA_SATURATE,[ug]:i.DST_COLOR,[lg]:i.DST_ALPHA,[og]:i.ONE_MINUS_SRC_COLOR,[vf]:i.ONE_MINUS_SRC_ALPHA,[hg]:i.ONE_MINUS_DST_COLOR,[cg]:i.ONE_MINUS_DST_ALPHA,[fg]:i.CONSTANT_COLOR,[pg]:i.ONE_MINUS_CONSTANT_COLOR,[mg]:i.CONSTANT_ALPHA,[gg]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(k,q,J,ue,me,se,Re,Ze,fe,Ue){if(k===ia){m===!0&&(Se(i.BLEND),m=!1);return}if(m===!1&&(pe(i.BLEND),m=!0),k!==Q0){if(k!==g||Ue!==R){if((_!==ra||S!==ra)&&(i.blendEquation(i.FUNC_ADD),_=ra,S=ra),Ue)switch(k){case uo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFunc(i.ONE,i.ONE);break;case yf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",k);break}else switch(k){case uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yf:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xf:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",k);break}E=null,M=null,A=null,y=null,v.set(0,0,0),C=0,g=k,R=Ue}return}me=me||q,se=se||J,Re=Re||ue,(q!==_||me!==S)&&(i.blendEquationSeparate(vt[q],vt[me]),_=q,S=me),(J!==E||ue!==M||se!==A||Re!==y)&&(i.blendFuncSeparate(Je[J],Je[ue],Je[se],Je[Re]),E=J,M=ue,A=se,y=Re),(Ze.equals(v)===!1||fe!==C)&&(i.blendColor(Ze.r,Ze.g,Ze.b,fe),v.copy(Ze),C=fe),g=k,R=!1}function rn(k,q){k.side===Rn?Se(i.CULL_FACE):pe(i.CULL_FACE);let J=k.side===Pn;q&&(J=!J),Cn(J),k.blending===uo&&k.transparent===!1?Rt(ia):Rt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let ue=k.stencilWrite;o.setTest(ue),ue&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),un(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Cn(k){D!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),D=k)}function Yt(k){k!==Z0?(pe(i.CULL_FACE),k!==B&&(k===gf?i.cullFace(i.BACK):k===J0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),B=k}function mi(k){k!==Z&&(K&&i.lineWidth(k),Z=k)}function un(k,q,J){k?(pe(i.POLYGON_OFFSET_FILL),(P!==q||j!==J)&&(P=q,j=J,a.getReversed()&&(q=-q,J=-J),i.polygonOffset(q,J))):Se(i.POLYGON_OFFSET_FILL)}function Kn(k){k?pe(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function ii(k){k===void 0&&(k=i.TEXTURE0+te-1),I!==k&&(i.activeTexture(k),I=k)}function Dn(k,q,J){J===void 0&&(I===null?J=i.TEXTURE0+te-1:J=I);let ue=F[J];ue===void 0&&(ue={type:void 0,texture:void 0},F[J]=ue),(ue.type!==k||ue.texture!==q)&&(I!==J&&(i.activeTexture(J),I=J),i.bindTexture(k,q||ge[k]),ue.type=k,ue.texture=q)}function U(){let k=F[I];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Sn(){try{i.compressedTexImage2D(...arguments)}catch(k){Ye("WebGLState:",k)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(k){Ye("WebGLState:",k)}}function Ut(){try{i.texSubImage2D(...arguments)}catch(k){Ye("WebGLState:",k)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(k){Ye("WebGLState:",k)}}function sn(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Ye("WebGLState:",k)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Ye("WebGLState:",k)}}function ie(){try{i.texStorage2D(...arguments)}catch(k){Ye("WebGLState:",k)}}function w(){try{i.texStorage3D(...arguments)}catch(k){Ye("WebGLState:",k)}}function b(){try{i.texImage2D(...arguments)}catch(k){Ye("WebGLState:",k)}}function N(){try{i.texImage3D(...arguments)}catch(k){Ye("WebGLState:",k)}}function V(k){return h[k]!==void 0?h[k]:i.getParameter(k)}function O(k,q){h[k]!==q&&(i.pixelStorei(k,q),h[k]=q)}function $(k){W.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),W.copy(k))}function ae(k){re.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),re.copy(k))}function H(k,q){let J=c.get(q);J===void 0&&(J=new WeakMap,c.set(q,J));let ue=J.get(k);ue===void 0&&(ue=i.getUniformBlockIndex(q,k.name),i.uniformBlockBinding(q,ue,ue),J.set(k,ue))}function Y(k,q,J){let me=c.get(q).get(k);l[me]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,J),l[me]=J)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},I=null,F={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,E=null,M=null,S=null,A=null,y=null,v=new be(0,0,0),C=0,R=!1,D=null,B=null,Z=null,P=null,j=null,W.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:pe,disable:Se,bindFramebuffer:mt,drawBuffers:Ve,useProgram:lt,setBlending:Rt,setMaterial:rn,setFlipSided:Cn,setCullFace:Yt,setLineWidth:mi,setPolygonOffset:un,setScissorTest:Kn,activeTexture:ii,bindTexture:Dn,unbindTexture:U,compressedTexImage2D:Sn,compressedTexImage3D:Ct,texImage2D:b,texImage3D:N,pixelStorei:O,getParameter:V,updateUBOMapping:H,uniformBlockBinding:Y,texStorage2D:ie,texStorage3D:w,texSubImage2D:Ut,texSubImage3D:Ee,compressedTexSubImage2D:sn,compressedTexSubImage3D:We,scissor:$,viewport:ae,reset:he}}function H1(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(w=>p.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,b){return m?new OffscreenCanvas(w,b):Ja("canvas")}function _(w,b,N){let V=1,O=ie(w);if((O.width>N||O.height>N)&&(V=N/Math.max(O.width,O.height)),V<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let $=Math.floor(V*O.width),ae=Math.floor(V*O.height);d===void 0&&(d=g($,ae));let H=b?g($,ae):d;return H.width=$,H.height=ae,H.getContext("2d").drawImage(w,0,0,$,ae),Fe("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+$+"x"+ae+")."),H}else return"data"in w&&Fe("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),w;return w}function E(w){return w.generateMipmaps}function M(w){i.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,b,N,V,O,$=!1){if(w!==null){if(i[w]!==void 0)return i[w];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ae;V&&(ae=e.get("EXT_texture_norm16"),ae||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=b;if(b===i.RED&&(N===i.FLOAT&&(H=i.R32F),N===i.HALF_FLOAT&&(H=i.R16F),N===i.UNSIGNED_BYTE&&(H=i.R8),N===i.UNSIGNED_SHORT&&ae&&(H=ae.R16_EXT),N===i.SHORT&&ae&&(H=ae.R16_SNORM_EXT)),b===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(H=i.R8UI),N===i.UNSIGNED_SHORT&&(H=i.R16UI),N===i.UNSIGNED_INT&&(H=i.R32UI),N===i.BYTE&&(H=i.R8I),N===i.SHORT&&(H=i.R16I),N===i.INT&&(H=i.R32I)),b===i.RG&&(N===i.FLOAT&&(H=i.RG32F),N===i.HALF_FLOAT&&(H=i.RG16F),N===i.UNSIGNED_BYTE&&(H=i.RG8),N===i.UNSIGNED_SHORT&&ae&&(H=ae.RG16_EXT),N===i.SHORT&&ae&&(H=ae.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(H=i.RG8UI),N===i.UNSIGNED_SHORT&&(H=i.RG16UI),N===i.UNSIGNED_INT&&(H=i.RG32UI),N===i.BYTE&&(H=i.RG8I),N===i.SHORT&&(H=i.RG16I),N===i.INT&&(H=i.RG32I)),b===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(H=i.RGB8UI),N===i.UNSIGNED_SHORT&&(H=i.RGB16UI),N===i.UNSIGNED_INT&&(H=i.RGB32UI),N===i.BYTE&&(H=i.RGB8I),N===i.SHORT&&(H=i.RGB16I),N===i.INT&&(H=i.RGB32I)),b===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),N===i.UNSIGNED_INT&&(H=i.RGBA32UI),N===i.BYTE&&(H=i.RGBA8I),N===i.SHORT&&(H=i.RGBA16I),N===i.INT&&(H=i.RGBA32I)),b===i.RGB&&(N===i.UNSIGNED_SHORT&&ae&&(H=ae.RGB16_EXT),N===i.SHORT&&ae&&(H=ae.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),b===i.RGBA){let Y=$?Qo:st.getTransfer(O);N===i.FLOAT&&(H=i.RGBA32F),N===i.HALF_FLOAT&&(H=i.RGBA16F),N===i.UNSIGNED_BYTE&&(H=Y===Dt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&ae&&(H=ae.RGBA16_EXT),N===i.SHORT&&ae&&(H=ae.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function y(w,b){let N;return w?b===null||b===qi||b===oa?N=i.DEPTH24_STENCIL8:b===Ei?N=i.DEPTH32F_STENCIL8:b===po&&(N=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qi||b===oa?N=i.DEPTH_COMPONENT24:b===Ei?N=i.DEPTH_COMPONENT32F:b===po&&(N=i.DEPTH_COMPONENT16),N}function v(w,b){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Vt&&w.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function C(w){let b=new WeakRef(w);n.get(w).__ref=b,p.add(b),x.register(w,b,b)}function R(w){let b=n.get(w).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function D(w){Z(w.target)}function B(w){P(w.target)}function Z(w){w.removeEventListener("dispose",D),R(w),te(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function P(w){w.removeEventListener("dispose",B),R(w),ce(w)}function j(){for(let w of p){let b=w.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):Z(b))}p.clear(),h.clear()}function te(w){let b=n.get(w);if(b.__webglInit===void 0)return;let N=w.source,V=f.get(N);if(V){let O=V[b.__cacheKey];O.usedTimes--,O.usedTimes===0&&K(w),Object.keys(V).length===0&&f.delete(N)}n.remove(w)}function K(w){let b=n.get(w);i.deleteTexture(b.__webglTexture);let N=w.source,V=f.get(N);delete V[b.__cacheKey],a.memory.textures--}function ce(w){let b=n.get(w);b.__depthDisposeCallback&&b.__depthDisposeCallback();let N=w.depthTexture;if(N&&N.renderTarget===w&&Z(N),w.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(b.__webglFramebuffer[O]))for(let $=0;$<b.__webglFramebuffer[O].length;$++)i.deleteFramebuffer(b.__webglFramebuffer[O][$]);else i.deleteFramebuffer(b.__webglFramebuffer[O]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[O])}else{if(Array.isArray(b.__webglFramebuffer))for(let O=0;O<b.__webglFramebuffer.length;O++)i.deleteFramebuffer(b.__webglFramebuffer[O]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let O=0;O<b.__webglColorRenderbuffer.length;O++)b.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[O]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=w.textures;for(let O=0,$=V.length;O<$;O++){let ae=n.get(V[O]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove(V[O])}n.remove(w)}let Q=0;function I(){Q=0}function F(){return Q}function ne(w){Q=w}function oe(){let w=Q;return w>=r.maxTextures&&Fe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),Q+=1,w}function W(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.mipmapsAutoUpdate),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function re(w,b){let N=n.get(w);if(w.isVideoTexture&&sn(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&N.__version!==w.version){let V=w.image;if(V===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{rn(N,w,b);return}}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+b)}function _e(w,b){let N=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){rn(N,w,b);return}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+b)}function ge(w,b){let N=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){rn(N,w,b);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+b)}function pe(w,b){let N=n.get(w);if(w.version>0&&N.__version!==w.version){Cn(N,w,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+b)}let Se={[ds]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},mt={[Vt]:i.NEAREST,[Au]:i.NEAREST_MIPMAP_NEAREST,[aa]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},Ve={[wg]:i.NEVER,[Of]:i.ALWAYS,[Ag]:i.LESS,[zf]:i.LEQUAL,[Rg]:i.EQUAL,[Uf]:i.GEQUAL,[kg]:i.GREATER,[Cg]:i.NOTEQUAL};function lt(w,b){if(b.type===Ei&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===xn||b.magFilter===fo||b.magFilter===aa||b.magFilter===Ni||b.minFilter===xn||b.minFilter===fo||b.minFilter===aa||b.minFilter===Ni)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Se[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Se[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Se[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,mt[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,mt[b.minFilter]),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ve[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Vt||b.minFilter!==aa&&b.minFilter!==Ni||b.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function vt(w,b){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",D),C(b));let V=b.source,O=f.get(V);O===void 0&&(O={},f.set(V,O));let $=W(b);if($!==w.__cacheKey){O[$]===void 0&&(O[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),O[$].usedTimes++;let ae=O[w.__cacheKey];ae!==void 0&&(O[w.__cacheKey].usedTimes--,ae.usedTimes===0&&K(b)),w.__cacheKey=$,w.__webglTexture=O[$].texture}return N}function Je(w,b,N){return Math.floor(Math.floor(w/N)/b)}function Rt(w,b,N,V){let $=w.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,N,V,b.data);else{$.sort((k,q)=>k.start-q.start);let ae=0;for(let k=1;k<$.length;k++){let q=$[ae],J=$[k],ue=q.start+q.count,me=Je(J.start,b.width,4),se=Je(q.start,b.width,4);J.start<=ue+1&&me===se&&Je(J.start+J.count-1,b.width,4)===me?q.count=Math.max(q.count,J.start+J.count-q.start):(++ae,$[ae]=J)}$.length=ae+1;let H=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let k=0,q=$.length;k<q;k++){let J=$[k],ue=Math.floor(J.start/4),me=Math.ceil(J.count/4),se=ue%b.width,Re=Math.floor(ue/b.width),Ze=me,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,se,Re,Ze,fe,N,V,b.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,H),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function rn(w,b,N){let V=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(V=i.TEXTURE_3D);let O=vt(w,b),$=b.source;t.bindTexture(V,w.__webglTexture,i.TEXTURE0+N);let ae=n.get($);if($.version!==ae.__version||O===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let fe=st.getPrimaries(st.workingColorSpace),Ue=b.colorSpace===qr?null:st.getPrimaries(b.colorSpace),qe=b.colorSpace===qr||fe===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Y=_(b.image,!1,r.maxTextureSize);Y=We(b,Y);let he=s.convert(b.format,b.colorSpace),k=s.convert(b.type),q=A(b.internalFormat,he,k,b.normalized,b.colorSpace,b.isVideoTexture);lt(V,b);let J,ue=b.mipmaps,me=b.isVideoTexture!==!0,se=ae.__version===void 0||O===!0,Re=$.dataReady,Ze=v(b,Y);if(b.isDepthTexture)q=y(b.format===Yr,b.type),se&&(me?t.texStorage2D(i.TEXTURE_2D,1,q,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,q,Y.width,Y.height,0,he,k,null));else if(b.isDataTexture)if(ue.length>0){me&&se&&t.texStorage2D(i.TEXTURE_2D,Ze,q,ue[0].width,ue[0].height);for(let fe=0,Ue=ue.length;fe<Ue;fe++)J=ue[fe],me?Re&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,J.width,J.height,he,k,J.data):t.texImage2D(i.TEXTURE_2D,fe,q,J.width,J.height,0,he,k,J.data);b.generateMipmaps=!1}else me?(se&&t.texStorage2D(i.TEXTURE_2D,Ze,q,Y.width,Y.height),Re&&Rt(b,Y,he,k)):t.texImage2D(i.TEXTURE_2D,0,q,Y.width,Y.height,0,he,k,Y.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){me&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,q,ue[0].width,ue[0].height,Y.depth);for(let fe=0,Ue=ue.length;fe<Ue;fe++)if(J=ue[fe],b.format!==Hn)if(he!==null)if(me){if(Re)if(b.layerUpdates.size>0){let qe=Yf(J.width,J.height,b.format,b.type);for(let Te of b.layerUpdates){let xt=J.data.subarray(Te*qe/J.data.BYTES_PER_ELEMENT,(Te+1)*qe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Te,J.width,J.height,1,he,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,J.width,J.height,Y.depth,he,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,q,J.width,J.height,Y.depth,0,J.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,J.width,J.height,Y.depth,he,k,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,q,J.width,J.height,Y.depth,0,he,k,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{me&&se&&t.texStorage2D(i.TEXTURE_2D,Ze,q,ue[0].width,ue[0].height);for(let fe=0,Ue=ue.length;fe<Ue;fe++)J=ue[fe],b.format!==Hn?he!==null?me?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,J.width,J.height,he,J.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,q,J.width,J.height,0,J.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Re&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,J.width,J.height,he,k,J.data):t.texImage2D(i.TEXTURE_2D,fe,q,J.width,J.height,0,he,k,J.data)}else if(b.isDataArrayTexture)if(me){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,q,Y.width,Y.height,Y.depth),Re)if(b.layerUpdates.size>0){let fe=Yf(Y.width,Y.height,b.format,b.type);for(let Ue of b.layerUpdates){let qe=Y.data.subarray(Ue*fe/Y.data.BYTES_PER_ELEMENT,(Ue+1)*fe/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,Y.width,Y.height,1,he,k,qe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,he,k,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,q,Y.width,Y.height,Y.depth,0,he,k,Y.data);else if(b.isData3DTexture)me?(se&&t.texStorage3D(i.TEXTURE_3D,Ze,q,Y.width,Y.height,Y.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,he,k,Y.data)):t.texImage3D(i.TEXTURE_3D,0,q,Y.width,Y.height,Y.depth,0,he,k,Y.data);else if(b.isFramebufferTexture){if(se)if(me)t.texStorage2D(i.TEXTURE_2D,Ze,q,Y.width,Y.height);else{let fe=Y.width,Ue=Y.height;for(let qe=0;qe<Ze;qe++)t.texImage2D(i.TEXTURE_2D,qe,q,fe,Ue,0,he,k,null),fe>>=1,Ue>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let fe=i.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),Y.parentNode!==fe){fe.appendChild(Y),h.add(b),fe.onpaint=Ue=>{let qe=Ue.changedElements;for(let Te of h)qe.includes(Te.image)&&(Te.needsUpdate=!0)},fe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Y);else{let qe=i.RGBA,Te=i.RGBA,xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qe,Te,xt,Y)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(me&&se){let fe=ie(ue[0]);t.texStorage2D(i.TEXTURE_2D,Ze,q,fe.width,fe.height)}for(let fe=0,Ue=ue.length;fe<Ue;fe++)J=ue[fe],me?Re&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,he,k,J):t.texImage2D(i.TEXTURE_2D,fe,q,he,k,J);b.generateMipmaps=!1}else if(me){if(se){let fe=ie(Y);t.texStorage2D(i.TEXTURE_2D,Ze,q,fe.width,fe.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,k,Y)}else t.texImage2D(i.TEXTURE_2D,0,q,he,k,Y);E(b)&&b.mipmapsAutoUpdate===!0&&M(V),ae.__version=$.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function Cn(w,b,N){if(b.image.length!==6)return;let V=vt(w,b),O=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+N);let $=n.get(O);if(O.version!==$.__version||V===!0){t.activeTexture(i.TEXTURE0+N);let ae=st.getPrimaries(st.workingColorSpace),H=b.colorSpace===qr?null:st.getPrimaries(b.colorSpace),Y=b.colorSpace===qr||ae===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let he=b.isCompressedTexture||b.image[0].isCompressedTexture,k=b.image[0]&&b.image[0].isDataTexture,q=[];for(let Te=0;Te<6;Te++)!he&&!k?q[Te]=_(b.image[Te],!0,r.maxCubemapSize):q[Te]=k?b.image[Te].image:b.image[Te],q[Te]=We(b,q[Te]);let J=q[0],ue=s.convert(b.format,b.colorSpace),me=s.convert(b.type),se=A(b.internalFormat,ue,me,b.normalized,b.colorSpace),Re=b.isVideoTexture!==!0,Ze=$.__version===void 0||V===!0,fe=O.dataReady,Ue=v(b,J);lt(i.TEXTURE_CUBE_MAP,b);let qe;if(b.isDepthTexture){if(se=y(b.format===Yr,b.type),Ze)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,J.width,J.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,se,J.width,J.height,0,ue,me,null)}else if(he){Re&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,se,J.width,J.height);for(let Te=0;Te<6;Te++){qe=q[Te].mipmaps;for(let xt=0;xt<qe.length;xt++){let jt=qe[xt];b.format!==Hn?ue!==null?Re?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt,0,0,jt.width,jt.height,ue,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt,se,jt.width,jt.height,0,jt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt,0,0,jt.width,jt.height,ue,me,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt,se,jt.width,jt.height,0,ue,me,jt.data)}}}else{if(qe=b.mipmaps,Re&&Ze){qe.length>0&&Ue++;let Te=ie(q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,se,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(k){Re?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,q[Te].width,q[Te].height,ue,me,q[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,se,q[Te].width,q[Te].height,0,ue,me,q[Te].data);for(let xt=0;xt<qe.length;xt++){let Vi=qe[xt].image[Te].image;Re?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt+1,0,0,Vi.width,Vi.height,ue,me,Vi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt+1,se,Vi.width,Vi.height,0,ue,me,Vi.data)}}else{Re?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ue,me,q[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,se,ue,me,q[Te]);for(let xt=0;xt<qe.length;xt++){let jt=qe[xt];Re?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt+1,0,0,ue,me,jt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,xt+1,se,ue,me,jt.image[Te])}}}E(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),$.__version=O.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function Yt(w,b,N,V,O,$){let ae=s.convert(N.format,N.colorSpace),H=s.convert(N.type),Y=A(N.internalFormat,ae,H,N.normalized,N.colorSpace),he=n.get(b),k=n.get(N);if(k.__renderTarget=b,!he.__hasExternalTextures){let q=Math.max(1,b.width>>$),J=Math.max(1,b.height>>$);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?t.texImage3D(O,$,Y,q,J,b.depth,0,ae,H,null):t.texImage2D(O,$,Y,q,J,0,ae,H,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Ee(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,O,k.__webglTexture,0,Ut(b)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,O,k.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function mi(w,b,N){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer){let V=b.depthTexture,O=V&&V.isDepthTexture?V.type:null,$=y(b.stencilBuffer,O),ae=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(b),$,b.width,b.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(b),$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,w)}else{let V=b.textures;for(let O=0;O<V.length;O++){let $=V[O],ae=s.convert($.format,$.colorSpace),H=s.convert($.type),Y=A($.internalFormat,ae,H,$.normalized,$.colorSpace);Ee(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(b),Y,b.width,b.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(b),Y,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Y,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function un(w,b,N){let V=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let O=n.get(b.depthTexture);O.__renderTarget=b;let $=V?b.depthTexture.image[0]:b.depthTexture.image;(!O.__webglTexture||$.width!==b.width||$.height!==b.height)&&($.width=b.width,$.height=b.height,b.depthTexture.needsUpdate=!0),V?pe(b.depthTexture,0):re(b.depthTexture,0);let ae=O.__webglTexture,H=Ut(b),Y=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,he=b.depthTexture.format===Yr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Nr)Ee(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Y,ae,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,he,Y,ae,0);else if(b.depthTexture.format===Yr)Ee(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Y,ae,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,he,Y,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kn(w){let b=n.get(w),N=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let V=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),V){let O=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,V.removeEventListener("dispose",O)};V.addEventListener("dispose",O),b.__depthDisposeCallback=O}b.__boundDepthTexture=V}if(w.depthTexture&&!b.__autoAllocateDepthBuffer)if(N)for(let V=0;V<6;V++)un(b.__webglFramebuffer[V],w,V);else w.texture.mipmaps.length>0?un(b.__webglFramebuffer[0],w,0):un(b.__webglFramebuffer,w,0);else if(N){b.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[V]),b.__webglDepthbuffer[V]===void 0)b.__webglDepthbuffer[V]=i.createRenderbuffer(),mi(b.__webglDepthbuffer[V],w,!1);else{let O=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,$)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),mi(b.__webglDepthbuffer,w,!1);else{let O=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ii(w,b,N){let V=n.get(w);b!==void 0&&Yt(V.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Kn(w)}function Dn(w){let b=w.texture,N=n.get(w),V=n.get(b);w.addEventListener("dispose",B),C(w);let O=w.textures,$=w.isWebGLCubeRenderTarget===!0,ae=O.length>1;if(ae||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=b.version,a.memory.textures++),$){N.__webglFramebuffer=[];for(let H=0;H<6;H++)if(b.mipmaps.length>0){N.__webglFramebuffer[H]=[];for(let Y=0;Y<b.mipmaps.length;Y++)N.__webglFramebuffer[H][Y]=i.createFramebuffer()}else N.__webglFramebuffer[H]=i.createFramebuffer()}else{if(b.mipmaps.length>0){N.__webglFramebuffer=[];for(let H=0;H<b.mipmaps.length;H++)N.__webglFramebuffer[H]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(ae)for(let H=0,Y=O.length;H<Y;H++){let he=n.get(O[H]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Ee(w)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let H=0;H<O.length;H++){let Y=O[H];N.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[H]);let he=s.convert(Y.format,Y.colorSpace),k=s.convert(Y.type),q=A(Y.internalFormat,he,k,Y.normalized,Y.colorSpace,w.isXRRenderTarget===!0),J=Ut(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,N.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),mi(N.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),lt(i.TEXTURE_CUBE_MAP,b);for(let H=0;H<6;H++)if(b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)Yt(N.__webglFramebuffer[H][Y],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Y);else Yt(N.__webglFramebuffer[H],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);E(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let H=0,Y=O.length;H<Y;H++){let he=O[H],k=n.get(he),q=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(q=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,k.__webglTexture),lt(q,he),Yt(N.__webglFramebuffer,w,he,i.COLOR_ATTACHMENT0+H,q,0),E(he)&&M(q)}t.unbindTexture()}else{let H=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(H=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,V.__webglTexture),lt(H,b),b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)Yt(N.__webglFramebuffer[Y],w,b,i.COLOR_ATTACHMENT0,H,Y);else Yt(N.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,H,0);E(b)?M(H):b.mipmaps.length>0&&i.texParameteri(H,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Kn(w)}function U(w){let b=w.textures;for(let N=0,V=b.length;N<V;N++){let O=b[N];if(E(O)&&O.mipmapsAutoUpdate===!0){let $=S(w),ae=n.get(O).__webglTexture;t.bindTexture($,ae),M($),t.unbindTexture()}}}let Sn=[];function Ct(w){if(w.samples>0){if(Ee(w)===!1){let b=w.textures,N=w.width,V=w.height,O=i.COLOR_BUFFER_BIT,$=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(w),H=b.length>1;if(H)for(let he=0;he<b.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let he=0;he<b.length;he++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[he]);let k=n.get(b[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,N,V,0,0,N,V,O,i.NEAREST),l===!0&&(Sn.length=0,Sn.push(i.COLOR_ATTACHMENT0+he),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Sn.push($),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Sn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let he=0;he<b.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,ae.__webglColorRenderbuffer[he]);let k=n.get(b[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ut(w){return Math.min(r.maxSamples,w.samples)}function Ee(w){let b=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function sn(w){let b=a.render.frame;u.get(w)!==b&&(u.set(w,b),w.update())}function We(w,b){let N=w.colorSpace,V=w.format,O=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==Ln&&N!==qr&&(st.getTransfer(N)===Dt?(V!==Hn||O!==li)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",N)),b}function ie(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=I,this.getTextureUnits=F,this.setTextureUnits=ne,this.setTexture2D=re,this.setTexture2DArray=_e,this.setTexture3D=ge,this.setTextureCube=pe,this.rebindTextures=ii,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Kn,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=Ee,this.dispose=j}function G1(i,e){function t(n,r=qr){let s,a=st.getTransfer(r);if(n===li)return i.UNSIGNED_BYTE;if(n===ku)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===If)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kf)return i.BYTE;if(n===Cf)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===Ru)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Ei)return i.FLOAT;if(n===Zi)return i.HALF_FLOAT;if(n===Pf)return i.ALPHA;if(n===Nf)return i.RGB;if(n===Hn)return i.RGBA;if(n===Nr)return i.DEPTH_COMPONENT;if(n===Yr)return i.DEPTH_STENCIL;if(n===Iu)return i.RED;if(n===Lu)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===Pu)return i.RG_INTEGER;if(n===Nu)return i.RGBA_INTEGER;if(n===El||n===Sl||n===Tl||n===wl)if(a===Dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===El)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===El)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Du||n===zu||n===Uu||n===Ou)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Du)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ou)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bu||n===Fu||n===Hu||n===Gu||n===Vu||n===Al||n===Wu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Bu||n===Fu)return a===Dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Hu)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gu)return s.COMPRESSED_R11_EAC;if(n===Vu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Al)return s.COMPRESSED_RG11_EAC;if(n===Wu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xu||n===$u||n===Ku||n===Yu||n===qu||n===Zu||n===Ju||n===ju||n===Qu||n===eh||n===th||n===nh||n===ih||n===rh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xu)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$u)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ku)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yu)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qu)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zu)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ju)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ju)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qu)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eh)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===th)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sh||n===ah||n===oh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===sh)return a===Dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===ch||n===Rl||n===uh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===lh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var V1=`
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

}`,lp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new or({vertexShader:V1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ye(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cp=class extends Yi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new lp,g={},_=t.getContextAttributes(),E=null,M=null,S=[],A=[],y=new Oe,v=null,C=null,R=new yn;R.viewport=new Ot;let D=new yn;D.viewport=new Ot;let B=[R,D],Z=new bu,P=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let re=S[W];return re===void 0&&(re=new to,S[W]=re),re.getTargetRaySpace()},this.getControllerGrip=function(W){let re=S[W];return re===void 0&&(re=new to,S[W]=re),re.getGripSpace()},this.getHand=function(W){let re=S[W];return re===void 0&&(re=new to,S[W]=re),re.getHandSpace()};function te(W){let re=A.indexOf(W.inputSource);if(re===-1)return;let _e=S[re];_e!==void 0&&(_e.update(W.inputSource,W.frame,c||a),_e.dispatchEvent({type:W.type,data:W.inputSource}))}function K(){r.removeEventListener("select",te),r.removeEventListener("selectstart",te),r.removeEventListener("selectend",te),r.removeEventListener("squeeze",te),r.removeEventListener("squeezestart",te),r.removeEventListener("squeezeend",te),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",ce);for(let W=0;W<S.length;W++){let re=A[W];re!==null&&(A[W]=null,S[W].disconnect(re))}P=null,j=null,m.reset();for(let W in g)delete g[W];if(e.setRenderTarget(E),f=null,d=null,h=null,r=null,M=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(y.width,y.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",te),r.addEventListener("selectstart",te),r.addEventListener("selectend",te),r.addEventListener("squeeze",te),r.addEventListener("squeezestart",te),r.addEventListener("squeezeend",te),r.addEventListener("end",K),r.addEventListener("inputsourceschange",ce),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,ge=null,pe=null;_.depth&&(pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=_.stencil?Yr:Nr,ge=_.stencil?oa:qi);let Se={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Se),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new _i(d.textureWidth,d.textureHeight,{format:Hn,type:li,depthTexture:new Br(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,_e),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new _i(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ce(W){for(let re=0;re<W.removed.length;re++){let _e=W.removed[re],ge=A.indexOf(_e);ge>=0&&(A[ge]=null,S[ge].disconnect(_e))}for(let re=0;re<W.added.length;re++){let _e=W.added[re],ge=A.indexOf(_e);if(ge===-1){for(let Se=0;Se<S.length;Se++)if(Se>=A.length){A.push(_e),ge=Se;break}else if(A[Se]===null){A[Se]=_e,ge=Se;break}if(ge===-1)break}let pe=S[ge];pe&&pe.connect(_e)}}function Q(W,re){re===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(re.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let re=W.near,_e=W.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),Z.near=D.near=R.near=re,Z.far=D.far=R.far=_e,(P!==Z.near||j!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),P=Z.near,j=Z.far),Z.layers.mask=W.layers.mask|6,R.layers.mask=Z.layers.mask&-5,D.layers.mask=Z.layers.mask&-3;let ge=W.parent,pe=Z.cameras;Q(Z,ge);for(let Se=0;Se<pe.length;Se++)Q(pe[Se],ge);Z.projectionMatrix.copy(R.projectionMatrix),Z.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),I(W,Z,ge)};function I(W,re,_e){_e===null?W.matrix.copy(re.matrixWorld):(W.matrix.copy(_e.matrixWorld),W.matrix.invert(),W.matrix.multiply(re.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(re.projectionMatrix),W.projectionMatrixInverse.copy(re.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ws*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(W){return g[W]};let F=null;function ne(W,re){if(u=re.getViewerPose(c||a),p=re,u!==null){let _e=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ge=!1;_e.length!==Z.cameras.length&&(Z.cameras.length=0,ge=!0);for(let Ve=0;Ve<_e.length;Ve++){let lt=_e[Ve],vt=null;if(f!==null)vt=f.getViewport(lt);else{let Rt=h.getViewSubImage(d,lt);vt=Rt.viewport,Ve===0&&(e.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(M))}let Je=B[Ve];Je===void 0&&(Je=new yn,Je.layers.enable(Ve),Je.viewport=new Ot,B[Ve]=Je),Je.matrix.fromArray(lt.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(lt.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(vt.x,vt.y,vt.width,vt.height),Ve===0&&(Z.matrix.copy(Je.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),ge===!0&&Z.cameras.push(Je)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ve=h.getDepthInformation(_e[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,r.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ve=0;Ve<_e.length;Ve++){let lt=_e[Ve].camera;if(lt){let vt=g[lt];vt||(vt=new hl,g[lt]=vt);let Je=h.getCameraImage(lt);vt.sourceTexture=Je}}}}for(let _e=0;_e<S.length;_e++){let ge=A[_e],pe=S[_e];ge!==null&&pe!==void 0&&pe.update(ge,re,c||a)}F&&F(W,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}let oe=new oy;oe.setAnimationLoop(ne),this.setAnimationLoop=function(W){F=W},this.dispose=function(){}}},X1=new Ke,yy=new je;yy.set(-1,0,0,0,1,0,0,0,1);function $1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Xf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,_,E,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),h(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),E=_.envMap,M=_.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(X1.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yy),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function K1(i,e,t,n){let r={},s={};function a(_,E){let M=E.program;n.uniformBlockBinding(_,M,r[_.id])}function o(_,E){let M=r[_.id];M===void 0&&(p(_),M=l(_),r[_.id]=M,_.addEventListener("dispose",m));let S=E.program;n.updateUBOMapping(_,S);let A=e.render.frame;s[_.id]!==A&&(c(_),s[_.id]=A)}function l(_){let E=i.createBuffer(),M=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(_){let E=r[_.id],M=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,y=M.length;A<y;A++){let v=M[A];if(Array.isArray(v))for(let C=0,R=v.length;C<R;C++)u(v[C],A,C,S);else u(v,A,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,E,M,S){if(d(_,E,M,S)===!0){let A=_.__offset,y=_.value;if(Array.isArray(y)){let v=0;for(let C=0;C<y.length;C++){let R=y[C],D=x(R,!0);h(R,_.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,_.__data)}}function h(_,E,M){typeof _=="number"||typeof _=="boolean"?E[M]=_:_.isMatrix3?(E[M]=_.elements[0],E[M+1]=_.elements[1],E[M+2]=_.elements[2],E[M+3]=0,E[M+4]=_.elements[3],E[M+5]=_.elements[4],E[M+6]=_.elements[5],E[M+7]=0,E[M+8]=_.elements[6],E[M+9]=_.elements[7],E[M+10]=_.elements[8],E[M+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-M),M):_.toArray(E,M)}function d(_,E,M,S){let A=_.value,y=E+"_"+M;if(Array.isArray(A)){S[y]===void 0&&(S[y]=[]);let v=S[y],C=!1;for(let R=0;R<A.length;R++)f(A[R],v,R)===!0&&(C=!0);return C}return f(A,S,y)}function f(_,E,M){if(E[M]===void 0)return typeof _=="number"||typeof _=="boolean"?E[M]=_:ArrayBuffer.isView(_)?E[M]=_.slice():E[M]=_.clone(),!0;{let S=E[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return E[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let E=_.uniforms,M=0,S=16;for(let y=0,v=E.length;y<v;y++){let C=Array.isArray(E[y])?E[y]:[E[y]];for(let R=0,D=C.length;R<D;R++){let B=C[R],Z=Array.isArray(B.value)?B.value:[B.value],P=Array.isArray(E[y])||Array.isArray(B.value),j=M;for(let K=0,ce=Z.length;K<ce;K++){let Q=Z[K],I=x(Q,P),F=M%S,ne=F%I.boundary,oe=F+ne;M+=ne,oe!==0&&S-oe<I.storage&&(M+=S-oe),K===0&&(j=M),M+=I.storage}let te=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new te((M-j)/Float32Array.BYTES_PER_ELEMENT),B.__offset=j}}let A=M%S;return A>0&&(M+=S-A),_.__size=M,_.__cache={},this}function x(_,E){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let E=_.target;E.removeEventListener("dispose",m),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function g(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:g}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dr=null;function q1(){return dr===null&&(dr=new sr(Y1,16,16,ys,Zi),dr.name="DFG_LUT",dr.minFilter=xn,dr.magFilter=xn,dr.wrapS=Ii,dr.wrapT=Ii,dr.generateMipmaps=!1,dr.needsUpdate=!0),dr}var xo=class{constructor(e={}){let{canvas:t=Ig(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=li}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Nu,Pu,Lu]),g=new Set([li,qi,po,oa,ku,Cu]),_=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,A=null,y=[],v=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,B=null,Z=null,P=null,j=null;this._outputColorSpace=Ft;let te=0,K=0,ce=null,Q=-1,I=null,F=new Ot,ne=new Ot,oe=null,W=new be(0),re=0,_e=t.width,ge=t.height,pe=1,Se=null,mt=null,Ve=new Ot(0,0,_e,ge),lt=new Ot(0,0,_e,ge),vt=!1,Je=new ps,Rt=new cu,rn=!1,Cn=!1,Yt=new Ke,mi=new L,un=new Ot,Kn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ii=!1;function Dn(){return ce===null?pe:1}let U=n;function Sn(T,z){return t.getContext(T,z)}let Ct,Ut,Ee,sn,We,ie,w,b,N,V,O,$,ae,H,Y,he,k,q,J,ue,me,se,Re;try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),U===null){let z="webgl2";if(U=Sn(z,T),U===null)throw Sn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(T){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ye("WebGLRenderer: "+T.message),T}function Ze(){Ct=new aS(U),Ct.init(),me=new G1(U,Ct),Ut=new qE(U,Ct,e,me),Ee=new F1(U,Ct),Ut.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),Z=U.createFramebuffer(),P=U.createFramebuffer(),j=U.createFramebuffer(),sn=new cS(U),We=new w1,ie=new H1(U,Ct,Ee,We,Ut,me,sn),w=new sS(R),b=new hb(U),se=new KE(U,b),N=new oS(U,b,sn,se),V=new hS(U,N,b,se,sn),q=new uS(U,Ut,ie),Y=new ZE(We),O=new T1(R,w,Ct,Ut,se,Y),$=new $1(R,We),ae=new R1,H=new N1(Ct),k=new $E(R,w,Ee,V,p,l),he=new B1(R,V,Ut),Re=new K1(U,sn,Ut,Ee),J=new YE(U,Ct,sn),ue=new lS(U,Ct,sn),sn.programs=O.programs,R.capabilities=Ut,R.extensions=Ct,R.properties=We,R.renderLists=ae,R.shadowMap=he,R.state=Ee,R.info=sn}x!==li&&(C=new fS(x,t.width,t.height,o,r,s));let fe=new cp(R,U);this.xr=fe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=Ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(T){T!==void 0&&(pe=T,this.setSize(_e,ge,!1))},this.getSize=function(T){return T.set(_e,ge)},this.setSize=function(T,z,ee=!0){if(fe.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=T,ge=z,t.width=Math.floor(T*pe),t.height=Math.floor(z*pe),ee===!0&&(t.style.width=T+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(_e*pe,ge*pe).floor()},this.setDrawingBufferSize=function(T,z,ee){_e=T,ge=z,pe=ee,t.width=Math.floor(T*ee),t.height=Math.floor(z*ee),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(x===li){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(F)},this.getViewport=function(T){return T.copy(Ve)},this.setViewport=function(T,z,ee,G){T.isVector4?Ve.set(T.x,T.y,T.z,T.w):Ve.set(T,z,ee,G),Ee.viewport(F.copy(Ve).multiplyScalar(Dn()).round())},this.getScissor=function(T){return T.copy(lt)},this.setScissor=function(T,z,ee,G){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,z,ee,G),Ee.scissor(ne.copy(lt).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(T){Ee.setScissorTest(vt=T)},this.setOpaqueSort=function(T){Se=T},this.setTransparentSort=function(T){mt=T},this.getClearColor=function(T){return T.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,ee=!0){let G=0;if(T){let X=!1;if(ce!==null){let Me=ce.texture.format;X=m.has(Me)}if(X){let Me=ce.texture.type,Ie=g.has(Me),ve=k.getClearColor(),ke=k.getClearAlpha(),De=ve.r,et=ve.g,gt=ve.b;Ie?(_[0]=De,_[1]=et,_[2]=gt,_[3]=ke,U.clearBufferuiv(U.COLOR,0,_)):(E[0]=De,E[1]=et,E[2]=gt,E[3]=ke,U.clearBufferiv(U.COLOR,0,E))}else G|=U.COLOR_BUFFER_BIT}z&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),k.dispose(),ae.dispose(),H.dispose(),ie.dispose(),We.dispose(),w.dispose(),V.dispose(),N.dispose(),se.dispose(),Re.dispose(),O.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Be),fe.removeEventListener("sessionend",He),Qe.stop()};function Ue(T){T.preventDefault(),el("WebGLRenderer: Context Lost."),D=!0}function qe(){el("WebGLRenderer: Context Restored."),D=!1;let T=sn.autoReset,z=he.enabled,ee=he.autoUpdate,G=he.needsUpdate,X=he.type;Ze(),sn.autoReset=T,he.enabled=z,he.autoUpdate=ee,he.needsUpdate=G,he.type=X}function Te(T){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xt(T){let z=T.target;z.removeEventListener("dispose",xt),jt(z)}function jt(T){Vi(T),We.remove(T)}function Vi(T){let z=We.get(T).programs;z!==void 0&&(z.forEach(function(ee){O.releaseProgram(ee)}),T.isShaderMaterial&&O.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,ee,G,X,Me){z===null&&(z=Kn);let Ie=X.isMesh&&X.matrixWorld.determinantAffine()<0,ve=tv(T,z,ee,G,X);Ee.setMaterial(G,Ie);let ke=ee.index,De=1;if(G.wireframe===!0){if(ke=N.getWireframeAttribute(ee),ke===void 0)return;De=2}let et=ee.drawRange,gt=ee.attributes.position,Pe=et.start*De,yt=(et.start+et.count)*De;Me!==null&&(Pe=Math.max(Pe,Me.start*De),yt=Math.min(yt,(Me.start+Me.count)*De)),ke!==null?(Pe=Math.max(Pe,0),yt=Math.min(yt,ke.count)):gt!=null&&(Pe=Math.max(Pe,0),yt=Math.min(yt,gt.count));let hn=yt-Pe;if(hn<0||hn===1/0)return;se.setup(X,G,ve,ee,ke);let Wt,Ht=J;if(ke!==null&&(Wt=b.get(ke),Ht=ue,Ht.setIndex(Wt)),X.isMesh)G.wireframe===!0?(Ee.setLineWidth(G.wireframeLinewidth*Dn()),Ht.setMode(U.LINES)):Ht.setMode(U.TRIANGLES);else if(X.isLine){let zn=G.linewidth;zn===void 0&&(zn=1),Ee.setLineWidth(zn*Dn()),X.isLineSegments?Ht.setMode(U.LINES):X.isLineLoop?Ht.setMode(U.LINE_LOOP):Ht.setMode(U.LINE_STRIP)}else X.isPoints?Ht.setMode(U.POINTS):X.isSprite&&Ht.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))Ht.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let zn=X._multiDrawStarts,Ne=X._multiDrawCounts,Yn=X._multiDrawCount,It=ke?b.get(ke).bytesPerElement:1,Ps=We.get(G).currentProgram.getUniforms();for(let Un=0;Un<Yn;Un++)Ps.setValue(U,"_gl_DrawID",Un),Ht.render(zn[Un]/It,Ne[Un])}else if(X.isInstancedMesh)Ht.renderInstances(Pe,hn,X.count);else if(ee.isInstancedBufferGeometry){let zn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ne=Math.min(ee.instanceCount,zn);Ht.renderInstances(Pe,hn,Ne)}else Ht.render(Pe,hn)};function Is(T,z,ee,G){B!==null&&T.isNodeMaterial&&B.setObject(G,T),rn===!0&&Y.setState(T,ee,!1),T.transparent===!0&&T.side===Rn&&T.forceSinglePass===!1?(T.side=Pn,T.needsUpdate=!0,Ls(T,z,G),T.side=cr,T.needsUpdate=!0,Ls(T,z,G),T.side=Rn):Ls(T,z,G)}this.compile=function(T,z,ee=null){ee===null&&(ee=T),B!==null&&B.renderStart(T,z,ee),A=H.get(ee),A.init(z),v.push(A),ee.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),T!==ee&&T.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights(),B!==null&&B.updateLights(A.state.lightsArray),Cn=this.localClippingEnabled,rn=Y.init(this.clippingPlanes,Cn),rn===!0&&Y.setGlobalState(this.clippingPlanes,z),B!==null&&he.render(A.state.shadowsArray,ee,z);let G=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Me=X.material;if(Me)if(Array.isArray(Me))for(let Ie=0;Ie<Me.length;Ie++){let ve=Me[Ie];Is(ve,ee,z,X),G.add(ve)}else Is(Me,ee,z,X),G.add(Me)}),A=v.pop(),B!==null&&B.renderEnd(),G},this.compileAsync=function(T,z,ee=null){let G=this.compile(T,z,ee);return new Promise(X=>{function Me(){if(G.forEach(function(Ie){let ke=We.get(Ie).currentProgram;(ke===void 0||ke.isReady())&&G.delete(Ie)}),G.size===0){X(T);return}setTimeout(Me,10)}Ct.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let rs=null;function Ce(T){rs&&rs(T)}function Be(){Qe.stop()}function He(){Qe.start()}let Qe=new oy;Qe.setAnimationLoop(Ce),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(T){rs=T,fe.setAnimationLoop(T),T===null?Qe.stop():Qe.start()},fe.addEventListener("sessionstart",Be),fe.addEventListener("sessionend",He),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(T,z);let ee=fe.enabled===!0&&fe.isPresenting===!0,G=C!==null&&(ce===null||ee)&&C.begin(R,ce);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(z),z=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,z,ce),A=H.get(T,v.length),A.init(z),A.state.textureUnits=ie.getTextureUnits(),v.push(A),Yt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Rt.setFromArrayCamera(z):Je.setFromProjectionMatrix(Yt,Li,z.reversedDepth),Cn=this.localClippingEnabled,rn=Y.init(this.clippingPlanes,Cn),S=ae.get(T,y.length),S.init(),y.push(S),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();Ie!==null&&Mt(Ie,z,-1/0,R.sortObjects)}Mt(T,z,0,R.sortObjects),S.finish(),B!==null&&B.updateLights(A.state.lightsArray),R.sortObjects===!0&&S.sort(Se,mt),ii=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,ii&&k.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),rn===!0&&Y.beginShadows();let X=A.state.shadowsArray;if(he.render(X,T,z),rn===!0&&Y.endShadows(),(G&&C.hasRenderPass())===!1){let Ie=S.opaque,ve=S.transmissive;if(A.setupLights(),z.isArrayCamera){let ke=z.cameras;if(ve.length>0)for(let De=0,et=ke.length;De<et;De++){let gt=ke[De];ln(Ie,ve,T,gt)}ii&&k.render(T);for(let De=0,et=ke.length;De<et;De++){let gt=ke[De];_t(S,T,gt,gt.viewport)}}else ve.length>0&&ln(Ie,ve,T,z),ii&&k.render(T),_t(S,T,z)}ce!==null&&K===0&&(ie.updateMultisampleRenderTarget(ce),ie.updateRenderTargetMipmap(ce)),G&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,z),se.resetDefaultState(),Q=-1,I=null,v.pop(),v.length>0?(A=v[v.length-1],ie.setTextureUnits(A.state.textureUnits),rn===!0&&Y.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,B!==null&&B.renderEnd()};function Mt(T,z,ee,G){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)ee=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let Ie=z.isArrayCamera?Rt:Je;if(!T.frustumCulled||T.intersectsFrustum(Ie)){G&&un.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Yt);let ve=V.update(T),ke=T.material;ke.visible&&S.push(T,ve,ke,ee,un.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Ie=z.isArrayCamera?Rt:Je;if(!T.frustumCulled||T.intersectsFrustum(Ie)){let ve=V.update(T),ke=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),un.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),un.copy(ve.boundingSphere.center)),un.applyMatrix4(T.matrixWorld).applyMatrix4(Yt)),Array.isArray(ke)){let De=ve.groups;for(let et=0,gt=De.length;et<gt;et++){let Pe=De[et],yt=ke[Pe.materialIndex];yt&&yt.visible&&S.push(T,ve,yt,ee,un.z,Pe,z)}}else ke.visible&&S.push(T,ve,ke,ee,un.z,null,z)}}}let Me=T.children;for(let Ie=0,ve=Me.length;Ie<ve;Ie++)Mt(Me[Ie],z,ee,G)}function _t(T,z,ee,G){let{opaque:X,transmissive:Me,transparent:Ie}=T;A.setupLightsView(ee),rn===!0&&Y.setGlobalState(R.clippingPlanes,ee),G&&Ee.viewport(F.copy(G)),X.length>0&&Aa(X,z,ee),Me.length>0&&Aa(Me,z,ee),Ie.length>0&&Aa(Ie,z,ee),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function ln(T,z,ee,G){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){let Pe=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new _i(1,1,{generateMipmaps:!0,type:Pe?Zi:li,minFilter:Ni,samples:Math.max(4,Ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Me=A.state.transmissionRenderTarget[G.id],Ie=G.viewport||F;Me.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let ve=R.getRenderTarget(),ke=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor(W),re=R.getClearAlpha(),re<1&&R.setClearColor(16777215,.5),R.clear(),ii&&k.render(ee);let et=R.toneMapping;R.toneMapping=ur;let gt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),rn===!0&&Y.setGlobalState(R.clippingPlanes,G),Aa(T,ee,G),ie.updateMultisampleRenderTarget(Me),ie.updateRenderTargetMipmap(Me),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let yt=0,hn=z.length;yt<hn;yt++){let Wt=z[yt],{object:Ht,geometry:zn,material:Ne,group:Yn}=Wt;if(Ne.side===Rn&&Ht.layers.test(G.layers)){let It=Ne.side;Ne.side=Pn,Ne.needsUpdate=!0,_c(Ht,ee,G,zn,Ne,Yn),Ne.side=It,Ne.needsUpdate=!0,Pe=!0}}Pe===!0&&(ie.updateMultisampleRenderTarget(Me),ie.updateRenderTargetMipmap(Me))}R.setRenderTarget(ve,ke,De),R.setClearColor(W,re),gt!==void 0&&(G.viewport=gt),R.toneMapping=et}function Aa(T,z,ee){let G=z.isScene===!0?z.overrideMaterial:null;for(let X=0,Me=T.length;X<Me;X++){let Ie=T[X],{object:ve,geometry:ke,group:De}=Ie,et=Ie.material;et.allowOverride===!0&&G!==null&&(et=G),ve.layers.test(ee.layers)&&_c(ve,z,ee,ke,et,De)}}function _c(T,z,ee,G,X,Me){B!==null&&X.isNodeMaterial&&B.setObject(T,X),T.onBeforeRender(R,z,ee,G,X,Me),T.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(R,z,ee,G,T,Me),X.transparent===!0&&X.side===Rn&&X.forceSinglePass===!1?(X.side=Pn,X.needsUpdate=!0,R.renderBufferDirect(ee,z,G,X,T,Me),X.side=cr,X.needsUpdate=!0,R.renderBufferDirect(ee,z,G,X,T,Me),X.side=Rn):R.renderBufferDirect(ee,z,G,X,T,Me),T.onAfterRender(R,z,ee,G,X,Me)}function vc(T){let z=0;for(let ee of T)ee.texture!==null&&z++;return z}function Ls(T,z,ee){z.isScene!==!0&&(z=Kn);let G=We.get(T),X=A.state.lights,Me=A.state.shadowsArray,Ie=X.state.version,ve=O.getParameters(T,X.state,Me,z,ee,A.state.lightProbeGridArray),ke=O.getProgramCacheKey(ve),De=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,G.fog=z.fog;let et=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=w.get(T.envMap||G.environment,et),G.envMapRotation=G.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,De===void 0&&(T.addEventListener("dispose",xt),De=new Map,G.programs=De,G.programVariants=new Map);let gt=De.get(ke);if(gt!==void 0){if(G.currentProgram===gt&&G.lightsStateVersion===Ie)return i0(T,ve),gt}else ve.uniforms=O.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,ee,ve),T.onBeforeCompile(ve,R),gt=O.acquireProgram(ve,ke),De.set(ke,gt),G.uniforms=ve.uniforms;let Pe=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pe.clippingPlanes=Y.uniform),i0(T,ve),G.needsLights=iv(T),G.lightsStateVersion=Ie,G.needsLights&&(Pe.ambientLightColor.value=X.state.ambient,Pe.lightProbe.value=X.state.probe,Pe.sunLights.value=X.state.sun,Pe.sunLightShadows.value=X.state.sunShadow,Pe.directionalLights.value=X.state.directional,Pe.directionalLightShadows.value=X.state.directionalShadow,Pe.spotLights.value=X.state.spot,Pe.spotLightShadows.value=X.state.spotShadow,Pe.rectAreaLights.value=X.state.rectArea,Pe.ltc_1.value=X.state.rectAreaLTC1,Pe.ltc_2.value=X.state.rectAreaLTC2,Pe.pointLights.value=X.state.point,Pe.pointLightShadows.value=X.state.pointShadow,Pe.hemisphereLights.value=X.state.hemi,Pe.sunShadowMatrix.value=X.state.sunShadowMatrix,Pe.sunShadowCascade.value=X.state.sunShadowCascade,Pe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pe.spotLightMatrix.value=X.state.spotLightMatrix,Pe.spotLightMap.value=X.state.spotLightMap,Pe.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=vc(A.state.lightProbeGridArray),G.currentProgram=gt,G.uniformsList=null,gt}function Pd(T,z,ee,G,X){let Me=We.get(T),Ie=Me.currentProgram.id+","+G+","+X,ve=Me.programVariants.get(Ie);return ve===void 0?(ve=Ls(T,z,ee),Me.programVariants.set(Ie,ve)):(Me.currentProgram=ve,Me.uniformsList=null,Me.outputColorSpace=G,Me.toneMapping=X),ve}function Ra(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=yo.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function i0(T,z){let ee=We.get(T);ee.outputColorSpace=z.outputColorSpace,ee.batching=z.batching,ee.batchingColor=z.batchingColor,ee.instancing=z.instancing,ee.instancingColor=z.instancingColor,ee.instancingMorph=z.instancingMorph,ee.skinning=z.skinning,ee.morphTargets=z.morphTargets,ee.morphNormals=z.morphNormals,ee.morphColors=z.morphColors,ee.morphTargetsCount=z.morphTargetsCount,ee.numClippingPlanes=z.numClippingPlanes,ee.numIntersection=z.numClipIntersection,ee.vertexAlphas=z.vertexAlphas,ee.vertexTangents=z.vertexTangents,ee.toneMapping=z.toneMapping}function tv(T,z,ee,G,X){z.isScene!==!0&&(z=Kn),ie.resetTextureUnits();let Me=z.fog,Ie=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?z.environment:null,ve=ce===null?R.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:st.workingColorSpace,ke=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,De=w.get(G.envMap||Ie,ke),et=G.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,gt=!!ee.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pe=!!ee.morphAttributes.position,yt=!!ee.morphAttributes.normal,hn=!!ee.morphAttributes.color,Wt=ur;G.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Wt=R.toneMapping);let Ht=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,zn=Ht!==void 0?Ht.length:0,Ne=We.get(G),Yn=A.state.lights;if(rn===!0&&(Cn===!0||T!==I)){let Qt=T===I&&G.id===Q;Y.setState(G,T,Qt)}let It=!1,Ps=!1;G.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Yn.state.version||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==De||G.fog===!0&&Ne.fog!==Me||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Y.numPlanes||Ne.numIntersection!==Y.numIntersection)||Ne.vertexAlphas!==et||Ne.vertexTangents!==gt||Ne.morphTargets!==Pe||Ne.morphNormals!==yt||Ne.morphColors!==hn||Ne.morphTargetsCount!==zn||Ne.numLightProbeGrids!==vc(A.state.lightProbeGridArray)?It=!0:(Ne.outputColorSpace!==ve||Ne.toneMapping!==Wt)&&(Ps=!0):(It=!0,Ne.__version=G.version);let Un=Ne.currentProgram;(It===!0||Ps===!0)&&(Un=Ps===!0?Pd(G,z,X,ve,Wt):Ls(G,z,X),B&&G.isNodeMaterial&&B.onUpdateProgram(G,Un,Ne));let bc=!1,ss=!1,Ns=!1,Et=Un.getUniforms(),In=Ne.uniforms;if(Ee.useProgram(Un.program)&&(bc=!0,ss=!0,Ns=!0),G.id!==Q&&(Q=G.id,ss=!0),bc||I!==T){Ee.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Et.setValue(U,"projectionMatrix",T.projectionMatrix),Et.setValue(U,"viewMatrix",T.matrixWorldInverse);let Tn=Et.map.cameraPosition;Tn!==void 0&&Tn.setValue(U,mi.setFromMatrixPosition(T.matrixWorld)),Ut.logarithmicDepthBuffer&&Et.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Et.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),I!==T&&(I=T,ss=!0,Ns=!0)}if(Ne.needsLights&&(Yn.state.sunShadowMap.length>0&&Et.setValue(U,"sunShadowMap",Yn.state.sunShadowMap,ie),Yn.state.directionalShadowMap.length>0&&Et.setValue(U,"directionalShadowMap",Yn.state.directionalShadowMap,ie),Yn.state.spotShadowMap.length>0&&Et.setValue(U,"spotShadowMap",Yn.state.spotShadowMap,ie),Yn.state.pointShadowMap.length>0&&Et.setValue(U,"pointShadowMap",Yn.state.pointShadowMap,ie)),X.isSkinnedMesh){Et.setOptional(U,X,"bindMatrix"),Et.setOptional(U,X,"bindMatrixInverse");let Qt=X.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Et.setValue(U,"boneTexture",Qt.boneTexture,ie))}X.isBatchedMesh&&(Et.setOptional(U,X,"batchingTexture"),Et.setValue(U,"batchingTexture",X._matricesTexture,ie),Et.setOptional(U,X,"batchingIdTexture"),Et.setValue(U,"batchingIdTexture",X._indirectTexture,ie),Et.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&Et.setValue(U,"batchingColorTexture",X._colorsTexture,ie));let Wi=ee.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&q.update(X,ee,Un),(ss||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,Et.setValue(U,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&z.environment!==null&&(In.envMapIntensity.value=z.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=q1()),ss){if(Et.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&nv(In,Ns),Me&&G.fog===!0&&$.refreshFogUniforms(In,Me),$.refreshMaterialUniforms(In,G,pe,ge,A.state.transmissionRenderTarget[T.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Qt=M,Tn=0;for(let Tr of A.state.lightProbeGridArray)Tr.texture!==null&&(Qt.textures[Tn]=Tr.texture,Qt.min[Tn]=Tr.boundingBox.min,Qt.max[Tn]=Tr.boundingBox.max,Qt.resolution[Tn]=Tr.resolution,Tn++);for(let Tr in Qt)Qt[Tr].length=Tn;In.probesSH.value=Qt.textures,In.probesMin.value=Qt.min,In.probesMax.value=Qt.max,In.probesResolution.value=Qt.resolution}yo.upload(U,Ra(Ne),In,ie)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(yo.upload(U,Ra(Ne),In,ie),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Et.setValue(U,"center",X.center),Et.setValue(U,"modelViewMatrix",X.modelViewMatrix),Et.setValue(U,"normalMatrix",X.normalMatrix),Et.setValue(U,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let Qt=G.uniformsGroups;for(let Tn=0,Tr=Qt.length;Tn<Tr;Tn++){let s0=Qt[Tn];Re.update(s0,Un),Re.bind(s0,Un)}}return Un}function nv(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function iv(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(T,z,ee){let G=We.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),We.get(T.texture).__webglTexture=z,We.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:ee,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let ee=We.get(T);ee.__webglFramebuffer=z,ee.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,ee=0){ce=T,te=z,K=ee;let G=null,X=!1,Me=!1;if(T){let ve=We.get(T);if(ve.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(U.FRAMEBUFFER,ve.__webglFramebuffer),F.copy(T.viewport),ne.copy(T.scissor),oe=T.scissorTest,Ee.viewport(F),Ee.scissor(ne),Ee.setScissorTest(oe),Q=-1;return}else if(ve.__webglFramebuffer===void 0)ie.setupRenderTarget(T);else if(ve.__hasExternalTextures)ie.rebindTextures(T,We.get(T.texture).__webglTexture,We.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let et=T.depthTexture;if(ve.__boundDepthTexture!==et){if(et!==null&&We.has(et)&&(T.width!==et.image.width||T.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(T)}}let ke=T.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Me=!0);let De=We.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(De[z])?G=De[z][ee]:G=De[z],X=!0):T.samples>0&&ie.useMultisampledRTT(T)===!1?G=We.get(T).__webglMultisampledFramebuffer:Array.isArray(De)?G=De[ee]:G=De,F.copy(T.viewport),ne.copy(T.scissor),oe=T.scissorTest}else F.copy(Ve).multiplyScalar(pe).floor(),ne.copy(lt).multiplyScalar(pe).floor(),oe=vt;if(ee!==0&&(G=Z),Ee.bindFramebuffer(U.FRAMEBUFFER,G)&&Ee.drawBuffers(T,G),Ee.viewport(F),Ee.scissor(ne),Ee.setScissorTest(oe),X){let ve=We.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,ve.__webglTexture,ee)}else if(Me){let ve=z;for(let ke=0;ke<T.textures.length;ke++){let De=We.get(T.textures[ke]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ke,De.__webglTexture,ee,ve)}}else if(T!==null&&ee!==0){let ve=We.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ve.__webglTexture,ee)}Q=-1};function r0(T){let z=We.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=Ut.textureFormatReadable(T.format),z.__typeReadable=Ut.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,ee,G,X,Me,Ie,ve=0){if(!(T&&T.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(ke=ke[Ie],Array.isArray(ke)&&(ke=ke[0])),ke){Ee.bindFramebuffer(U.FRAMEBUFFER,ke);try{let De=T.textures[ve],et=De.format,gt=De.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ve);let Pe=r0(De);if(Pe.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-G&&ee>=0&&ee<=T.height-X&&U.readPixels(z,ee,G,X,me.convert(et),me.convert(gt),Me)}finally{let De=ce!==null?We.get(ce).__webglFramebuffer:null;Ee.bindFramebuffer(U.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,z,ee,G,X,Me,Ie,ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(ke=ke[Ie],Array.isArray(ke)&&(ke=ke[0])),ke)if(z>=0&&z<=T.width-G&&ee>=0&&ee<=T.height-X){Ee.bindFramebuffer(U.FRAMEBUFFER,ke);let De=T.textures[ve],et=De.format,gt=De.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ve);let Pe=r0(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,yt),U.bufferData(U.PIXEL_PACK_BUFFER,Me.byteLength,U.STREAM_READ),U.readPixels(z,ee,G,X,me.convert(et),me.convert(gt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let hn=ce!==null?We.get(ce).__webglFramebuffer:null;Ee.bindFramebuffer(U.FRAMEBUFFER,hn);let Wt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Pg(U,Wt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,yt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(yt),U.deleteSync(Wt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,ee=0){let G=Math.pow(2,-ee),X=Math.floor(T.image.width*G),Me=Math.floor(T.image.height*G),Ie=z!==null?z.x:0,ve=z!==null?z.y:0;ie.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,ee,0,0,Ie,ve,X,Me),Ee.unbindTexture()},this.copyTextureToTexture=function(T,z,ee=null,G=null,X=0,Me=0){let Ie,ve,ke,De,et,gt,Pe,yt,hn,Wt=T.isCompressedTexture?T.mipmaps[Me]:T.image;if(ee!==null)Ie=ee.max.x-ee.min.x,ve=ee.max.y-ee.min.y,ke=ee.isBox3?ee.max.z-ee.min.z:1,De=ee.min.x,et=ee.min.y,gt=ee.isBox3?ee.min.z:0;else{let Et=Math.pow(2,-X);Ie=Math.floor(Wt.width*Et),ve=Math.floor(Wt.height*Et),T.isDataArrayTexture?ke=Wt.depth:T.isData3DTexture?ke=Math.floor(Wt.depth*Et):ke=1,De=0,et=0,gt=0}G!==null?(Pe=G.x,yt=G.y,hn=G.z):(Pe=0,yt=0,hn=0);let Ht=me.convert(z.format),zn=me.convert(z.type),Ne;z.isData3DTexture?(ie.setTexture3D(z,0),Ne=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ie.setTexture2DArray(z,0),Ne=U.TEXTURE_2D_ARRAY):(ie.setTexture2D(z,0),Ne=U.TEXTURE_2D),Ee.activeTexture(U.TEXTURE0),Ee.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),Ee.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ee.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let Yn=Ee.getParameter(U.UNPACK_ROW_LENGTH),It=Ee.getParameter(U.UNPACK_IMAGE_HEIGHT),Ps=Ee.getParameter(U.UNPACK_SKIP_PIXELS),Un=Ee.getParameter(U.UNPACK_SKIP_ROWS),bc=Ee.getParameter(U.UNPACK_SKIP_IMAGES);Ee.pixelStorei(U.UNPACK_ROW_LENGTH,Wt.width),Ee.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Wt.height),Ee.pixelStorei(U.UNPACK_SKIP_PIXELS,De),Ee.pixelStorei(U.UNPACK_SKIP_ROWS,et),Ee.pixelStorei(U.UNPACK_SKIP_IMAGES,gt);let ss=T.isDataArrayTexture||T.isData3DTexture,Ns=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let Et=We.get(T),In=We.get(z),Wi=We.get(Et.__renderTarget),Qt=We.get(In.__renderTarget);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,Wi.__webglFramebuffer),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Tn=0;Tn<ke;Tn++)ss&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.get(T).__webglTexture,X,gt+Tn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.get(z).__webglTexture,Me,hn+Tn)),U.blitFramebuffer(De,et,De+Ie,et+ve,Pe,yt,Pe+Ie,yt+ve,U.DEPTH_BUFFER_BIT,U.NEAREST);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||We.has(T)){let Et=We.get(T),In=We.get(z);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,P),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,j);for(let Wi=0;Wi<ke;Wi++)ss?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.__webglTexture,X,gt+Wi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Et.__webglTexture,X),Ns?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,In.__webglTexture,Me,hn+Wi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,In.__webglTexture,Me),X!==0?U.blitFramebuffer(De,et,De+Ie,et+ve,Pe,yt,Pe+Ie,yt+ve,U.COLOR_BUFFER_BIT,U.NEAREST):Ns?U.copyTexSubImage3D(Ne,Me,Pe,yt,hn+Wi,De,et,Ie,ve):U.copyTexSubImage2D(Ne,Me,Pe,yt,De,et,Ie,ve);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ns?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Ne,Me,Pe,yt,hn,Ie,ve,ke,Ht,zn,Wt.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Ne,Me,Pe,yt,hn,Ie,ve,ke,Ht,Wt.data):U.texSubImage3D(Ne,Me,Pe,yt,hn,Ie,ve,ke,Ht,zn,Wt):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Me,Pe,yt,Ie,ve,Ht,zn,Wt.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Me,Pe,yt,Wt.width,Wt.height,Ht,Wt.data):U.texSubImage2D(U.TEXTURE_2D,Me,Pe,yt,Ie,ve,Ht,zn,Wt);Ee.pixelStorei(U.UNPACK_ROW_LENGTH,Yn),Ee.pixelStorei(U.UNPACK_IMAGE_HEIGHT,It),Ee.pixelStorei(U.UNPACK_SKIP_PIXELS,Ps),Ee.pixelStorei(U.UNPACK_SKIP_ROWS,Un),Ee.pixelStorei(U.UNPACK_SKIP_IMAGES,bc),Me===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&U.generateMipmap(Ne),Ee.unbindTexture()},this.initRenderTarget=function(T){We.get(T).__webglFramebuffer===void 0&&ie.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ie.setTextureCube(T,0):T.isData3DTexture?ie.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ie.setTexture2DArray(T,0):ie.setTexture2D(T,0),Ee.unbindTexture()},this.resetState=function(){te=0,K=0,ce=null,Ee.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Nl=["altin","elektrik","petrol"],pr={altin:"Alt\u0131n",elektrik:"Elektrik",petrol:"Petrol"},ui=20,_h=10,Z1=1,Zr=60,Ji=3600,Vn=86400;function xs(i){if(i<=0)return 0;if(i<100)return Math.round(i);let e=10**(Math.floor(Math.log10(i))-1);return Math.round(i/e)*e}function _y(i){return i<=0?0:i<Zr?Math.max(5,Math.round(i/5)*5):i<Ji?Math.round(i/Zr)*Zr:i<Vn?Math.round(i/(10*Zr))*10*Zr:Math.round(i/Ji)*Ji}function Wn(i){if(i<=0)return"an\u0131nda";let e=Math.floor(i/Vn),t=Math.floor(i%Vn/Ji),n=Math.floor(i%Ji/Zr),r=i%Zr,s=[];return e&&s.push(`${e}g`),t&&s.push(`${t}sa`),n&&s.push(`${n}dk`),r&&!e&&!t&&s.push(`${r}sn`),s.slice(0,2).join(" ")}function vy(i){let e=[],t=0;for(let n=1;n<=ui;n++)i[n]!==void 0&&(t=i[n]),e.push(t);return e}function by(i,e,t=.8){let n=[];for(let r=1;r<=ui;r++){if(r<i){n.push(0);continue}let s=(r-i+1)/(ui-i+1);n.push(Math.max(1,Math.min(e,Math.round(e*s**t))))}for(let r=1;r<n.length;r++)n[r]=Math.max(n[r],n[r-1]);return n[ui-1]=e,n}var J1=[[0,0],[1e3,10*Z1],[4e3,5*Zr],[2e4,30*Zr],[8e4,2*Ji],[2e5,6*Ji],[45e4,12*Ji],[8e5,1*Vn],[13e5,36*Ji],[2e6,2*Vn],[28e5,3*Vn],[38e5,84*Ji],[5e6,4*Vn],[63e5,5*Vn],[78e5,132*Ji],[95e5,6*Vn],[115e5,7*Vn],[135e5,8*Vn],[16e6,9*Vn],[19e6,10*Vn]],j1=vy({1:2});var My=[250,500,1e3,2e3],vh=500;function mr(i){if(i<=0)return 0;let e=[[60,1],[3600,20],[86400,260],[604800,1e3]];if(i<=60)return 1;for(let t=1;t<e.length;t++)if(i<=e[t][0]){let[n,r]=e[t-1],[s,a]=e[t];return Math.ceil(r+(a-r)*Math.log(i/n)/Math.log(s/n))}return Math.ceil(1e3*(i/604800))}var Q1=i=>i<=3?"Ba\u015Flang\u0131\xE7 yerle\u015Fimi":i<=6?"Geli\u015Fen yerle\u015Fim":i<=9?"G\xFC\xE7l\xFC yerle\u015Fim":i<=12?"\u0130leri teknoloji":i<=15?"Geli\u015Fmi\u015F medeniyet":i<=18?"B\xFCy\xFCk medeniyet":"En \xFCst geli\u015Fim",gr=J1.map(([i,e],t)=>({seviye:t+1,deger:i,sure:e,isci:j1[t],asama:Q1(t+1)})),up={altin:2500,elektrik:2500,petrol:250},Ey={altin:1500,elektrik:1e3,petrol:0};function Sy(i){return i>=ui?10*Vn:gr[i].sure}function _s(i){return i>=ui?22e6:gr[i].deger}function hp(i,e,t="altin"){let n={altin:0,elektrik:0,petrol:0};t==="altin"?i<=3?n.altin=e:i<=5?(n.altin=.7*e,n.elektrik=.3*e):(n.altin=.6*e,n.elektrik=.3*e,n.petrol=.1*e/_h):t==="elektrik"?i<=5?n.elektrik=e:(n.elektrik=.8*e,n.petrol=.2*e/_h):i<=5?n.altin=e:(n.altin=.5*e,n.petrol=.5*e/_h);for(let r of Nl)n[r]=xs(n[r]);return n}function Ty(i){return hp(i-1,gr[i-1].deger)}function ft(i,e,t,n,r,s,a,o,l,c,u,h={}){return{id:i,ad:e,tur:t,boyut:n,acilis:r,maxSeviye:s,sayi:vy(a),tavan:by(r,s),oran:o,sureOran:l,ana:"altin",asama:c,aciklama:u,...h}}var ji=[ft("ev","Ev","ev",4,1,20,{1:1},0,0,1,"Ana bina. Seviyesi her \u015Feyi a\xE7ar."),ft("altin_madeni","Alt\u0131n Madeni","kaynak",3,1,15,{1:1,2:2,3:3,4:4,5:5,7:6,10:7},.05,.25,2,"Alt\u0131n \xFCretir.",{kaynak:"altin"}),ft("ruzgar_turbini","R\xFCzg\xE2r T\xFCrbini","kaynak",3,1,15,{1:1,2:2,3:3,4:4,5:5,7:6,10:7},.05,.25,2,"Elektrik \xFCretir.",{kaynak:"elektrik"}),ft("petrol_tesisi","Petrol \xC7\u0131karma Tesisi","kaynak",3,6,10,{6:1,8:2,11:3,15:4},.08,.35,2,"Petrol \xFCretir.",{kaynak:"petrol"}),ft("altin_deposu","Alt\u0131n Deposu","depo",3,1,16,{1:1,3:2,6:3,10:4},.06,.3,2,"Alt\u0131n saklar.",{kaynak:"altin"}),ft("elektrik_deposu","Elektrik Deposu","depo",3,1,16,{1:1,3:2,6:3,10:4},.06,.3,2,"Elektrik saklar (batarya).",{kaynak:"elektrik"}),ft("petrol_deposu","Petrol Deposu","depo",3,6,10,{6:1,12:2},.08,.35,2,"Petrol saklar.",{kaynak:"petrol"}),ft("ordu_kampi","Ordu Kamp\u0131","asker",4,1,12,{1:1,3:2,5:3,7:4},.05,.3,4,"Ordu kapasitesi sa\u011Flar."),ft("elektro_fabrika","Elektro Fabrika","asker",3,1,14,{1:1,8:2},.06,.3,4,"Elektrikle asker \xFCreten makine; seviyesi yeni askerleri a\xE7ar.",{ana:"elektrik"}),ft("arge_merkezi","Ar-Ge Merkezi","asker",3,3,12,{3:1},.08,.4,4,"Asker ve teknoloji geli\u015Ftirme.",{ana:"elektrik"}),ft("agir_sanayi","A\u011F\u0131r Sanayi Tesisi","asker",4,7,8,{7:1},.1,.45,4,"Petrolle \xE7al\u0131\u015Fan a\u011F\u0131r/\xF6zel birlik \xFCretimi.",{ana:"petrol"}),ft("yaratik_agili","Yarat\u0131k A\u011F\u0131l\u0131","asker",4,9,6,{9:1},.1,.45,8,"E\u011Fitilmi\u015F yarat\u0131klar\u0131 geli\u015Ftirir.",{ana:"petrol"}),ft("gozcu_kulesi","G\xF6zc\xFC Kulesi","savunma",3,2,18,{2:1,4:2,5:3,7:4,8:5,9:6,10:7,11:8},.05,.3,4,"Menzilli; yer ve hava."),ft("agir_top","A\u011F\u0131r Top","savunma",3,1,18,{1:2,5:3,7:5,10:6,11:7},.05,.3,4,"Tek hedefe y\xFCksek hasar; yaln\u0131z yer."),ft("havan","Havan","savunma",3,3,14,{3:1,6:2,7:3,8:4},.07,.35,4,"Alan hasar\u0131; yaln\u0131z yer; yak\u0131n k\xF6r nokta."),ft("hava_savar","Hava Savar","savunma",3,4,12,{4:1,6:2,7:3,9:4},.07,.35,4,"Yaln\u0131z hava; \xE7ok y\xFCksek hasar."),ft("simsek_kulesi","\u015Eim\u015Fek Kulesi","savunma",2,5,12,{5:1,7:2,8:3,9:4,10:5},.06,.35,4,"Elektrikli; hedefler aras\u0131nda zincirlenir.",{ana:"elektrik"}),ft("alev_kulesi","Alev Kulesi","savunma",2,10,10,{10:1,13:2,16:3},.09,.4,4,"Petrolle yanar; yak\u0131n alan\u0131 s\xFCrekli yakar.",{ana:"petrol"}),ft("dev_mancinik","Dev Manc\u0131n\u0131k","savunma",4,11,6,{11:1,17:2},.12,.5,4,"\xD6zel savunma makinesi; \xE7ok uzun menzil, yava\u015F.",{ana:"petrol"}),ft("mayin","May\u0131n","tuzak",1,3,8,{3:2,5:4,8:6,12:8},.005,.05,4,"Gizli; yer birliklerine alan hasar\u0131."),ft("yay_tuzagi","Yayl\u0131 Tuzak","tuzak",1,4,5,{4:2,8:4,12:6},.006,.05,4,"\xDCst\xFCne basan hafif birlikleri f\u0131rlat\u0131r."),ft("hava_mayini","Hava May\u0131n\u0131","tuzak",1,5,6,{5:2,8:4,12:6},.008,.05,4,"Hava birliklerine patlar."),ft("elektrik_agi","Elektrik A\u011F\u0131","tuzak",2,8,5,{8:2,13:4},.01,.05,4,"Alandaki birlikleri yava\u015Flat\u0131r.",{ana:"elektrik"}),ft("duvar","Ta\u015F Duvar","duvar",1,2,14,{2:50,3:75,4:100,5:150,6:200,7:250,8:300,9:325,10:350,11:375,13:400,16:450},.0015,0,4,"Par\xE7a par\xE7a yerle\u015Ftirilir."),ft("cit","Ah\u015Fap \xC7it","duvar",1,1,8,{1:20,4:40,8:60},6e-4,0,4,"Ucuz, zay\u0131f engel; s\xFCs olarak da kullan\u0131l\u0131r."),ft("belediye_merkezi","Belediye Merkezi","sosyal",3,3,10,{3:1},.04,.2,7,"Belediyeye kat\u0131lma, ba\u011F\u0131\u015F, belediye sava\u015F\u0131."),ft("etkinlik_cadiri","Etkinlik \xC7ad\u0131r\u0131","sosyal",3,4,5,{4:1},.03,.2,9,"Etkinlik ve g\xF6revler."),ft("kesif_limani","Ke\u015Fif Liman\u0131","kesif",4,8,8,{8:1},.08,.4,8,"Ke\u015Fif gemileri; yeni b\xF6lgeler ve yarat\u0131klar."),ft("cesme","\xC7e\u015Fme","dekor",2,2,1,{2:2,8:4},0,0,1,"Dekor."),ft("isci_kulubesi","\u0130\u015F\xE7i Kul\xFCbesi","dekor",2,1,1,{1:4},0,0,1,"+1 i\u015F\xE7i. Yaln\u0131z Ma\u011Faza'dan al\u0131n\u0131r.",{magaza:!0}),ft("engel_agac","A\u011Fa\xE7","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),ft("engel_cam","\xC7am A\u011Fac\u0131","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),ft("engel_kaya","Kaya","dekor",2,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),ft("engel_buyuk_kaya","B\xFCy\xFCk Kaya","dekor",3,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),ft("engel_cali","\xC7al\u0131","dekor",1,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),ft("engel_kutuk","K\xFCt\xFCk","dekor",1,1,1,{1:99},0,0,1,"Temizlenince Kristal verebilir.",{magaza:!0,engel:!0}),ft("palmiye","Palmiye","dekor",1,1,1,{1:6,6:12,12:20},0,0,1,"Dekor."),ft("deniz_feneri","Deniz Feneri","dekor",2,5,1,{5:1},0,0,1,"Dekor.")],$e=Object.fromEntries(ji.map(i=>[i.id,i])),eT={cesme:5e3,palmiye:1e3,deniz_feneri:5e4};function vo(i,e){for(let t=1;t<=ui;t++)if(i.tavan[t-1]>=e)return t;return 99}function dp(i,e){let t=vo(i,e),n=0;for(let r=e-1;r>=1&&vo(i,r)===t;r--)n++;return n}function ha(i,e){if(i.id==="ev")return Ty(e);if(i.tur==="dekor")return{altin:eT[i.id]??1e3,elektrik:0,petrol:0};let t=vo(i,e),n=Math.max(100,i.oran*_s(t)*(1+.2*dp(i,e)));return hp(t,n,i.ana)}function bh(i,e){if(i.id==="ev")return gr[e-1].sure;if(i.sureOran===0)return 0;let t=vo(i,e);return Math.min(10*Vn,_y(Math.max(10,i.sureOran*Sy(t)*(1+.15*dp(i,e)))))}var tT={altin:500,elektrik:500,petrol:200},nT=.42;function fp(i,e){let t=vo(i,e),n=Math.pow(_s(t)/_s(i.acilis),nT);return xs(tT[i.kaynak]*n*(1+.12*dp(i,e)))}function wy(i,e){return xs(fp(i,e)*10)}var xy=new Map;function Dl(i,e){let t=i.id+":"+e,n=xy.get(t);if(n!==void 0)return n;let r=i.kaynak,s=l=>{let c=0;for(let u=1;u<=ui;u++)i.tavan[u-1]===l&&(c=Math.max(c,(1.3*iT(u)[r]-up[r])/Math.max(1,i.sayi[u-1])));return c},a=0;for(let l=e;l<=i.maxSeviye;l++)a=Math.max(a,s(l)*.55**(l-e));a=Math.max(1500,a),e>1&&(a=Math.max(a,Dl(i,e-1)*1.08));let o=xs(a);return xy.set(t,o),o}function iT(i){let e={altin:0,elektrik:0,petrol:0},t=n=>{for(let r of Nl)e[r]=Math.max(e[r],n[r])};i<ui&&t(Ty(i+1));for(let n of ji)if(!(n.id==="ev"||n.tur==="dekor"))for(let r=1;r<=n.maxSeviye;r++)vo(n,r)===i&&t(ha(n,r));for(let n of hi)for(let r=1;r<=Mh;r++)mp(n,r)===i&&t(Ul(n,r));return e}function Ay(i){let e=i-1,t=[];for(let n of["altin_deposu","elektrik_deposu","petrol_deposu","altin_madeni","ruzgar_turbini"]){let s=$e[n].tavan[e-1];s>0&&t.push({bina:n,seviye:Math.max(1,s-1),asama:2})}if(e>=4)for(let n of["gozcu_kulesi","agir_top"]){let r=$e[n].tavan[e-1];r>0&&t.push({bina:n,seviye:Math.max(1,r-2),asama:4})}return e>=3&&t.push({bina:"ordu_kampi",seviye:Math.max(1,$e.ordu_kampi.tavan[e-1]-2),asama:4}),t}var Mh=15;function ci(i,e,t,n,r,s,a,o,l,c,u,h,d,f,p,x,m={}){return{id:i,ad:e,kat:t,acilis:n,fabrika:"elektro_fabrika",kapasite:r,can:s,hasar:a,vurusSn:o,hiz:l,menzil:c,alan:u,hedef:h,ucar:!1,yetenek:d,egitimDeger:f,egitimSure:p,aciklama:x,...m}}var hi=[ci("muhafiz","Kalkanl\u0131 Muhaf\u0131z","yakin",1,1,90,10,1,1.6,.4,0,"herhangi","Kalkan: ilk 3 sn %30 az hasar al\u0131r.",30,20,"Ucuz, dengeli yak\u0131n d\xF6v\xFC\u015F\xE7\xFC."),ci("sapanci","Sapanc\u0131","uzak",1,1,30,9,1,1.9,3.5,0,"herhangi","Duvar\u0131n arkas\u0131ndan at\u0131\u015F yapar.",40,25,"K\u0131r\u0131lgan, menzilli."),ci("kosucu","Ko\u015Fucu","hizli",2,1,45,14,1,3.2,.4,0,"kaynak","Kaynak binalar\u0131na 2 kat hasar.",40,25,"H\u0131zl\u0131 ya\u011Fmac\u0131."),ci("kazmaci","Kazmac\u0131","yakin",3,2,25,6,1,2.6,.4,1.5,"duvar","Duvara 30 kat hasar, patlayarak \xF6l\xFCr.",120,60,"Duvar a\xE7\u0131c\u0131."),ci("demir_dev","Demir Dev","agir",4,5,700,22,2,1.1,.8,0,"savunma","Yaln\u0131z savunmalar\u0131 hedefler.",450,120,"Hasar emici tank."),ci("kivilcim","K\u0131v\u0131lc\u0131m Ustas\u0131","alan",5,4,75,50,1.5,1.5,3,1.5,"herhangi","Alan hasar\u0131 (s\u0131\xE7rama).",500,150,"Kalabal\u0131k binalara kar\u015F\u0131 g\xFC\xE7l\xFC."),ci("sifaci","\u015Eifac\u0131","destek",6,10,400,0,1,1.3,4,2,"herhangi","Alandaki birlikleri iyile\u015Ftirir; sald\u0131rmaz.",1500,300,"Destek; kendini savunamaz.",{ucar:!0}),ci("planorcu","Plan\xF6rc\xFC","hava",6,5,160,35,1.2,2,2.5,0,"herhangi","U\xE7ar; yer savunmalar\u0131 vuramaz.",1200,240,"Hava birli\u011Fi.",{ucar:!0}),ci("mekanik_ari","Mekanik Ar\u0131","hava",8,3,70,18,.7,3,.6,0,"herhangi","S\xFCr\xFC; hava may\u0131n\u0131na zay\u0131f.",900,150,"H\u0131zl\u0131 hava s\xFCr\xFCs\xFC.",{ucar:!0}),ci("volt_golem","Volt Golem","agir",9,10,1800,45,2,.9,1,0,"savunma","\xD6l\xFCnce \xE7evredeki savunmalar\u0131 4 sn sersemletir.",4e3,480,"Elektrikli a\u011F\u0131r tank.",{fabrika:"agir_sanayi"}),ci("mancinikci","Manc\u0131n\u0131k\xE7\u0131","alan",10,8,300,120,3,.9,6,2,"savunma","\xC7ok uzun menzilli ku\u015Fatma.",5e3,480,"Ku\u015Fatma birli\u011Fi.",{fabrika:"agir_sanayi"}),ci("kaya_kurdu","Kaya Kurdu","yaratik",9,6,380,40,.8,2.5,.5,0,"herhangi","S\xFCr\xFC halinde +%20 hasar.",3e3,300,"E\u011Fitilmi\u015F vah\u015Fi yarat\u0131k.",{fabrika:"yaratik_agili"}),ci("firtina_kartali","Anka Ku\u015Fu","yaratik",12,15,1100,90,1.5,2.4,3,1,"hava_savunma","\xD6nce hava savunmalar\u0131n\u0131 hedefler.",9e3,900,"U\xE7an yarat\u0131k.",{fabrika:"yaratik_agili",ucar:!0}),ci("derin_dev","Derin Dev","efsanevi",15,25,6500,260,2.5,.8,1.2,2,"herhangi","Her 10 sn dalga: alan hasar\u0131 + duvar y\u0131k\u0131m\u0131.",4e4,1800,"Efsanevi deniz devi.",{fabrika:"agir_sanayi"})],Tt=Object.fromEntries(hi.map(i=>[i.id,i])),pp=i=>by(i.acilis,Mh,.85);function mp(i,e){let t=pp(i);for(let n=1;n<=ui;n++)if(t[n-1]>=e)return n;return 99}function zl(i,e){return{can:Math.round(i.can*1.09**(e-1)),hasar:Math.round(i.hasar*1.085**(e-1)*10)/10}}function Ry(i,e){let t=i.egitimDeger*1.1**(e-1);return i.fabrika==="elektro_fabrika"?{altin:0,elektrik:xs(t),petrol:0}:{altin:0,elektrik:xs(t*.5),petrol:xs(t*.5/_h)}}function Ul(i,e){if(e<=1)return{altin:0,elektrik:0,petrol:0};let t=mp(i,e);return hp(t,.06*_s(t)*(i.kapasite>=10?1.3:1),"elektrik")}function Eh(i,e){return e<=1?0:Math.min(10*Vn,_y(.4*Sy(mp(i,e))))}var Sh=i=>15+5*(i-1),ky={gozcu_kulesi:{can:400,hasar:11,vurusSn:1,menzil:10,minMenzil:0,alan:0,hedef:"ikisi"},agir_top:{can:450,hasar:18,vurusSn:1.2,menzil:9,minMenzil:0,alan:0,hedef:"yer"},havan:{can:400,hasar:22,vurusSn:5,menzil:11,minMenzil:4,alan:1.5,hedef:"yer"},hava_savar:{can:800,hasar:80,vurusSn:1,menzil:10,minMenzil:0,alan:0,hedef:"hava"},simsek_kulesi:{can:300,hasar:30,vurusSn:.6,menzil:7,minMenzil:0,alan:0,hedef:"ikisi"},alev_kulesi:{can:1200,hasar:25,vurusSn:.25,menzil:5,minMenzil:0,alan:2,hedef:"yer"},dev_mancinik:{can:3e3,hasar:300,vurusSn:6,menzil:16,minMenzil:5,alan:2.5,hedef:"yer"},mayin:{can:1,hasar:25,vurusSn:0,menzil:1,minMenzil:0,alan:3,hedef:"yer"},yay_tuzagi:{can:1,hasar:0,vurusSn:0,menzil:1,minMenzil:0,alan:0,hedef:"yer"},hava_mayini:{can:1,hasar:200,vurusSn:0,menzil:4,minMenzil:0,alan:1,hedef:"hava"},elektrik_agi:{can:1,hasar:0,vurusSn:0,menzil:3,minMenzil:0,alan:3,hedef:"ikisi"}};function Jr(i,e){let t=ky[i];return{...t,can:Math.round(t.can*1.12**(e-1)),hasar:Math.round(t.hasar*1.1**(e-1)*10)/10}}function Cy(i,e){if(ky[i.id])return Jr(i.id,e).can;let t={ev:1500,kaynak:400,depo:600,asker:500,sosyal:600,kesif:600,dekor:0};return i.id==="duvar"?Math.round(300*1.3**(e-1)):i.id==="cit"?Math.round(120*1.25**(e-1)):Math.round((t[i.tur]??400)*1.12**(e-1))}var Iy=30,da=180,Th=.5;function Ly(i,e){return e||i>=100?3:i>=75?2:i>=50?1:0}var wh=i=>xs(50*i*i);function Ah(i,e,t){let n=1/(1+10**((e-i)/400)),r=Math.round(40*(t/3-n));return{saldiran:r,savunan:-r}}function Rh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,l=new Lt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in s){let h=Py(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][d]);let p=Py(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Py(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new Gt(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let x=u.getComponent(d,p);o.setComponent(d+h,p,x)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function gp(i,e){if(e===Df)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===mo||e===kl){let t=i.getIndex();if(t===null){let s=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);i.setIndex(s),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===mo)for(let s=1;s<=n;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(r),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function kh(i){let e=new Map,t=new Map,n=i.clone();return Ny(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,a=e.get(r),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Ny(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ny(i.children[n],e.children[n],t)}var Mo=class extends Pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ep(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new zp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new kp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new Ch(t,ht.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ch(t,ht.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Up(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Mi.extractUrlBase(e);a=Mi.resolveURL(c,this.path)}else a=Mi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Xr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===By){try{a[ht.KHR_BINARY_GLTF]=new Op(e)}catch(h){r&&r(h);return}s=JSON.parse(a[ht.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xp(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case ht.KHR_MATERIALS_UNLIT:a[h]=new bp;break;case ht.KHR_DRACO_MESH_COMPRESSION:a[h]=new Bp(s,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:a[h]=new Fp;break;case ht.KHR_MESH_QUANTIZATION:a[h]=new Hp;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function rT(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function tn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vp=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new be(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Ln);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Kr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ea(u),c.distance=h;break;case"spot":c=new yl(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),yr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},bp=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return St}extendParams(e,t,n){let r=[];e.color=new be(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ln),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Ft))}return Promise.all(r)}},Mp=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ep=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Oe(s,s)}return Promise.all(r)}},Sp=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(r)}},Tp=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},wp=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Ap=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Ln)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},Rp=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},kp=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(s[0],s[1],s[2],Ln),Promise.all(r)}},Cp=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ip=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(s[0],s[1],s[2],Ln),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(r)}},Lp=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(r)}},Pp=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Np=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Dp=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},zp=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ch=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,r.mode,r.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,r.mode,r.filter),f})})}else return null}},Up=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Di.TRIANGLES&&c.mode!==Di.TRIANGLE_STRIP&&c.mode!==Di.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let x=new Ke,m=new L,g=new fn,_=new L(1,1,1),E=new jn(p.geometry,p.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,S),l.SCALE&&_.fromBufferAttribute(l.SCALE,S),E.setMatrixAt(S,x.compose(m,g,_));let M=null;for(let S in l)if(S==="_COLOR_0"){let A=l[S];E.instanceColor=new zr(A.array,A.itemSize,A.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(M===null){let y=E.geometry;M=new Lt,M.name=y.name;for(let v in y.attributes)M.setAttribute(v,y.attributes[v]);for(let v in y.morphAttributes)M.morphAttributes[v]=y.morphAttributes[v];y.index!==null&&M.setIndex(y.index),M.morphTargetsRelative=y.morphTargetsRelative;for(let v of y.groups)M.addGroup(v.start,v.count,v.materialIndex);y.boundingBox!==null&&(M.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(M.boundingSphere=y.boundingSphere.clone()),M.drawRange.start=y.drawRange.start,M.drawRange.count=y.drawRange.count,M.userData=Object.assign({},y.userData),E.geometry=M}let A=l[S];M.setAttribute(S,new zr(A.array,A.itemSize,A.normalized))}qt.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},By="glTF",Ol=12,Dy={JSON:1313821514,BIN:5130562},Op=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ol),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==By)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ol,s=new DataView(e,Ol),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===Dy.JSON){let c=new Uint8Array(e,Ol+a,o);this.content=n.decode(c)}else if(l===Dy.BIN){let c=Ol+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Vp[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Vp[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=bo[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){r.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}h(f)},o,c,Ln,d)})})}},Fp=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hp=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},Ih=class extends lr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,h=(n-t)/u,d=h*h,f=d*h,p=e*c,x=p-c,m=-2*f+3*d,g=f-d,_=1-m,E=g-d+h;for(let M=0;M!==o;M++){let S=a[x+M+o],A=a[x+M+l]*u,y=a[p+M+o],v=a[p+M]*u;s[M]=_*S+E*A+m*y+g*v}return s}},sT=new fn,Gp=class extends Ih{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return sT.fromArray(s).normalize().toArray(s),s}},Di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},bo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zy={9728:Vt,9729:xn,9984:Au,9985:fo,9986:aa,9987:Ni},Uy={33071:Ii,33648:qa,10497:ds},yp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},aT={CUBICSPLINE:void 0,LINEAR:Vs,STEP:Gs},xp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function oT(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Zs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cr})),i.DefaultMaterial}function fa(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function lT(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(r){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function cT(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uT(i){let e,t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_p(t.attributes):e=i.indices+":"+_p(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+_p(i.targets[n]);return e}function _p(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hT(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var dT=new Ke,Xp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?(this.textureLoader=new ml(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new xl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return fa(s,o,r),yr(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())s(u,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(Mi.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=yp[r.type],o=bo[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new Gt(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=yp[r.type],c=bo[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,x,m;if(f&&f!==h){let g=Math.floor(d/f),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+g+":"+r.count,E=t.cache.get(_);E||(x=new c(o,g*f,r.count*f/u),E=new Dr(x,f/u),t.cache.add(_,E)),m=new rr(E,l,d%f/u,p)}else o===null?x=new c(r.count*l):x=new c(o,d,r.count*l),m=new Gt(x,l,p);if(r.sparse!==void 0){let g=yp.SCALAR,_=bo[r.sparse.indices.componentType],E=r.sparse.indices.byteOffset||0,M=r.sparse.values.byteOffset||0,S=new _(a[1],E,r.sparse.count*g),A=new c(a[2],M,r.sparse.count*l);o!==null&&(m=new Gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,v=S.length;y<v;y++){let C=S[y];if(m.setX(C,A[y*l]),l>=2&&m.setY(C,A[y*l+1]),l>=3&&m.setZ(C,A[y*l+2]),l>=4&&m.setW(C,A[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return u.magFilter=zy[d.magFilter]||xn,u.minFilter=zy[d.minFilter]||Ni,u.wrapS=Uy[d.wrapS]||ds,u.wrapT=Uy[d.wrapT]||ds,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Vt&&u.minFilter!==xn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new _n(m);g.needsUpdate=!0,f(g)}),t.load(Mi.resolveURL(d,s.path),x,void 0,p)})})}let h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),yr(d,a),d.userData.mimeType=a.mimeType||hT(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ht.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new so,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ur,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Zs}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[ht.KHR_MATERIALS_UNLIT]){let h=r[ht.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new be(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ln),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Ft)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Rn);let u=s.alphaMode||xp.OPAQUE;if(u===xp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===xp.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==St&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Oe(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==St&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==St){let h=s.emissiveFactor;o.emissive=new be().setRGB(h[0],h[1],h[2],Ln)}return s.emissiveTexture!==void 0&&a!==St&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Ft)),Promise.all(c).then(function(){let h=new a(o);return s.name&&(h.name=s.name),yr(h,s),t.associations.set(h,{materials:e}),s.extensions&&fa(r,h,s),h})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Oy(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=uT(c),h=r[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Oy(new Lt,c,t),c.mode===Di.TRIANGLE_STRIP?d=d.then(f=>gp(f,kl)):c.mode===Di.TRIANGLE_FAN&&(d=d.then(f=>gp(f,mo))),r[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?oT(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],m=a[f],g,_=c[f];if(m.mode===Di.TRIANGLES||m.mode===Di.TRIANGLE_STRIP||m.mode===Di.TRIANGLE_FAN||m.mode===void 0){let E=s.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");E&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=E&&M?new rl(x,_):new ye(x,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Di.LINES)g=new ro(x,_);else if(m.mode===Di.LINE_STRIP)g=new Or(x,_);else if(m.mode===Di.LINE_LOOP)g=new al(x,_);else if(m.mode===Di.POINTS)g=new ol(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&cT(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),yr(g,s),m.extensions&&fa(r,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&fa(r,h[0],s),h[0];let d=new Le;s.extensions&&fa(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yn(go.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new $r(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new Ke;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new sl(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=r.channels.length;h<d;h++){let f=r.channels[h],p=r.samplers[f.sampler],x=f.target,m=x.node,g=r.parameters!==void 0?r.parameters[p.input]:p.input,_=r.parameters!==void 0?r.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",_)),c.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let E=0,M=d.length;E<M;E++){let S=d[E],A=f[E],y=p[E],v=x[E],C=m[E];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let R=n._createAnimationTracks(S,A,y,v,C);if(R)for(let D=0;D<R.length;D++)g.push(R[D])}let _=new Js(s,void 0,g);return yr(_,r),_})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,dT)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new io:c.length>1?u=new Le:c.length===1?u=c[0]:u=new qt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=a),yr(u,s),s.extensions&&fa(n,u,s),s.matrix!==void 0){let h=new Ke;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new Le;n.name&&(s.name=r.createUniqueName(n.name)),yr(s,n),n.extensions&&fa(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?s.add(kh(d)):s.add(d)}let c=u=>{let h=new Map;for(let[d,f]of r.associations)(d instanceof An||d instanceof _n)&&h.set(d,f);return u.traverse(d=>{let f=r.associations.get(d);f!=null&&h.set(d,f)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}vs[s.path]===vs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(vs[s.path]){case vs.weights:u=Gr;break;case vs.rotation:u=Vr;break;case vs.translation:case vs.scale:u=gs;break;default:n.itemSize===1?u=Gr:u=gs;break}let h=r.interpolation!==void 0?aT[r.interpolation]:Vs,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new u(l[f]+"."+vs[s.path],t.array,d,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wp(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Vr?Gp:Ih;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fT(i,e,t){let n=e.attributes,r=new en;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){let u=Wp(bo[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new L,l=new L;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Wp(bo[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new ai;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function Oy(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Vp[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return st.workingColorSpace!==Ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),yr(i,e),fT(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?lT(i,e.targets,t):i})}var $p=new WeakMap,pT=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),mT=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),gT=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),$k={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},Lh=class extends Pi{constructor(e){super(e),this.decoderPaths={js:mT,wasm:pT,dep_js:gT},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Mi.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Mi.resolveURL("draco_decoder.wasm",e),t.dep_js=Mi.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let s=new Xr(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,a=>{this.parse(a,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Ft,n).catch(n)}decodeDracoFile(e,t,n,r,s=Ln,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:s};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if($p.has(e)){let l=$p.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let r,s=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(s,a).then(l=>(r=l,new Promise((c,u)=>{r._callbacks[s]={resolve:c,reject:u},r.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{r&&s&&this._releaseTask(r,s)}),$p.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new Lt;e.index&&t.setIndex(new Gt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:r,array:s,itemSize:a,stride:o,vertexColorSpace:l}=e.attributes[n],c;if(a===o)c=new Gt(s,a);else{let u=new Dr(s,o);c=new rr(u,a,0)}r==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(s instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==Ft)return;let n=new be;for(let r=0,s=e.count;r<s;r++)n.fromBufferAttribute(e,r),st.colorSpaceToWorking(n,Ft),e.setXYZ(r,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Xr(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((r,s)=>{n.load(e,r,void 0,s)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(r=>{let s=r[0];e||(this.decoderConfig.wasmBinary=r[1]);let a=yT.toString(),o=["/* draco decoder */",s,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let r=new Worker(this.workerSourceURL);r._callbacks={},r._taskCosts={},r._taskLoad=0,r.postMessage({type:"init",decoderConfig:this.decoderConfig}),r.onmessage=function(s){let a=s.data;switch(a.type){case"decode":r._callbacks[a.id].resolve(a);break;case"error":r._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(r)}else this.workerPool.sort(function(r,s){return r._taskLoad>s._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function yT(){let i,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(i)});break;case"decode":let l=o.buffer,c=o.taskConfig;e.then(u=>{let h=u.draco,d=new h.Decoder;try{let f=t(h,d,new Int8Array(l),c),p=f.attributes.map(x=>x.array.buffer);f.index&&p.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},p)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{h.destroy(d)}});break}};function t(a,o,l,c){let u=c.attributeIDs,h=c.attributeTypes,d,f,p=o.GetEncodedGeometryType(l);if(p===a.TRIANGULAR_MESH)d=new a.Mesh,f=o.DecodeArrayToMesh(l,l.byteLength,d);else if(p===a.POINT_CLOUD)d=new a.PointCloud,f=o.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let x={index:null,attributes:[]};for(let m in u){let g=self[h[m]],_,E;if(c.useUniqueIDs)E=u[m],_=o.GetAttributeByUniqueId(d,E);else{if(E=o.GetAttributeId(d,a[u[m]]),E===-1)continue;_=o.GetAttribute(d,E)}let M=r(a,o,d,m,g,_);m==="color"&&(M.vertexColorSpace=c.vertexColorSpace),x.attributes.push(M)}return p===a.TRIANGULAR_MESH&&(x.index=n(a,o,d)),a.destroy(d),x}function n(a,o,l){let u=l.num_faces()*3,h=u*4,d=a._malloc(h);o.GetTrianglesUInt32Array(l,h,d);let f=new Uint32Array(a.HEAPF32.buffer,d,u).slice();return a._free(d),{array:f,itemSize:1}}function r(a,o,l,c,u,h){let d=l.num_points(),f=h.num_components(),p=s(a,u),x=f*u.BYTES_PER_ELEMENT,m=Math.ceil(x/4)*4,g=m/u.BYTES_PER_ELEMENT,_=d*x,E=d*m,M=a._malloc(_);o.GetAttributeDataArrayForAllPoints(l,h,p,_,M);let S=new u(a.HEAPF32.buffer,M,_/u.BYTES_PER_ELEMENT),A;if(x===m)A=S.slice();else{A=new u(E/u.BYTES_PER_ELEMENT);let y=0;for(let v=0;v<d;v++){for(let C=0;C<f;C++)A[y+C]=S[v*f+C];y+=g}}return a._free(M),{name:c,count:d,itemSize:f,array:A,stride:g}}function s(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}var xT={muhafiz:{taban:"knight",goster:["1H_Sword","Round_Shield","Knight_Helmet","Knight_Cape"],boy:.95,ton:0,saldiri:"1H_Melee_Attack_Slice_Diagonal"},sapanci:{taban:"rogue_hooded",goster:["Throwable","Rogue_Cape"],boy:.9,ton:70,saldiri:"Throw"},kosucu:{taban:"rogue",goster:["Knife","Knife_Offhand"],boy:.82,ton:-150,doy:1.3,saldiri:"Dualwield_Melee_Attack_Stab",yuru:"Running_B"},kazmaci:{taban:"barbarian",goster:["2H_Axe","Barbarian_Hat"],boy:.9,ton:30,doy:1.2,saldiri:"2H_Melee_Attack_Chop"},demir_dev:{taban:"barbarian",goster:[],boy:1.55,ton:200,doy:.35,isik:.85,saldiri:"Unarmed_Melee_Attack_Punch_A",yuru:"Walking_A",kalin:1.25},kivilcim:{taban:"mage",goster:["2H_Staff","Mage_Hat","Mage_Cape"],boy:.95,ton:0,doy:1.2,saldiri:"Spellcast_Shoot"},sifaci:{taban:"mage",goster:["1H_Wand","Spellbook_open","Mage_Cape"],boy:.95,ton:160,doy:.4,isik:1.35,saldiri:"Spellcasting"},derin_dev:{taban:"knight",goster:["2H_Sword","Knight_Helmet","Knight_Cape"],boy:1.5,ton:140,doy:1.1,isik:.75,saldiri:"2H_Melee_Attack_Slice",yuru:"Walking_A",kalin:1.15}},_T={knight:["1H_Sword_Offhand","Badge_Shield","Rectangle_Shield","Round_Shield","Spike_Shield","1H_Sword","2H_Sword","Knight_Helmet","Knight_Cape"],barbarian:["1H_Axe_Offhand","Barbarian_Round_Shield","1H_Axe","2H_Axe","Mug","Barbarian_Hat","Barbarian_Cape"],mage:["Spellbook","Spellbook_open","1H_Wand","2H_Staff","Mage_Hat","Mage_Cape"],rogue:["Knife_Offhand","1H_Crossbow","2H_Crossbow","Knife","Throwable","Rogue_Cape"],rogue_hooded:["Knife_Offhand","1H_Crossbow","2H_Crossbow","Knife","Throwable","Rogue_Cape"]},Gy=new Map,Yp=[],Vy=!1,Ph=null;function Wy(i){if(Ph)return Ph;let e=new Mo;return Ph=(async()=>{try{Yp=(await e.loadAsync(`${i}modeller/kaykit_anim.glb`)).animations,await Promise.all(["knight","barbarian","mage","rogue","rogue_hooded"].map(async n=>{let s=(await e.loadAsync(`${i}modeller/kk_${n}.glb`)).scene;s.updateMatrixWorld(!0);let a=new en().setFromObject(s);Gy.set(n,{sahne:s,boy:a.max.y-a.min.y||2.4})})),Vy=!0}catch(t){console.warn("KayKit karakterleri y\xFCklenemedi",t)}})(),Ph}var Fy=new Map;function vT(i,e,t){let n=Fy.get(i);if(n)return n;let r=t.image,s=document.createElement("canvas");s.width=r.width,s.height=r.height;let a=s.getContext("2d");a.drawImage(r,0,0);let o=a.getImageData(0,0,s.width,s.height),l=o.data,c=new be,u={h:0,s:0,l:0};for(let d=0;d<l.length;d+=4){c.setRGB(l[d]/255,l[d+1]/255,l[d+2]/255,Ft),c.getHSL(u,Ft);let f=u.h>.02&&u.h<.11&&u.s>.2&&u.s<.75&&u.l>.45;if(f||u.s<.08){if(e.isik&&!f)u.l=Math.min(1,u.l*e.isik);else if(!e.isik||f)continue}else u.h=(u.h+e.ton/360+1)%1,u.s=Math.min(1,u.s*(e.doy??1)),u.l=Math.min(1,u.l*(e.isik??1));c.setHSL(u.h,u.s,u.l,Ft);let p=c.clone().convertLinearToSRGB();l[d]=p.r*255,l[d+1]=p.g*255,l[d+2]=p.b*255}a.putImageData(o,0,0);let h=new cl(s);return h.flipY=t.flipY,h.colorSpace=Ft,h.magFilter=Vt,h.minFilter=Vt,h.generateMipmaps=!1,Fy.set(i,h),h}var Hy=new Map,Kp=null;function bT(){if(Kp)return Kp;let i=new Uint8Array([110,110,110,255,190,190,190,255,255,255,255,255]),e=new sr(i,3,1,Hn);return e.minFilter=e.magFilter=Vt,e.needsUpdate=!0,Kp=e}function Xy(i){let e=xT[i];if(!e||!Vy||localStorage.getItem("ada_kk")==="0")return null;let t=Gy.get(e.taban);if(!t||!Yp.length)return null;let n=kh(t.sahne),r=new Set(_T[e.taban].filter(M=>!e.goster.includes(M)));n.traverse(M=>{r.has(M.name)&&(M.visible=!1);let S=M;if(S.isMesh){S.castShadow=!1,S.frustumCulled=!0;let A=S.material,y=`${i}:${A.name}`,v=Hy.get(y);v||(v=new Fr({map:A.map?vT(i,e,A.map):null,color:A.map?16777215:A.color,gradientMap:bT()}),Hy.set(y,v)),S.material=v}});let s=e.boy/t.boy;n.scale.set(s*(e.kalin??1),s,s*(e.kalin??1));let a=new Le;a.add(n);let o=new _l(n),l=M=>Yp.find(S=>S.name===M),c=(M,S=!1)=>{let A=l(M);if(!A)return null;let y=o.clipAction(A);return S&&(y.setLoop(hh,1),y.clampWhenFinished=!0),y},u=c(e.saldiri.startsWith("2H")?"2H_Melee_Idle":"Idle"),h=c(e.yuru??"Running_A"),d=c(e.saldiri,!0),f=c("Hit_A",!0),p=c("Death_A",!0),x=null,m=0,g=!1,_=(M,S=.18)=>{!M||M===x||(M.reset().play(),x&&x.crossFadeTo(M,S,!1),x=M)};return u.time=Math.random()*2,_(u,0),{grup:a,ctl:{durum:M=>{g||m>0||_(M==="yuru"?h:u)},vur:()=>{g||!d||(d.reset(),d.timeScale=1.25,_(d,.08),x=d,m=d.getClip().duration/1.25*.85)},vurul:()=>{g||m>0||!f||(f.reset(),_(f,.06),x=f,m=.3)},ol:()=>{g||!p||(g=!0,p.reset(),_(p,.1))},guncelle:M=>{m>0&&(m-=M,m<=0&&(x=null,_(u,.15))),o.update(M)}}}}var MT=new Set(["pervane","kol","vagon","bayrak","lamba","kristal","ates","tarete","kanat","kanat2"]),em=(()=>{let i=new Uint8Array([90,90,90,255,175,175,175,255,255,255,255,255]),e=new sr(i,3,1,Hn);return e.minFilter=e.magFilter=Vt,e.needsUpdate=!0,e})(),Fl=new Fr({vertexColors:!0,gradientMap:em}),Qy=new St({color:1774608,side:Pn});Qy.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normal * 0.022;`)};function ET(i){let e=[];i.traverse(t=>{let n=t;n.isMesh&&!n.userData.hat&&e.push(n)});for(let t of e){let n=new ye(t.geometry,Qy);n.userData.hat=!0,n.castShadow=!1,t.add(n)}}function ST(i){i.updateMatrixWorld(!0);let e=new Ke().copy(i.matrixWorld).invert(),t=[],n=[];if(i.traverse(a=>{let o=a;if(!o.isMesh||Array.isArray(o.material))return;for(let x=o;x&&x!==i;x=x.parent)if(MT.has(x.name))return;let l=o.material;if(l.emissive&&l.emissive.getHex()!==0)return;let c=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),u=c.getAttribute("position").count,h=new Float32Array(u*3),d=l.color,f=l.vertexColors?c.getAttribute("color"):null;for(let x=0;x<u;x++){let m=f?[f.getX(x),f.getY(x),f.getZ(x)]:[1,1,1];h[x*3]=d.r*m[0],h[x*3+1]=d.g*m[1],h[x*3+2]=d.b*m[2]}let p=new Lt;p.setAttribute("position",c.getAttribute("position")),c.getAttribute("normal")||c.computeVertexNormals(),p.setAttribute("normal",c.getAttribute("normal")),p.setAttribute("color",new Gt(h,3)),p.applyMatrix4(new Ke().multiplyMatrices(e,o.matrixWorld)),t.push(p),n.push(o)}),t.length<2)return;let r=Rh(t,!1);if(!r)return;for(let a of n)a.parent?.remove(a);let s=new ye(r,Fl);s.castShadow=s.receiveShadow=!0,s.name="govde",i.add(s)}var $y=new Map;function Pt(i,e={}){let t=`${i}:${e.isik??0}:${e.saydam??1}`,n=$y.get(t);return n||(n=new rt({color:i,flatShading:!0,emissive:e.isik?i:0,emissiveIntensity:e.isik??0,transparent:(e.saydam??1)<1,opacity:e.saydam??1}),$y.set(t,n)),n}function Ui(i){return i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),i}function Xe(i,e,t,n,r,s=0,a=0,o=0,l={}){let c=new ye(new Ge(e,t,n),Pt(r,l));return c.position.set(s,a+t/2,o),i.add(c),c}function zi(i,e,t,n,r=0,s=0,a=0,o=10,l=e,c={}){let u=new ye(new bt(l,e,t,o),Pt(n,c));return u.position.set(r,s+t/2,a),i.add(u),u}function Hl(i,e,t,n,r=0,s=0,a=0,o=4,l=Math.PI/4){let c=new ye(new cn(e,t,o),Pt(n));return c.position.set(r,s+t/2,a),c.rotation.y=l,i.add(c),c}function Eo(i,e,t,n=0,r=0,s=0,a={},o=0){let l=new ye(new ar(e,o),Pt(t,a));return l.position.set(n,r,s),i.add(l),l}function jr(i,e,t=12165754){let n=new ye(new Ge(e-.3,.08,e-.3),Pt(t));return n.position.y=.04,n.receiveShadow=!0,i.add(n),n}var ze={ahsap:9067059,koyuAhsap:6175522,tas:12104358,koyuTas:8222573,krem:15852744,kiremit:12866874,altin:15909424,beyaz:16053488,gri:10133928,koyu:3356477,camgobegi:3790335,petrol:2829104,turuncu:16747050,yesil:5221962,koyuYesil:3112250,mavi:3832009,mor:8015825,mermer:16249834};function TT(i){return i<=3?1:i<=6?2:i<=9?3:i<=12?4:i<=15?5:i<=18?6:7}function wT(i){let e=new Le,t=[],n=TT(i);jr(e,4,n>=5?14209732:n>=2?11050118:12165754);let r=n===1?ze.ahsap:n<=3?ze.krem:n===4?14673642:ze.mermer,s=n===1?ze.koyuAhsap:n<=3?ze.kiremit:n===4?4878218:n<=6?3104138:ze.altin,a=[2.2,2.6,2.8,2.8,3,2.4,2.4][n-1],o=[1.2,1.4,2.4,2.6,2.6,2.8,3][n-1];Xe(e,a,o,a,r,0,.08,0),Xe(e,.55,.85,.06,ze.koyuAhsap,0,.08,a/2+.01);for(let f of[-1,1])Xe(e,.4,.4,.05,n>=4?ze.camgobegi:2768213,f*a*.3,.6,a/2+.01,n>=4?{isik:.4}:{});if(n>=3)for(let f of[-1,1])Xe(e,.4,.4,.05,n>=4?ze.camgobegi:2768213,f*a*.3,1.6,a/2+.01,n>=4?{isik:.4}:{});let l=.08+o;if(n<=4?Hl(e,a*.82,n===1?1:1.2,s,0,l,0):Xe(e,a+.2,.18,a+.2,n>=7?ze.altin:13616820,0,l,0),n===1&&(Xe(e,.18,.5,.18,ze.koyuTas,.6,l+.2,-.4),Xe(e,.6,.35,.4,ze.koyuAhsap,-1.3,.08,1.2)),n>=2&&n<=4&&Xe(e,.28,.9,.28,ze.koyuTas,a*.28,l,-a*.2),n>=3){let f=n>=6?1.55:1.45;for(let p of n>=6?[-1,1]:[1])zi(e,.45,o+.9,n>=5?ze.mermer:ze.tas,p*f,.08,-1.3,8),Hl(e,.6,.9,s,p*f,.08+o+.9,-1.3,8,0)}if(n>=4){for(let p of[-1,1]){let x=Xe(e,.7,.05,.5,1912661,p*.55,l+(n<=4?.5:.2),.6);x.rotation.x=-.4}Xe(e,.05,1,.05,ze.gri,-a*.35,l+.1,-a*.3);let f=Eo(e,.09,16726843,-a*.35,l+1.15,-a*.3,{isik:1});t.push(p=>{f.visible=Math.sin(p*3)>-.2})}if(n>=5){let f=new ye(new an(.9,12,8,0,Math.PI*2,0,Math.PI/2),Pt(n>=6?ze.altin:7317724));f.position.set(0,l+.18,0),e.add(f)}if(n>=6){for(let f of[-.9,-.3,.3,.9])zi(e,.09,o*.8,ze.mermer,f,.08,a/2+.35,8);Xe(e,2.2,.15,.5,ze.mermer,0,.08+o*.8,a/2+.3)}if(n>=7){Xe(e,.06,.9,.06,ze.altin,0,l+1,0);let f=new ye(new vi(.32),Pt(ze.camgobegi,{isik:.8}));f.position.set(0,l+2.1,0),e.add(f),t.push(p=>{f.rotation.y=p,f.position.y=l+2.1+Math.sin(p*2)*.08})}let[c,u]=n>=5?[a*.38,a*.38]:[0,0],h=n>=5?l+.18:l+(n===1?.8:1);Xe(e,.04,.9,.04,ze.gri,c,h,u);let d=Xe(e,.45,.28,.02,2074010,c+.24,h+.6,u);return t.push(f=>{d.rotation.y=Math.sin(f*2.5)*.25}),{grup:Ui(e),anim:t}}function AT(){let i=[],e=new Le;jr(e,3,10259050),Eo(e,1.05,9273197,0,.55,-.2,{},0).scale.set(1.2,.8,1);for(let[r,s,a]of[[.6,.9,.3],[-.5,1,.1],[.1,1.25,-.4],[.75,.5,.6]]){let o=new ye(new vi(.22),Pt(ze.altin,{isik:.35}));o.position.set(r,s,a),o.rotation.set(r,s,a),e.add(o)}Xe(e,.12,.8,.12,ze.ahsap,-.45,.08,.75),Xe(e,.12,.8,.12,ze.ahsap,.45,.08,.75),Xe(e,1.05,.14,.14,ze.ahsap,0,.85,.75),Xe(e,.75,.7,.1,2236962,0,.08,.68);let n=Xe(e,.55,.3,.4,ze.koyu,-.9,.16,1.05);return Eo(e,.16,ze.altin,-.9,.5,1.05,{isik:.3}),i.push(r=>{n.position.x=-.9+Math.sin(r*.8)*.15}),{grup:Ui(e),anim:i}}function RT(){let i=[],e=new Le;jr(e,3,11120800),zi(e,.5,.25,13619924,0,.08,0,8),zi(e,.13,3,ze.beyaz,0,.3,0,8,.08),Xe(e,.3,.28,.55,ze.beyaz,0,3.2,.05);let t=new Le;t.position.set(0,3.34,.36),e.add(t);for(let n=0;n<3;n++){let r=Xe(t,.14,1.35,.05,ze.beyaz,0,0,0);r.position.y=.7;let s=new Le;s.add(r),s.rotation.z=n*Math.PI*2/3,t.add(s)}return Eo(t,.1,ze.camgobegi,0,0,.04,{isik:.6}),i.push(n=>{t.rotation.z=-n*2.2}),{grup:Ui(e),anim:i}}function kT(){let i=[],e=new Le;jr(e,3,8024678),Xe(e,.9,.3,.9,ze.koyuTas,.6,.08,0),Xe(e,.12,1.2,.12,ze.koyu,-.2,.08,-.15),Xe(e,.12,1.2,.12,ze.koyu,-.2,.08,.15);let t=new Le;return t.position.set(-.2,1.3,0),e.add(t),Xe(t,2,.16,.16,ze.turuncu,0,-.08,0),Xe(t,.3,.45,.22,ze.turuncu,-1,-.35,0),Xe(e,.08,.8,.08,ze.koyu,-1.2,.08,0),zi(e,.35,.7,ze.petrol,.9,.08,.9,10),i.push(n=>{t.rotation.z=Math.sin(n*1.6)*.28}),{grup:Ui(e),anim:i}}function qp(i){let e=new Le,t=[];if(jr(e,3,10852224),i==="altin"){Xe(e,2,1.1,1.5,ze.koyuAhsap,0,.08,0);for(let r of[-.7,0,.7])Xe(e,.12,1.14,1.54,ze.altin,r,.08,0);let n=new ye(new bt(.75,.75,2,10,1,!1,0,Math.PI),Pt(ze.ahsap));n.rotation.z=Math.PI/2,n.rotation.y=Math.PI/2,n.position.set(0,1.18,0),n.scale.set(1,1,1),e.add(n);for(let[r,s]of[[.9,.95],[1.1,.7],[-1,.9]])zi(e,.22,.16,ze.altin,r,.08,s,10,.22,{isik:.2})}else if(i==="elektrik"){zi(e,.85,1.9,ze.koyu,0,.08,0,12);for(let r of[.45,.95,1.45])zi(e,.88,.1,ze.camgobegi,0,r,0,12,.88,{isik:.9});zi(e,.25,.25,ze.gri,0,1.98,0,8);let n=e.children[e.children.length-2];t.push(r=>{n.material.emissiveIntensity=.6+Math.sin(r*3)*.3})}else{zi(e,.9,1.5,4013892,0,.08,0,14),zi(e,.92,.12,ze.turuncu,0,1.2,0,14);let n=new ye(new an(.9,14,6,0,Math.PI*2,0,Math.PI/2),Pt(4013892));n.position.y=1.58,e.add(n),Xe(e,.08,1.9,.08,ze.gri,1,.08,.3)}return{grup:Ui(e),anim:t}}function CT(){let i=new Le,e=[];jr(i,5,13218954);for(let[n,r]of[[-1.3,-1.2],[1.3,-1.2],[-1.3,1.1]])Hl(i,.8,1.1,8096842,n,.08,r,4,Math.PI/4),Xe(i,.3,.5,.05,3949606,n,.08,r+.58);for(let n=0;n<6;n++){let r=n/6*Math.PI*2;Eo(i,.16,ze.koyuTas,.9+Math.cos(r)*.45,.16,.9+Math.sin(r)*.45)}let t=new ye(new cn(.28,.6,6),Pt(ze.turuncu,{isik:1}));return t.position.set(.9,.4,.9),i.add(t),e.push(n=>{t.scale.y=.8+Math.sin(n*9)*.2}),Xe(i,.06,1.6,.06,ze.gri,1.9,.08,-1.9),Xe(i,.5,.3,.02,2074010,2.15,1.35,-1.9),{grup:Ui(i),anim:e}}function IT(){let i=new Le;jr(i,3,10852224);for(let[e,t]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]]){let n=Xe(i,.16,2.2,.16,ze.ahsap,e,.08,t);n.rotation.z=e*-.05}Xe(i,1.8,.16,1.8,ze.koyuAhsap,0,2.2,0);for(let[e,t,n,r]of[[0,.85,1.8,.08],[0,-.85,1.8,.08],[.85,0,.08,1.8],[-.85,0,.08,1.8]])Xe(i,n,.35,r,ze.ahsap,e,2.36,t);Hl(i,1.45,.8,3104138,0,2.95,0);for(let[e,t]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])Xe(i,.1,.6,.1,ze.ahsap,e,2.36,t);return{grup:Ui(i),anim:[]}}function LT(){let i=new Le;for(let e of[-.4,.4])Xe(i,.12,.55,.12,ze.ahsap,e,0,0);return Xe(i,1,.08,.06,10513726,0,.18,0),Xe(i,1,.08,.06,10513726,0,.38,0),{grup:Ui(i),anim:[]}}function PT(){let i=new Le,e=[],t=new Le;i.add(t);for(let s=0;s<5;s++){let a=zi(t,.11-s*.008,.36,10123854,s*.04,s*.34,0,6);a.rotation.z=-.05}let n=new Le;n.position.set(.2,1.75,0),t.add(n);for(let s=0;s<6;s++){let a=new ye(new Ge(.9,.04,.26),Pt(s%2?ze.yesil:ze.koyuYesil));a.position.x=.4;let o=new Le;o.add(a),o.rotation.y=s/6*Math.PI*2,o.rotation.z=-.35,n.add(o)}Eo(n,.1,7031338,.05,-.1,.05);let r=Math.random()*6;return e.push(s=>{t.rotation.z=Math.sin(s*1.3+r)*.03}),{grup:Ui(i),anim:e}}function NT(i,e){let t=new Le;return jr(t,i,10852224),Xe(t,i*.7,1,i*.7,e,0,.08,0),Hl(t,i*.55,.6,ze.koyu,0,1.08,0),{grup:Ui(t),anim:[]}}var DT={asker:7174730,savunma:8222573,tuzak:5592405,sosyal:3115658,kesif:3104138,dekor:ze.yesil,kaynak:9273197,depo:9071934},zT=["isci_kulubesi","altin_madeni","ruzgar_turbini","petrol_tesisi","altin_deposu","elektrik_deposu","petrol_deposu","ordu_kampi","gozcu_kulesi","cit","palmiye",...[1,2,3,4,5].flatMap(i=>[`duvar_${i}_direk`,`duvar_${i}_bag`]),"agir_top","havan","hava_savar","simsek_kulesi","alev_kulesi","dev_mancinik","elektro_fabrika","arge_merkezi","agir_sanayi","yaratik_agili","belediye_merkezi","etkinlik_cadiri","kesif_limani","cesme","deniz_feneri","mayin","yay_tuzagi","hava_mayini","elektrik_agi","enkaz",...["muhafiz","sapanci","kosucu","kazmaci","demir_dev","kivilcim","sifaci","planorcu","mekanik_ari","volt_golem","mancinikci","kaya_kurdu","firtina_kartali","derin_dev"].map(i=>`asker_${i}`)],pa=new Map,Ky=new Map;function Yy(i){let e=i.color.getHexString()+":"+i.emissive.getHexString()+":"+i.emissiveIntensity+":"+i.vertexColors,t=Ky.get(e);return t||(t=new Fr({gradientMap:em,color:i.color,emissive:i.emissive,emissiveIntensity:Math.min(1.5,i.emissiveIntensity),vertexColors:i.vertexColors}),Ky.set(e,t)),t}var Nh=null,ex="./",Zp=new Map;function tx(i){if(pa.has(i))return Promise.resolve(!0);let e=Zp.get(i);return e||(e=Nh.loadAsync(`${ex}modeller/${i}.glb`).then(t=>(t.scene.traverse(n=>{let r=n;r.isMesh&&(r.material=Array.isArray(r.material)?r.material.map(s=>Yy(s)):Yy(r.material),r.castShadow=!0,r.receiveShadow=!0)}),ST(t.scene),pa.set(i,t.scene),!0)).catch(t=>(console.warn("model y\xFCklenemedi",i,t),Zp.delete(i),!1)),Zp.set(i,e)),e}async function nx(i,e,t=[1]){ex=i;let n=new Lh;n.setDecoderPath(i+"draco/"),Nh=new Mo,Nh.setDRACOLoader(n);let r=[...t.map(a=>`ev_${a}`),...zT],s=0;return await Promise.all([Wy(i),...r.map(async a=>{await tx(a),e?.(++s/r.length)})]),pa.size}var ix=i=>pa.has(`ev_${i}`),Vl=i=>Nh?tx(`ev_${Math.max(1,Math.min(20,i))}`):Promise.resolve(!1);function Gl(i){let e=pa.get(i);if(!e)return null;let t=e.clone(!0),n=[],r=m=>t.getObjectByName(m),s=r("pervane");s&&n.push(m=>{s.rotation.z=-m*2.4});let a=r("kol");a&&n.push(m=>{a.rotation.z=Math.sin(m*1.7)*.3});let o=r("vagon");if(o){let m=o.position.x;n.push(g=>{o.position.x=m+Math.sin(g*.9)*.22})}let l=r("bayrak");l&&n.push(m=>{l.rotation.y=Math.sin(m*2.6)*.3});let c=r("lamba");c&&n.push(m=>{c.visible=Math.sin(m*3)>-.3});let u=r("kristal");if(u){let m=u.position.y;n.push(g=>{u.rotation.y=g,u.position.y=m+Math.sin(g*2)*.08})}let h=r("ates");h&&n.push(m=>{h.scale.set(1,.8+Math.sin(m*9)*.2,1)});let d=r("tarete");d&&n.push(m=>{d.rotation.y=Math.sin(m*.35+t.id)*1.3});let f=r("kanat"),p=r("kanat2");f&&n.push(m=>{f.rotation.z=Math.sin(m*14)*.5,p&&(p.rotation.z=-Math.sin(m*14)*.5)});let x=new Le;return x.add(t),{grup:x,anim:n}}var UT=i=>Math.min(5,Math.ceil(Math.max(1,i)/3));function Wl(i,e,t){let n=UT(i),r=Gl(`duvar_${n}_direk`);if(!r)return ox("duvar",i,1,"duvar");for(let[s,a]of[[e,0],[t,-Math.PI/2]]){if(!s)continue;let o=Gl(`duvar_${n}_bag`);o&&(o.grup.rotation.y=a,r.grup.add(o.grup),r.anim.push(...o.anim))}return r}function So(i,e,t,n){let r=ox(i,e,t,n),s=new en().setFromObject(r.grup),a=Math.max(s.max.x-s.min.x,s.max.z-s.min.z,2*Math.abs(s.max.x),2*Math.abs(s.min.x),2*Math.abs(s.max.z),2*Math.abs(s.min.z)),o=t-(t>=2?.3:.12);return a>o&&r.grup.scale.setScalar(o/a),i==="gozcu_kulesi"&&$T(r,2.6),FT(r,i,e,t,n),r}var OT=new Set(["kaynak","depo","savunma","asker","sosyal","kesif"]),rx=[{kaide:9071172,kenar:6966832,direk:0,kap:0,sancak:0},{kaide:9276036,kenar:6249301,direk:9276036,kap:7301730,sancak:0},{kaide:12104358,kenar:7301730,direk:13222580,kap:12174028,sancak:12597547},{kaide:14867661,kenar:15251504,direk:15394006,kap:15251504,sancak:2777801},{kaide:16052454,kenar:16763194,direk:16765786,kap:16769658,sancak:8073151}],qy=new Map;function xr(i,e,t,n,r){i=i.index?i.toNonIndexed():i,i.translate(t,n,r);let s=new be(e),a=i.attributes.position.count,o=new Float32Array(a*3);for(let l=0;l<a;l++)o[l*3]=s.r,o[l*3+1]=s.g,o[l*3+2]=s.b;i.setAttribute("color",new Gt(o,3));for(let l of Object.keys(i.attributes))l!=="position"&&l!=="normal"&&l!=="color"&&i.deleteAttribute(l);return i}function BT(i,e){let t=`${i}:${e}`,n=qy.get(t);if(n)return n;let r=rx[i],s=e*.92,a=[],o=.05+.025*i;if(a.push(xr(new Ge(s,o,s),r.kaide,0,o/2,0)),a.push(xr(new Ge(s+.04,.03,s+.04),r.kenar,0,.015,0)),i>=1&&a.push(xr(new Ge(s*.98,.014,s*.98),r.kenar,0,o+.007,0)),i>=2)for(let c=0;c<3;c++)a.push(xr(new Ge(s*.3,.02,.18),r.kenar,0,.01+c*.02,-s/2-.09-c*0));if(i>=1)for(let[c,u]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let h=.16+.13*i,d=c*s*.45,f=u*s*.45;a.push(xr(new Ge(.13,.05,.13),r.kenar,d,o+.025,f)),a.push(xr(i>=3?new bt(.045,.055,h,8):new Ge(.08,h,.08),r.direk,d,o+h/2,f)),a.push(xr(i>=3?new an(.06,8,6):new cn(.07,.1,4),r.kap,d,o+h+.04,f))}if(i>=2)for(let c of[-1,1]){let u=c*s*.45,h=s*.45,d=.9+.15*i;a.push(xr(new bt(.018,.018,d,5),4864554,u,o+d/2,h)),a.push(xr(new an(.03,6,4),r.kap,u,o+d,h))}if(i>=3)for(let c of[-1,1]){let u=c*s*.45,h=-s*.45;a.push(xr(new bt(.035,.025,.08,6),3811866,u,o+.16+.13*i+.12,h))}let l=Rh(a,!1);return qy.set(t,l),l}var Zy=new Map,Jp=i=>{let e=Zy.get(i);return e||(e=new St({color:i,transparent:!0,opacity:.95}),Zy.set(i,e)),e};function FT(i,e,t,n,r){let s=$e[e];if(!s||!OT.has(r)||s.maxSeviye<=1)return;let a=Math.min(1,(t-1)/(s.maxSeviye-1)),o=a<.2?0:a<.45?1:a<.7?2:a<.95?3:4,l=rx[o],c=i.grup.scale.x||1,u=.6+.4*a,h=new Le;for(;i.grup.children.length;)h.add(i.grup.children[0]);let d=.05+.025*o;h.scale.set(u,u*(1+.15*a),u),h.position.y=d/c;let f=new Le;f.add(h);let p=new Le;p.scale.setScalar(1/c),f.add(p);let x=new ye(BT(o,n),Fl);x.receiveShadow=!0,x.castShadow=o>=1,p.add(x);let m=n*.92,g=i.grup.id%17*.37;if(o>=2)for(let _ of[-1,1]){let E=.9+.15*o,M=new ye(new Fn(.32,.22+.04*o),new Fr({color:l.sancak,side:Rn,gradientMap:em}));M.geometry.translate(.16,0,0);let S=new Le;S.position.set(_*m*.45,d+E-.14,m*.45),S.add(M),p.add(S),i.anim.push(A=>{S.rotation.y=-.6*_+Math.sin(A*2.6+g+_)*.35,M.rotation.x=Math.sin(A*3.1+g)*.12})}if(o>=3)for(let _ of[-1,1]){let E=new ye(new cn(.045,.14,6),Jp(16753178)),M=d+.16+.13*o+.22;E.position.set(_*m*.45,M,-m*.45),p.add(E),i.anim.push(S=>{let A=.85+Math.sin(S*17+_*3+g)*.12+Math.sin(S*29+g)*.06;E.scale.set(A,1.1*A+.1,A)})}if(o>=4){let _=new Le;p.add(_);for(let[S,A]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let y=new ye(new vi(.075),Jp(8382719));y.position.set(S*m*.45,d+.16+.13*o+.2,A*m*.45),_.add(y)}let E=new ye(new bi(m*.56,m*.6,48),new St({color:16767050,transparent:!0,opacity:.55,side:Rn,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.position.y=.03,p.add(E);let M=[];for(let S=0;S<5;S++){let A=new ye(new vi(.035),Jp(16773792));p.add(A),M.push(A)}i.anim.push(S=>{_.position.y=Math.sin(S*1.8+g)*.05;for(let A of _.children)A.rotation.y=S*1.5;E.rotation.z=S*.4,E.material.opacity=.4+Math.sin(S*2+g)*.15,M.forEach((A,y)=>{let v=(S*.35+y/5+g)%1,C=y*1.26+g;A.position.set(Math.cos(C)*m*.38,d+v*1.6,Math.sin(C)*m*.38),A.scale.setScalar(1-v),A.rotation.y=S*3})})}if(o>=3){let _=o>=4?XT():WT();h.traverse(E=>{let M=E;M.isMesh&&M.material===Fl&&(M.material=_)})}if(o>=2){let _=0;o>=3&&(h.updateMatrixWorld(!0),_=Math.min(3.2,new en().setFromObject(h).max.y*c||1.2));let E=new ye(GT(o,n,d,Math.round(_*20)/20,l.sancak),HT());p.add(E)}if(o>=4){let _=new ye(sx(`isin${n}`,()=>new bt(m*.18,m*.34,3.2,14,1,!0)),VT());_.position.y=1.6,p.add(_)}i.grup.add(f)}var jp=null,Qp=null,Jy=null,HT=()=>Jy??(Jy=new St({vertexColors:!0}));function GT(i,e,t,n,r){return sx(`ih${i}_${e}_${n}`,()=>{let s=e*.92,a=[],o=(l,c,u)=>{u(l);let h=l.index?l.toNonIndexed():l;h.deleteAttribute("uv");let d=new be(c),f=new Float32Array(h.attributes.position.count*3);for(let p=0;p<f.length;p+=3)f[p]=d.r,f[p+1]=d.g,f[p+2]=d.b;h.setAttribute("color",new Gt(f,3)),a.push(h)};return o(new bi(s*.42,s*.47,6),r,l=>{l.rotateX(-Math.PI/2),l.translate(0,t+.012,0)}),i>=3&&(o(new an(.07+.02*i,10,6,0,Math.PI*2,0,Math.PI/2),16765514,l=>l.translate(0,n+.02,0)),o(new cn(.03,.22+.05*i,6),16770442,l=>l.translate(0,n+.18+.03*i,0)),o(new vi(.05),i>=4?10181887:16724821,l=>l.translate(0,n+.34+.06*i,0))),i>=4&&o(new qs(s*.5,.02,5,32),16767050,l=>{l.rotateX(Math.PI/2),l.translate(0,t+.55,0)}),Rh(a)})}var jy=new Map;function sx(i,e){let t=jy.get(i);return t||(t=e(),jy.set(i,t)),t}var Bl=null;function VT(){return Bl||(Bl=new St({color:16771488,transparent:!0,opacity:.14,side:Rn,depthWrite:!1,blending:bl})),Bl}function ax(i){Bl&&(Bl.opacity=.1+Math.sin(i*2.2)*.05)}function WT(){if(!jp){let i=Fl.clone();i.color.setHex(16773852),i.emissive=new be(1708550),jp=i}return jp}function XT(){if(!Qp){let i=Fl.clone();i.color.setHex(16770736),i.emissive=new be(3810820),Qp=i}return Qp}function $T(i,e){let t=Xl("sapanci"),n=i.grup.scale.x||1,r=new Le;r.name="tarete",r.add(t.grup),t.grup.scale.setScalar(1.5),r.position.y=e,i.grup.add(r),i.anim.push(s=>{r.rotation.y=Math.sin(s*.5+i.grup.id)*1.4,t.kol&&(t.kol.rotation.x=Math.sin(s*1.3)*.15)})}function ox(i,e,t,n){if(i==="duvar"&&pa.has("duvar_1_direk"))return Wl(e,!1,!1);let r=i;if(i==="ev"){r=`ev_${e}`;for(let a=e;a>=1&&!pa.has(r);a--)r=`ev_${a}`}let s=Gl(r);if(s)return s;switch(i){case"ev":return wT(e);case"altin_madeni":return AT();case"ruzgar_turbini":return RT();case"petrol_tesisi":return kT();case"altin_deposu":return qp("altin");case"elektrik_deposu":return qp("elektrik");case"petrol_deposu":return qp("petrol");case"ordu_kampi":return CT();case"gozcu_kulesi":return IT();case"cit":return LT();case"palmiye":return PT();case"engel_agac":case"engel_cam":case"engel_kaya":case"engel_buyuk_kaya":case"engel_cali":case"engel_kutuk":return KT(i,e);default:return NT(t,DT[n]??8947848)}}function lx(i){let e=new ye(new ms(i,0),Pt(9144188));return e.castShadow=!0,e}function cx(i){let e=new ye(new ar(i,0),Pt(4165434));return e.castShadow=!0,e}function tm(i,e){let t=new Le,n=[],r=i/2-.25,s=e?1.4:Math.max(1.6,i*.75);e&&jr(t,i,11901546);for(let[u,h]of[[-r,-r],[r,-r],[-r,r],[r,r]])Xe(t,.1,s,.1,13214315,u,.08,h);for(let u of[s*.45,s*.95])Xe(t,i-.4,.07,.07,11569232,0,u,r),Xe(t,i-.4,.07,.07,11569232,0,u,-r),Xe(t,.07,.07,i-.4,11569232,r,u,0),Xe(t,.07,.07,i-.4,11569232,-r,u,0);let a=Xe(t,.06,Math.hypot(i-.5,s),.06,10517062,0,.08,r);if(a.rotation.z=Math.atan2(i-.5,s),a.position.y=.08+s/2-Math.hypot(i-.5,s)/2+Math.hypot(i-.5,s)/2,e){Xe(t,.5,.4,.5,9067059,-r*.4,.08,r*.3),Xe(t,.4,.3,.4,9067059,-r*.4+.1,.48,r*.3);for(let u=0;u<3;u++)Xe(t,.9,.08,.18,12687979,r*.35,.08+u*.09,-r*.3);Xe(t,i*.45,.35,i*.45,10130826,.1,.08,.1)}let o=new Le;o.position.set(r,.08+s,-r),t.add(o),Xe(o,.08,.5,.08,15906352,0,0,0);let l=new Le;l.position.y=.5,o.add(l),Xe(l,1.3,.07,.07,15906352,-.55,0,0);let c=Xe(l,.02,.5,.02,3355443,-1.1,-.5,0);return Xe(l,.2,.15,.2,9067059,-1.1,-.65,0),n.push(u=>{l.rotation.y=Math.sin(u*.7)*1.1,c.scale.y=1+Math.sin(u*2.1)*.25}),{grup:Ui(t),anim:n}}function Xl(i){let e=Xy(i);if(e){let s=-1;return{grup:e.grup,kol:null,ctl:e.ctl,anim:[a=>{let o=s<0?0:Math.min(.1,a-s);s=a,e.ctl.guncelle(o)}]}}let t=Gl(`asker_${i}`);if(t){t.grup.scale.setScalar(.8),ET(t.grup);let s=t.grup.getObjectByName("kol")??null;return{grup:t.grup,kol:s,anim:t.anim.filter((a,o)=>o>=0)}}let n=new Le,r=new ye(new dl(.15,.3,3,8),Pt(3104138));return r.position.y=.3,r.castShadow=!0,n.add(r),{grup:n,kol:null,anim:[]}}function ux(i){let e=Gl("enkaz"),t=new Le;if(e)e.grup.scale.set(i*.95,Math.min(1.4,.6+i*.25),i*.95),t.add(e.grup);else{let n=new ye(new Ge(i*.8,.15,i*.8),Pt(6971221));n.position.y=.08,t.add(n)}return t}function KT(i,e){let t=new Le,n=(e*9301+49297)%233280,r=()=>(n=(n*9301+49297)%233280)/233280,s=(a,o,l,c)=>{let u=new ye(new bt(c*.7,c,l,7),Pt(7031342));u.position.set(a,l/2,o),t.add(u)};if(i==="engel_agac"){s(0,0,.9,.16);for(let a=0;a<4;a++){let o=new ye(new ar(.5+r()*.2,1),Pt(a%2?5216831:5941317));o.position.set((r()-.5)*.5,1.15+r()*.5,(r()-.5)*.5),t.add(o)}}else if(i==="engel_cam"){s(0,0,.6,.14);for(let a=0;a<3;a++){let o=new ye(new cn(.75-a*.18,.9,8),Pt(3111482));o.position.y=.85+a*.5,t.add(o)}}else if(i==="engel_kaya"||i==="engel_buyuk_kaya"){let a=i==="engel_kaya"?1:1.5;for(let o=0;o<3;o++){let l=new ye(new ms((.45-o*.1)*a,0),Pt(o?9144188:10130826));l.position.set((r()-.5)*.7*a,.25*a-o*.05,(r()-.5)*.7*a),l.rotation.set(r()*3,r()*3,r()*3),l.scale.y=.75,t.add(l)}}else if(i==="engel_cali")for(let a=0;a<3;a++){let o=new ye(new ar(.22+r()*.1,0),Pt(4165434));o.position.set((r()-.5)*.4,.2,(r()-.5)*.4),t.add(o)}else{let a=new ye(new bt(.28,.32,.35,9),Pt(8016946));a.position.y=.17,t.add(a);let o=new ye(new bt(.24,.24,.02,9),Pt(13214315));o.position.y=.355,t.add(o)}return{grup:Ui(t),anim:[]}}var Dh="https://zcyxeijusplncvgayhus.supabase.co",$l="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpjeXhlaWp1c3BsbmN2Z2F5aHVzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MzI5MzIsImV4cCI6MjExMjUwODkzMn0.LVRNX0LircuqsYm7Ey9hK9ml-fgxd2l9onRba4yRf8Q";var wt=null,zh,To,bs,ma=localStorage.getItem("ada_ses_efekt")!=="0",Kl=localStorage.getItem("ada_ses_muzik")!=="0",Uh,rm=new Map;function dx(){if(wt){wt.state==="suspended"&&wt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;wt=new i,zh=wt.createGain(),zh.gain.value=.9,zh.connect(wt.destination);let e=wt.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=6,e.connect(zh),To=wt.createGain(),To.gain.value=ma?.8:0,To.connect(e),bs=wt.createGain(),bs.gain.value=Kl?.22:0,bs.connect(e),Uh=wt.createBuffer(1,wt.sampleRate*2,wt.sampleRate);let t=Uh.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;sm&&ga(sm)}addEventListener("pointerdown",dx,!0);addEventListener("touchend",dx,!0);function am(i,e,t,n,r){i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+r)}function we(i,e,t,n,r,s=0,a=To){let o=wt.currentTime+s,l=wt.createOscillator(),c=wt.createGain();l.type=i,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+n),am(c,o,.005,r,n),l.connect(c),c.connect(a),l.start(o),l.stop(o+n+.05)}function ut(i,e,t,n,r,s=0,a=1){let o=wt.currentTime+s,l=wt.createBufferSource();l.buffer=Uh,l.playbackRate.value=.8+Math.random()*.4;let c=wt.createBiquadFilter();c.type=i,c.Q.value=a,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(Math.max(30,t),o+n);let u=wt.createGain();am(u,o,.004,r,n),l.connect(c),c.connect(u),u.connect(To),l.start(o,Math.random()),l.stop(o+n+.05)}var YT={ok:()=>{ut("bandpass",2600,900,.16,.5,0,3),we("triangle",900,300,.06,.15)},top:()=>{we("sine",150,38,.45,1),ut("lowpass",1800,120,.4,.9),ut("highpass",3e3,2e3,.05,.35)},havan:()=>{we("sine",110,45,.35,.8),ut("lowpass",900,100,.3,.6),we("sine",1200,300,.7,.06,.05)},hava:()=>{for(let i=0;i<3;i++)we("square",700,180,.08,.14,i*.07),ut("highpass",4e3,1500,.05,.2,i*.07)},simsek:()=>{we("sawtooth",1400,90,.28,.35),we("square",2200,400,.12,.12,.02),ut("highpass",6e3,2500,.3,.45)},alev:()=>{ut("bandpass",700,400,.4,.55,0,.7),ut("lowpass",500,200,.4,.4)},mancinik:()=>{we("triangle",180,90,.15,.3),ut("bandpass",500,1800,.35,.35,.05,2)},patlama:()=>{we("sine",90,30,.6,1),ut("lowpass",2500,80,.7,1)},yay:()=>{we("triangle",200,900,.25,.45),we("sine",900,400,.2,.2,.12)},yikim:()=>{ut("lowpass",900,60,1.1,.9),we("sine",70,28,.9,.7);for(let i=0;i<4;i++)ut("bandpass",1500-i*250,400,.12,.35,.08+i*.13,2)},duvar:()=>{ut("bandpass",1200,300,.25,.55,0,1.5),we("sine",160,60,.2,.4)},kilic:()=>{we("triangle",2400,1900,.12,.25),we("sine",3400,3e3,.09,.12),ut("highpass",5e3,3e3,.04,.3)},sapan:()=>{ut("bandpass",1500,3200,.12,.35,0,4)},hancer:()=>{we("triangle",3e3,2400,.06,.18),ut("highpass",6e3,4e3,.03,.2)},yumruk:()=>{we("sine",120,45,.22,.9),ut("lowpass",700,120,.18,.6)},buyu:()=>{we("sawtooth",300,1200,.18,.2),ut("bandpass",1800,600,.3,.4,.05,1.2)},sifa:()=>{[880,1108,1318].forEach((i,e)=>we("sine",i,i,.35,.12,e*.06))},bomba:()=>{we("sine",1500,400,.5,.1)},vizz:()=>{we("sawtooth",260,240,.15,.1),we("square",120,110,.15,.06)},isirik:()=>{ut("bandpass",900,300,.1,.5,0,2),we("square",220,90,.08,.15)},nefes:()=>{ut("bandpass",900,350,.45,.6,0,.6),we("sawtooth",160,90,.4,.12)},vurus:()=>{we("sine",210,80,.1,.35),ut("bandpass",900,500,.06,.3,0,2)},birak:()=>{we("sine",380,900,.09,.35)},olum:()=>{we("triangle",600,140,.3,.25),ut("bandpass",1200,400,.2,.2)},adim:()=>{ut("lowpass",400,150,.05,.12)},para:()=>{we("sine",1320,1320,.08,.25),we("sine",1760,1760,.14,.25,.07)},insa:()=>{for(let i=0;i<2;i++)we("square",1500,700,.035,.09,i*.14),ut("bandpass",3200,1400,.03,.25,i*.14,4);we("sine",180,90,.08,.18)},tik:()=>{we("sine",900,700,.04,.12)},yildiz:()=>{we("sine",1568,1568,.35,.3),we("sine",2093,2093,.4,.2,.05)},zafer:()=>{[523,659,784,1046].forEach((i,e)=>{we("triangle",i,i,.3,.3,e*.13),we("sine",i*2,i*2,.25,.08,e*.13)})},yenilgi:()=>{[392,349,311,262].forEach((i,e)=>we("triangle",i,i*.98,.35,.28,e*.18))},s_ev:()=>{[392,494,587].forEach((i,e)=>we("triangle",i,i,.5,.18,e*.05)),ut("lowpass",600,200,.15,.25)},s_altin:()=>{for(let i=0;i<4;i++){let e=2200+Math.random()*900;we("sine",e,e*.98,.09,.16,i*.055)}},s_turbin:()=>{ut("bandpass",300,900,.5,.4,0,1.5),we("sine",140,170,.5,.08)},s_petrol:()=>{for(let i=0;i<3;i++)we("sine",260-i*40,120-i*20,.12,.3,i*.11)},s_depo:()=>{we("triangle",180,120,.12,.35),ut("bandpass",1400,700,.1,.3,.04,2),we("sine",1800,1700,.15,.08,.08)},s_elektrik_depo:()=>{we("sawtooth",110,112,.5,.08),we("sine",880,1320,.25,.1)},s_kamp:()=>{we("sawtooth",233,233,.35,.12),we("sawtooth",311,311,.35,.1,.18),we("sawtooth",349,349,.4,.1,.36)},s_fabrika:()=>{we("sawtooth",90,90,.4,.12),we("square",1200,600,.12,.06,.1),ut("highpass",5e3,3e3,.15,.15,.2)},s_arge:()=>{for(let i=0;i<5;i++){let e=500+Math.random()*700;we("sine",e,e*1.6,.07,.14,i*.06)}},s_sanayi:()=>{for(let i=0;i<2;i++)we("square",160,80,.12,.25,i*.2),ut("bandpass",2500,900,.08,.35,i*.2,3)},s_agil:()=>{we("sawtooth",160,90,.4,.2),ut("bandpass",700,300,.35,.3,0,1.2)},s_gozcu:()=>{we("triangle",330,300,.25,.25),ut("bandpass",2600,1200,.1,.25,0,3)},s_top:()=>{we("triangle",140,110,.18,.4),ut("bandpass",1800,900,.1,.3,.03,2)},s_havan:()=>{we("sine",90,60,.25,.5),ut("lowpass",600,200,.15,.3)},s_hava:()=>{we("sine",1400,1400,.08,.18),we("sine",1400,1400,.08,.18,.16)},s_simsek:()=>{we("sawtooth",2400,300,.18,.18),ut("highpass",7e3,3e3,.2,.3)},s_alev:()=>{ut("bandpass",500,900,.5,.45,0,.8)},s_mancinik:()=>{we("triangle",120,90,.35,.3),ut("bandpass",400,250,.3,.3,.05,3)},s_duvar:()=>{we("sine",220,150,.08,.3),ut("bandpass",1600,900,.06,.3,0,2)},s_cit:()=>{we("triangle",420,380,.08,.25)},s_tuzak:()=>{we("square",1800,1800,.03,.12),we("square",1500,1500,.03,.12,.06)},s_belediye:()=>{[523,784].forEach((i,e)=>{we("sine",i,i,1,.18,e*.25),we("sine",i*2.01,i*2,.8,.05,e*.25)})},s_cadir:()=>{[659,784,988].forEach((i,e)=>we("triangle",i,i,.15,.18,e*.08))},s_liman:()=>{we("sawtooth",110,105,.9,.15),we("sawtooth",165,160,.9,.08),ut("lowpass",500,300,.9,.15)},s_su:()=>{for(let i=0;i<4;i++){let e=600+Math.random()*600;we("sine",e,e*1.8,.06,.12,i*.07)}},s_isci:()=>{we("square",520,300,.05,.12),we("square",520,300,.05,.12,.2)},s_agac:()=>{ut("bandpass",3e3,1500,.35,.3,0,.8)},s_kaya:()=>{we("sine",130,90,.15,.4),ut("lowpass",800,300,.1,.3)},s_fener:()=>{we("sine",196,196,1,.18),we("sine",294,294,1,.1)}},qT={ev:"s_ev",altin_madeni:"s_altin",altin_deposu:"s_depo",ruzgar_turbini:"s_turbin",elektrik_deposu:"s_elektrik_depo",petrol_tesisi:"s_petrol",petrol_deposu:"s_petrol",ordu_kampi:"s_kamp",elektro_fabrika:"s_fabrika",arge_merkezi:"s_arge",agir_sanayi:"s_sanayi",yaratik_agili:"s_agil",gozcu_kulesi:"s_gozcu",agir_top:"s_top",havan:"s_havan",hava_savar:"s_hava",simsek_kulesi:"s_simsek",alev_kulesi:"s_alev",dev_mancinik:"s_mancinik",mayin:"s_tuzak",yay_tuzagi:"s_tuzak",hava_mayini:"s_tuzak",elektrik_agi:"s_tuzak",duvar:"s_duvar",cit:"s_cit",belediye_merkezi:"s_belediye",etkinlik_cadiri:"s_cadir",kesif_limani:"s_liman",cesme:"s_su",isci_kulubesi:"s_isci",palmiye:"s_agac",deniz_feneri:"s_fener",engel_agac:"s_agac",engel_cam:"s_agac",engel_cali:"s_agac",engel_kutuk:"s_kaya",engel_kaya:"s_kaya",engel_buyuk_kaya:"s_kaya"};function Oh(i){zt(qT[i]??"tik")}var ZT={adim:.22,kilic:.07,sapan:.06,hancer:.07,vurus:.08,ok:.08,hava:.15,alev:.12,olum:.08,birak:.04,nefes:.2,vizz:.2};function zt(i){if(!wt||!ma||wt.state!=="running")return;let e=YT[i];if(!e)return;let t=wt.currentTime;if(!(t-(rm.get(i)??-9)<(ZT[i]??.05))){rm.set(i,t);try{e()}catch{}}}var fx={gozcu_kulesi:"ok",agir_top:"top",havan:"havan",hava_savar:"hava",simsek_kulesi:"simsek",alev_kulesi:"alev",dev_mancinik:"mancinik"},om={muhafiz:"kilic",sapanci:"sapan",kosucu:"hancer",kazmaci:"kilic",demir_dev:"yumruk",kivilcim:"buyu",sifaci:"sifa",planorcu:"bomba",mekanik_ari:"vizz",volt_golem:"yumruk",mancinikci:"mancinik",kaya_kurdu:"isirik",firtina_kartali:"nefes",derin_dev:"yumruk"},nm=null,sm=null,hx=null,JT={bpm:92,notalar:[0,4,7,9,7,4,2,4,0,2,4,7,9,12,9,7],bas:[0,0,-5,-5,-3,-3,-5,-5],kok:261.6},jT={bpm:132,notalar:[0,3,5,7,5,3,0,-2,0,3,7,10,7,5,3,5],bas:[0,0,0,0,-4,-4,-2,-2],kok:220};function ga(i){if(sm=i,!wt||hx===i)return;nm&&clearInterval(nm),hx=i;let e=i==="koy"?JT:jT,t=60/e.bpm/2,n=0,r=wt.currentTime+.1,s=a=>e.kok*2**(a/12);nm=setInterval(()=>{if(!(!wt||!Kl))for(;r<wt.currentTime+.3;){let a=r-wt.currentTime;if((n%2===0||i==="savas")&&we("triangle",s(e.notalar[n%16]),s(e.notalar[n%16]),t*.9,.22,a,bs),n%4===0&&we("sine",s(e.bas[n/4%8]-12),s(e.bas[n/4%8]-12),t*3.5,.35,a,bs),i==="savas"&&(n%4===0&&we("sine",120,40,.15,.6,a,bs),n%4===2)){let o=wt.currentTime+a,l=wt.createBufferSource();l.buffer=Uh;let c=wt.createBiquadFilter();c.type="highpass",c.frequency.value=1800;let u=wt.createGain();am(u,o,.003,.25,.12),l.connect(c),c.connect(u),u.connect(bs),l.start(o,Math.random()),l.stop(o+.2)}r+=t,n++}},100)}var im=[];function px(){for(let i of im)clearTimeout(i);im=[];for(let i=0;i<3e3;i+=500)im.push(setTimeout(()=>{rm.delete("insa"),zt("insa")},i))}function Bh(i){lm(i),wo(i)}function ya(){return{efekt:ma,muzik:Kl}}function lm(i){ma=i,localStorage.setItem("ada_ses_efekt",i?"1":"0"),wt&&(To.gain.value=i?.8:0)}function wo(i){Kl=i,localStorage.setItem("ada_ses_muzik",i?"1":"0"),wt&&(bs.gain.value=i?.22:0)}function _r(){let i=Kl;for(let n of["ses-dg","s-ses"]){let r=document.getElementById(n);r&&(r.classList.toggle("muzik-kapali",!ma),r.textContent=ma?"\u{1F50A}":"\u{1F508}")}let e=document.getElementById("ses-efekt");e&&(e.checked=ma);for(let n of["muzik-dg","s-muzik"]){let r=document.getElementById(n);r&&(r.classList.toggle("muzik-kapali",!i),r.textContent=i?"\u{1F3B5}":"\u{1F507}")}let t=document.getElementById("ses-muzik");t&&(t.checked=i)}var at=i=>document.getElementById(i),_x="ada-oturum",Mn=i=>i.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Yl=4e4,QT=["\u{1F6E1}\uFE0F","\u2694\uFE0F","\u{1F985}","\u{1F43A}","\u{1F525}","\u26A1","\u{1F30A}","\u{1F451}"],ew=["#d8452e","#e8932e","#e8c52e","#47b04a","#2ea8d8","#3a5ad8","#8a3ad8","#2a2a2a"],vx={baskan:"Belediye Ba\u015Fkan\u0131",yardimci:"Ba\u015Fkan Yard\u0131mc\u0131s\u0131",kidemli:"K\u0131demli",sakin:"Sakin"},um={acik:"Herkes kat\u0131labilir",davet:"Davetle (istek)",kapali:"Kapal\u0131"},Gh=(i,e=34)=>`<span class="amblem" style="width:${e}px;height:${e}px;font-size:${e*.55}px;background:${ew[i%8]}">${QT[Math.floor(i/8)%8]}</span>`;function bx(){try{let i=JSON.parse(localStorage.getItem(_x)||"null");return i?.access_token?i:i?.currentSession??null}catch{return null}}var Fh=null;async function Mx(){let i=bx();return i?(i.expires_at??0)*1e3>Date.now()+6e4?i:(Fh||(Fh=(async()=>{try{let e=await fetch(`${Dh}/auth/v1/token?grant_type=refresh_token`,{method:"POST",headers:{apikey:$l,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:i.refresh_token})});if(!e.ok)return null;let t=await e.json();return t.expires_at=t.expires_at??Math.floor(Date.now()/1e3)+(t.expires_in??3600),localStorage.setItem(_x,JSON.stringify(t)),t}catch{return null}finally{setTimeout(()=>{Fh=null},0)}})()),Fh):null}async function dm(i,e={}){let t=await Mx(),n=await fetch(`${Dh}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:$l,Authorization:`Bearer ${t?.access_token??$l}`,"Content-Type":"application/json"},body:JSON.stringify(e)});if(!n.ok)throw new Error("baglanti");let r=await n.text();return r?JSON.parse(r):null}var Ex=()=>!!bx();async function ti(i,e={}){let t=await Mx();if(!t)throw new Error("giris");let n=await fetch(`${Dh}/rest/v1/rpc/${i}`,{method:"POST",headers:{apikey:$l,Authorization:`Bearer ${t.access_token}`,"Content-Type":"application/json"},body:JSON.stringify(e)});if(!n.ok){let s=await n.text();throw new Error(s.includes("dogrulanmamis")?"dogrulanmamis":s.includes("yetkisiz")?"yetkisiz":"baglanti")}let r=await n.text();return r?JSON.parse(r):null}var At=null,Qr="bld",Ao=!1,Ms={},mx={},hm=JSON.parse(localStorage.getItem("ada_sohbet_okunan")||"{}"),pn,Es=()=>Qr==="genel"?"oyun_genel":At?.belediye?`bld_${At.belediye.id}`:"";function gx(i){let e=(Date.now()-new Date(i).getTime())/1e3;return e<60?"\u015Fimdi":e<3600?`${Math.floor(e/60)} dk`:e<86400?`${Math.floor(e/3600)} sa`:`${Math.floor(e/86400)} g`}async function es(){try{At=await ti("belediyem")}catch(i){At={giris:!1,belediye:null},i.message==="dogrulanmamis"&&(At.dogrulanmamis=!0)}At?.giris&&ti("oyun_profil_yaz",{p_kupa:pn.kupa(),p_ev:pn.ev()}).catch(()=>{})}async function xa(i){if(!i)return[];let e=await ti("mesajlar_getir",{p_grup:i,p_son:mx[i]??0});return e?.length&&((Ms[i]??(Ms[i]=[])).push(...e),Ms[i].length>150&&Ms[i].splice(0,Ms[i].length-150),mx[i]=e[e.length-1].id),e??[]}function Oi(){let i=at("sh-govde");if(at("sh-sekme-bld").classList.toggle("secili",Qr==="bld"),at("sh-sekme-genel").classList.toggle("secili",Qr==="genel"),at("sh-yaz").hidden=!0,!At){i.innerHTML='<div class="sh-bos">Y\xFCkleniyor\u2026</div>';return}if(!At.giris){i.innerHTML=`<div class="sh-bos">${At.dogrulanmamis?"Hesab\u0131n hen\xFCz do\u011Frulanmam\u0131\u015F.":"Sohbet ve belediye i\xE7in Ada hesab\u0131nla giri\u015F yap."}<br><br>
      <a class="ana sh-link" href="../">\u{1F511} Ada hesab\u0131yla giri\u015F</a><br><small>Giri\u015F yapt\u0131ktan sonra bu sayfaya d\xF6n.</small></div>`;return}if(Qr==="bld"&&!At.belediye){fm(i);return}let e=Es(),t=Ms[e]??[],n=Qr==="bld"&&At.belediye?`<button class="sh-bld-bas" id="sh-bld-bilgi">${Gh(At.belediye.amblem,30)}<span><b>${Mn(At.belediye.ad)}</b><small>Seviye ${At.belediye.seviye} \xB7 ${At.belediye.uyeler.length}/50 sakin${At.belediye.istekler.length?` \xB7 <i class="sh-istek">${At.belediye.istekler.length} istek</i>`:""}</small></span><em>\u2139\uFE0F</em></button>`:'<div class="sh-genel-bas">\u{1F30D} Genel sohbet \u2014 b\xFCt\xFCn oyuncular</div>';i.innerHTML=n+`<div id="sh-liste">${t.length?t.map(tw).join(""):'<div class="sh-bos">Hen\xFCz mesaj yok. \u0130lk sen yaz!</div>'}</div>`,at("sh-yaz").hidden=!1;let r=at("sh-liste");r.scrollTop=r.scrollHeight,e&&t.length&&(hm[e]=t[t.length-1].id,localStorage.setItem("ada_sohbet_okunan",JSON.stringify(hm)),Sx()),document.getElementById("sh-bld-bilgi")?.addEventListener("click",Hh)}function tw(i){if(i.rol==="sistem")return`<div class="sh-sistem">${Mn(i.metin)} <small>${gx(i.zaman)}</small></div>`;let e=At?.belediye?.uyeler.find(n=>n.ig===i.ig),t=Qr==="bld"&&e?`<i class="sh-rol r-${e.rol}">${vx[e.rol]}</i>`:i.rol==="sahip"?'<i class="sh-rol r-baskan">Kurucu</i>':i.rol==="yonetici"?'<i class="sh-rol r-yardimci">Y\xF6netici</i>':"";return`<div class="sh-msj${i.ig===At?.ig?" ben":""}"><div class="sh-ust"><b>${Mn(i.ig)}</b>${t}<small>${gx(i.zaman)}</small></div><div class="sh-metin">${Mn(i.metin)}</div></div>`}async function fm(i,e=""){i.innerHTML=`<div class="sh-bul"><p>Bir belediyeye kat\u0131l: birlikte sava\u015F, sohbet et, birlikte b\xFCy\xFC.</p>
    <div class="sh-ara"><input id="sh-ara-q" placeholder="Belediye ara\u2026" maxlength="20" value="${Mn(e)}"><button id="sh-ara-b">\u{1F50D}</button></div>
    <div id="sh-bld-liste"><div class="sh-bos">Aran\u0131yor\u2026</div></div>
    <button class="ana" id="sh-kur-ac">\u{1F3DB}\uFE0F Belediye kur (${Yl.toLocaleString("tr-TR")} alt\u0131n)</button></div>`,at("sh-ara-b").onclick=()=>fm(i,at("sh-ara-q").value.trim()),at("sh-ara-q").onkeydown=t=>{t.key==="Enter"&&at("sh-ara-b").click()},at("sh-kur-ac").onclick=()=>nw(i);try{let t=await ti("belediye_ara",{p_q:e}),n=document.getElementById("sh-bld-liste");if(!n)return;n.innerHTML=t.length?t.map(r=>`<div class="sh-bld">${Gh(r.amblem)}<div><b>${Mn(r.ad)}</b><small>Sv ${r.seviye} \xB7 ${r.uye}/50 \xB7 \u{1F3C6} ${r.kupa} \xB7 ${um[r.tur]}${r.min_kupa?` \xB7 en az \u{1F3C6}${r.min_kupa}`:""}</small>${r.aciklama?`<small class="ack">${Mn(r.aciklama)}</small>`:""}</div>
      <button data-katil="${r.id}" data-tur="${r.tur}" ${r.tur==="kapali"||r.uye>=50?"disabled":""}>${r.tur==="davet"?"\u0130stek":"Kat\u0131l"}</button></div>`).join(""):'<div class="sh-bos">Belediye bulunamad\u0131. \u0130lkini sen kur!</div>',n.querySelectorAll("[data-katil]").forEach(r=>r.onclick=async()=>{r.disabled=!0;let s=r.dataset.tur==="davet"?"Kat\u0131lmak istiyorum!":"",a=await ti("belediye_katil",{p_id:Number(r.dataset.katil),p_mesaj:s}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(!a.ok){pn.bildir(a.neden),r.disabled=!1;return}if(a.istek){pn.bildir("\u0130ste\u011Fin g\xF6nderildi \u2709\uFE0F"),r.textContent="G\xF6nderildi";return}zt("zafer"),pn.bildir("Belediyeye kat\u0131ld\u0131n! \u{1F389}"),await es(),await xa(Es()),Oi()})}catch{let t=document.getElementById("sh-bld-liste");t&&(t.innerHTML='<div class="sh-bos">Ba\u011Flant\u0131 sorunu</div>')}}function nw(i){let e=Math.floor(Math.random()*64);i.innerHTML=`<div class="sh-kur"><h4>\u{1F3DB}\uFE0F Belediye kur</h4>
    <label>Ad<input id="kur-ad" maxlength="20" placeholder="3\u201320 karakter"></label>
    <label>A\xE7\u0131klama<textarea id="kur-ack" maxlength="160" rows="2" placeholder="Belediyeni anlat"></textarea></label>
    <div class="kur-amb"><span id="kur-amb-g"></span><button id="kur-sekil">\u015Eekil \u21BB</button><button id="kur-renk">Renk \u21BB</button></div>
    <label>Kat\u0131l\u0131m<select id="kur-tur"><option value="acik">Herkes kat\u0131labilir</option><option value="davet">Davetle (istek)</option><option value="kapali">Kapal\u0131</option></select></label>
    <label>En az kupa<input id="kur-kupa" type="number" min="0" max="6000" step="100" value="0"></label>
    <div class="kur-alt"><button id="kur-geri">\u25C0 Geri</button><button class="ana" id="kur-tamam">Kur \u2014 ${Yl.toLocaleString("tr-TR")} alt\u0131n</button></div></div>`;let t=()=>{at("kur-amb-g").innerHTML=Gh(e,44)};t(),at("kur-sekil").onclick=()=>{e=(Math.floor(e/8)+1)%8*8+e%8,t()},at("kur-renk").onclick=()=>{e=Math.floor(e/8)*8+(e%8+1)%8,t()},at("kur-geri").onclick=()=>fm(i),at("kur-tamam").onclick=async()=>{let n=at("kur-ad").value.trim();if(n.length<3){pn.bildir("Ad en az 3 karakter olmal\u0131");return}if(!pn.altinHarca(Yl)){pn.bildir(`Yeterli alt\u0131n yok (${Yl.toLocaleString("tr-TR")} gerekli)`);return}let r=await ti("belediye_kur",{p_ad:n,p_aciklama:at("kur-ack").value,p_amblem:e,p_tur:at("kur-tur").value,p_min_kupa:Number(at("kur-kupa").value)||0}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(!r.ok){pn.altinHarca(-Yl),pn.bildir(r.neden);return}zt("zafer"),pn.bildir("Belediyen kuruldu! \u{1F3DB}\uFE0F"),await es(),await xa(Es()),Oi()}}function Hh(){let i=At?.belediye;if(!i)return;let e=At.rol,t=o=>({baskan:4,yardimci:3,kidemli:2,sakin:1})[o]??1,n=at("bld-bilgi");n.hidden=!1;let r=i.uyeler.map((o,l)=>{let u=o.ig!==At.ig&&t(e)>=2&&t(o.rol)<t(e)?`<div class="u-islem">${t(o.rol)+1<t(e)?`<button data-is="terfi" data-ig="${Mn(o.ig)}">\u2B06\uFE0F Terfi</button>`:""}${o.rol!=="sakin"?`<button data-is="indir" data-ig="${Mn(o.ig)}">\u2B07\uFE0F \u0130ndir</button>`:""}<button data-is="cikar" data-ig="${Mn(o.ig)}">\u26D4 \xC7\u0131kar</button>${e==="baskan"?`<button data-is="devret" data-ig="${Mn(o.ig)}">\u{1F451} Ba\u015Fkanl\u0131\u011F\u0131 ver</button>`:""}</div>`:"";return`<div class="u-satir${o.ig===At.ig?" ben":""}"><span class="u-no">${l+1}</span><span class="u-ev">\u{1F3E0}${o.ev}</span><div class="u-ad"><b>${Mn(o.ig)}</b><small class="r-${o.rol}">${vx[o.rol]}</small></div><span class="u-kupa">\u{1F3C6} ${o.kupa}</span>${u}</div>`}).join(""),s=i.istekler.length?`<h4>\u2709\uFE0F Kat\u0131lma istekleri</h4>${i.istekler.map(o=>`<div class="u-satir"><div class="u-ad"><b>${Mn(o.ig)}</b><small>${Mn(o.mesaj)}</small></div><span class="u-kupa">\u{1F3C6} ${o.kupa}</span><div class="u-islem"><button data-kabul="${Mn(o.ig)}">\u2705 Kabul</button><button data-red="${Mn(o.ig)}">\u2716 Red</button></div></div>`).join("")}`:"",a=t(e)>=3?`<details class="bld-ayar"><summary>\u2699\uFE0F Belediye ayarlar\u0131</summary>
    <label>A\xE7\u0131klama<textarea id="ba-ack" maxlength="160" rows="2">${Mn(i.aciklama)}</textarea></label>
    <label>Kat\u0131l\u0131m<select id="ba-tur">${Object.entries(um).map(([o,l])=>`<option value="${o}" ${o===i.tur?"selected":""}>${l}</option>`).join("")}</select></label>
    <label>En az kupa<input id="ba-kupa" type="number" min="0" max="6000" step="100" value="${i.min_kupa}"></label><button class="ana" id="ba-kaydet">Kaydet</button></details>`:"";n.innerHTML=`<div class="bld-kart"><button class="kapat" id="bld-kapat">\u2715</button>
    <div class="bld-ust">${Gh(i.amblem,56)}<div><h3>${Mn(i.ad)}</h3><small>Seviye ${i.seviye} \xB7 ${i.uyeler.length}/50 sakin \xB7 ${um[i.tur]}${i.min_kupa?` \xB7 en az \u{1F3C6}${i.min_kupa}`:""}</small>
    <div class="bld-xp"><i style="width:${Math.min(100,(i.xp-100*(i.seviye-1)**2)/(100*i.seviye**2-100*(i.seviye-1)**2)*100)}%"></i></div><small>Sava\u015F kazand\u0131k\xE7a belediye XP'si artar.</small></div></div>
    ${i.aciklama?`<p class="bld-ack">${Mn(i.aciklama)}</p>`:""}${s}<h4>\u{1F465} Sakinler</h4><div class="u-liste">${r}</div>${a}
    <button class="tehlike" id="bld-ayril">\u{1F6AA} Belediyeden ayr\u0131l</button></div>`,at("bld-kapat").onclick=()=>{n.hidden=!0},n.querySelectorAll("[data-is]").forEach(o=>o.onclick=async()=>{let l=await ti("belediye_uye_islem",{p_ig:o.dataset.ig,p_islem:o.dataset.is}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));l.ok||pn.bildir(l.neden),await es(),Hh()}),n.querySelectorAll("[data-kabul],[data-red]").forEach(o=>o.onclick=async()=>{let l=await ti("belediye_istek_yanit",{p_ig:o.dataset.kabul??o.dataset.red,p_kabul:!!o.dataset.kabul}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));l.ok||pn.bildir(l.neden),await es(),Hh()}),document.getElementById("ba-kaydet")?.addEventListener("click",async()=>{let o=await ti("belediye_ayar",{p_aciklama:at("ba-ack").value,p_amblem:i.amblem,p_tur:at("ba-tur").value,p_min_kupa:Number(at("ba-kupa").value)||0}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));pn.bildir(o.ok?"Kaydedildi \u2713":o.neden),await es(),Hh()}),at("bld-ayril").onclick=async()=>{let o=at("bld-ayril");if(!o.dataset.emin){o.dataset.emin="1",o.textContent="Emin misin? Tekrar dokun";return}let l=await ti("belediye_ayril").catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(!l.ok){pn.bildir(l.neden);return}n.hidden=!0,pn.bildir("Belediyeden ayr\u0131ld\u0131n"),await es(),Oi()}}function Sx(){let i=0;for(let t of["oyun_genel",At?.belediye?`bld_${At.belediye.id}`:""])t&&(i+=(Ms[t]??[]).filter(n=>n.id>(hm[t]??0)&&n.ig!==At?.ig).length);let e=at("sohbet-sayi");e.hidden=i===0,e.textContent=i>99?"99+":String(i)}var cm=0;async function yx(){if(cm++,!(!Ao&&cm%6)&&document.visibilityState==="visible")try{if((!At||cm%30===0)&&await es(),!At?.giris){Ao&&Oi();return}let i=["oyun_genel",...At.belediye?[`bld_${At.belediye.id}`]:[]],e=!1;for(let t of i){let n=await xa(t);n.length&&(e=!0,Ao&&t===Es()&&n.some(r=>r.rol==="sistem")&&await es())}e&&(Ao?Oi():zt("tik"),Sx())}catch{}}async function xx(){let i=Es(),e=at("sh-girdi"),t=e.value.trim();if(!t||!i)return;e.value="",at("sh-gonder").setAttribute("disabled","");let n=await ti("mesaj_yaz",{p_grup:i,p_metin:t}).catch(()=>({ok:!1,neden:"Ba\u011Flant\u0131 sorunu"}));if(at("sh-gonder").removeAttribute("disabled"),!n?.ok){pn.bildir(n?.neden??"G\xF6nderilemedi"),e.value=t;return}zt("tik"),await xa(i),Oi()}function pm(i){i&&(Qr=i),Ao=!0,at("sohbet").classList.add("acik"),at("sohbet-ac").classList.add("gizli"),Oi(),es().then(async()=>{At?.giris&&await xa(Es()).catch(()=>{}),Oi()})}function iw(){Ao=!1,at("sohbet").classList.remove("acik"),at("sohbet-ac").classList.remove("gizli")}function Tx(i){pn=i,at("sohbet-ac").addEventListener("click",()=>pm()),at("sh-kapat").addEventListener("click",iw),at("sh-sekme-bld").addEventListener("click",()=>{Qr="bld",Oi(),xa(Es()).then(Oi).catch(()=>{})}),at("sh-sekme-genel").addEventListener("click",()=>{Qr="genel",Oi(),xa(Es()).then(Oi).catch(()=>{})}),at("sh-gonder").addEventListener("click",xx),at("sh-girdi").addEventListener("keydown",e=>{e.key==="Enter"&&xx()}),setInterval(yx,4e3),setTimeout(yx,1500),addEventListener("ada-savas",e=>{let t=e.detail?.yildiz??0;At?.belediye&&t>0&&ti("belediye_xp",{p_yildiz:t}).catch(()=>{}),At?.giris&&ti("oyun_profil_yaz",{p_kupa:pn.kupa(),p_ev:pn.ev()}).catch(()=>{})})}var wx="../",ql=1/20,Bi={x:2785,y:1045,sahip:"@adamedeniyeti"},mn=null,Vh=!1,Ax=null,Rx=()=>Vh,Fi=(i,e)=>new L(i*ql-100,0,e*ql-100),Si=i=>{let e=Math.sin(i*127.1)*43758.5453;return e-Math.floor(e)};function kx(i,e){if(Vh=!0,mn){mn.hidden=!1,Ax?.();return}mn=document.createElement("div"),mn.id="kesif",mn.innerHTML=`
    <canvas class="k-tuval"></canvas>
    <div class="k-adlar" id="k-adlar"></div>
    <div class="k-ust">
      <button class="buyuk b-kesfet" id="k-don">\u{1F3E1} Bah\xE7eme d\xF6n</button>
      <input id="k-ara" placeholder="@kullan\u0131c\u0131 ara" autocomplete="off" autocapitalize="none">
    </div>
    <div class="k-bilgi" id="k-bilgi">Ada y\xFCkleniyor\u2026</div>
    <div class="k-kart" id="k-kart" hidden></div>`,document.body.appendChild(mn);let t=mn.querySelector(".k-tuval"),n=mn.querySelector("#k-bilgi"),r=mn.querySelector("#k-kart");mn.querySelector("#k-don").onclick=()=>{mn.hidden=!0,Vh=!1};let s=new xo({canvas:t,antialias:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio||1,2));let a=new $s;a.background=new be(866908),a.fog=new Xs(866908,300,620);let o=new yn(38,1,.5,1500);a.add(new Qs(14676735,3824170,1.25));let l=new Kr(16773590,1.6);l.position.set(-80,140,60),a.add(l);let c=new L(0,0,0),u=250,h=go.degToRad(52),d=()=>{u=Math.max(12,Math.min(290,u)),c.x=Math.max(-115,Math.min(115,c.x)),c.z=Math.max(-115,Math.min(115,c.z)),o.position.set(c.x,Math.sin(h)*u,c.z+Math.cos(h)*u),o.lookAt(c),Je()},f=()=>{s.setSize(gi(),si(),!1),t.style.width=gi()+"px",t.style.height=si()+"px",o.aspect=gi()/si(),o.updateProjectionMatrix(),d()};Ax=f;let p=new ye(new Fn(1400,1400),new ei({color:1800368,transparent:!0,opacity:.8,shininess:90,specular:10476799}));p.rotation.x=-Math.PI/2,a.add(p);let x=new ye(new Fn(1400,1400),new St({color:733007}));x.rotation.x=-Math.PI/2,x.position.y=-3.2,a.add(x);let m=new Image;m.crossOrigin="anonymous";let g=null,_=new Map,E=new Promise(ie=>{m.onload=()=>ie(),m.onerror=()=>ie()});m.src=wx+"harita_kucuk.webp";let M=fetch(wx+"veri.json",{cache:"no-cache"}).then(ie=>ie.json()).then(ie=>{g=ie}).catch(()=>{n.textContent="Vatanda\u015F listesi y\xFCklenemedi (internet ba\u011Flant\u0131s\u0131n\u0131 kontrol et)"}),S=dm("koy_listesi").then(ie=>{_=new Map((ie??[]).map(w=>[w.ig.toLowerCase(),w]))}).catch(()=>{});Promise.all([E,M]).then(()=>(W(),S)).then(()=>{pe(),Je(),A()});let A=()=>{g&&(n.textContent=`${g.evler.length.toLocaleString("tr-TR")} vatanda\u015F evi \xB7 ${_.size} k\xF6y ziyaret edilebilir (\u{1F6A9}) \xB7 bir eve dokun`)},y=null,v=0;function C(){if(v=400,y=new Uint8Array(v*v),!m.naturalWidth){for(let O=0;O<v*v;O++){let $=O%v-v/2,ae=Math.floor(O/v)-v/2;y[O]=Math.hypot($,ae)<v*.4?2:0}return}let ie=document.createElement("canvas");ie.width=ie.height=v;let w=ie.getContext("2d",{willReadFrequently:!0});w.drawImage(m,0,0,v,v);let b=w.getImageData(0,0,v,v).data;for(let O=0;O<v*v;O++){let $=b[O*4],ae=b[O*4+1],H=b[O*4+2],Y=2;H>$+25&&H+10>=ae||ae>$+40&&H>$+30&&ae>150?Y=0:$>190&&ae>170&&H<200&&$>H+35?Y=1:ae>$+35&&ae<112&&$<62&&H<60?Y=3:Math.abs($-ae)<22&&Math.abs(ae-H)<30&&$>95&&$<175&&(Y=4),y[O]=Y}let N=new Uint8Array(v*v),V=[];for(let O=0;O<v;O++)for(let $ of[O,(v-1)*v+O,O*v,O*v+v-1])y[$]===0&&!N[$]&&(N[$]=1,V.push($));for(;V.length;){let O=V.pop(),$=O%v,ae=O/v|0;for(let[H,Y]of[[1,0],[-1,0],[0,1],[0,-1]]){let he=$+H,k=ae+Y;if(he<0||k<0||he>=v||k>=v)continue;let q=k*v+he;!N[q]&&y[q]===0&&(N[q]=1,V.push(q))}}for(let O=0;O<v*v;O++)y[O]===0&&!N[O]&&(y[O]=5)}let R=(ie,w)=>{if(!y)return 0;let b=Math.max(0,Math.min(v-1,Math.floor(ie/4e3*v))),N=Math.max(0,Math.min(v-1,Math.floor(w/4e3*v)));return y[N*v+b]},D=null;function B(){let ie=new Float32Array(v*v),w=new Float32Array(v*v);for(let O=0;O<v*v;O++)ie[O]=y[O]===0||y[O]===5?0:1,w[O]=y[O]===4?1:0;let b=(O,$,ae)=>{let H=O;for(let Y=0;Y<ae;Y++){let he=new Float32Array(v*v),k=new Float32Array(v*v);for(let q=0;q<v;q++){let J=0;for(let ue=-$;ue<=$;ue++)J+=H[q*v+Math.max(0,Math.min(v-1,ue))];for(let ue=0;ue<v;ue++)he[q*v+ue]=J/(2*$+1),J+=H[q*v+Math.min(v-1,ue+$+1)]-H[q*v+Math.max(0,ue-$)]}for(let q=0;q<v;q++){let J=0;for(let ue=-$;ue<=$;ue++)J+=he[Math.max(0,Math.min(v-1,ue))*v+q];for(let ue=0;ue<v;ue++)k[ue*v+q]=J/(2*$+1),J+=he[Math.min(v-1,ue+$+1)*v+q]-he[Math.max(0,ue-$)*v+q]}H=k}return H},N=b(ie,3,2),V=b(w,6,3);D=new Float32Array(v*v);for(let O=0;O<v*v;O++)D[O]=(N[O]-.5)*3.2+V[O]*9+(y[O]===5?-1.2:0)}let Z=(ie,w)=>{if(!D)return 0;let b=(ie+100)/200*v-.5,N=(w+100)/200*v-.5,V=Math.max(0,Math.min(v-2,Math.floor(b))),O=Math.max(0,Math.min(v-2,Math.floor(N))),$=Math.max(0,Math.min(1,b-V)),ae=Math.max(0,Math.min(1,N-O)),H=(Y,he)=>D[he*v+Y];return(H(V,O)*(1-$)+H(V+1,O)*$)*(1-ae)+(H(V,O+1)*(1-$)+H(V+1,O+1)*$)*ae},P=(ie,w)=>Math.max(.05,Z(ie,w)),j=[],te=[],K=null,ce=new Ke,Q=new fn,I=new L,F=new L(0,1,0),ne=new be,oe=(ie,w,b)=>{if(!b.length)return;let N=new jn(ie,w,b.length);b.forEach((V,O)=>N.setMatrixAt(O,V)),a.add(N)};function W(){C(),B();let ie=220,w=new Fn(200,200,ie,ie);w.rotateX(-Math.PI/2);let b=w.attributes.position,N=new Float32Array(b.count*3),V={0:[15785902,15126682],1:[15785902,15126682],2:[7320138,6202431],3:[4164149,3505199],4:[9276018,8026210],5:[14206608,13219454]},O=new be,$=new be(1929110);for(let Ce=0;Ce<b.count;Ce++){let Be=b.getX(Ce),He=b.getZ(Ce),Qe=Z(Be,He);b.setY(Ce,Qe);let Mt=R((Be+100)/ql,(He+100)/ql),_t=Math.sin(Be*.7)*Math.cos(He*.6)*.5+.5,ln=V[Mt];ne.setHex(ln[0]).lerp(O.setHex(ln[1]),_t),Qe<-.3&&ne.lerp($,Math.min(1,(-Qe-.3)*.7)),N.set([ne.r,ne.g,ne.b],Ce*3)}w.setAttribute("color",new Gt(N,3)),w.computeVertexNormals(),a.add(new ye(w,new rt({vertexColors:!0})));let ae=new Set,H=(Ce,Be)=>Math.floor(Ce/50)*1e3+Math.floor(Be/50);if(g)for(let[Ce,Be]of[...g.evler.map(He=>[He.x,He.y]),...g.bos??[],...g.isyerleri.map(He=>[He.x,He.y]),...(g.ozel??[]).map(He=>[He.x,He.y]),[Bi.x,Bi.y]])for(let He=-60;He<=60;He+=30)for(let Qe=-60;Qe<=60;Qe+=30)ae.add(H(Ce+He,Be+Qe));for(let Ce=-260;Ce<=260;Ce+=25)for(let Be=-200;Be<=200;Be+=25)ae.add(H(Bi.x+Ce,Bi.y+Be));let Y=(Ce,Be)=>!ae.has(H(Ce,Be)),he=[];for(let Ce=0;Ce<4e3;Ce+=30)for(let Be=0;Be<4e3;Be+=30){let He=Be+(Si(Be*7+Ce)-.5)*26,Qe=Ce+(Si(Ce*13+Be)-.5)*26;if(R(He,Qe)!==3||!Y(He,Qe))continue;let Mt=Fi(He,Qe),_t=.8+Si(He+Qe)*.7;Q.setFromAxisAngle(F,Si(He)*6),ce.compose(new L(Mt.x,P(Mt.x,Mt.z),Mt.z),Q,I.set(_t,_t,_t)),he.push(ce.clone())}let k=new bt(.12,.18,1,6);k.translate(0,.5,0);let q=new cn(.9,2.2,7);q.translate(0,2.1,0);let J=new cn(.65,1.6,7);J.translate(0,2.9,0),oe(k,new rt({color:7031338}),he),oe(q,new rt({color:3111474}),he),oe(J,new rt({color:4035648}),he);let ue=[];for(let Ce=0;Ce<4e3;Ce+=46)for(let Be=0;Be<4e3;Be+=46){if(R(Be,Ce)!==4||Si(Be+Ce*3)>.5||!Y(Be,Ce))continue;let He=Fi(Be,Ce),Qe=.5+Si(Be)*.9;Q.setFromEuler(new Jn(Si(Ce),Si(Be)*6,0)),ce.compose(new L(He.x,P(He.x,He.z),He.z),Q,I.set(Qe,Qe*.7,Qe)),ue.push(ce.clone())}oe(new ms(.9,0),new rt({color:9078134,flatShading:!0}),ue);let me=[];for(let Ce=0;Ce<4e3&&me.length<150;Ce++){let Be=Si(Ce*3.1)*Math.PI*2,He=500+Si(Ce*5.7)*1500,Qe=2e3+Math.cos(Be)*He,Mt=2e3+Math.sin(Be)*He;if(R(Qe,Mt)!==1)continue;let _t=Fi(Qe,Mt),ln=.9+Si(Ce)*.5;Q.setFromAxisAngle(F,Si(Ce*9)*6),ce.compose(new L(_t.x,P(_t.x,_t.z),_t.z),Q,I.set(ln,ln,ln)),me.push(ce.clone())}let se=new bt(.1,.16,3,6);se.translate(0,1.5,0),se.rotateZ(-.12);let Re=new cn(1.3,.5,7);if(Re.translate(.3,3,0),oe(se,new rt({color:9069368}),me),oe(Re,new rt({color:3840570}),me),!g)return;let Ze=new Ge(2.6,1.6,2.1);Ze.translate(0,.8,0);let fe=new cn(2.1,1.3,4);fe.rotateY(Math.PI/4),fe.scale(1.05,1,.86),fe.translate(0,2.25,0);let Ue=new Ge(.5,.9,.06);Ue.translate(0,.45,1.06);let qe=new Ge(1.9,.38,.05);qe.translate(0,1.05,1.06);let Te=new Ge(.3,.8,.3);Te.translate(.6,2.5,-.3);let xt=g.evler.length,jt=[new jn(Ze,new rt,xt),new jn(fe,new rt,xt),new jn(Ue,new rt({color:6962975}),xt),new jn(qe,new rt({color:10475775,emissive:2379882}),xt),new jn(Te,new rt({color:9067076}),xt)],Vi=[16050898,15720640,15260872,16183266,15324080],Is=[12597547,2977719,8207512,2068358,14055966,6122878,10235730,3050327],rs=new Map;g.evler.forEach((Ce,Be)=>{let He=Fi(Ce.x,Ce.y);He.y=P(He.x,He.z);let Qe=1+(Si(Be)-.5)*.12;ce.compose(He,Q.identity(),I.set(Qe,Qe,Qe));for(let _t of jt)_t.setMatrixAt(Be,ce);jt[0].setColorAt(Be,ne.setHex(Vi[Be%Vi.length]));let Mt=Ce.m??"";rs.has(Mt)||rs.set(Mt,Is[rs.size%Is.length]),jt[1].setColorAt(Be,ne.setHex(rs.get(Mt))),te.push({ev:Ce,p:He.clone()}),j.push({ad:Ce.a,p:He.clone().setY(He.y+3.4),sinif:"k-ad",ev:Ce,oncelik:1})});for(let Ce of jt)Ce.instanceMatrix.needsUpdate=!0,Ce.instanceColor&&(Ce.instanceColor.needsUpdate=!0),a.add(Ce);if(g.bos?.length){let Ce=[],Be=[];for(let[Mt,_t]of g.bos){let ln=Fi(Mt,_t);ln.y=P(ln.x,ln.z),ce.compose(ln,Q.identity(),I.set(1,1,1)),Ce.push(ce.clone()),ce.compose(ln.clone().add(new L(1,0,.9)),Q,I),Be.push(ce.clone())}oe(new Ge(3,.08,2.5),new rt({color:11043928}),Ce);let He=new Ge(.8,.5,.05);He.translate(0,.9,0);let Qe=new bt(.04,.04,.9,4);Qe.translate(0,.45,0),oe(He,new rt({color:15918792}),Be),oe(Qe,new rt({color:6965802}),Be)}g.isyerleri.forEach((Ce,Be)=>{let He=new Le,Qe=Fi(Ce.x,Ce.y);He.position.set(Qe.x,P(Qe.x,Qe.z),Qe.z);let Mt=Is[Be*3%Is.length],_t=(Aa,_c,vc,Ls,Pd)=>{let Ra=new ye(Aa,new rt({color:_c}));return Ra.position.set(vc,Ls,Pd),He.add(Ra),Ra};_t(new Ge(4.6,2.4,3.6),15852742,0,1.2,0);let ln=_t(new cn(3.4,1.6,4),Mt,0,3.2,0);ln.rotation.y=Math.PI/4,ln.scale.set(1,1,.8),_t(new Ge(3,.7,.1),5913116,0,2,1.86),_t(new Ge(.9,1.4,.08),6962975,-1.4,.7,1.84),_t(new bt(.05,.05,3,5),14540253,2.1,4.2,0),_t(new Ge(.9,.55,.04),Mt,2.55,5.3,0),a.add(He),j.push({ad:"\u{1F3DB}\uFE0F "+Ce.a,p:He.position.clone().setY(He.position.y+5.4),sinif:"k-ad k-ad-is",oncelik:3})});for(let Ce of g.ozel??[]){if(Ce.t==="kurucu_ev")continue;let Be=new Le,He=Fi(Ce.x,Ce.y);Be.position.set(He.x,P(He.x,He.z),He.z);let Qe=new ye(new Ge(6,3,4.6),new rt({color:Ce.t==="kalp_ev"?16763353:Ce.t==="dugun"?16777215:15985366}));if(Qe.position.y=1.5,Be.add(Qe),Ce.t==="belediye"){let Mt=new ye(new an(1.8,16,10,0,Math.PI*2,0,Math.PI/2),new ei({color:14725184,shininess:80}));Mt.position.y=3,Be.add(Mt);for(let _t=-2;_t<=2;_t++){let ln=new ye(new bt(.18,.18,3,8),new rt({color:16777215}));ln.position.set(_t*1.2,1.5,2.45),Be.add(ln)}}else{let Mt=new ye(new cn(4.4,2,4),new rt({color:Ce.t==="dugun"?16744360:15221610}));Mt.rotation.y=Math.PI/4,Mt.scale.set(1,1,.8),Mt.position.y=4,Be.add(Mt);let _t=new ye(new an(.6,12,8),new ei({color:16723285,emissive:6688800}));_t.position.set(0,2.2,2.35),_t.scale.set(1,.85,.4),Be.add(_t)}a.add(Be),j.push({ad:(Ce.t==="belediye"?"\u{1F3DB}\uFE0F ":"\u{1F492} ")+Ce.a,p:Be.position.clone().setY(Be.position.y+6),sinif:"k-ad k-ad-is",oncelik:3})}if(g.iskele){let[Ce,Be,He]=g.iskele,Qe=Fi(Ce,Be),Mt=Math.max(4,He*ql),_t=new ye(new Ge(2,.25,Mt),new rt({color:10121288}));_t.position.set(Qe.x,.5,Qe.z+Mt/2),a.add(_t)}_e()}let re=[];function _e(){let ie=new Le,w=Fi(Bi.x,Bi.y);ie.position.set(w.x,P(w.x,w.z),w.z),ie.scale.setScalar(1.15);let b=new ei({color:15777856,specular:16774064,shininess:120,emissive:3811840}),N=new ei({color:16775920,shininess:40}),V=(se,Re,Ze,fe,Ue)=>{let qe=new ye(se,Re);return qe.position.set(Ze,fe,Ue),ie.add(qe),qe};V(new Ge(22,.5,17),new rt({color:15525076}),0,.25,0),V(new Ge(22.4,.9,.4),b,0,.7,-8.5),V(new Ge(22.4,.9,.4),b,0,.7,8.5),V(new Ge(.4,.9,17),b,-11,.7,0),V(new Ge(.4,.9,17),b,11,.7,0),V(new Ge(16,5.5,8),N,0,3.25,-3),V(new Ge(16.6,.5,8.6),b,0,6.1,-3);for(let[se,Re]of[[-5.5,1.8],[0,2.8],[5.5,1.8]]){V(new bt(Re,Re,1.2,20),N,se,6.9,-3),V(new an(Re,20,12,0,Math.PI*2,0,Math.PI/2),b,se,7.5,-3),V(new bt(.07,.07,1.6,6),b,se,7.5+Re+.8,-3);let Ze=V(new Ge(1,.6,.03),new rt({color:14826299}),se+.5,7.5+Re+1.3,-3);re.push(fe=>{Ze.rotation.y=Math.sin(fe*3+se)*.35})}for(let se=-7;se<=7;se+=2)V(new bt(.28,.32,5.2,10),N,se,3.1,1.25),V(new Ge(.8,.3,.8),b,se,5.8,1.25),V(new Ge(.8,.3,.8),b,se,.65,1.25);let O=new ei({color:8374527,emissive:1720416,shininess:100});for(let se=-6;se<=6;se+=2)for(let Re of[2.2,4.4])V(new Ge(1,1.3,.1),O,se,Re,1.02);V(new Ge(2.2,3.4,.2),b,0,2.2,1.05),V(new Ge(1.4,.06,7),new rt({color:11735595}),0,.53,5),V(new Ge(7,.5,4.6),N,-7,.55,5);let $=V(new Ge(6.4,.1,4),new ei({color:3725055,emissive:678528,shininess:150}),-7,.82,5);re.push(se=>{$.material.emissive.setHSL(.55,.85,.18+Math.sin(se*2)*.04)});for(let se=0;se<3;se++)V(new Ge(.8,.2,1.8),new rt({color:16748465}),-9.4+se*1.6,.65,7.8);V(new bt(1.8,2,.6,20),N,7,.8,5),V(new bt(1.5,1.5,.1,20),new ei({color:5227511,emissive:671840}),7,1.12,5),V(new bt(.25,.35,1.8,10),b,7,1.7,5);let ae=V(new an(.45,12,8),new ei({color:12579071,transparent:!0,opacity:.7}),7,2.8,5);re.push(se=>{ae.scale.set(1,1+Math.sin(se*6)*.25,1)}),V(new bt(2.8,2.8,.15,28),new rt({color:3622735}),8,.6,-5.5);let H=new St({color:16777215});V(new Ge(.4,.02,2),H,7.4,.7,-5.5),V(new Ge(.4,.02,2),H,8.6,.7,-5.5),V(new Ge(1.2,.02,.4),H,8,.7,-5.5);let Y=new Le;Y.position.set(8,.7,-5.5),ie.add(Y);let he=new ei({color:1381653,shininess:120}),k=new ye(new an(.9,14,10),he);k.scale.set(1.5,.8,.9),k.position.y=.9,Y.add(k);let q=new ye(new Ge(2,.2,.2),he);q.position.set(-1.8,1,0),Y.add(q);let J=new ye(new Ge(4.4,.04,.18),new rt({color:3355443}));J.position.y=1.75,Y.add(J),re.push(se=>{J.rotation.y=se*9});for(let[se,Re]of[[-10,-7.5],[10,-7.5],[-10,7.5],[10,7.5]])V(new bt(.15,.22,3.4,6),new rt({color:8016432}),se,2.2,Re),V(new cn(1.6,.6,7),new rt({color:3050301}),se,3.9,Re);let ue=new ea(16766592,2.2,40);ue.position.set(0,10,2),ie.add(ue);let me=V(new qs(3.6,.12,8,40),new St({color:16769658,transparent:!0,opacity:.85}),0,12.2,-3);me.rotation.x=Math.PI/2,re.push(se=>{me.rotation.z=se*.6,me.position.y=12.2+Math.sin(se*1.5)*.3}),a.add(ie),j.push({ad:"\u{1F3F0} KURUCU V\u0130LLASI \xB7 \u{1F451} "+Bi.sahip,p:ie.position.clone().setY(ie.position.y+17),sinif:"k-ad k-ad-villa",oncelik:9})}let ge=ie=>ie.replace(/^@/,"").toLowerCase();function pe(){if(!g||!_.size)return;K&&a.remove(K),K=new Le;let ie=new bt(.06,.06,2.4,5);ie.translate(0,1.2,0);let w=new Ge(1,.6,.03);w.translate(.5,2.1,0);let b=new rt({color:15658734}),N=new rt({color:16726843,emissive:5574672});for(let{ev:V,p:O}of te){let $=_.get(ge(V.a));if(!$)continue;let ae=new Le;ae.position.set(O.x-1,O.y+2.2,O.z-.6),ae.add(new ye(ie,b)),ae.add(new ye(w,N)),K.add(ae);let H=j.find(Y=>Y.ev===V);H&&(H.ad=`\u{1F6A9} ${V.a} \xB7 Ev ${$.ev}`,H.oncelik=2,H.sinif="k-ad k-ad-koy")}a.add(K)}let Se=mn.querySelector("#k-adlar"),mt=[],Ve=!1,lt=null,vt=new L;function Je(){Ve||(Ve=!0,requestAnimationFrame(()=>{if(Ve=!1,!mn||mn.hidden)return;o.updateMatrixWorld();let ie=gi(),w=si(),b=[],N=0,V=$=>$.ev&&$.ev===lt?99:$.oncelik,O=j.slice().sort(($,ae)=>V(ae)-V($));for(let $ of O){if(N>140)break;if($.oncelik<=1&&u>75&&$.ev!==lt||$.oncelik<=2&&u>160&&$.ev!==lt||(vt.copy($.p).project(o),vt.z>1))continue;let ae=(vt.x*.5+.5)*ie,H=(-vt.y*.5+.5)*w;if(ae<-60||H<-20||ae>ie+60||H>w+20)continue;let Y=$.ad.length*6.4+12,he=[ae-Y/2,H-18,ae+Y/2,H];if($.ev!==lt&&b.some(q=>he[0]<q[2]&&he[2]>q[0]&&he[1]<q[3]&&he[3]>q[1]))continue;b.push(he);let k=mt[N];k||(k=document.createElement("span"),Se.appendChild(k),mt.push(k)),k.className=$.ev&&$.ev===lt?"k-ad k-ad-sec":$.sinif,k.textContent=$.ad,k.style.transform=`translate(${ae}px, ${H}px) translate(-50%, -100%)`,k.hidden=!1,N++}for(let $=N;$<mt.length;$++)mt[$].hidden=!0}))}let Rt=null,rn=ie=>{let w=r.querySelector(".k-ziyaret");w&&(w.onclick=async()=>{w.disabled=!0,w.textContent="K\xF6y y\xFCkleniyor\u2026";try{let b=await dm("koy_oku",{p_ig:ie});if(!b){i("Bu k\xF6y bulunamad\u0131"),w.disabled=!1,w.textContent="\u{1F3E1} Ziyaret et";return}mn.hidden=!0,Vh=!1,e(b)}catch{i("Ba\u011Flant\u0131 hatas\u0131 \u2014 tekrar dene"),w.disabled=!1,w.textContent="\u{1F3E1} Ziyaret et"}})};function Cn(ie){lt=ie;let w=_.get(ge(ie.a));r.hidden=!1,r.innerHTML=`<b>${ie.a}</b><br>${ie.m?`Meslek: ${ie.m}`:""}${ie.h?`<br>${ie.h}`:""}`+(w?`<br><small>Strateji k\xF6y\xFC: Ev ${w.ev} \xB7 \u{1F3C6} ${w.kupa}</small><br><button class="ana k-ziyaret">\u{1F3E1} Ziyaret et</button>`:"<br><small>Bu vatanda\u015F\u0131n hen\xFCz strateji k\xF6y\xFC yok</small>"),rn(ie.a);let b=te.find(N=>N.ev===ie)?.p;b&&(Rt||(Rt=new ye(new cn(.7,1.6,12),new ei({color:16726876,emissive:8392736})),Rt.rotation.x=Math.PI,a.add(Rt)),Rt.position.set(b.x,b.y+5,b.z),Rt.userData.y=b.y+5,Rt.visible=!0),Je()}let Yt=()=>{lt=null,Rt&&(Rt.visible=!1),r.hidden=!1;let ie=_.get(ge(Bi.sahip));r.innerHTML=`<b>\u{1F3F0} KURUCU V\u0130LLASI</b><br>\u{1F451} ${Bi.sahip} \u2014 Ada Medeniyeti'nin kurucusu<br><small>Alt\u0131n kubbeler, sonsuzluk havuzu, alt\u0131n \xE7e\u015Fme, helikopter pisti.</small>`+(ie?'<br><button class="ana k-ziyaret">\u{1F3E1} Ziyaret et</button>':""),rn(Bi.sahip),Je()},mi=new ta,un=new Zn(new L(0,1,0),-.8),Kn=new L,ii=new Oe,Dn=(ie,w)=>(mi.setFromCamera(ii.set(ie/gi()*2-1,-(w/si())*2+1),o),mi.ray.intersectPlane(un,Kn)?Kn.clone():null),U=new Map,Sn={x:0,y:0,t:0},Ct=!1,Ut=0,Ee=(ie,w,b,N)=>{let V=Dn(ie,w),O=Dn(b,N);!V||!O||(c.x+=V.x-O.x,c.z+=V.z-O.z,d())};t.addEventListener("pointerdown",ie=>{t.setPointerCapture?.(ie.pointerId);let w=gn(ie);if(U.set(ie.pointerId,w),U.size===1&&(Sn={...w,t:performance.now()},Ct=!1),U.size===2){let[b,N]=[...U.values()];Ut=Math.hypot(b.x-N.x,b.y-N.y)}}),t.addEventListener("pointermove",ie=>{let w=U.get(ie.pointerId);if(!w)return;let b=gn(ie);if(U.size===1)Math.hypot(b.x-Sn.x,b.y-Sn.y)>8&&(Ct=!0),Ct&&Ee(w.x,w.y,b.x,b.y),U.set(ie.pointerId,b);else if(U.size===2){U.set(ie.pointerId,b),Ct=!0;let[N,V]=[...U.values()],O=Math.hypot(N.x-V.x,N.y-V.y);Ut>0&&O>0&&(u*=Ut/O,d()),Ut=O}});let sn=ie=>{if(U.delete(ie.pointerId)){if(U.size===0&&!Ct&&performance.now()-Sn.t<500&&g){let w=gn(ie),b=Dn(w.x,w.y);if(!b)return;let N=Fi(Bi.x,Bi.y);if(Math.abs(b.x-N.x)<13&&Math.abs(b.z-N.z)<10){Yt();return}let V=null,O=Math.max(3,u*.03);for(let $ of te){let ae=Math.hypot($.p.x-b.x,$.p.z-b.z);ae<O&&(O=ae,V=$.ev)}V?Cn(V):(r.hidden=!0,lt=null,Rt&&(Rt.visible=!1),Je())}if(U.size===1){let w=[...U.values()][0];Sn={x:w.x,y:w.y,t:0},Ct=!0}}};t.addEventListener("pointerup",sn),t.addEventListener("pointercancel",sn),t.addEventListener("wheel",ie=>{ie.preventDefault(),u*=Math.exp(ie.deltaY*.0012),d()},{passive:!1}),addEventListener("resize",()=>{mn&&!mn.hidden&&f()});let We=mn.querySelector("#k-ara");We.addEventListener("change",()=>{if(!g)return;let ie=We.value.trim().toLocaleLowerCase("tr").replace(/^@?/,"@"),w=g.evler.find(N=>N.a.toLocaleLowerCase("tr")===ie)??g.evler.find(N=>N.a.toLocaleLowerCase("tr").includes(ie.slice(1)));if(!w){i("Bu adla kay\u0131tl\u0131 vatanda\u015F bulunamad\u0131");return}let b=Fi(w.x,w.y);c.set(b.x,0,b.z),u=30,d(),Cn(w),We.blur()}),window.__kesifOdak=(ie,w,b)=>{let N=Fi(ie,w);c.set(N.x,0,N.z),u=b,d()},f(),s.setAnimationLoop(()=>{if(!mn||mn.hidden)return;let ie=performance.now()/1e3;for(let w of re)w(ie);if(K)for(let w of K.children)w.children[1].rotation.y=Math.sin(ie*3+w.position.x)*.4;Rt?.visible&&(Rt.position.y=Rt.userData.y+Math.sin(ie*4)*.4),s.render(a,o)})}var Cx=["engel_agac","engel_agac","engel_cam","engel_kaya","engel_cali","engel_cali","engel_kutuk","engel_buyuk_kaya"],Xh={engel_agac:{maliyet:{altin:0,elektrik:120,petrol:0},sure:10},engel_cam:{maliyet:{altin:0,elektrik:200,petrol:0},sure:15},engel_kaya:{maliyet:{altin:150,elektrik:0,petrol:0},sure:10},engel_buyuk_kaya:{maliyet:{altin:800,elektrik:0,petrol:0},sure:20},engel_cali:{maliyet:{altin:0,elektrik:60,petrol:0},sure:5},engel_kutuk:{maliyet:{altin:0,elektrik:90,petrol:0},sure:5}},Zl=i=>i.startsWith("engel_"),rw=40,Ix=8*36e5;function Lx(i){let e=(i*2654435761>>>0)/4294967296;return[0,1,1,2,2,3,3,4,5,6][Math.floor(e*10)]}function sw(i){let e=i>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}var Wh=44;function mm(i,e,t,n){if(e<0||t<0||e+n>Wh||t+n>Wh)return!1;for(let r of i.yapilar){let s=$e[r.id].boyut;if(e<r.x+s&&r.x<e+n&&t<r.z+s&&r.z<t+n)return!1}return!0}function Jl(i,e){if(i.yapilar.filter(s=>Zl(s.id)).length>=rw)return null;let t=sw(e*2654435761+12345);t(),t(),t();let n=Cx[Math.floor(t()*Cx.length)],r=$e[n].boyut;for(let s=0;s<120;s++){let a=Math.floor(t()*(Wh-r)),o=Math.floor(t()*(Wh-r));if(Math.abs(a+r/2-20)<5&&Math.abs(o+r/2-20)<5||!mm(i,a-1,o-1,r+2)&&!mm(i,a,o,r)||!mm(i,a,o,r))continue;let l={uid:i.sonUid+1,id:n,x:a,z:o,sv:1};return i.sonUid++,i.yapilar.push(l),l}return null}function Px(i,e){i.engelSon??(i.engelSon=e);let t=0;for(;e-i.engelSon>=Ix;)i.engelSon+=Ix,Jl(i,i.engelSon)&&t++;return t}var aw=3,$h=i=>i.yapilar.filter(e=>e.id==="isci_kulubesi").length,jl=i=>gr[i.ev-1].isci+$h(i),Kh=i=>My[$h(i)]??null,Yh=i=>i.yapilar.filter(e=>e.insa||e.temiz).length,ow=i=>i.sv>0&&!i.insa,Ss=999999999;function _a(i,e){if(i.test)return Ss;let t=up[e];for(let n of i.yapilar){let r=$e[n.id];r.tur==="depo"&&r.kaynak===e&&ow(n)&&(t+=Dl(r,n.sv))}return t}function Ro(i,e){let t=$e[i.id];if(t.tur!=="kaynak"||i.sv<1)return null;let n=fp(t,i.sv),r=wy(t,i.sv),s=i.birikmis??0;return!i.insa&&i.uretimSon&&(s+=n*Math.max(0,e-i.uretimSon)/36e5),{miktar:Math.min(r,Math.floor(s)),tampon:r,saatlik:n,kaynak:t.kaynak}}function gm(i,e){for(let t of Nl)if(i.kaynak[t]<e[t])return t;return null}function ym(i,e){for(let t of Nl)i.kaynak[t]-=e[t]}function Ql(i,e){let t=[];for(let n of i.yapilar)n.insa&&n.insa.bitis<=e&&(n.sv=n.insa.hedef,n.id==="ev"&&(i.ev=n.sv),n.uretimSon=n.insa.bitis,delete n.insa,t.push(n));return t}function Nx(i,e,t){let n=Ro(e,t);if(!n||n.miktar<1)return null;let r=Math.max(0,_a(i,n.kaynak)-i.kaynak[n.kaynak]),s=Math.min(n.miktar,Math.floor(r));return i.kaynak[n.kaynak]+=s,e.birikmis=n.miktar-s,e.uretimSon=t,{alinan:s,kaynak:n.kaynak,dolu:s<n.miktar}}function xm(i,e,t){let n=$e[e.id],r=e.sv+1;if(e.insa)return"Bu yap\u0131 zaten in\u015Fa ediliyor.";if(r>n.maxSeviye)return"En y\xFCksek seviyede.";if(e.id==="ev")for(let c of Ay(r)){if(c.asama>aw)continue;if(Math.max(0,...i.yapilar.filter(h=>h.id===c.bina&&!h.insa).map(h=>h.sv))<c.seviye)return`\xD6nce ${$e[c.bina].ad} seviye ${c.seviye} olmal\u0131.`}else if(r>(n.tavan[i.ev-1]??0)){let c=n.tavan.findIndex(u=>u>=r)+1;return`Seviye ${r} i\xE7in Ev ${c} gerekir.`}if(Yh(i)>=jl(i))return"Bo\u015F i\u015F\xE7i yok \u2014 bir in\u015Faat\u0131n bitmesini bekle.";let s=ha(n,r),a=gm(i,s);if(a)return`Yeterli ${pr[a]} yok (${s[a].toLocaleString("tr-TR")} gerekli).`;ym(i,s);let o=Ro(e,t);o&&(e.birikmis=o.miktar,e.uretimSon=void 0);let l=bh(n,r);return e.insa={hedef:r,bitis:t+l*1e3,sure:l},l===0&&Ql(i,t),null}function Dx(i,e,t,n,r){let s=$e[e];if(i.yapilar.filter(o=>o.id===e).length>=(s.sayi[i.ev-1]??0))return{hata:"Bu Ev seviyesinde daha fazla kurulamaz."};let a={uid:i.sonUid+1,id:e,x:t,z:n,sv:0};if(s.tur==="dekor")if(e==="isci_kulubesi"){let o=Kh(i);if(o===null)return{hata:"En fazla i\u015F\xE7i say\u0131s\u0131na ula\u015Ft\u0131n."};if((i.kristal??0)<o)return{hata:`Yeterli Kristal yok (${o} gerekli).`};i.kristal=(i.kristal??0)-o,a.sv=1}else{let o=ha(s,1),l=gm(i,o);if(l)return{hata:`Yeterli ${pr[l]} yok.`};ym(i,o),a.sv=1}else{let o=xm(i,a,r);if(o)return{hata:o}}return i.sonUid++,i.yapilar.push(a),{yapi:a}}function _m(i,e){if(!i||!Array.isArray(i.yapilar)||i.surum!==3&&i.surum!==4)return null;if(i.surum===3){for(let t of i.yapilar)t.x+=2,t.z+=2;i.surum=4}if(i.kristal===void 0){i.kristal=vh,i.engelSon=e;for(let t=0;t<12;t++)Jl(i,104729*(t+1)+e%1e5)}return i}function zx(i,e,t){if(!e.insa)return"\u0130n\u015Faat yok.";let n=mr(Math.ceil((e.insa.bitis-t)/1e3));return(i.kristal??0)<n?`Yeterli Kristal yok (${n} gerekli).`:(i.kristal=(i.kristal??0)-n,e.insa.bitis=t,Ql(i,t),null)}function Ux(i,e,t){let n=Xh[e.id];if(!n)return"Bu bir engel de\u011Fil.";if(e.temiz)return"Zaten temizleniyor.";if(Yh(i)>=jl(i))return"Bo\u015F i\u015F\xE7i yok \u2014 bir i\u015Fin bitmesini bekle.";let r=gm(i,n.maliyet);return r?`Yeterli ${pr[r]} yok (${n.maliyet[r]} gerekli).`:(ym(i,n.maliyet),e.temiz={bitis:t+n.sure*1e3,sure:n.sure},null)}function Ox(i,e){let t=[];return i.yapilar=i.yapilar.filter(n=>{if(n.temiz&&n.temiz.bitis<=e){let r=Lx(n.uid);return i.kristal=(i.kristal??0)+r,t.push({yapi:n,kristal:r}),!1}return!0}),t}var qh=[{id:"ev",ad:"B\xFCy\xFCyen Yuva",aciklama:i=>`Ev'i seviye ${i}'e y\xFCkselt`,hedef:[3,6,10],odul:[10,25,60],deger:i=>i.ev},{id:"engel",ad:"Temiz Bah\xE7e",aciklama:i=>`${i} engel temizle`,hedef:[5,50,300],odul:[5,10,30],deger:i=>i.say?.engel??0},{id:"yildiz",ad:"Fatih",aciklama:i=>`Sald\u0131r\u0131larda toplam ${i} y\u0131ld\u0131z kazan`,hedef:[10,150,1e3],odul:[5,20,60],deger:i=>i.yildizToplam??0},{id:"yagma",ad:"Ya\u011Fmac\u0131",aciklama:i=>`Toplam ${i.toLocaleString("tr-TR")} kaynak ya\u011Fmala`,hedef:[2e4,2e6,1e8],odul:[5,20,60],deger:i=>i.yagmaToplam??0},{id:"kupa",ad:"Kupa Avc\u0131s\u0131",aciklama:i=>`${i} kupaya ula\u015F`,hedef:[400,1200,2600],odul:[10,30,100],deger:i=>i.kupa??0},{id:"savunma",ad:"Kale Bek\xE7isi",aciklama:i=>`${i} sald\u0131r\u0131y\u0131 y\u0131ld\u0131z vermeden savu\u015Ftur`,hedef:[3,50,500],odul:[5,20,60],deger:i=>i.say?.savunmaZafer??0},{id:"egitim",ad:"Ordu Komutan\u0131",aciklama:i=>`${i} asker e\u011Fit`,hedef:[50,2e3,2e4],odul:[5,20,60],deger:i=>i.say?.egitim??0},{id:"arge",ad:"Bilim Ustas\u0131",aciklama:i=>`Ar-Ge'de ${i} geli\u015Ftirme tamamla`,hedef:[1,15,80],odul:[5,20,60],deger:i=>i.say?.arge??0},{id:"duvar",ad:"Sur Ustas\u0131",aciklama:i=>`${i} duvar par\xE7as\u0131 kur`,hedef:[10,75,200],odul:[5,15,40],deger:i=>i.yapilar.filter(e=>e.id==="duvar"&&e.sv>0).length}],Zh=(i,e)=>i.basarim?.[e]??0;function Jh(i,e){let t=Zh(i,e.id);return t<3&&e.deger(i)>=e.hedef[t]}var Bx=i=>qh.filter(e=>Jh(i,e)).length;function Fx(i,e){let t=qh.find(s=>s.id===e);if(!t||!Jh(i,t))return 0;let n=Zh(i,e);i.basarim??(i.basarim={}),i.basarim[e]=n+1;let r=t.odul[n];return i.kristal=(i.kristal??0)+r,r}function ec(i,e,t=1){i.say??(i.say={}),i.say[e]=(i.say[e]??0)+t}var lw=[5,5,10,10,15,15,30];function vm(i){return new Date(i+3*36e5).toISOString().slice(0,10)}function jh(i,e){let t=vm(e),n=i.gunluk;if(!n)return{alinabilir:!0,gun:1};if(n.gun===t)return{alinabilir:!1,gun:n.seri};let r=vm(e-24*36e5);return{alinabilir:!0,gun:n.gun===r?n.seri%7+1:1}}function bm(i,e){let t=Math.max(500,_s(i.ev)*.02)*(e===7?3:1),n=r=>Math.round(r/50)*50;return{altin:n(t),elektrik:n(t),petrol:i.ev>=6?n(t/20):0,kristal:lw[e-1]}}function Hx(i,e,t){let n=jh(i,e);if(!n.alinabilir)return null;let r=bm(i,n.gun);for(let s of["altin","elektrik","petrol"])i.kaynak[s]=Math.min(t(s),i.kaynak[s]+r[s]);return i.kristal=(i.kristal??0)+r.kristal,i.gunluk={gun:vm(e),seri:n.gun},r}var xe=44,Ti=.1,ko=class{constructor(e,t){ri(this,"t",0);ri(this,"tik",0);ri(this,"binalar",[]);ri(this,"askerler",[]);ri(this,"olaylar",[]);ri(this,"bitti",!1);ri(this,"gecikme",[]);ri(this,"sayac",0);ri(this,"izgara",new Int32Array(xe*xe).fill(-1));ri(this,"yolSurum",1);ri(this,"birakmalar",[]);ri(this,"toplamSayilir",0);ri(this,"havuz");for(let n of e){let r=$e[n.id];if(!r||n.sv<1||r.tur==="dekor")continue;let s=uw.has(n.id)?Jr(n.id,n.sv):void 0,a=r.tur==="tuzak",o=a?1:Cy(r,n.sv),l={uid:n.uid,id:n.id,tur:r.tur,x:n.x,z:n.z,boyut:r.boyut,sv:n.sv,cx:n.x+r.boyut/2,cz:n.z+r.boyut/2,can:o,maxCan:o,yikildi:!1,sayilir:r.tur!=="duvar"&&!a,sav:s,bekleme:0,hedef:null,sersem:0,tuzak:a,tetik:-1,acik:!1,yagma:{altin:0,elektrik:0,petrol:0},alinan:{altin:0,elektrik:0,petrol:0}};if(this.binalar.push(l),!a)for(let c=0;c<r.boyut;c++)for(let u=0;u<r.boyut;u++){let h=n.x+c,d=n.z+u;h>=0&&d>=0&&h<xe&&d<xe&&(this.izgara[d*xe+h]=this.binalar.length-1)}}this.toplamSayilir=this.binalar.filter(n=>n.sayilir).length,this.havuz={altin:Math.floor(t.altin*Th),elektrik:Math.floor(t.elektrik*Th),petrol:Math.floor(t.petrol*Th)};for(let n of["altin","elektrik","petrol"]){let r=this.binalar.filter(l=>$e[l.id].kaynak===n&&(l.tur==="depo"||l.tur==="kaynak")||l.id==="ev"),s=l=>l.id==="ev"?1:l.tur==="depo"?3:1,a=r.reduce((l,c)=>l+s(c),0),o=this.havuz[n];r.forEach((l,c)=>{let u=c===r.length-1?o:Math.floor(this.havuz[n]*s(l)/a);l.yagma[n]=u,o-=u})}}birakilabilir(e,t){if(e<.3||t<.3||e>xe-.3||t>xe-.3)return!1;for(let n of this.binalar)if(!n.tuzak&&e>n.x-1&&e<n.x+n.boyut+1&&t>n.z-1&&t<n.z+n.boyut+1)return!1;return!0}birak(e,t,n,r){let s=Tt[e];if(!s||this.bitti||!this.birakilabilir(n,r))return null;let a=zl(s,t),o={no:++this.sayac,id:e,sv:t,x:n,z:r,can:a.can,maxCan:a.can,hasar:a.hasar,hiz:s.hiz,menzil:Math.max(.5,s.menzil),ucar:s.ucar,hedef:null,yol:[],bekleme:0,yon:0,olu:!1,yavas:0,dogum:this.t,dalga:10,saldiriyor:!1,yolSurum:0};return this.askerler.push(o),this.birakmalar.push({tik:this.tik,id:e,sv:t,x:n,z:r}),o}get yuzde(){let e=this.binalar.filter(t=>t.sayilir&&t.yikildi).length;return this.toplamSayilir?Math.floor(e/this.toplamSayilir*100):0}get evYikildi(){return this.binalar.some(e=>e.id==="ev"&&e.yikildi)}get yildiz(){return Ly(this.yuzde,this.evYikildi)}get yagma(){let e={altin:0,elektrik:0,petrol:0};for(let t of this.binalar)for(let n of["altin","elektrik","petrol"])e[n]+=t.alinan[n];return e}adim(){if(this.olaylar=[],this.bitti)return this.olaylar;this.tik++,this.t=this.tik*Ti;for(let e of this.askerler)e.olu||this.askerAdim(e);for(let e of this.binalar)e.yikildi||(e.sav&&!e.tuzak?this.savunmaAdim(e):e.tuzak&&this.tuzakAdim(e));for(let e=this.gecikme.length-1;e>=0;e--){let t=this.gecikme[e];t.kalan-=Ti,!(t.kalan>0)&&(this.gecikme.splice(e,1),this.alanHasar(t.x,t.z,t.r,t.hasar,t.hedef,t.tek),this.olaylar.push({tur:"patlama",x:t.x,z:t.z,r:t.r,renk:t.renk}))}return(this.t>=da||this.yuzde>=100)&&(this.bitti=!0),this.olaylar}hepsiOlduMu(){return this.askerler.length>0&&this.askerler.every(e=>e.olu)}hedefSec(e){let t=Tt[e.id],n=s=>!s.yikildi&&!s.tuzak&&s.tur!=="duvar",r=[];if(t.hedef==="savunma"&&r.push(s=>!!s.sav),t.hedef==="kaynak"&&r.push(s=>s.tur==="kaynak"||s.tur==="depo"),t.hedef==="hava_savunma"&&r.push(s=>s.id==="hava_savar",s=>!!s.sav),t.hedef==="duvar"){let s=this.enYakin(e,a=>a.tur==="duvar"&&!a.yikildi);if(s)return s}for(let s of r){let a=this.enYakin(e,o=>n(o)&&s(o));if(a)return a}return this.enYakin(e,n)}enYakin(e,t){let n=null,r=1/0;for(let s of this.binalar)if(t(s)){let a=Ts(e.x,e.z,s);a<r&&(r=a,n=s)}return n}askerAdim(e){let t=Tt[e.id];if(e.bekleme>0&&(e.bekleme-=Ti),e.yavas>0&&(e.yavas-=Ti),e.id==="sifaci"){this.sifaciAdim(e);return}let n=e.hedef!==null?this.binalar[e.hedef]:null;if(!n||n.yikildi){let h=this.hedefSec(e);if(e.hedef=h?this.binalar.indexOf(h):null,n=h,e.yol=[],!n){e.saldiriyor=!1;return}e.ucar||(e.yol=this.yolBul(e,n))}else!e.ucar&&e.yolSurum!==this.yolSurum&&!e.saldiriyor&&(e.yol=this.yolBul(e,n));if(Ts(e.x,e.z,n)<=e.menzil){e.saldiriyor=!0,this.saldir(e,n,t.alan);return}e.saldiriyor=!1;let s=e.hiz*(e.yavas>0?.5:1)*Ti,a=n.cx,o=n.cz;if(!e.ucar&&e.yol.length){let h=e.yol[0];a=h%xe+.5,o=Math.floor(h/xe)+.5;let d=this.izgara[h],f=d>=0?this.binalar[d]:null;if(f&&!f.yikildi&&f!==n){if(Ts(e.x,e.z,f)<=Math.max(e.menzil,.6)){e.saldiriyor=!0,this.saldir(e,f,t.alan);return}}else if(Math.hypot(a-e.x,o-e.z)<.35){e.yol.shift();return}}let l=a-e.x,c=o-e.z,u=Math.hypot(l,c)||1;e.x+=l/u*Math.min(s,u),e.z+=c/u*Math.min(s,u),e.yon=Math.atan2(l,c)}saldir(e,t,n){if(e.yon=Math.atan2(t.cx-e.x,t.cz-e.z),e.bekleme>0)return;let r=Tt[e.id];e.bekleme=r.vurusSn;let s=e.hasar;if(e.id==="kosucu"&&(t.tur==="kaynak"||t.tur==="depo")&&(s*=2),e.id==="kaya_kurdu"&&this.askerler.filter(a=>!a.olu&&a.id==="kaya_kurdu"&&Math.hypot(a.x-e.x,a.z-e.z)<3).length>=3&&(s*=1.2),e.id==="kazmaci"){for(let a of this.binalar)!a.yikildi&&!a.tuzak&&Ts(e.x,e.z,a)<=n&&this.binaHasar(a,a.tur==="duvar"?s*30:s);this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:n,renk:"#ffb040"}),this.askerOl(e);return}if(e.menzil>1.2?this.olaylar.push({tur:"atis",kaynak:-e.no,hx:t.cx,hz:t.cz,renk:e.ucar?"#9fe3ff":"#ffe08a",sure:.25,yay:e.id==="mancinikci"}):this.olaylar.push({tur:"vurus",no:e.no,uid:t.uid}),n>0)for(let a of this.binalar)!a.yikildi&&!a.tuzak&&Math.hypot(a.cx-t.cx,a.cz-t.cz)<=n+a.boyut/2&&this.binaHasar(a,s);else this.binaHasar(t,s);if(e.id==="derin_dev"&&(e.dalga-=r.vurusSn,e.dalga<=0)){e.dalga=10,this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:3,renk:"#3fb6ff"});for(let a of this.binalar)!a.yikildi&&!a.tuzak&&Ts(e.x,e.z,a)<=3&&this.binaHasar(a,s*2)}}sifaciAdim(e){let t=null,n=1/0;for(let s of this.askerler)if(!s.olu&&!s.ucar&&s!==e){let a=Math.hypot(s.x-e.x,s.z-e.z)+(s.can<s.maxCan?0:6);a<n&&(n=a,t=s)}if(!t)return;let r=Math.hypot(t.x-e.x,t.z-e.z);if(r>2){let s=e.hiz*Ti;e.x+=(t.x-e.x)/r*s,e.z+=(t.z-e.z)/r*s,e.yon=Math.atan2(t.x-e.x,t.z-e.z)}if(e.bekleme<=0){e.bekleme=1;let s=35*1.08**(e.sv-1);for(let a of this.askerler)!a.olu&&!a.ucar&&Math.hypot(a.x-e.x,a.z-e.z)<=2.5&&(a.can=Math.min(a.maxCan,a.can+s));this.olaylar.push({tur:"sifa",x:e.x,z:e.z})}}askerHasar(e,t){e.olu||(e.id==="muhafiz"&&this.t-e.dogum<3&&(t*=.7),e.can-=t,e.can<=0&&this.askerOl(e))}askerOl(e){if(!e.olu&&(e.olu=!0,e.can=0,this.olaylar.push({tur:"olum",no:e.no}),e.id==="volt_golem")){this.olaylar.push({tur:"patlama",x:e.x,z:e.z,r:4,renk:"#6fe8ff"});for(let t of this.binalar)t.sav&&!t.yikildi&&Ts(e.x,e.z,t)<=4&&(t.sersem=4)}}binaHasar(e,t){if(e.yikildi)return;let n=e.can;e.can=Math.max(0,e.can-t);let r=(n-e.can)/e.maxCan;for(let s of["altin","elektrik","petrol"]){if(!e.yagma[s])continue;let a=e.can<=0?e.yagma[s]-e.alinan[s]:Math.floor(e.yagma[s]*r);e.alinan[s]=Math.min(e.yagma[s],e.alinan[s]+a)}if(e.can<=0){e.yikildi=!0,this.olaylar.push({tur:"yikildi",uid:e.uid});let s=this.binalar.indexOf(e);for(let a=0;a<e.boyut;a++)for(let o=0;o<e.boyut;o++){let l=(e.z+o)*xe+e.x+a;this.izgara[l]===s&&(this.izgara[l]=-1)}this.yolSurum++}}uygunMu(e,t){if(t.olu)return!1;let n=e.sav;if(n.hedef==="yer"&&t.ucar||n.hedef==="hava"&&!t.ucar)return!1;let r=Math.hypot(t.x-e.cx,t.z-e.cz)-e.boyut/2+.5;return r<=n.menzil&&r>=n.minMenzil}savunmaAdim(e){if(e.sersem>0){e.sersem-=Ti;return}e.bekleme>0&&(e.bekleme-=Ti);let t=e.hedef!==null?this.askerler.find(r=>r.no===e.hedef)??null:null;if(!t||!this.uygunMu(e,t)){t=null;let r=1/0;for(let s of this.askerler)if(this.uygunMu(e,s)){let a=Math.hypot(s.x-e.cx,s.z-e.cz);a<r&&(r=a,t=s)}e.hedef=t?t.no:null}if(!t||e.bekleme>0)return;let n=e.sav;switch(e.bekleme=n.vurusSn,e.id){case"havan":case"dev_mancinik":{let s=.8+Math.hypot(t.x-e.cx,t.z-e.cz)*.08;this.gecikme.push({kalan:s,x:t.x,z:t.z,r:n.alan,hasar:n.hasar,hedef:n.hedef,renk:e.id==="havan"?"#ff9a3c":"#ff5a2a"}),this.olaylar.push({tur:"atis",kaynak:e.uid,hx:t.x,hz:t.z,renk:"#333",sure:s,yay:!0});break}case"simsek_kulesi":{let r=[t],s=t;for(;r.length<4;){let a=null,o=2.5;for(let l of this.askerler)if(!l.olu&&!r.includes(l)){let c=Math.hypot(l.x-s.x,l.z-s.z);c<o&&(o=c,a=l)}if(!a)break;r.push(a),s=a}r.forEach((a,o)=>this.askerHasar(a,n.hasar*.7**o)),this.olaylar.push({tur:"zincir",noktalar:[[e.cx,e.cz],...r.map(a=>[a.x,a.z])]});break}case"alev_kulesi":{for(let r of this.askerler)!r.olu&&!r.ucar&&Math.hypot(r.x-t.x,r.z-t.z)<=n.alan&&this.askerHasar(r,n.hasar);this.olaylar.push({tur:"alev",kaynak:e.uid,hx:t.x,hz:t.z});break}default:{this.olaylar.push({tur:"atis",kaynak:e.uid,hx:t.x,hz:t.z,renk:e.id==="hava_savar"?"#ff4040":e.id==="agir_top"?"#222":"#ffd36a",sure:.18});let r=t.no;this.gecikme.push({kalan:.18,x:t.x,z:t.z,r:0,hasar:n.hasar,hedef:n.hedef,renk:"yok",tek:r})}}}alanHasar(e,t,n,r,s,a){if(a!==void 0){let o=this.askerler.find(l=>l.no===a);o&&this.askerHasar(o,r);return}for(let o of this.askerler)o.olu||s==="yer"&&o.ucar||s==="hava"&&!o.ucar||Math.hypot(o.x-e,o.z-t)<=n&&this.askerHasar(o,r)}tuzakAdim(e){let t=Jr(e.id,e.sv);if(e.tetik>=0){if(e.tetik-=Ti,e.tetik>0)return;if(e.yikildi=!0,e.acik=!0,this.olaylar.push({tur:"tuzak",uid:e.uid}),e.id==="yay_tuzagi"){let n=0;for(let r of this.askerler)!r.olu&&!r.ucar&&Math.hypot(r.x-e.cx,r.z-e.cz)<=1&&n+Tt[r.id].kapasite<=10&&(n+=Tt[r.id].kapasite,this.askerOl(r))}else if(e.id==="elektrik_agi"){for(let n of this.askerler)!n.olu&&Math.hypot(n.x-e.cx,n.z-e.cz)<=t.alan&&(n.yavas=8);this.olaylar.push({tur:"patlama",x:e.cx,z:e.cz,r:t.alan,renk:"#6fe8ff"})}else this.alanHasar(e.cx,e.cz,t.alan,t.hasar,t.hedef),this.olaylar.push({tur:"patlama",x:e.cx,z:e.cz,r:t.alan,renk:e.id==="hava_mayini"?"#ff6ad5":"#ffb040"});return}for(let n of this.askerler)if(!(n.olu||t.hedef==="yer"&&n.ucar||t.hedef==="hava"&&!n.ucar)&&Math.hypot(n.x-e.cx,n.z-e.cz)<=t.menzil){e.tetik=e.id==="mayin"?.5:.1;return}}yolBul(e,t){e.yolSurum=this.yolSurum;let n=Math.min(xe-1,Math.max(0,Math.floor(e.z)))*xe+Math.min(xe-1,Math.max(0,Math.floor(e.x))),r=this.binalar.indexOf(t),s=x=>Ts(x%xe+.5,Math.floor(x/xe)+.5,t)<=Math.max(e.menzil,.5)&&(this.izgara[x]<0||this.izgara[x]===r||this.binalar[this.izgara[x]].yikildi),a=new Float32Array(xe*xe).fill(1/0),o=new Int32Array(xe*xe).fill(-1),l=new Uint8Array(xe*xe),c=[n];a[n]=0;let u=x=>Math.max(0,Ts(x%xe+.5,Math.floor(x/xe)+.5,t)-e.menzil),h=new Float32Array(xe*xe).fill(1/0);h[n]=u(n);let d=-1,f=0;for(;c.length&&f++<4e3;){let x=0;for(let E=1;E<c.length;E++)h[c[E]]<h[c[x]]&&(x=E);let m=c.splice(x,1)[0];if(l[m])continue;if(l[m]=1,s(m)){d=m;break}let g=m%xe,_=Math.floor(m/xe);for(let[E,M,S]of cw){let A=g+E,y=_+M;if(A<0||y<0||A>=xe||y>=xe)continue;let v=y*xe+A;if(l[v])continue;let C=this.izgara[v],R=S;if(C>=0&&C!==r&&!this.binalar[C].yikildi){let B=this.binalar[C];if(R+=B.tur==="duvar"?6+B.can/400:25,E&&M)continue}let D=a[m]+R;D<a[v]&&(a[v]=D,o[v]=m,h[v]=D+u(v),c.push(v))}}if(d<0)return[];let p=[];for(let x=d;x!==n&&x>=0;x=o[x])p.push(x);return p.reverse()}},cw=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],uw=new Set(["gozcu_kulesi","agir_top","havan","hava_savar","simsek_kulesi","alev_kulesi","dev_mancinik","mayin","yay_tuzagi","hava_mayini","elektrik_agi"]);function Ts(i,e,t){let n=Math.max(t.x-i,0,i-(t.x+t.boyut)),r=Math.max(t.z-e,0,e-(t.z+t.boyut));return Math.hypot(n,r)}var hw=xe,dw=2,Gx=["havan","alev_kulesi","dev_mancinik","simsek_kulesi","hava_savar"],Vx=["gozcu_kulesi","agir_top"];function Qh(i){let e=hw,t=i.rng,n=e/2,r=dw,s=new Uint8Array(e*e),a=[],o=(I,F,ne)=>{if(I<r||F<r||I+ne>e-r||F+ne>e-r)return!1;for(let oe=0;oe<ne;oe++)for(let W=0;W<ne;W++)if(s[(F+W)*e+I+oe])return!1;return!0},l=(I,F,ne,oe=1)=>{let W=$e[I].boyut;for(let re=0;re<W;re++)for(let _e=0;_e<W;_e++)s[(ne+_e)*e+F+re]=oe;a.push({id:I,x:F,z:ne,sv:i.seviye(I)})},c=I=>$e[I]?i.adet(I):0,u=["ev",...Gx,...ji.filter(I=>I.tur==="depo").map(I=>I.id),"belediye_merkezi",...Vx],h=0;for(let I of u)h+=c(I)*($e[I].boyut+.6)**2;for(let I of ji.filter(F=>F.tur==="tuzak"))h+=c(I.id)*I.boyut*I.boyut;let d=0;for(let I of ji)(I.tur==="kaynak"||I.tur==="asker"||I.id==="etkinlik_cadiri"||I.tur==="kesif")&&(d+=c(I.id)*(I.boyut+.6)**2);let f=(e-2*r)**2,p=Math.max(10,Math.ceil(Math.sqrt(h*1.12))+2);p=Math.min(p,Math.floor(Math.sqrt(Math.max(100,f-d*1.6))),e-2*r-6),p%2&&p--;let x=(e-p)/2,m=x+p-1,g=c("duvar"),_=new Set,E=(I,F,ne,oe)=>{let W=[];for(let re=I;re<=ne;re++)W.push(F*e+re);for(let re=F+1;re<=oe;re++)W.push(re*e+ne);for(let re=ne-1;re>=I;re--)W.push(oe*e+re);for(let re=oe-1;re>F;re--)W.push(re*e+I);return W},M=(I,F=!1)=>{let ne=I.filter(oe=>!_.has(oe));if(!ne.length)return!0;if(ne.length>g&&!F)return!1;for(let oe of ne){if(g<=0)break;_.add(oe),g--}return!0},S=I=>{let F=Math.floor((e-I)/2);return[F,F,F+I-1,F+I-1]};if(g>0){let I=E(x,x,m,m);if(g>=I.length){M(I);let F=Math.max(8,Math.round(p*.42)&-2),[ne,,oe]=S(F),W=E(ne,ne,oe,oe);if(p-F>=6&&M(W)){let re=[[],[],[],[]],_e=n-1-Math.floor(t()*3),ge=n+Math.floor(t()*3)-1;for(let Se=x+1;Se<ne;Se++)re[0].push(Se*e+_e);for(let Se=oe+1;Se<m;Se++)re[1].push(Se*e+ge);for(let Se=x+1;Se<ne;Se++)re[2].push(ge*e+Se);for(let Se=oe+1;Se<m;Se++)re[3].push(_e*e+Se);for(let Se of re)M(Se);let pe=Math.round((p+F)/2)&-2;if(p-pe>=4&&pe-F>=4){let[Se,,mt]=S(pe);M(E(Se,Se,mt,mt))}if(g>0)for(let[Se,mt]of[[x,x],[m,x],[x,m],[m,m]]){let Ve=[],lt=Se===x?1:-1,vt=mt===x?1:-1;for(let Je=1;Je<(p-F)/2-1;Je++)Ve.push((mt+vt*Je)*e+Se+lt*Math.ceil((p-F)/4));M(Ve)}}}else{let F=Math.max(7,Math.min(p,Math.floor(g/4)+1)),[ne,,oe]=S(F);M(E(ne,ne,oe,oe),!0)}}if(g>0&&_.has(x*e+x)&&x>=2){let I=E(x-1,x-1,m+1,m+1).map(F=>{let ne=F%e,oe=Math.floor(F/e);return{k:F,d:Math.min(Math.abs(ne-(x-1)),Math.abs(ne-(m+1)))+Math.min(Math.abs(oe-(x-1)),Math.abs(oe-(m+1)))}}).sort((F,ne)=>F.d-ne.d);for(let{k:F}of I){if(g<=0)break;_.has(F)||(_.add(F),g--)}}for(let I of _)s[I]=2;let A=(I,F=x+1,ne=m-1)=>{let oe=$e[I].boyut,W=1/0,re=-1,_e=-1;for(let ge=F;ge<=ne-oe+1;ge++)for(let pe=F;pe<=ne-oe+1;pe++){if(!o(ge,pe,oe))continue;let Se=Math.hypot(ge+oe/2-n,pe+oe/2-n)+t()*1.4;Se<W&&(W=Se,re=ge,_e=pe)}return re<0?!1:(l(I,re,_e),!0)};l("ev",n-2,n-2);let y=I=>I.flatMap(F=>Array.from({length:c(F)},()=>F)),v=y(Gx).sort(()=>t()-.5),C=y(ji.filter(I=>I.tur==="depo").map(I=>I.id)).sort(()=>t()-.5),R=[];for(;v.length||C.length;)v.length&&R.push(v.shift()),C.length&&R.push(C.shift());let D=y(Vx).sort(()=>t()-.5),B=[];for(let I of[...R,...y(["belediye_merkezi"]),...D])A(I)||B.push(I);for(let I of ji.filter(F=>F.tur==="tuzak"))for(let F=0;F<c(I.id);F++)for(let ne=0;ne<200;ne++){let oe=x+1+Math.floor(t()*(p-2-I.boyut+1)),W=x+1+Math.floor(t()*(p-2-I.boyut+1));if(o(oe,W,I.boyut)){l(I.id,oe,W);break}ne===199&&A(I.id,r,e-1-r)}let Z=[...B,...y(ji.filter(I=>I.tur==="kaynak"||I.tur==="asker"||I.id==="etkinlik_cadiri"||I.tur==="kesif").map(I=>I.id))];Z.sort((I,F)=>$e[F].boyut-$e[I].boyut||t()-.5);let P=t()*Math.PI*2,j=[...Z.keys()].sort(()=>t()-.5),te=(I,F,ne)=>Math.max(x-(I+ne),I-m,x-(F+ne),F-m,0),K=(I,F,ne)=>{let oe=$e[I].boyut,W=1/0,re=-1,_e=-1;for(let ge=r;ge<=e-r-oe;ge++)for(let pe=r;pe<=e-r-oe;pe++){if(ge+oe>x-ne&&ge<m+1+ne&&pe+oe>x-ne&&pe<m+1+ne||!o(ge,pe,oe))continue;let Se=te(ge,pe,oe)*1.2+t()*.8;if(F!==null){let mt=Math.atan2(pe+oe/2-n,ge+oe/2-n)-F;mt=Math.abs(Math.atan2(Math.sin(mt),Math.cos(mt))),Se+=mt*5}Se<W&&(W=Se,re=ge,_e=pe)}return re<0?!1:(l(I,re,_e),!0)};if(Z.forEach((I,F)=>{K(I,P+j[F]/Z.length*Math.PI*2,1)||K(I,null,0)||A(I,r,e-1-r)}),g>0){let I=e,F=e,ne=0,oe=0;for(let _e of a){let ge=$e[_e.id];ge.tur!=="dekor"&&(I=Math.min(I,_e.x),F=Math.min(F,_e.z),ne=Math.max(ne,_e.x+ge.boyut-1),oe=Math.max(oe,_e.z+ge.boyut-1))}I=Math.max(r,I-1),F=Math.max(r,F-1),ne=Math.min(e-1-r,ne+1),oe=Math.min(e-1-r,oe+1);let W=E(I,F,ne,oe),re=Math.floor(t()*W.length);for(let _e=0;_e<W.length&&g>0;_e++){let ge=W[(re+_e)%W.length];!s[ge]&&!_.has(ge)&&(_.add(ge),s[ge]=2,g--)}for(let _e=0;_e<3&&g>0;_e++)for(let ge=0;ge<e*e&&g>0;ge++){let pe=ge%e,Se=Math.floor(ge/e);if(!(s[ge]||pe<r||Se<r||pe>e-1-r||Se>e-1-r)&&(_.has(ge-1)||_.has(ge+1)||_.has(ge-e)||_.has(ge+e))){if(t()<.5)continue;_.add(ge),s[ge]=2,g--}}}for(let I of["isci_kulubesi","cesme","deniz_feneri"])for(let F=0;F<c(I);F++)K(I,t()*Math.PI*2,2)||K(I,null,0);let ce=c("cit");if(ce>0){let I=E(r,r,e-1-r,e-1-r),F=Math.floor(t()*I.length);for(let ne=0;ne<I.length&&ce>0;ne++){let oe=I[(F+ne)%I.length],W=oe%e,re=Math.floor(oe/e);!s[oe]&&W>=1&&re>=1&&(l("cit",W,re),ce--)}}for(let I=0;I<c("palmiye");I++)for(let F=0;F<60;F++){let ne=r+Math.floor(t()*(e-2*r)),oe=r+Math.floor(t()*(e-2*r));if(te(ne,oe,1)>=3&&o(ne,oe,1)){l("palmiye",ne,oe);break}}let Q=["engel_agac","engel_agac","engel_cam","engel_kaya","engel_cali","engel_kutuk","engel_buyuk_kaya"].filter(I=>$e[I]);for(let I=0;I<(i.engel??0)&&Q.length;I++){let F=Q[Math.floor(t()*Q.length)],ne=$e[F].boyut;for(let oe=0;oe<60;oe++){let W=r+Math.floor(t()*(e-2*r-ne)),re=r+Math.floor(t()*(e-2*r-ne));if(te(W,re,ne)>=3&&o(W,re,ne)){l(F,W,re);break}}}for(let I of _)s[I]=1,a.push({id:"duvar",x:I%e,z:Math.floor(I/e),sv:i.seviye("duvar")});return a}function Wx(i){let e=0,t=20261212,r=Qh({rng:()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296),adet:h=>$e[h].engel?0:$e[h].sayi[ui-1]??0,seviye:h=>h==="ev"?ui:$e[h].maxSeviye}).map(h=>{let d={uid:++e,...h};return $e[h.id].tur==="kaynak"&&(d.uretimSon=i),d}),s=r.filter(h=>h.id==="ordu_kampi").reduce((h,d)=>h+Sh(d.sv),0),a={},o=s,l=[...hi];for(;o>0;){let h=!1;for(let d of l)d.kapasite<=o&&(a[d.id]=(a[d.id]??0)+1,o-=d.kapasite,h=!0);if(!h)break}let c={};for(let h of hi)c[h.id]=Mh;let u=999999999;return{surum:4,ev:ui,sonUid:e,kaynak:{altin:u,elektrik:u,petrol:u},yapilar:r,ordu:a,kuyruk:[],askerSv:c,kupa:0,savaslar:0,kristal:u,test:!0,engelSon:i,sonGorulme:i,kalkan:0}}var Xx=44,fw=10,tc=new Le,ed=[],Mm="",$x=0;function Yx(i){i.add(tc)}function qx(i){tc.visible=i}function Kx(i){i.hx=i.x0+Math.random()*(i.x1-i.x0),i.hz=i.z0+Math.random()*(i.z1-i.z0)}function Zx(i,e,t,n){let r=JSON.stringify(i)+"|"+e.map(s=>`${s.x},${s.z}`).join(";");if(r!==Mm&&(Mm=r,tc.clear(),ed=[],e.length)){let s=[];for(let[l,c]of Object.entries(i).sort((u,h)=>(Tt[h[0]]?.kapasite??0)-(Tt[u[0]]?.kapasite??0)))for(let u=0;u<c;u++)s.push(l);let a=$e.ordu_kampi.boyut,o=e.map(()=>0);s.forEach((l,c)=>{let u=c%e.length;if(o[u]>=fw||!Tt[l])return;o[u]++;let h=Xl(l),d=e[u],f={g:h.grup,kol:h.kol,ctl:h.ctl,anim:h.anim,x:0,z:0,hx:0,hz:0,bekle:Math.random()*3,hiz:.35+Tt[l].hiz*.12,faz:Math.random()*6,x0:d.x+.5,z0:d.z+.5,x1:d.x+a-.5,z1:d.z+a-.5};f.x=f.x0+Math.random()*(f.x1-f.x0),f.z=f.z0+Math.random()*(f.z1-f.z0),Kx(f),Tt[l].ucar&&(f.g.position.y=.9),f.ctl?f.hiz*=1.4:f.g.scale.multiplyScalar(.8),tc.add(f.g),ed.push(f)})}if(tc.visible){$x++;for(let s of ed){let a=s.hx-s.x,o=s.hz-s.z,l=Math.hypot(a,o);if(s.bekle>0)s.ctl?.durum("bekle"),s.bekle-=t,s.kol&&(s.kol.rotation.x*=.85),s.g.rotation.y+=Math.sin(n*.8+s.faz)*.004,s.bekle<=0&&Kx(s);else if(l<.05)s.bekle=1+Math.random()*4;else{s.ctl?.durum("yuru");let c=Math.min(l,s.hiz*t);s.x+=a/l*c,s.z+=o/l*c;let h=Math.atan2(a,o)-s.g.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),s.g.rotation.y+=h*Math.min(1,t*8),s.kol&&(s.kol.rotation.x=Math.sin(n*8+s.faz)*.6)}if(s.ctl&&(ed.length<16||($x+s.faz*10|0)%2===0))for(let c of s.anim)c(n);s.g.position.x=s.x-Xx/2,s.g.position.z=s.z-Xx/2,!s.ctl&&s.g.position.y<.5&&(s.g.position.y=Math.abs(Math.sin(n*8+s.faz))*(s.bekle>0?0:.04))}}}function Jx(){Mm=""}var pw=72*36e5,Em=6*36e5;function mw(i){return i>=90?16:i>=40?12:0}function Qx(i){let e=i*2654435761+977>>>0||1,t=()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296);return t(),t(),t}var jx=["DemirKral","GeceKurdu","F\u0131rt\u0131naBey","K\u0131z\u0131lKartal","\xC7elikYumruk","DalgaK\u0131ran","Y\u0131ld\u0131zAvc\u0131","KayaBa\u015F\u0131","\u015Eim\u015FekHan","G\xF6lgeUstas\u0131","Alt\u0131nPen\xE7e","VolkanEr","MaviTayfun","KurtReis"];function gw(i){return i.yapilar.filter(e=>e.sv>0&&!e.id.startsWith("engel_")).map(e=>({uid:e.uid,id:e.id,x:e.x,z:e.z,sv:e.sv}))}function yw(i,e,t){let n=Qx(e),r=Math.max(1,Math.min(20,i.ev+(i.ev<=2?0:n()<.3?1:n()<.5?-1:0))),s=jx[Math.floor(n()*jx.length)]+(10+Math.floor(n()*89)),a=Math.max(0,i.kupa+Math.round((n()-.5)*160)),o=hi.filter(S=>S.acilis<=r&&!S.ucar||S.acilis<=r&&n()<.4),l=r<=2?12+6*r:20+12*(r-1),c={},u=Math.max(1,Math.min(15,Math.round(r*.7))),h=0;for(;l>0&&h++<200;){let S=o[Math.floor(n()*Math.min(o.length,3+Math.floor(r/2)))]??o[0];if(S.kapasite>l){if(S.kapasite===1)break;continue}c[S.id]=(c[S.id]??0)+1,l-=S.kapasite}let d=gw(i),f={...i.kaynak},p=new ko(d,f),x=()=>{for(let S=0;S<60;S++){let A=n(),y=Math.floor(n()*4),v=1+A*(xe-2),[C,R]=y===0?[v,1]:y===1?[v,xe-2]:y===2?[1,v]:[xe-2,v];if(p.birakilabilir(C,R))return[C,R]}return[1,1]},m=Array.from({length:1+Math.floor(n()*3)},x),g=[],_=0;for(let[S,A]of Object.entries(c).sort((y,v)=>hi.findIndex(C=>C.id===y[0])-hi.findIndex(C=>C.id===v[0]))){for(let y=0;y<A;y++){let[v,C]=m[(y+g.length)%m.length];g.push({id:S,tik:_,x:v+(n()-.5)*1.5,z:C+(n()-.5)*1.5}),_+=2+Math.floor(n()*3)}_+=15}let E=0;for(;!p.bitti;){for(;E<g.length&&g[E].tik<=p.tik;){let S=g[E++];p.birak(S.id,u,Math.max(.2,Math.min(xe-.2,S.x)),Math.max(.2,Math.min(xe-.2,S.z)))}if(p.adim(),E>=g.length&&p.hepsiOlduMu())break}let M=Ah(a,i.kupa,p.yildiz);return{ad:s,ev:r,kupa:a,yapilar:d,kaynak:f,birakmalar:p.birakmalar,yildiz:p.yildiz,yuzde:p.yuzde,yagma:{...p.yagma},zaman:t,kupaFark:M.savunan,ordu:c}}function Sm(i,e){if(i.savunmalar??(i.savunmalar=[]),i.sonGorulme===void 0)return i.sonGorulme=e,i.kalkan??(i.kalkan=e+pw),[];let t=[],n=i.sonGorulme;for(;e-n>=Em&&t.length<3;){if(n+=Em,(i.kalkan??0)>n)continue;let r=Qx(Math.floor(n/1e3));if(r()>.6)continue;let s=yw(i,Math.floor(n/1e3)^i.sonUid,n+Math.floor(r()*Em*.5));for(let o of["altin","elektrik","petrol"])s.yagma[o]=Math.min(s.yagma[o],i.kaynak[o]),i.kaynak[o]-=s.yagma[o];i.kupa=Math.max(0,i.kupa+s.kupaFark);let a=mw(s.yuzde);a&&(i.kalkan=s.zaman+a*36e5),t.push(s)}return i.savunmalar=[...t.reverse(),...i.savunmalar].slice(0,10),i.sonGorulme=e,t}function nc(i){i.ordu??(i.ordu={muhafiz:8,sapanci:6}),i.kuyruk??(i.kuyruk=[]),i.askerSv??(i.askerSv={}),i.kupa??(i.kupa=0),i.savaslar??(i.savaslar=0)}var nd=(i,e)=>i.yapilar.filter(t=>t.id===e&&t.sv>0);function td(i){return nd(i,"ordu_kampi").reduce((e,t)=>e+Sh(t.sv),0)}var ic=(i,e)=>i.askerSv[e]??1;function id(i,e=!0){let t=0;for(let[n,r]of Object.entries(i.ordu))t+=(Tt[n]?.kapasite??0)*r;if(e)for(let n of i.kuyruk)t+=Tt[n.id]?.kapasite??0;return t}function rc(i,e){if(e.acilis>i.ev)return`Ev ${e.acilis}'te a\xE7\u0131l\u0131r`;let t=nd(i,e.fabrika);if(!t.length)return`${$e[e.fabrika].ad} gerekli`;if(e.fabrika==="elektro_fabrika"){let n=hi.filter(s=>s.fabrika==="elektro_fabrika").indexOf(e)+1;if(Math.max(...t.map(s=>s.sv))<n)return`${$e[e.fabrika].ad} seviye ${n} gerekli`}return null}function rd(i,e){return Ry(Tt[e],ic(i,e))}function e_(i,e,t){let n=Tt[e];if(!n)return"Bilinmeyen asker.";let r=rc(i,n);if(r)return r;if(id(i)+n.kapasite>td(i))return td(i)?"Ordu kamplar\u0131 dolu.":"\xD6nce bir Ordu Kamp\u0131 kur.";let s=rd(i,e);for(let u of["altin","elektrik","petrol"])if(i.kaynak[u]<s[u])return`Yeterli ${pr[u]} yok.`;for(let u of["altin","elektrik","petrol"])i.kaynak[u]-=s[u];let a=i.kuyruk.length?i.kuyruk[i.kuyruk.length-1].bitis:t,l=nd(i,n.fabrika).reduce((u,h)=>u+1+.05*(h.sv-1),0)||1,c=Math.max(1,Math.round(n.egitimSure/l));return i.kuyruk.push({id:e,bitis:Math.max(a,t)+c*1e3,sure:c}),null}function t_(i,e,t){let n=i.kuyruk.map(o=>o.id).lastIndexOf(e);if(n<0)return!1;let[r]=i.kuyruk.splice(n,1),s=rd(i,e);for(let o of["altin","elektrik","petrol"])i.kaynak[o]+=s[o];let a=n>0?i.kuyruk[n-1].bitis:t;for(let o=n;o<i.kuyruk.length;o++)i.kuyruk[o].bitis=Math.max(a,t)+i.kuyruk[o].sure*1e3,a=i.kuyruk[o].bitis;return!0}function n_(i,e){let t=0;for(;i.kuyruk.length&&i.kuyruk[0].bitis<=e;){let n=i.kuyruk.shift();i.ordu[n.id]=(i.ordu[n.id]??0)+1,t++}if(i.kuyruk.length&&i.kuyruk[0].bitis-i.kuyruk[0].sure*1e3>e){let n=e;for(let r of i.kuyruk)r.bitis=n+r.sure*1e3,n=r.bitis}return t}function Tm(i,e){return i.kuyruk.length?Math.max(0,Math.ceil((i.kuyruk[i.kuyruk.length-1].bitis-e)/1e3)):0}function i_(i,e,t){if(!i.kuyruk.length)return"E\u011Fitimde asker yok.";if((i.kristal??0)<t)return`Yeterli Kristal yok (${t} gerekli).`;i.kristal=(i.kristal??0)-t;for(let n of i.kuyruk)n.bitis=e;return null}function r_(i,e,t){return i.arastirma?(i.kristal??0)<t?`Yeterli Kristal yok (${t} gerekli).`:(i.kristal=(i.kristal??0)-t,i.arastirma.bitis=e,null):"Ara\u015Ft\u0131rma yok."}var wm=(i,e)=>pp(Tt[e])[i.ev-1]||0;function Am(i){return nd(i,"arge_merkezi").length>0}function Rm(i,e){let t=Tt[e];if(!t)return"Bilinmeyen asker.";if(!Am(i))return"\xD6nce Ar-Ge Merkezi kur (Ev 3).";if(i.arastirma)return`Ar-Ge me\u015Fgul: ${Tt[i.arastirma.id].ad} geli\u015Ftiriliyor.`;if(rc(i,t))return"\xD6nce bu askeri a\xE7.";let n=ic(i,e);return n>=wm(i,e)?n>=15?"En y\xFCksek seviyede.":`Seviye ${n+1} i\xE7in Ev'i y\xFCkselt.`:null}function s_(i,e,t){let n=Rm(i,e);if(n)return n;let r=ic(i,e)+1,s=Ul(Tt[e],r);for(let o of["altin","elektrik","petrol"])if(i.kaynak[o]<s[o])return`Yeterli ${pr[o]} yok.`;for(let o of["altin","elektrik","petrol"])i.kaynak[o]-=s[o];let a=Eh(Tt[e],r);return i.arastirma={id:e,hedef:r,bitis:t+a*1e3,sure:a},null}function a_(i,e){let t=i.arastirma;return!t||t.bitis>e?null:(i.askerSv[t.id]=t.hedef,i.arastirma=null,t.id)}function xw(i){let e=i>>>0||1;return()=>(e^=e<<13,e>>>=0,e^=e>>17,e^=e<<5,e>>>=0,e/4294967296)}var o_=["Demir","Kartal","F\u0131rt\u0131na","K\u0131z\u0131l","Y\u0131ld\u0131z","G\xF6lge","Alt\u0131n","\u015Eim\u015Fek","Kaya","Dalga","Kurt","Volkan","Mavi","Gece","\xC7elik"],l_=["Kale","K\xF6y\xFC","Obas\u0131","Yurdu","Liman\u0131","Vadisi","Tepesi","Oca\u011F\u0131","Burcu","Diyar\u0131"];function km(i,e,t){let n=xw(i),r=n(),s=Math.max(1,Math.min(20,e+(e<=2?r<.5?0:-1:r<.25?1:r<.6?0:-1))),a=`${o_[Math.floor(n()*o_.length)]} ${l_[Math.floor(n()*l_.length)]}`,o=g=>{if(g==="ev")return s;let _=$e[g];if(_.tur==="dekor")return 1;let E=_.tavan[s-1]??1;return Math.max(1,E-Math.floor(n()*Math.min(3,E)))},l=2+Math.floor(n()*2),c=o("duvar"),h=Qh({rng:n,engel:6+Math.floor(n()*7),adet:g=>g==="isci_kulubesi"?l:g==="palmiye"?3+Math.floor(n()*3):g==="cit"?s<=2?16:0:$e[g].tur==="dekor"?0:$e[g].sayi[s-1]??0,seviye:g=>g==="duvar"?c:o(g)}).map((g,_)=>({uid:_+1,...g})),d=_s(Math.max(1,s-1)),f=.5+n()*1.3,p=.5+n()*1.3,x={altin:Math.round(d*.9*f),elektrik:Math.round(d*.7*p),petrol:s>=6?Math.round(d*.03*(.5+n())):0},m=Math.max(0,t+Math.floor(n()*120)-50);return{tohum:i,ad:a,ev:s,kupa:m,yapilar:h,kaynak:x}}var Qi=null,Im=null,c_=new L,Pm=!1,Lm=0,Cm=new L;function u_(i){Im=i,Qi=document.createElement("div"),Qi.id="ad-etiket",Qi.hidden=!0,document.body.appendChild(Qi)}function sd(i,e,t=1,n=0){if(!Qi)return;let[r,...s]=i.split(`
`);Qi.innerHTML=`<b>${r}</b>${s.length?`<small>${s.join("<br>")}</small>`:""}`,c_.set(e.x,t+.35,e.z),Pm=!0,Qi.hidden=!1,Lm=n?performance.now()+n:0,ad()}function sc(){Pm=!1,Qi&&(Qi.hidden=!0)}function ad(){if(!(!Pm||!Qi||!Im)){if(Lm&&performance.now()>Lm){sc();return}Cm.copy(c_).project(Im),Qi.style.transform=`translate(${(Cm.x*.5+.5)*gi()}px, ${(-Cm.y*.5+.5)*si()}px) translate(-50%, -100%)`}}var p_="ada_strateji_tekrar",dt=i=>document.getElementById(i),kt,Ma=!1,Zt=!1,m_=null,tt=null,di=null,Ri=null,Xt="inceleme",dd=!1,As=0,ac=0,ni=null,Ai={},ba={},oc=[],Co=0,Io=1,vr=new Map,lc=[],Rs=new Map,ws=0,Nm=0,cc=[],uc=null,cd=0,Ea=()=>Ma;function g_(i){kt=i,ww()}var _w=new Ks({color:1710618,depthTest:!1,transparent:!0,opacity:.75});function y_(i,e,t){let n=new Le;n.position.y=t,n.visible=!1;let r=new no(_w);r.scale.set(i+.06,.12,1),r.renderOrder=10;let s=new no(new Ks({color:e,depthTest:!1}));return s.center.set(0,.5),s.position.x=-i/2,s.scale.set(i,.08,1),s.renderOrder=11,n.add(r,s),{kap:n,on:s,set:a=>{n.visible=a<.999&&a>0,s.scale.x=i*Math.max(0,a),s.material.color.setHex(a>.5?e:a>.25?15909424:15218255)}}}function x_(){let i=kt.D();if(!Object.values(i.ordu).some(t=>t>0)){kt.bildir("\xD6nce asker e\u011Fit: Elektro Fabrika'ya dokun \u2192 \u{1FA96} Asker E\u011Fit");return}let e=wh(i.ev);if(i.kaynak.altin<e){kt.bildir(`Rakip aramak i\xE7in ${kt.sayiF(e)} Alt\u0131n gerekli`);return}i.kaynak.altin-=e,(i.kalkan??0)>Date.now()&&(i.kalkan=0,kt.bildir("\u{1F6E1}\uFE0F Sald\u0131rd\u0131\u011F\u0131n i\xE7in kalkan\u0131n kalkt\u0131")),kt.kaydet(),kt.arayuzGuncelle(),Zt=!1,Ma=!0,Ai={...i.ordu},ba={},dt("saldiri").hidden=!1,document.body.classList.add("savasta"),fd(km((Date.now()^Math.random()*1e9)>>>0,i.ev,i.kupa))}function fd(i){m_=i,Sw(),ga("savas"),_r(),Nm=0,tt=new ko(i.yapilar,i.kaynak),globalThis.__sim=tt,Xt="inceleme",As=Iy,ac=0,kt.evGrup.visible=!1,Tw(i.yapilar),__(),kt.odakla(xe/2,xe/2,27),dt("s-ad").textContent=`${i.ad} \xB7 Ev ${i.ev} \xB7 \u{1F3C6} ${i.kupa}`;let e=t=>t>=1e6?`\u2248 ${(t/1e6).toFixed(1)} milyon`:t>=1e3?`\u2248 ${Math.round(t/1e3)} bin`:`\u2248 ${Math.round(t/10)*10}`;dt("s-yagma").innerHTML=["altin","elektrik","petrol"].filter(t=>tt.havuz[t]>0).map(t=>`<span class="m-${t}">${e(tt.havuz[t])}</span>`).join(" "),dt("s-sonraki").innerHTML=`Sonraki \u25B6<small><span class="m-altin">${kt.sayiF(wh(kt.D().ev))}</span></small>`,dt("s-sonraki").hidden=Zt,dt("s-bitir").textContent=Zt?"Tekrar\u0131 kapat":"Eve d\xF6n",hd(),hc()}var er=null,vw=null;var ud={uid:-1,t:0};function bw(i,e){if(!i.sav&&$e[i.id].tur!=="savunma")return null;let t=i.sav??Jr(i.id,Math.max(1,i.sv)),n=new Le;n.position.set(i.cx-xe/2,.05,i.cz-xe/2);let r=t.hedef==="hava"?9427199:t.hedef==="yer"?16777215:16773280,s=new ye(new Ys(t.menzil,64),new St({color:r,transparent:!0,opacity:e?.09:.05,depthWrite:!1})),a=new ye(new bi(t.menzil-(e?.1:.06),t.menzil,96),new St({color:r,transparent:!0,opacity:e?.55:.4,depthWrite:!1}));for(let o of[s,a])o.rotation.x=-Math.PI/2,n.add(o);if(t.minMenzil>0){let o=new ye(new bi(t.minMenzil-.07,t.minMenzil,64),new St({color:16734794,transparent:!0,opacity:.45,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=.005,n.add(o)}return n}function __(){er&&(Ri?.remove(er),er=null)}function Mw(i){let e=performance.now();if(ud.uid===i.uid&&e-ud.t<1200)return;ud={uid:i.uid,t:e};let t=$e[i.id];er&&(Ri?.remove(er),er=null);let n=bw(i,!0);n&&(er=n,Ri?.add(n)),Oh(i.id);let r=[`Seviye ${i.sv}`];i.sav&&r.push(`Menzil ${i.sav.menzil}${i.sav.minMenzil?` (en az ${i.sav.minMenzil})`:""} \xB7 ${i.sav.hedef==="yer"?"kara":i.sav.hedef==="hava"?"hava":"kara+hava"}`),i.yikildi?r.push("Y\u0131k\u0131ld\u0131"):r.push(`Can ${Math.ceil(i.can)}/${i.maxCan}`),sd(`${t.ad}
${r.join(" \xB7 ")}`,new L(i.cx-xe/2,0,i.cz-xe/2),t.boyut>=3?2.2:t.boyut===2?1.5:.8,3500),setTimeout(()=>{er===n&&n&&(Ri?.remove(n),er=null)},3500)}function Ew(i,e){if(!tt)return null;for(let t of tt.binalar)if(!(t.tuzak&&!t.acik)&&i>=t.x&&i<t.x+t.boyut&&e>=t.z&&e<t.z+t.boyut)return t;return null}function Sw(){er=null,vw=null,sc(),di&&kt.sahne.remove(di),Ri&&kt.sahne.remove(Ri),di=new Le,Ri=new Le,kt.sahne.add(di,Ri),vr.clear(),Rs.clear(),lc.length=0,cc.length=0}function Tw(i){let e=new Set(i.filter(r=>r.id==="duvar").map(r=>`${r.x},${r.z}`));for(let r of tt.binalar){let s=$e[r.id],a=new Le;a.position.set(r.cx-xe/2,0,r.cz-xe/2);let o;r.id==="duvar"?o=Wl(r.sv,e.has(`${r.x+1},${r.z}`),e.has(`${r.x},${r.z+1}`)):o=So(r.id,r.sv,s.boyut,s.tur),a.add(o.grup),a.visible=!r.tuzak;let l=y_(Math.min(1.6,s.boyut*.5),5233754,new en().setFromObject(o.grup).max.y+.35);r.tur!=="duvar"&&a.add(l.kap),di.add(a);let c=o.grup.getObjectByName("tarete")??null;vr.set(r.uid,{grup:a,tarete:c,anim:o.anim,bar:l,sb:r,geri:0,nkol:c?.getObjectByName("kol")??null})}for(let r of i)if($e[r.id]?.tur==="dekor"){let s=$e[r.id],a=So(r.id,1,s.boyut,s.tur);a.grup.position.set(r.x+s.boyut/2-xe/2,0,r.z+s.boyut/2-xe/2),di.add(a.grup)}let t=[];for(let r=0;r<xe;r++)for(let s=0;s<xe;s++)if(!tt.birakilabilir(r+.5,s+.5)){let a=r-xe/2,o=s-xe/2;t.push(a,0,o,a,0,o+1,a+1,0,o,a+1,0,o,a,0,o+1,a+1,0,o+1)}let n=new Lt;n.setAttribute("position",new it(t,3)),uc=new ye(n,new St({color:16722474,transparent:!0,opacity:0,depthWrite:!1})),uc.position.y=.025,di.add(uc)}function ww(){dt("s-muzik").addEventListener("click",()=>{wo(!ya().muzik),_r(),zt("tik")}),dt("s-ses").addEventListener("click",()=>{Bh(!ya().efekt),_r(),zt("tik")}),dt("s-bitir").addEventListener("click",()=>{Xt==="savas"&&!Zt?E_():f_()}),dt("s-sonraki").addEventListener("click",()=>{if(Xt!=="inceleme"||Zt)return;let i=kt.D(),e=wh(i.ev);if(i.kaynak.altin<e){kt.bildir(`Yeterli Alt\u0131n yok (${kt.sayiF(e)})`);return}i.kaynak.altin-=e,kt.kaydet(),kt.arayuzGuncelle(),fd(km((Date.now()^Math.random()*1e9)>>>0,i.ev,i.kupa))}),dt("s-sonuc-don").addEventListener("click",f_),dt("s-sonuc-izle").addEventListener("click",()=>{let i=pd();i.length&&Um(i[0])}),dt("s-hiz").addEventListener("click",()=>{Io=Io===1?2:Io===2?4:1,dt("s-hiz").textContent=`${Io}\xD7`})}function hd(){let i=dt("s-askerler");if(i.innerHTML="",Zt){i.innerHTML='<div class="s-tekrar-yazi">\u25B6 Sava\u015F tekrar\u0131</div>';return}let e=Object.keys(Ai).filter(t=>Ai[t]>0||ba[t]);(!ni||!Ai[ni])&&(ni=e.find(t=>Ai[t]>0)??null);for(let t of e){let n=document.createElement("button");n.className="s-asker"+(t===ni?" sec":"")+(Ai[t]?"":" bos"),n.innerHTML=`<img src="ikon/asker_${t}.webp" alt=""><b>\xD7${Ai[t]}</b><span>${Tt[t].ad}</span>`,n.onclick=()=>{Ai[t]&&(ni=t,hd())},i.appendChild(n)}}function hc(){if(!tt)return;if(dd){for(let t of["s-inceleme","s-sonraki","s-hiz"])dt(t).hidden=!0;dt("s-bitir").textContent="\u{1F3E1} Geri d\xF6n";return}let i=Math.max(0,Math.ceil(As));dt("s-sure").textContent=`${Xt==="inceleme"?"Sald\u0131r\u0131 ba\u015Fl\u0131yor":"Kalan"} ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,dt("s-yuzde").textContent=`%${tt.yuzde}`,tt.yildiz>Nm&&(Nm=tt.yildiz,zt("yildiz")),dt("s-yildiz").innerHTML=[0,1,2].map(t=>`<i class="${t<tt.yildiz?"dolu":""}">\u2605</i>`).join("");let e=tt.yagma;dt("s-kazanc").innerHTML=["altin","elektrik","petrol"].filter(t=>tt.havuz[t]>0).map(t=>`<span class="m-${t}">${kt.sayiF(e[t])}</span>`).join(" "),dt("s-inceleme").hidden=Xt!=="inceleme",dt("s-sonraki").hidden=Xt!=="inceleme"||Zt,dt("s-bitir").textContent=Zt?"Tekrar\u0131 kapat":Xt==="savas"?"Sava\u015F\u0131 bitir":"Eve d\xF6n",dt("s-hiz").hidden=!Zt}function zm(i,e){if(!tt)return;let t=Ew(i,e);if(t){Mw(t);return}if(dd||Zt||Xt==="bitti"||!ni||!Ai[ni])return;if(i<0||e<0||i>xe||e>xe){if(i<-6||e<-6||i>xe+6||e>xe+6)return;i=Math.max(.35,Math.min(xe-.35,i)),e=Math.max(.35,Math.min(xe-.35,e))}if(!tt.birakilabilir(i,e)){cd=1.6,kt.bildir("Buraya asker b\u0131rak\u0131lamaz \u2014 k\u0131rm\u0131z\u0131 alan\u0131n d\u0131\u015F\u0131na b\u0131rak");return}let n=tt.birak(ni,kt.D().askerSv[ni]??1,i,e);n&&(Ai[ni]--,ba[ni]=(ba[ni]??0)+1,Xt==="inceleme"&&(Xt="savas",As=da-tt.t),v_(n),hd(),Ai[ni]||(ni=null,hd()))}function v_(i){let e=Xl(i.id),t=new Le;t.add(e.grup);let n=y_(.5,5222655,i.ucar?2.4:.95);t.add(n.kap),t.position.set(i.x-xe/2,i.ucar?1.5:0,i.z-xe/2),di.add(t),Rs.set(i.no,{grup:t,govde:e.grup,kol:e.kol,anim:e.anim,ctl:e.ctl,bar:n,onceX:i.x,onceZ:i.z,ucar:i.ucar,id:i.id,vur:0,ac\u0131:0,can0:i.can}),zt("birak"),wi(Dm(16777215,.2,.7),.35,(r,s)=>{s.scale.setScalar(.3+r*1.2),s.material.opacity=.6*(1-r)},i.x,i.z,.05)}var Aw={altin:[16765498,16756736],elektrik:[8380671,3841279],petrol:[2760752,6965898]},Rw={altin:new bt(.09,.09,.035,10),elektrik:new vi(.08),petrol:new an(.075,8,6)};function kw(i){return i==="ev"?["altin","elektrik","petrol"]:/altin/.test(i)?["altin"]:/elektrik|turbin/.test(i)?["elektrik"]:/petrol/.test(i)?["petrol"]:[]}function Cw(i,e){for(let t of vr.values()){let n=t.sb;if(n.tuzak)continue;let r=$e[n.id]?.tur;if(r!=="kaynak"&&r!=="depo"&&n.id!=="ev")continue;let s=n.can;if(t.sonCan===void 0){t.sonCan=s;continue}if(s<t.sonCan-.01&&!n.yikildi&&(t.zip=1,i-(t.sonSicra??-9)>.28)){t.sonSicra=i;let a=kw(n.id);for(let o=0;o<3&&a.length;o++){let l=a[Math.random()*a.length|0],c=Aw[l],u=new ye(Rw[l],new St({color:c[o%2],transparent:!0})),h=Math.random()*Math.PI*2,d=.4+Math.random()*.7,f=1.1+Math.random()*.8,p=.6+$e[n.id].boyut*.25;wi(u,.75,(x,m)=>{m.position.set(n.cx-xe/2+Math.cos(h)*d*x,p+f*x*2.2-3.2*x*x,n.cz-xe/2+Math.sin(h)*d*x),m.rotation.set(x*9,x*7,0),m.material.opacity=x>.75?(1-x)*4:1})}}if(t.sonCan=s,t.zip&&t.zip>0){t.zip=Math.max(0,t.zip-e*5);let a=Math.sin((1-t.zip)*Math.PI);t.grup.position.y=a*.12,t.grup.scale.set(1+a*.04,1-a*.05,1+a*.04)}}}window.__askerKonum=()=>tt?.askerler.map(i=>[i.x,i.z,i.id])??[];function b_(i,e){if(!Ma||!tt)return;if(uc&&(cd=Math.max(0,cd-e),uc.material.opacity=(ni&&Xt!=="bitti"&&!Zt?.14:0)+Math.min(.35,cd*.3)),Xt==="inceleme"&&(As-=e,As<=0&&!Zt&&(Xt="savas",As=da)),Xt==="savas"||Zt&&Xt!=="bitti")for(ac+=Math.min(.5,e)*(Zt?Io:1);ac>=Ti&&Xt!=="bitti";){if(ac-=Ti,Zt){for(;Co<oc.length&&oc[Co].tik<=tt.tik;){let s=oc[Co++],a=tt.birak(s.id,s.sv,s.x,s.z);a&&v_(a)}Xt==="inceleme"&&Co>0&&(Xt="savas")}if(Xt!=="savas"&&!Zt)break;for(let s of tt.askerler){let a=Rs.get(s.no);a&&(a.onceX=s.x,a.onceZ=s.z)}for(let s of tt.adim())Pw(s);As=da-tt.t;let r=Zt?Co>=oc.length:!Object.values(Ai).some(s=>s>0);if(tt.bitti||r&&tt.hepsiOlduMu()){E_();break}}let t=Math.min(1,ac/Ti),n=0;for(let r of tt.askerler){let s=Rs.get(r.no);if(!s)continue;let a=s.onceX+(r.x-s.onceX)*t,o=s.onceZ+(r.z-s.onceZ)*t,l=!r.saldiriyor&&Math.hypot(r.x-s.onceX,r.z-s.onceZ)>1e-4;l&&n++;let c=Math.sin(i*12+r.no);s.grup.position.set(a-xe/2,s.ucar?1.5+Math.sin(i*3+r.no)*.1:l?Math.abs(c)*.09:0,o-xe/2);let h=r.yon-s.grup.rotation.y;if(h=Math.atan2(Math.sin(h),Math.cos(h)),s.grup.rotation.y+=h*Math.min(1,e*12),s.vur=Math.max(0,s.vur-e*3.2),r.can<s.can0-.5&&(s.ac\u0131=1),s.can0=r.can,s.ac\u0131=Math.max(0,s.ac\u0131-e*5),s.ctl){s.ctl.durum(l?"yuru":"bekle"),s.ac\u0131>.95&&s.ctl.vurul();for(let p of s.anim)p(i);s.bar.set(r.can/r.maxCan);continue}let d=Math.sin(s.vur*Math.PI);s.govde.position.set(Math.sin(s.grup.rotation.y)*0,0,0),s.govde.position.z=d*.22,s.govde.rotation.x=(l?.12:0)+d*.25-s.ac\u0131*.2;let f=l?1-Math.abs(c)*.06:1+s.ac\u0131*.12;s.govde.scale.set(.8*(2-f),.8*f,.8*(2-f)),s.kol&&(s.kol.rotation.x=s.vur>0?-2.1*d:r.saldiriyor?-.5-Math.sin(i*4+r.no)*.25:l?c*.6:s.kol.rotation.x*.9);for(let p of s.anim)p(i);s.bar.set(r.can/r.maxCan)}for(let r=lc.length-1;r>=0;r--){let s=lc[r];s.kalan-=e;for(let a of s.anim)a(i);s.kalan<.3&&s.g.scale.setScalar(Math.max(.001,s.kalan/.3)),s.kalan<=0&&(di?.remove(s.g),lc.splice(r,1))}Cw(i,e),n&&Xt==="savas"&&zt("adim"),ws=Math.max(0,ws-e*2.5);for(let r of vr.values())if(!r.sb.yikildi){if(r.geri>0&&(r.geri=Math.max(0,r.geri-e*4),r.tarete&&r.tarete.scale.set(1+r.geri*.12,1-r.geri*.1,1+r.geri*.12),r.nkol&&(r.nkol.rotation.x=-2.2*Math.sin(r.geri*Math.PI))),r.bar.set(r.sb.can/r.sb.maxCan),r.tarete&&r.sb.hedef!==null){let s=tt.askerler.find(a=>a.no===r.sb.hedef);if(s&&!s.olu){let o=Math.atan2(s.x-r.sb.cx,s.z-r.sb.cz)-r.tarete.rotation.y;o=Math.atan2(Math.sin(o),Math.cos(o)),r.tarete.rotation.y+=o*Math.min(1,e*8)}}else r.tarete&&Xt==="inceleme"&&(r.tarete.rotation.y=Math.sin(i*.35+r.sb.uid)*1.2);for(let s of r.anim)r.tarete||s(i)}for(let r=cc.length-1;r>=0;r--){let s=cc[r];s.yas+=e;let a=s.yas/s.omur;if(a>=1){Ri.remove(s.obje),cc.splice(r,1);continue}s.guncelle(a)}hc()}var M_=new an(.1,8,6);function h_(i){let e=vr.get(i);return e?new L(e.sb.cx-xe/2,e.bar.kap.position.y-.4,e.sb.cz-xe/2):null}function wi(i,e,t,n,r,s=0){n!==void 0&&r!==void 0&&i.position.set(n-xe/2,s,r-xe/2),Ri.add(i);let a={obje:i,omur:e,yas:0,guncelle:o=>t(o,i)};cc.push(a),t(0,i)}function Dm(i,e,t){let n=new ye(new bi(e,t,24),new St({color:i,transparent:!0,depthWrite:!1,side:Rn}));return n.rotation.x=-Math.PI/2,n}var Iw=new an(.2,7,5),Lw=new Ge(.08,.08,.08),Lo=(i,e=1)=>new St({color:i,transparent:!0,opacity:e,depthWrite:!1});function va(i,e,t,n=1,r=9276813,s=.8){let a=new ye(Iw,Lo(r,.55)),o=(Math.random()-.5)*.3,l=(Math.random()-.5)*.3;wi(a,s,(c,u)=>{u.position.set(i+o*c,e+c*.8*n,t+l*c),u.scale.setScalar(n*(.6+c*1.8)),u.material.opacity=.55*(1-c)}),a.position.set(i,e,t)}function od(i,e,t,n=1,r=16773808,s=.12){wi(new ye(M_,Lo(r)),s,(a,o)=>{o.position.set(i,e,t),o.scale.setScalar(n*3*(1-a*.6)),o.material.opacity=1-a})}function ld(i,e,t,n,r,s=1){for(let a=0;a<n;a++){let o=new ye(Lw,Lo(r)),l=Math.random()*Math.PI*2,c=(1+Math.random()*2)*s,u=(.6+Math.random())*s;wi(o,.45+Math.random()*.3,(h,d)=>{d.position.set(i+Math.cos(l)*u*h,e+c*h-4*h*h,t+Math.sin(l)*u*h),d.rotation.set(h*9,h*7,0),d.material.opacity=1-h})}}function Pw(i){switch(i.tur){case"atis":{let e,t="";if(i.kaynak<0){let c=Rs.get(-i.kaynak);e=c?c.grup.position.clone().add(new L(0,c.ucar?0:.5,0)):null,c&&(c.vur=1,c.ctl?.vur(),zt(om[c.id]??"sapan"))}else{let c=vr.get(i.kaynak);if(e=h_(i.kaynak),t=c?.sb.id??"",c&&(c.geri=1,zt(fx[t]??"ok"),c.tarete)){let u=new L;c.tarete.getWorldPosition(u),e=u.add(new L(0,t==="gozcu_kulesi"?.5:.25,0))}}if(!e)return;let n=new L(i.hx-xe/2,.35,i.hz-xe/2);(i.kaynak>0?tt.askerler.find(c=>Math.abs(c.x-i.hx)<.01&&Math.abs(c.z-i.hz)<.01):void 0)?.ucar&&(n.y=1.6);let s=t==="agir_top"||t==="dev_mancinik"||t==="havan",a=new ye(M_,Pt(new be(i.renk).getHex(),{isik:i.renk==="#222"||i.renk==="#333"?0:1.2}));a.scale.setScalar(t==="dev_mancinik"?3:i.yay?2:t==="agir_top"?1.9:t==="hava_savar"?.9:1.1);let o=i.yay?3+e.distanceTo(n)*.25:0,l=0;if(wi(a,i.sure,c=>{a.position.lerpVectors(e,n,c),a.position.y+=Math.sin(c*Math.PI)*o,c-l>.08&&(s||i.yay)&&(l=c,va(a.position.x+xe/2,a.position.y,a.position.z+xe/2,s?.6:.4,11579568,.45)),c>.98&&!a.userData.bitti&&(a.userData.bitti=!0,od(n.x+xe/2,n.y,n.z+xe/2,s?1.4:.7,16765056),s&&ld(n.x+xe/2,n.y,n.z+xe/2,6,16756800))}),i.kaynak>0&&(od(e.x+xe/2,e.y,e.z+xe/2,s?1.8:.9,16773808,s?.16:.1),s)){for(let c=0;c<3;c++)va(e.x+xe/2,e.y,e.z+xe/2,.9);ws=Math.max(ws,t==="havan"?.25:.35)}break}case"patlama":{let e=new be(i.renk).getHex(),t=Math.max(.5,i.r);zt("patlama"),ws=Math.max(ws,.4+t*.15),wi(Dm(e,.05,1),.5,(n,r)=>{r.scale.setScalar(t*(.3+n*1.2)),r.material.opacity=.9*(1-n)},i.x,i.z,.06),wi(new ye(new an(.5,12,10),Lo(16773296)),.18,(n,r)=>{r.scale.setScalar(t*(.6+n*.8)),r.material.opacity=1-n},i.x,i.z,.4),wi(new ye(new an(.5,12,10),Lo(e)),.45,(n,r)=>{r.scale.setScalar(t*(.5+n)),r.material.opacity=.8*(1-n)},i.x,i.z,.35);for(let n=0;n<5;n++)va(i.x+(Math.random()-.5)*t,.3,i.z+(Math.random()-.5)*t,1.2,5920080,1.1);ld(i.x,.3,i.z,10,16752688,1.3);break}case"zincir":{zt("simsek");let e=i.noktalar.map(([t,n],r)=>new L(t-xe/2,r===0?2.6:.5,n-xe/2));for(let t=0;t<3;t++){let n=[];for(let s=0;s<e.length-1;s++)for(let a=0;a<=6;a++){let o=e[s].clone().lerp(e[s+1],a/6);a%6&&o.add(new L((Math.random()-.5)*.45,(Math.random()-.5)*.45,(Math.random()-.5)*.45)),n.push(o)}let r=new Or(new Lt().setFromPoints(n),new Ur({color:t?10482687:16777215,transparent:!0}));wi(r,.25,(s,a)=>{a.material.opacity=(1-s)*(Math.random()>.3?1:.2)})}for(let t of e)od(t.x+xe/2,t.y,t.z+xe/2,1.2,12581119,.2),ld(t.x+xe/2,t.y,t.z+xe/2,4,10482687,.6);break}case"alev":{let e=h_(i.kaynak);if(!e)return;zt("alev");let t=vr.get(i.kaynak);t&&(t.geri=.6);let n=new L(i.hx-xe/2,.3,i.hz-xe/2);for(let r=0;r<6;r++){let s=new ye(new an(.22,8,6),Lo(16756778,.9)),a=new L((Math.random()-.5)*.6,0,(Math.random()-.5)*.6),o=r*.04;wi(s,.42+o,l=>{let c=Math.max(0,(l*(.42+o)-o)/.42);s.visible=c>0,s.position.lerpVectors(e,n.clone().add(a),c),s.position.y+=Math.sin(c*Math.PI)*.3,s.scale.setScalar(.5+c*2.4),s.material.opacity=.9*(1-c),s.material.color.setHex(c<.3?16773248:c<.6?16752672:16726544)})}va(i.hx,.5,i.hz,.8,3814704,.9);break}case"vurus":{let e=vr.get(i.uid);if(!e)return;let t=tt.askerler.find(s=>s.no===i.no);if(!t)return;let n=Rs.get(i.no);n&&(n.vur=1,n.ctl?.vur()),zt(e.sb.tur==="duvar"?"duvar":om[t.id]??"vurus");let r=new L((t.x*2+e.sb.cx)/3,.45,(t.z*2+e.sb.cz)/3);od(r.x,.5,r.z,.8),ld(r.x,.5,r.z,3,e.sb.tur==="duvar"?11575424:16769152,.5),e.grup.position.y=.05,e.grup.rotation.z=(Math.random()-.5)*.04,setTimeout(()=>{e.grup.position.y=0,e.grup.rotation.z=0},70);break}case"yikildi":{let e=vr.get(i.uid);if(!e)return;let t=$e[e.sb.id],n=e.sb.tur==="duvar";t.tur==="savunma"&&er&&ud.uid===e.sb.uid&&__(),zt(n?"duvar":"yikim"),n||(ws=Math.max(ws,.3+t.boyut*.08)),e.grup.clear(),e.grup.add(ux(n?.9:t.boyut));let r=n?2:6+t.boyut*2;for(let s=0;s<r;s++)va(e.sb.cx+(Math.random()-.5)*t.boyut,.3,e.sb.cz+(Math.random()-.5)*t.boyut,n?.6:1+t.boyut*.2,10129280,1.2);for(let s=0;s<(n?3:10);s++){let a=new ye(new Ge(.15,.15,.15),new rt({color:[9071172,9276036,6971221][s%3]})),o=Math.random()*Math.PI*2,l=1.5+Math.random()*2,c=.5+Math.random()*t.boyut*.5;wi(a,.9,(u,h)=>{h.position.set(e.sb.cx-xe/2+Math.cos(o)*c*u,Math.max(.05,.5+l*u-5*u*u),e.sb.cz-xe/2+Math.sin(o)*c*u),h.rotation.set(u*10,u*6,0)})}break}case"olum":{let e=Rs.get(i.no);if(!e)return;Rs.delete(i.no),zt("olum"),e.ctl&&!e.ucar?(e.ctl.ol(),e.bar.kap.visible=!1,lc.push({g:e.grup,anim:e.anim,kalan:1.4})):di.remove(e.grup);let t=e.grup.position;if(va(t.x+xe/2,t.y+.3,t.z+xe/2,.8,15658734,.6),!e.ucar){let n=new Le,r=new ye(new Ge(.22,.28,.07),Pt(10132122));r.position.y=.14,n.add(r);let s=new ye(new Ge(.12,.03,.08),Pt(6974058));s.position.y=.2,n.add(s),n.position.set(t.x,0,t.z),n.rotation.y=Math.random()-.5,di.add(n)}break}case"tuzak":{let e=vr.get(i.uid);if(!e)return;zt(e.sb.id==="yay_tuzagi"?"yay":e.sb.id==="elektrik_agi"?"simsek":"patlama"),e.grup.visible=!0,setTimeout(()=>{e.grup.visible=!1},700);break}case"sifa":{zt("sifa"),wi(Dm(8388512,2.2,2.5),.6,(e,t)=>{t.scale.setScalar(.4+e*.6),t.material.opacity=.6*(1-e)},i.x,i.z,.05);for(let e=0;e<4;e++)va(i.x+(Math.random()-.5)*2,.2,i.z+(Math.random()-.5)*2,.4,8388512,.8);break}}}function E_(){if(!tt||Xt==="bitti")return;if(Xt="bitti",tt.bitti=!0,Zt){hc(),setTimeout(()=>{Zt&&Ma&&d_(null)},800);return}dispatchEvent(new CustomEvent("ada-savas",{detail:{yildiz:tt.yildiz}}));let i=kt.D(),e=m_,t=tt.yagma,n={altin:0,elektrik:0,petrol:0};for(let l of["altin","elektrik","petrol"]){let c=Math.max(0,_a(i,l)-i.kaynak[l]);n[l]=Math.min(t[l],c),i.kaynak[l]+=n[l]}for(let[l,c]of Object.entries(ba))i.ordu[l]=Math.max(0,(i.ordu[l]??0)-c);let r=Ah(i.kupa,e.kupa,tt.yildiz),s=i.kupa;i.kupa=Math.max(0,i.kupa+r.saldiran);let a=i.kupa-s;i.savaslar++,i.yildizToplam=(i.yildizToplam??0)+tt.yildiz,i.yagmaToplam=(i.yagmaToplam??0)+n.altin+n.elektrik+n.petrol*10,kt.kaydet(),kt.arayuzGuncelle();let o={ad:e.ad,ev:e.ev,yapilar:e.yapilar,kaynak:e.kaynak,birakmalar:tt.birakmalar,yildiz:tt.yildiz,yuzde:tt.yuzde,yagma:n,zaman:Date.now(),kupa:a};try{localStorage.setItem(p_,JSON.stringify([o,...pd()].slice(0,5)))}catch{}setTimeout(()=>d_({...o,tam:t}),700)}function d_(i){let e=tt;dt("s-sonuc").hidden=!1,zt(e.yildiz>0?"zafer":"yenilgi"),dt("s-sonuc-baslik").textContent=Zt?"Tekrar bitti":e.yildiz>0?"Zafer!":"Yenilgi",dt("s-sonuc-yildiz").innerHTML=[0,1,2].map(n=>`<i class="${n<e.yildiz?"dolu":""}" style="animation-delay:${.25*n}s">\u2605</i>`).join("");let t=i?i.yagma:e.yagma;dt("s-sonuc-bilgi").innerHTML=`Y\u0131k\u0131m <b>%${e.yuzde}</b>${e.evYikildi?" \xB7 Ev y\u0131k\u0131ld\u0131!":""}<br>Ya\u011Fma: ${["altin","elektrik","petrol"].map(n=>`<span class="m-${n}">${kt.sayiF(t[n])}</span>`).join(" ")}`+(i&&["altin","elektrik","petrol"].some(n=>i.tam[n]>i.yagma[n])?"<br><small>Depolar\u0131n dolu oldu\u011Fu i\xE7in bir k\u0131sm\u0131 al\u0131namad\u0131</small>":"")+(i?`<br>Kupa: <b>${i.kupa>=0?"+":""}${i.kupa}</b> \u{1F3C6} (toplam ${kt.D().kupa})`:"")+(i?`<br><small>Kullan\u0131lan askerler: ${Object.entries(ba).map(([n,r])=>`${Tt[n].ad} \xD7${r}`).join(", ")||"\u2014"}</small>`:""),dt("s-sonuc-izle").hidden=Zt}function f_(){Ma=!1,Zt=!1,Xt="bitti",dd=!1,dt("saldiri").classList.remove("ziyaret"),di&&kt.sahne.remove(di),Ri&&kt.sahne.remove(Ri),di=Ri=null,tt=null,dt("saldiri").hidden=!0,dt("s-sonuc").hidden=!0,document.body.classList.remove("savasta"),kt.evGrup.visible=!0,kt.evDon(),ga("koy")}function S_(i){dd=!0,Zt=!1,Ma=!0,Ai={},ba={},dt("saldiri").hidden=!1,dt("saldiri").classList.add("ziyaret"),document.body.classList.add("savasta");let e=i.yapilar.filter(t=>$e[t[0]]).map((t,n)=>({uid:n+1,id:t[0],x:t[1],z:t[2],sv:t[3]}));fd({tohum:0,ad:`\u{1F3E1} @${i.ig}`,ev:i.ev,kupa:i.kupa,yapilar:e,kaynak:{altin:0,elektrik:0,petrol:0}}),Xt="bitti",ga("koy"),dt("s-askerler").innerHTML='<div class="s-tekrar-yazi">\u{1F441}\uFE0F Ziyaret \u2014 binalara dokunup inceleyebilirsin, hi\xE7bir \u015Feyi de\u011Fi\u015Ftiremezsin</div>',hc()}function pd(){try{return JSON.parse(localStorage.getItem(p_)||"[]")}catch{return[]}}function Um(i){dt("s-sonuc").hidden=!0,Ma=!0,Zt=!0,oc=i.birakmalar,Co=0,Io=1,dt("s-hiz").textContent="1\xD7",dt("saldiri").hidden=!1,document.body.classList.add("savasta"),fd({tohum:0,ad:`${i.ad} (tekrar)`,ev:i.ev,kupa:0,yapilar:i.yapilar,kaynak:i.kaynak}),Xt="savas",As=da,hc()}var ts,Hi=i=>document.getElementById(i);function Po(i,e){let t=Hi(i);t.dataset.h!==e&&(t.dataset.h=e,t.innerHTML=e)}var Om=(i,e)=>Math.max(0,Math.ceil((i-e)/1e3)),No="egit";function T_(i){ts=i,Hi("ordu-kapat").addEventListener("click",()=>{Hi("ordu").hidden=!0}),Hi("ordu").addEventListener("click",e=>{let t=e.target.closest("button");if(!t||t.disabled)return;let n=ts.D(),r=Date.now(),s=null,a="";if(t.dataset.s){No=t.dataset.s,dc();return}if(t.id==="kuyruk-bitir")s=i_(n,r,mr(Tm(n,r)));else if(t.id==="arge-bitir")s=n.arastirma?r_(n,r,mr(Math.max(1,Om(n.arastirma.bitis,r)))):null;else if(t.dataset.iptal)if(t_(n,t.dataset.iptal,r))a=`${Tt[t.dataset.iptal].ad} iptal edildi, kaynak iade`;else return;else if(t.dataset.egit)s=e_(n,t.dataset.egit,r);else if(t.dataset.arge)s=s_(n,t.dataset.arge,r),s||(a=`\u{1F52C} ${Tt[t.dataset.arge].ad} geli\u015Ftirmesi ba\u015Flad\u0131`);else return;s?ts.bildir(s):(ts.kaydet(),ts.arayuzGuncelle(),a&&ts.bildir(a)),dc()})}function Bm(i="egit"){No=i,Hi("ordu").hidden=!1,dc()}var w_=()=>!Hi("ordu").hidden;function dc(){let i=ts.D(),e=Date.now();for(let r of document.querySelectorAll("#ordu-sekme button"))r.classList.toggle("aktif",r.dataset.s===No);if(Hi("ordu-egit-bolum").hidden=No!=="egit",Hi("ordu-arge-bolum").hidden=No!=="arge",No==="arge"){Nw(i,e);return}let t=td(i),n=id(i);if(Po("ordu-durum",t?`Ordu: <b>${id(i,!1)}</b> haz\u0131r \xB7 kuyrukla <b>${n}/${t}</b>`:"<b>\xD6nce bir Ordu Kamp\u0131 kur</b> (\u0130n\u015Fa Et \u2192 Ordu) \u2014 askerler kampta bekler."),Po("ordu-hazir",Object.entries(i.ordu).filter(([,r])=>r>0).map(([r,s])=>`<span class="o-cip"><img src="ikon/asker_${r}.webp" alt="">\xD7${s}</span>`).join("")||"<small>Haz\u0131r asker yok</small>"),Po("ordu-kuyruk",i.kuyruk.length?i.kuyruk.map((r,s)=>`<button class="o-cip q" data-iptal="${r.id}"><img src="ikon/asker_${r.id}.webp" alt="">${s===0?'<em class="q-sure"></em>':""}<i>\u2715</i></button>`).join("")+' <button class="ana o-bitir" id="kuyruk-bitir">Hemen bitir <span class="ikon i-kristal"></span><b class="q-ucret"></b></button>':"<small>E\u011Fitim kuyru\u011Fu bo\u015F</small>"),i.kuyruk.length){let r=Hi("ordu-kuyruk").querySelector(".q-sure");r&&(r.textContent=Wn(Om(i.kuyruk[0].bitis,e)));let s=Hi("ordu-kuyruk").querySelector(".q-ucret");s&&(s.textContent=String(mr(Tm(i,e))))}Po("ordu-liste",hi.map(r=>{let s=rc(i,r),a=rd(i,r.id);return`<button class="o-kart ${s?"kilitli":""}" data-egit="${r.id}" data-id="${r.id}" ${s?"disabled":""}>
      <img src="ikon/asker_${r.id}.webp" alt=""><b>${r.ad}</b>
      <span class="o-alt">${s?"\u{1F512} "+s:`${ts.malYazi(a)} \xB7 ${Wn(r.egitimSure)}`}</span>
      <span class="o-yer">\u{1F464}${r.kapasite}</span></button>`}).join(""))}function Nw(i,e){let t=i.arastirma;if(Po("arge-durum",Am(i)?t?`\u{1F52C} <b>${Tt[t.id].ad}</b> \u2192 seviye ${t.hedef} \xB7 kalan <b class="a-sure"></b> <button class="ana o-bitir" id="arge-bitir">Hemen bitir <span class="ikon i-kristal"></span><b class="a-ucret"></b></button>`:"Ar-Ge bo\u015Fta \u2014 geli\u015Ftirmek i\xE7in bir asker se\xE7. Seviye askerin can\u0131n\u0131 ve hasar\u0131n\u0131 art\u0131r\u0131r.":"<b>Ar-Ge Merkezi yok</b> \u2014 Ev 3'te a\xE7\u0131l\u0131r (\u0130n\u015Fa Et \u2192 Ordu)."),t){let n=Om(t.bitis,e),r=Hi("arge-durum").querySelector(".a-sure");r&&(r.textContent=Wn(n));let s=Hi("arge-durum").querySelector(".a-ucret");s&&(s.textContent=String(mr(Math.max(1,n))))}Po("arge-liste",hi.map(n=>{let r=ic(i,n.id),s=wm(i,n.id),a=rc(i,n),o=Rm(i,n.id),l=zl(n,r),c=zl(n,r+1),u=a?"\u{1F512} "+a:r>=s?r>=15?"En y\xFCksek":"Ev'i y\xFCkselt":`${ts.malYazi(Ul(n,r+1))} \xB7 ${Wn(Eh(n,r+1))}<br><small>\u2764${l.can}\u2192${c.can} \u2694${l.hasar}\u2192${c.hasar}</small>`;return`<button class="o-kart ${o?"kilitli":""}" data-arge="${n.id}" data-id="${n.id}" ${o?"disabled":""}>
      <img src="ikon/asker_${n.id}.webp" alt=""><b>${n.ad}</b><span class="o-yer">Sv ${r}/${s||"-"}</span>
      <span class="o-alt">${u}</span></button>`}).join(""))}var nt=44,P_="ada_strateji_v1",Dw=5,zw=62;function N_(){let i=Date.now(),e={surum:4,ev:1,sonUid:8,kaynak:{...Ey},yapilar:[{uid:1,id:"ev",x:20,z:20,sv:1},{uid:2,id:"altin_madeni",x:14,z:21,sv:1,uretimSon:i},{uid:3,id:"ruzgar_turbini",x:27,z:21,sv:1,uretimSon:i},{uid:4,id:"palmiye",x:19,z:26,sv:1},{uid:5,id:"ordu_kampi",x:24,z:27,sv:1},{uid:6,id:"elektro_fabrika",x:14,z:27,sv:1},{uid:7,id:"gozcu_kulesi",x:20,z:14,sv:1},{uid:8,id:"altin_deposu",x:25,z:15,sv:1}],ordu:{muhafiz:8,sapanci:6},kuyruk:[],askerSv:{},kupa:0,savaslar:0,kristal:vh,engelSon:i};for(let t=0;t<28;t++)Jl(e,7919*(t+1)+i%1e5);return e}var D_=!1;function Uw(){try{let i=JSON.parse(localStorage.getItem(P_)||"null"),e=_m(i,Date.now());if(e)return e;i&&(D_=!0)}catch{}return N_()}var le=Uw();nc(le);var Gm=Sm(le,Date.now());ec(le,"savunmaZafer",Gm.filter(i=>i.yildiz===0).length);var Fm="",Hm=null;function Ow(){if(le.test||!Ex())return;let i=()=>{let e=le.yapilar.filter(t=>t.id!=="engel").map(t=>[t.id,t.x,t.z,Math.max(1,t.sv)]);return{yapilar:e,imza:JSON.stringify([le.ev,le.kupa,e])}};Hm||i().imza===Fm||(Hm=setTimeout(()=>{if(Hm=null,le.test)return;let e=i();ti("koy_yaz",{p_ev:le.ev,p_kupa:le.kupa,p_yapilar:e.yapilar}).then(()=>{Fm=e.imza}).catch(()=>{})},Fm?2e4:3e3))}var $t=()=>{le.sonGorulme=Date.now();try{localStorage.setItem(P_,JSON.stringify(le))}catch{}Ow()};$t();var ki=document.getElementById("oyun"),ns=new xo({canvas:ki,antialias:!0,powerPreference:"high-performance"});ns.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ns.shadowMap.enabled=!0;ns.shadowMap.type=na;ns.shadowMap.autoUpdate=!1;var pc=!0,A_=0,En=new $s;En.background=new be(2906668);En.fog=new Xs(2906668,150,300);var fi=new $r(-1,1,1,-1,.1,500);u_(fi);var kn=new L(0,0,0),Bw=new L(1,1.25,1).normalize(),pi=9;En.add(new Qs(16777215,6982234,1.35));var br=new Kr(16773846,1.6);br.castShadow=!0;br.shadow.mapSize.set(2048,2048);br.shadow.bias=-5e-4;br.shadow.normalBias=.03;En.add(br,br.target);var Cd=new ye(new Fn(700,700),new rt({color:4157237}));Cd.rotation.x=-Math.PI/2;Cd.position.y=-.03;Cd.receiveShadow=!0;En.add(Cd);var Id=new ye(new Fn(nt+3,nt+3),new rt({color:11045468}));Id.rotation.x=-Math.PI/2;Id.position.y=-.015;Id.receiveShadow=!0;En.add(Id);{let i=new Fn(nt,nt,nt,nt).toNonIndexed();i.rotateX(-Math.PI/2);let e=[],t=new be(7845967),n=new be(7319624),r=i.attributes.position;for(let a=0;a<r.count;a+=6){let o=Math.floor((r.getX(a)+r.getX(a+1)+r.getX(a+2))/3+nt/2),l=Math.floor((r.getZ(a)+r.getZ(a+1)+r.getZ(a+2))/3+nt/2),c=(o+l)%2?t:n;for(let u=0;u<6;u++)e.push(c.r,c.g,c.b)}i.setAttribute("color",new it(e,3));let s=new ye(i,new rt({vertexColors:!0}));s.position.y=.001,s.receiveShadow=!0,En.add(s)}var Cs=new vl(nt,nt,16777215,16777215);Cs.material.transparent=!0;Cs.material.opacity=.25;Cs.position.y=.01;Cs.visible=!1;En.add(Cs);{let i=7,e=()=>(i=i*16807%2147483647)/2147483647,t=[[],[],[]],n=[[],[],[]],r=new Ke,s=new fn,a=new Jn,o=new L,l=new L,c=nt/2+2.2,u=c+26,h=150,d=(_,E,M,S)=>{let A=e()<.55?0:e()<.6?1:2;a.set(0,e()*6.28,0),s.setFromEuler(a),l.setScalar(S*(.75+e()*.5)),l.y*=.85+e()*.4,_[A].push(r.compose(o.set(E,0,M),s,l).clone())};for(let[_,E,M,S,A]of[[1.55,c,u,t,1],[2.8,u,h,n,1.6]])for(let y=-M;y<=M;y+=_)for(let v=-M;v<=M;v+=_){let C=y+(e()-.5)*_*.8,R=v+(e()-.5)*_*.8,D=Math.max(Math.abs(C),Math.abs(R));D<E||D>=M||d(S,C,R,A)}let f=new bt(.09,.13,.7,5).translate(0,.35,0),p=new cn(.62,1.7,7).translate(0,1.35,0),x=new ar(.68,0).translate(0,1.2,0),m=[[p,3111482],[x,5216831],[p,2384698]],g=Pt(7031342);for(let[_,E]of[[t,!0],[n,!1]])m.forEach(([M,S],A)=>{let y=_[A].length;if(!y)return;let v=new jn(M,Pt(S),y),C=new jn(f,g,y);_[A].forEach((R,D)=>{v.setMatrixAt(D,R),C.setMatrixAt(D,R)}),v.castShadow=E,C.castShadow=!1,v.receiveShadow=E,En.add(v,C)});for(let _=0;_<50;_++){let E=Math.floor(e()*4),M=(e()-.5)*(nt+2),S=nt/2+.6+e()*1.2,A=E<2?M:E===2?S:-S,y=E===0?S:E===1?-S:M,v=e()<.5?lx(.2+e()*.3):cx(.25+e()*.3);v.position.set(A,.08,y),v.rotation.y=e()*6,En.add(v)}}var ks=new Le;En.add(ks);Yx(En);globalThis.__odak=(i,e,t)=>{kn.set(i-nt/2,0,e-nt/2),pi=t,Gi()};var on=new Map,Jt=i=>$e[i],z_=(i,e=new L)=>{let t=Jt(i.id).boyut;return e.set(i.x+t/2-nt/2,0,i.z+t/2-nt/2)};function Ta(i){pc=!0;let e=on.get(i.uid);e&&ks.remove(e.grup);let t=Jt(i.id),n=new Le,r=[],s=[];if(i.sv>0){let o=mc??le.ev;i.id==="ev"&&!ix(o)&&Vl(o).then(c=>{c&&on.get(i.uid)?.yapi===i&&Ta(i)});let l=i.id==="duvar"?Wl(i.sv,R_(i.x+1,i.z,i.uid),R_(i.x,i.z+1,i.uid)):So(i.id,i.id==="ev"?o:i.sv,t.boyut,t.tur);n.add(l.grup),r=l.anim}if(i.sv>0&&t.tur==="kaynak"){let o=t.kaynak==="altin"?16765773:t.kaynak==="elektrik"?3790335:5592415,l=t.kaynak==="elektrik"?new vi(.12):new bt(.13,.13,.04,10),c=new en().setFromObject(n).max.y;for(let u=0;u<3;u++){let h=new ye(l,Pt(o,{isik:.6}));n.add(h);let d=u/3,f=(u-1)*.35;r.push(p=>{let x=(p*.45+d)%1;h.position.set(f,c*.6+x*1.4,.2),h.rotation.y=p*4+u,h.scale.setScalar(x<.15?x/.15:1-Math.max(0,x-.7)/.3)})}}if(i.insa&&t.boyut>1){let o=tm(t.boyut,i.sv===0);n.add(o.grup),s.push(...o.anim)}else if(i.insa){let o=tm(1.2,!0);o.grup.scale.setScalar(.8),n.add(o.grup)}n.userData.uid=i.uid,z_(i,n.position),ks.add(n);let a=new en().setFromObject(n).max.y;on.set(i.uid,{yapi:i,grup:n,anim:r,iskeleAnim:s,ust:a})}function R_(i,e,t){return le.yapilar.some(n=>n.id==="duvar"&&n.uid!==t&&n.sv>0&&n.x===i&&n.z===e)}function yd(i,e){for(let t of le.yapilar)t.id==="duvar"&&(t.x===i-1&&t.z===e||t.x===i&&t.z===e-1||t.x===i&&t.z===e)&&Ta(t)}var mc=null;function Sr(){pc=!0,ks.clear(),on.clear();for(let i of le.yapilar)Ta(i)}function Sd(i,e,t,n=-1){let r=Jt(i).boyut;if(e<0||t<0||e+r>nt||t+r>nt)return!1;for(let s of le.yapilar){if(s.uid===n)continue;let a=Jt(s.id).boyut;if(e<s.x+a&&s.x<e+r&&t<s.z+a&&s.z<t+r)return!1}return!0}function Fw(i,e,t,n=-1){for(let r of le.yapilar){if(r.uid===n)continue;let s=Jt(r.id).boyut;if(i<r.x+s&&r.x<i+t&&e<r.z+s&&r.z<e+t)return!1}return!0}var U_=i=>le.yapilar.filter(e=>e.id===i).length,O_=i=>Jt(i).sayi[le.ev-1]??0,Ym=new St({color:16777215,transparent:!0,opacity:.55,depthWrite:!1}),Mr=new ye(new Fn(1,1),Ym);Mr.rotation.x=-Math.PI/2;Mr.position.y=.02;Mr.visible=!1;En.add(Mr);function B_(i,e,t,n){let r=Jt(i).boyut;Mr.scale.set(r,r,1),Mr.position.set(e+r/2-nt/2,.02,t+r/2-nt/2),Ym.color.setHex(n),Mr.visible=!0}function Gi(){pc=!0;let i=ki.clientWidth||1,e=ki.clientHeight||1,t=pi/Math.min(i,e),n=i*t/2,r=e*t/2;fi.left=-n,fi.right=n,fi.top=r,fi.bottom=-r,fi.updateProjectionMatrix();let s=nt/2+2;kn.x=Math.max(-s,Math.min(s,kn.x)),kn.z=Math.max(-s,Math.min(s,kn.z)),fi.position.copy(kn).addScaledVector(Bw,120),fi.lookAt(kn),br.position.copy(kn).add(new L(-18,40,12)),br.target.position.copy(kn);let a=Math.min(45,pi*.9+6);Object.assign(br.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:1,far:200}),br.shadow.camera.updateProjectionMatrix()}function qm(){let i=gi(),e=si();ns.setSize(i,e,!1),ki.style.width=i+"px",ki.style.height=e+"px",Gi()}window.addEventListener("resize",()=>{Mc(),qm()});window.addEventListener("orientationchange",()=>setTimeout(()=>{Mc(),qm()},250));var Hw=new Zn(new L(0,1,0),0),Td=new ta,wd=new Oe;function Er(i,e){let t=Uo(ki);wd.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Td.setFromCamera(wd,fi);let n=new L;return Td.ray.intersectPlane(Hw,n),n}function Gw(i,e){let t=Uo(ki);wd.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Td.setFromCamera(wd,fi);let r=Td.intersectObjects(ks.children,!0)[0]?.object??null;for(;r&&r.userData.uid===void 0;)r=r.parent;return r?r.userData.uid:null}function F_(i,e,t){let n=Er(e,t);pi=Math.max(Dw,Math.min(zw,i)),Gi();let r=Er(e,t);kn.add(n.sub(r)),Gi()}var ot=null,Nt=null,Sa=new Le;Sa.visible=!1;En.add(Sa);function Ld(i,e,t,n){Sa.clear();let r=i?Jt(i):null;if(!r||r.tur!=="savunma"){Sa.visible=!1;return}let s=Jr(i,Math.max(1,e)),a=t+r.boyut/2-nt/2,o=n+r.boyut/2-nt/2,l=new ye(new Ys(s.menzil,64),new St({color:16777215,transparent:!0,opacity:.13,depthWrite:!1})),c=new ye(new bi(s.menzil-.09,s.menzil,96),new St({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}));for(let u of[l,c])u.rotation.x=-Math.PI/2,u.position.set(a,.04,o),u.renderOrder=5,Sa.add(u);if(s.minMenzil>0){let u=new ye(new bi(s.minMenzil-.07,s.minMenzil,64),new St({color:16734794,transparent:!0,opacity:.85,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(a,.045,o),Sa.add(u)}Sa.visible=!0}function xc(i,e){if(!ot)return;let t=Jt(ot.id).boyut;ot.x=Math.max(0,Math.min(nt-t,i)),ot.z=Math.max(0,Math.min(nt-t,e)),ot.grup.position.set(ot.x+t/2-nt/2,.15,ot.z+t/2-nt/2);let n=Sd(ot.id,ot.x,ot.z,ot.uid??-1);B_(ot.id,ot.x,ot.z,n?4063086:16730955),Ld(ot.id,ot.uid!==null?on.get(ot.uid)?.yapi.sv??1:1,ot.x,ot.z),Y_.disabled=!n}function Zm(i){$n(),is();let e=Jt(i),t=So(i,1,e.boyut,e.tur);En.add(t.grup),ot={id:i,x:0,z:0,uid:null,grup:t.grup,anim:t.anim};let n=Er(gi()/2,si()/2),r=Math.round(n.x+nt/2-e.boyut/2),s=Math.round(n.z+nt/2-e.boyut/2),a=e.tur==="duvar"||e.tur==="dekor"?0:1,o=!1;for(let l of a?[1,0]:[0]){e:for(let c=0;c<nt;c++)for(let u=-c;u<=c;u++)for(let h=-c;h<=c;h++)if(Math.max(Math.abs(u),Math.abs(h))===c&&Sd(i,r+u,s+h)&&(l===0||Fw(r+u-1,s+h-1,e.boyut+2))){r+=u,s+=h,o=!0;break e}if(o)break}xc(r,s),Cs.visible=!0,jm.hidden=!1,de("alt").hidden=!0,K_.textContent=e.ad}function H_(i){let e=on.get(i);e&&(ot={id:e.yapi.id,x:e.yapi.x,z:e.yapi.z,uid:i,grup:e.grup,anim:e.anim,eskiX:e.yapi.x,eskiZ:e.yapi.z},Cs.visible=!0,jm.hidden=!1,de("alt").hidden=!0,K_.textContent=Jt(e.yapi.id).ad+" \u2014 ta\u015F\u0131",xc(e.yapi.x,e.yapi.z))}function G_(i){if(!ot)return;let e=ot;if(ot=null,Cs.visible=!1,jm.hidden=!0,Mr.visible=!1,de("alt").hidden=!1,Ld(null,0,0,0),e.uid===null){if(En.remove(e.grup),i&&Sd(e.id,e.x,e.z)){let t=Dx(le,e.id,e.x,e.z,Date.now());if(!t.yapi){Kt(t.hata),nn();return}let n=t.yapi;$t(),Ta(n),n.id==="duvar"&&yd(n.x,n.z),n.insa?px():zt("tik"),Kt(n.insa?`${Jt(e.id).ad} in\u015Faat\u0131 ba\u015Flad\u0131 \xB7 ${Wn(n.insa.sure)}`:`${Jt(e.id).ad} yerle\u015Ftirildi`),Jt(e.id).tur==="duvar"&&U_(e.id)<O_(e.id)&&(Zm(e.id),xc(e.x+1,e.z))}}else{let t=on.get(e.uid);if(i&&Sd(e.id,e.x,e.z,e.uid)){let n=t.yapi.x,r=t.yapi.z;t.yapi.x=e.x,t.yapi.z=e.z,$t(),e.id==="duvar"&&(yd(n,r),yd(e.x,e.z))}z_(t.yapi,t.grup.position),wa(e.uid)}nn()}var Nn=new Map,xd=null,_d=null,gc=!1,vd={x:0,y:0},Ad=()=>{xd&&clearTimeout(xd),_d&&clearInterval(_d),xd=_d=null},yc={x:0,y:0,t:0},Do=!1,bd=!1,Vm=0,V_=pi;ki.addEventListener("pointerdown",i=>{if(ki.setPointerCapture(i.pointerId),Nn.set(i.pointerId,{x:gn(i).x,y:gn(i).y}),Nn.size===1){if(yc={x:gn(i).x,y:gn(i).y,t:performance.now()},Do=!1,bd=!1,gc=!1,vd={x:gn(i).x,y:gn(i).y},Ad(),Ea()&&(xd=setTimeout(()=>{gc=!0,_d=setInterval(()=>{if(Do||Nn.size!==1){Ad();return}let e=Er(vd.x,vd.y);zm(e.x+nt/2+(Math.random()-.5)*.6,e.z+nt/2+(Math.random()-.5)*.6)},140)},320)),ot){let e=Er(gn(i).x,gn(i).y),t=Jt(ot.id).boyut,n=e.x+nt/2,r=e.z+nt/2;bd=n>=ot.x-.5&&n<=ot.x+t+.5&&r>=ot.z-.5&&r<=ot.z+t+.5}}else if(Nn.size===2){let[e,t]=[...Nn.values()];Vm=Math.hypot(e.x-t.x,e.y-t.y),V_=pi,bd=!1}});ki.addEventListener("pointermove",i=>{let e=Nn.get(i.pointerId);if(!e)return;let t={x:gn(i).x,y:gn(i).y};if(Nn.size===1){if(Math.hypot(t.x-yc.x,t.y-yc.y)>8&&(Do=!0,gc||Ad()),vd=t,gc){Nn.set(i.pointerId,t);return}if(Do)if(bd&&ot){let n=Er(t.x,t.y),r=Jt(ot.id).boyut;xc(Math.round(n.x+nt/2-r/2),Math.round(n.z+nt/2-r/2))}else{let n=Er(e.x,e.y),r=Er(t.x,t.y);kn.add(n.sub(r)),Gi()}}else if(Nn.size===2){Nn.set(i.pointerId,t);let[n,r]=[...Nn.values()],s=Math.hypot(n.x-r.x,n.y-r.y);Vm>0&&F_(V_*(Vm/s),(n.x+r.x)/2,(n.y+r.y)/2);return}Nn.set(i.pointerId,t)});function W_(i){let e=Nn.has(i.pointerId);if(Nn.delete(i.pointerId),Ad(),!!e){if(Nn.size===1){let t=[...Nn.values()][0];yc={x:t.x,y:t.y,t:performance.now()},Do=!0;return}Nn.size===0&&!Do&&performance.now()-yc.t<500&&Vw(gn(i).x,gn(i).y)}}ki.addEventListener("pointerup",W_);ki.addEventListener("pointercancel",W_);ki.addEventListener("wheel",i=>{i.preventDefault(),F_(pi*Math.exp(i.deltaY*.0015),gn(i).x,gn(i).y)},{passive:!1});for(let i of["gesturestart","gesturechange","gestureend"])document.addEventListener(i,e=>e.preventDefault(),{passive:!1});document.addEventListener("dblclick",i=>i.preventDefault());function Vw(i,e){if(Ea()){if(!gc){let n=Er(i,e);zm(n.x+nt/2,n.z+nt/2)}return}if(ot){let n=Er(i,e),r=Jt(ot.id).boyut;xc(Math.round(n.x+nt/2-r/2),Math.round(n.z+nt/2-r/2));return}let t=Gw(i,e);if(t===null){$n();return}if(Nt===t){H_(t);return}wa(t)}var de=i=>document.getElementById(i),Md={altin:de("k-altin"),elektrik:de("k-elektrik"),petrol:de("k-petrol")},Ww=de("ev-sv"),X_=de("isci"),Xw={altin:de("c-altin"),elektrik:de("c-elektrik"),petrol:de("c-petrol")},Jm=de("secim"),$w=de("secim-ad"),Kw=de("secim-bilgi"),Wm=de("insa"),$_=de("insa-liste"),jm=de("yerlestir"),K_=de("yerlestir-ad"),Y_=de("onay"),Xn=i=>i.toLocaleString("tr-TR"),Rd=i=>["altin","elektrik","petrol"].filter(e=>i[e]>0).map(e=>`<span class="m-${e}">${Xn(i[e])}</span>`).join(" ")||"\xDCcretsiz";function Kt(i){let e=document.createElement("div");e.className="bildirim",e.textContent=i,de("bildirimler").appendChild(e),setTimeout(()=>e.remove(),2600)}function nn(){for(let n of["altin","elektrik","petrol"])Md[n].textContent=Xn(le.kaynak[n]);let i=(le.kalkan??0)-Date.now();de("kalkan-rozet").hidden=i<=0,i>0&&(de("kalkan").textContent=Wn(Math.ceil(i/1e3)).split(" ").slice(0,2).join(" "));let e=Bx(le)+(jh(le,Date.now()).alinabilir?1:0);de("basarim-sayi").hidden=!e,de("basarim-sayi").textContent=String(e);let t=(le.savunmalar??[]).filter(n=>!n.izlendi).length;de("kayit-sayi").hidden=!t,de("kayit-sayi").textContent=String(t),Ww.textContent=String(le.ev),de("kupa").textContent=String(le.kupa),de("kristal").textContent=Xn(le.kristal??0),X_.textContent=`${jl(le)-Yh(le)}/${jl(le)}`;for(let n of["altin","elektrik","petrol"]){let r=_a(le,n);Xw[n].style.width=`${Math.min(100,le.kaynak[n]/r*100)}%`,Md[n].parentElement.title=`${Xn(le.kaynak[n])} / ${Xn(r)}`,Md[n].parentElement.classList.toggle("dolu",le.kaynak[n]>=r)}}function wa(i){Nt=i;let e=on.get(i),t=e.yapi,n=Jt(t.id),r=Date.now();if(B_(t.id,t.x,t.z,16777215),Ld(t.id,t.sv,t.x,t.z),Oh(t.id),sd(`${n.ad} \xB7 Seviye ${t.sv}`,e.grup.position,e.ust),n.tur==="savunma"){let l=Jr(t.id,Math.max(1,t.sv));md=`Menzil: <b>${l.menzil}</b> kare${l.minMenzil?` (en az ${l.minMenzil})`:""} \xB7 Hasar: <b>${Math.round(l.hasar/l.vurusSn)}/sn</b> \xB7 Hedef: ${l.hedef==="yer"?"kara":l.hedef==="hava"?"hava":"kara + hava"}`}else md="";$w.textContent=`${n.ad} \xB7 Seviye ${t.sv}`;let s=[n.aciklama+(n.id==="ev"?` <b>${gr[le.ev-1].asama}</b>`:"")];md&&s.push(md);let a=Ro(t,r);if(a&&s.push(`\xDCretim: <b>${Xn(a.saatlik)}/saat</b> ${pr[a.kaynak]} \xB7 Birikmi\u015F: ${Xn(a.miktar)} / ${Xn(a.tampon)}${t.insa?" (y\xFCkseltmede \xFCretim durur)":""}`),n.tur==="depo"&&t.sv>0&&s.push(`Kapasite: <b>${Xn(Dl(n,t.sv))}</b>${t.insa?" (y\xFCkseltme bitene kadar devre d\u0131\u015F\u0131)":""}`),t.insa?s.push(`\u{1F528} Seviye ${t.insa.hedef} in\u015Fa ediliyor \u2014 kalan <b id="secim-kalan">${Wn(Math.ceil((t.insa.bitis-r)/1e3))}</b>`):t.sv<n.maxSeviye&&n.tur!=="dekor"?s.push(`<small>Seviye ${t.sv+1}: ${Rd(ha(n,t.sv+1))} \xB7 ${Wn(bh(n,t.sv+1))}</small>`):n.tur!=="dekor"&&s.push("<small>En y\xFCksek seviyede</small>"),Zl(t.id)){s.length=0;let l=Xh[t.id];s.push(t.temiz?`\u{1FA93} Temizleniyor \u2014 kalan <b id="secim-kalan">${Wn(Math.ceil((t.temiz.bitis-r)/1e3))}</b>`:`Temizlemek i\xE7in: ${Rd(l.maliyet)} \xB7 ${Wn(l.sure)} \xB7 1 i\u015F\xE7i<br><small>Temizlenen engelden <b>Kristal</b> \xE7\u0131kabilir.</small>`)}let o=t.insa?Math.ceil((t.insa.bitis-r)/1e3):0;de("hizlandir").hidden=!t.insa,t.insa&&(de("hizlandir").innerHTML=`Bitir <span class="ikon i-kristal"></span>${mr(o)}`),de("temizle").hidden=!Zl(t.id)||!!t.temiz,Kw.innerHTML=s.join("<br>"),de("kaldir").hidden=!(n.tur==="dekor"||n.tur==="duvar")||!!n.magaza,de("yukselt").hidden=!!t.insa||n.tur==="dekor"||t.sv>=n.maxSeviye,de("tasi").hidden=Zl(t.id),de("topla").hidden=!(a&&a.miktar>=1),de("egit").hidden=!((t.id==="elektro_fabrika"||t.id==="ordu_kampi"||t.id==="agir_sanayi"||t.id==="yaratik_agili"||t.id==="arge_merkezi")&&t.sv>0),de("egit").textContent=t.id==="arge_merkezi"?"\u{1F52C} Geli\u015Ftir":"\u{1FA96} Asker E\u011Fit",de("bld-ac").hidden=!(t.id==="belediye_merkezi"&&t.sv>0),Jm.hidden=!1}var md="";function $n(){sc(),Nt=null,ot||(Mr.visible=!1,Ld(null,0,0,0)),Jm.hidden=!0}function is(){Wm.hidden=!0}var k_=[["Kaynak",["kaynak","depo"]],["Ordu",["asker"]],["Savunma",["savunma","tuzak","duvar"]],["Di\u011Fer",["sosyal","kesif","dekor"]]],Xm=0;function q_(){de("insa-sekmeler").innerHTML=k_.map(([e],t)=>`<button class="${t===Xm?"aktif":""}" data-k="${t}">${e}</button>`).join("");let i=k_[Xm][1];$_.innerHTML=ji.filter(e=>i.includes(e.tur)&&!e.magaza).map(e=>{let t=O_(e.id),n=U_(e.id),r=t===0,s=!r&&n>=t;return`<button class="kart ${r||s?"kapali":""}" data-id="${e.id}" ${r||s?"disabled":""}>
      <b>${e.ad}</b><span class="adet">${r?`Ev ${e.acilis}'te a\xE7\u0131l\u0131r`:`${n}/${t}`}</span>
      <span class="fiyat">${r?"":Rd(ha(e,1))}</span></button>`}).join("")}de("insa-sekmeler").addEventListener("click",i=>{let e=i.target.dataset.k;e&&(Xm=+e,q_())});$_.addEventListener("click",i=>{let e=i.target.closest("button.kart");e?.dataset.id&&(is(),Zm(e.dataset.id))});de("insa-ac").addEventListener("click",()=>{ot||($n(),q_(),Wm.hidden=!Wm.hidden)});de("insa-kapat").addEventListener("click",is);Y_.addEventListener("click",()=>G_(!0));de("iptal").addEventListener("click",()=>G_(!1));de("tasi").addEventListener("click",()=>{if(Nt!==null){let i=Nt;Jm.hidden=!0,H_(i)}});de("yukselt").addEventListener("click",()=>{if(Nt===null)return;let i=on.get(Nt),e=xm(le,i.yapi,Date.now());if(e){Kt(e);return}$t(),Ta(i.yapi),i.yapi.id==="ev"&&Sr(),Kt(i.yapi.insa?`${Jt(i.yapi.id).ad} seviye ${i.yapi.insa.hedef} in\u015Faat\u0131 ba\u015Flad\u0131 \xB7 ${Wn(i.yapi.insa.sure)}`:"Y\xFCkseltildi"),wa(Nt),nn()});de("topla").addEventListener("click",()=>{Nt!==null&&ev(Nt)});de("temizle").addEventListener("click",()=>{if(Nt===null)return;let i=on.get(Nt),e=Ux(le,i.yapi,Date.now());if(e){Kt(e);return}$t(),Kt(`\u{1FA93} ${Jt(i.yapi.id).ad} temizleniyor`),wa(Nt),nn()});de("hizlandir").addEventListener("click",()=>{if(Nt===null)return;let i=on.get(Nt),e=zx(le,i.yapi,Date.now());if(e){Kt(e);return}$t(),Sr(),Kt(`\u2705 ${Jt(i.yapi.id).ad} seviye ${i.yapi.sv} tamamland\u0131`),nn(),on.has(Nt)&&wa(Nt)});de("kaldir").addEventListener("click",()=>{if(Nt===null)return;let i=on.get(Nt);le.yapilar=le.yapilar.filter(e=>e.uid!==Nt),ks.remove(i.grup),on.delete(Nt),$t(),$n(),nn()});de("bld-ac").addEventListener("click",()=>{$n(),pm("bld")});Tx({kupa:()=>le.kupa??0,ev:()=>le.ev,bildir:Kt,altinHarca:i=>i<0?(le.kaynak.altin+=-i,$t(),nn(),!0):le.kaynak.altin<i?!1:(le.kaynak.altin-=i,$t(),nn(),!0)});{let i=ya(),e=de("ses-efekt"),t=de("ses-muzik");e.checked=i.efekt,t.checked=i.muzik,e.addEventListener("change",()=>lm(e.checked)),t.addEventListener("change",()=>{wo(t.checked),_r()}),de("muzik-dg").addEventListener("click",()=>{wo(!ya().muzik),_r(),zt("tik")}),de("ses-dg").addEventListener("click",()=>{let n=!ya().efekt;Bh(n),_r(),zt("tik"),Kt(n?"\u{1F50A} B\xFCt\xFCn sesler a\xE7\u0131k":"\u{1F508} B\xFCt\xFCn sesler kapal\u0131")}),e.addEventListener("change",()=>_r()),_r()}ga("koy");T_({D:()=>le,kaydet:()=>$t(),bildir:Kt,arayuzGuncelle:()=>nn(),malYazi:Rd});g_({kamera:fi,sahne:En,evGrup:ks,D:()=>le,kaydet:()=>$t(),bildir:Kt,arayuzGuncelle:()=>nn(),sayiF:Xn,odakla:(i,e,t)=>{kn.set(i-nt/2,0,e-nt/2),pi=t,Gi()},evDon:()=>{kn.set(0,0,0),pi=9,Gi(),nn()}});de("saldir-ac").addEventListener("click",()=>{$n(),is(),de("ordu").hidden=!0,x_()});de("ordu-ac").addEventListener("click",()=>{$n(),is(),Bm()});de("egit").addEventListener("click",()=>{let i=Nt!==null?on.get(Nt)?.yapi:null;$n(),Bm(i?.id==="arge_merkezi"?"arge":"egit")});de("kesfet").addEventListener("click",()=>{$n(),is(),kx(Kt,i=>S_(i))});de("merkez").addEventListener("click",()=>{kn.set(0,0,0),pi=9,Gi()});var Qm=()=>{mc!==null&&(mc=null,Sr())};de("ayar-ac").addEventListener("click",()=>{de("ayar").hidden=!de("ayar").hidden,j_(),de("yedek-don").hidden=!localStorage.getItem(kd),de("ev-bak").value=String(le.ev),de("ev-bak-deger").textContent=String(le.ev),de("ayar").hidden&&Qm()});de("ev-bak").addEventListener("input",i=>{mc=+i.target.value,de("ev-bak-deger").textContent=String(mc);let e=le.yapilar.find(t=>t.id==="ev");e&&(Ta(e),kn.set(0,0,0),pi=11,Gi())});function Yw(){let i=$h(le),e=Kh(le);de("magaza-liste").innerHTML=`<div class="kart urun"><b>\u{1F477} \u0130\u015F\xE7i Kul\xFCbesi</b>
    <span class="adet">+1 i\u015F\xE7i \xB7 ${2+i}/6 i\u015F\xE7i</span>
    <span class="fiyat">${e!==null?`<span class="ikon i-kristal"></span>${Xn(e)}`:"Tamam\u0131 al\u0131nd\u0131"}</span>
    <button class="ana" id="isci-al" ${e?"":"disabled"}>${e?"Sat\u0131n al ve yerle\u015Ftir":"En fazla i\u015F\xE7i"}</button></div>
    <div class="ipucu">\u0130\u015F\xE7i say\u0131s\u0131 Ev seviyesiyle artmaz; her yeni i\u015F\xE7i i\xE7in kul\xFCbe al\u0131n\u0131r. Kul\xFCbeler <b>Kristal</b>'le al\u0131n\u0131r. Kristal; a\u011Fa\xE7/kaya temizleyerek ve ba\u015Far\u0131mlarla kazan\u0131l\u0131r (ger\xE7ek para yok).</div>`;let t=document.getElementById("isci-al");t&&(t.onclick=()=>{let n=Kh(le);if(n!==null){if((le.kristal??0)<n){Kt(`Yeterli Kristal yok (${Xn(n)} gerekli)`);return}de("magaza").hidden=!0,Zm("isci_kulubesi")}})}var Z_=()=>{$n(),is(),Yw(),de("magaza").hidden=!1};de("magaza-ac").addEventListener("click",Z_);X_.parentElement.addEventListener("click",Z_);de("magaza-kapat").addEventListener("click",()=>{de("magaza").hidden=!0});de("sifirla").addEventListener("click",()=>{le=N_(),nc(le),Sm(le,Date.now()),$t(),Sr(),$n(),nn(),de("ayar").hidden=!0,kn.set(0,0,0),pi=9,Gi(),Kt("Bah\xE7e s\u0131f\u0131rland\u0131")});function J_(){if(le.test){for(let i of["altin","elektrik","petrol"])le.kaynak[i]=Ss;le.kristal=Ss}}function j_(){de("test-modu").textContent=le.test?"Test modunu kapat":"Test modunu a\xE7"}de("test-modu").addEventListener("click",()=>{if(le.test=!le.test,le.test)J_();else{for(let i of["altin","elektrik","petrol"])le.kaynak[i]=Math.min(le.kaynak[i],_a(le,i));le.kristal=Math.min(le.kristal??0,5e3)}$t(),nn(),j_(),Kt(le.test?"\u{1F9EA} Test modu a\xE7\u0131k: s\u0131n\u0131rs\u0131z kaynak ve kristal":"Test modu kapand\u0131")});var kd="ada_strateji_yedek";de("tam-hesap").addEventListener("click",()=>{if(!le.tam)try{localStorage.setItem(kd,JSON.stringify(le))}catch{}le=Wx(Date.now()),le.tam=!0,nc(le),$t(),de("ayar").hidden=!0,Qm(),$n(),Kt("\u{1F451} Tam hesap y\xFCkleniyor \u2014 Ev 20, her \u015Fey a\xE7\u0131k\u2026"),Vl(20).catch(()=>0).finally(()=>{Sr(),nn(),kn.set(0,0,0),pi=22,Gi()})});de("yedek-don").addEventListener("click",()=>{let i=localStorage.getItem(kd);if(!i)return;let e=_m(JSON.parse(i),Date.now());e&&(le=e,nc(le),$t(),localStorage.removeItem(kd),de("ayar").hidden=!0,$n(),Vl(le.ev).catch(()=>0).finally(()=>{Sr(),nn(),kn.set(0,0,0),pi=9,Gi()}),Kt("\u21A9 \xD6nceki bah\xE7ene d\xF6n\xFCld\xFC"))});de("ayar-kapat").addEventListener("click",()=>{de("ayar").hidden=!0,Qm()});var Q_=i=>"\u2605".repeat(i)+"\u2606".repeat(3-i),qw=i=>{let e=Math.floor((Date.now()-i)/6e4);return e<60?`${Math.max(1,e)} dk \xF6nce`:e<1440?`${Math.floor(e/60)} sa \xF6nce`:`${Math.floor(e/1440)} g\xFCn \xF6nce`},e0=i=>["altin","elektrik","petrol"].filter(e=>i[e]>0).map(e=>`<span class="m-${e}">${Xn(i[e])}</span>`).join(" ")||"0",Ed="savunma";function t0(){for(let t of document.querySelectorAll("#kayit-sekme button"))t.classList.toggle("aktif",t.dataset.s===Ed),t.onclick=()=>{Ed=t.dataset.s,t0()};let i=Ed==="savunma",e=i?le.savunmalar??[]:pd();de("kayit-liste").innerHTML=e.length?e.map((t,n)=>`<div class="k-satir ${i?t.yildiz?"kayip":"kazanc":t.yildiz?"kazanc":"kayip"}">
      <div><b>${t.ad}</b> \xB7 Ev ${t.ev} <small>${qw(t.zaman)}</small><br>
      <span class="k-yildiz">${Q_(t.yildiz)}</span> %${t.yuzde} \xB7 ${i?"Kaybedilen":"Kazan\u0131lan"}: ${e0(t.yagma)} \xB7 \u{1F3C6} ${(i?t.kupaFark:t.kupa)>=0?"+":""}${i?t.kupaFark:t.kupa}
      ${i?`<br><small>Ordusu: ${Object.entries(t.ordu).map(([r,s])=>`${Tt[r].ad} \xD7${s}`).join(", ")}</small>`:""}</div>
      <button class="ana" data-i="${n}">\u25B6 \u0130zle</button></div>`).join(""):`<div class="ipucu">${i?"Hen\xFCz k\xF6y\xFCne sald\u0131r\u0131 olmad\u0131. Sen yokken sald\u0131rganlar gelebilir \u2014 kalkan\u0131n varken gelemezler.":"Hen\xFCz sald\u0131r\u0131 yapmad\u0131n. \u2694\uFE0F Sald\u0131r ile ba\u015Fla."}</div>`;for(let t of document.querySelectorAll("#kayit-liste button[data-i]"))t.onclick=()=>{let n=e[+t.dataset.i];i&&(n.izlendi=!0,$t(),nn()),de("kayitlar").hidden=!0,Um(n)}}de("kayit-ac").addEventListener("click",()=>{$n(),is(),t0(),de("kayitlar").hidden=!1});de("kayit-kapat").addEventListener("click",()=>{de("kayitlar").hidden=!0});function $m(){let i=jh(le,Date.now()),e=bm(le,i.gun);de("gunluk").innerHTML=`<div class="g-gunler">${[1,2,3,4,5,6,7].map(n=>`<i class="${n<i.gun||!i.alinabilir&&n===i.gun?"alindi":n===i.gun?"bugun":""}">${n}</i>`).join("")}</div>
    <div>\u{1F381} <b>G\xFCnl\xFCk \xF6d\xFCl \xB7 G\xFCn ${i.gun}</b><br>${e0(e)} \xB7 <span class="ikon i-kristal"></span>${e.kristal}</div>
    <button class="ana" id="gunluk-al" ${i.alinabilir?"":"disabled"}>${i.alinabilir?"Al":"Yar\u0131n gel"}</button>`;let t=document.getElementById("gunluk-al");t&&(t.onclick=()=>{let n=Hx(le,Date.now(),r=>_a(le,r));n&&($t(),Kt(`\u{1F381} G\xFCnl\xFCk \xF6d\xFCl al\u0131nd\u0131 \xB7 +${n.kristal} Kristal`),nn(),$m())}),de("basarim-liste").innerHTML=qh.map(n=>{let r=Zh(le,n.id),s=r>=3,a=n.hedef[Math.min(2,r)],o=n.deger(le),l=Jh(le,n);return`<div class="b-satir ${l?"hazir":""}"><div class="b-yildiz">${"\u2605".repeat(r)}${"\u2606".repeat(3-r)}</div>
      <div class="b-orta"><b>${n.ad}</b><br><small>${s?"Tamamland\u0131!":n.aciklama(a)}</small>
      <div class="b-bar"><i style="width:${s?100:Math.min(100,o/a*100)}%"></i></div><small>${s?"":`${Xn(Math.min(o,a))} / ${Xn(a)}`}</small></div>
      ${s?"":`<button class="ana" data-b="${n.id}" ${l?"":"disabled"}><span class="ikon i-kristal"></span>${n.odul[r]}</button>`}</div>`}).join("");for(let n of document.querySelectorAll("#basarim-liste button[data-b]"))n.onclick=()=>{let r=Fx(le,n.dataset.b);r&&($t(),Kt(`\u{1F3C5} Ba\u015Far\u0131m \xF6d\xFCl\xFC \xB7 +${r} Kristal`),nn(),$m())}}de("basarim-ac").addEventListener("click",()=>{$n(),is(),$m(),de("basarimlar").hidden=!1});de("basarim-kapat").addEventListener("click",()=>{de("basarimlar").hidden=!0});function Zw(i){let e={altin:0,elektrik:0,petrol:0},t=0;for(let n of i){for(let r of["altin","elektrik","petrol"])e[r]+=n.yagma[r];t+=n.kupaFark}de("yokken-bilgi").innerHTML=`Sen yokken k\xF6y\xFCne <b>${i.length}</b> sald\u0131r\u0131 oldu.<br>`+i.map(n=>`<div class="k-mini"><b>${n.ad}</b> <span class="k-yildiz">${Q_(n.yildiz)}</span> %${n.yuzde}</div>`).join("")+`<br>Kaybedilen: ${e0(e)} \xB7 \u{1F3C6} ${t>=0?"+":""}${t}`+((le.kalkan??0)>Date.now()?`<br>\u{1F6E1}\uFE0F Kalkan\u0131n var: ${Wn(Math.ceil(((le.kalkan??0)-Date.now())/1e3))}`:""),de("yokken").hidden=!1}de("yokken-izle").addEventListener("click",()=>{de("yokken").hidden=!0,Ed="savunma",t0(),de("kayitlar").hidden=!1});de("yokken-kapat").addEventListener("click",()=>{de("yokken").hidden=!0});qm();nn();var zo=de("etiketler"),gd=new Map,Km={altin:"altin",elektrik:"elektrik",petrol:"petrol"},fc=new L;function ev(i,e){let t=on.get(i);if(!t)return;let n=Nx(le,t.yapi,Date.now());n&&(zt("para"),n.alinan>0&&Jw(t,n.kaynak,n.alinan),n.dolu&&Kt(`${pr[n.kaynak]} deposu dolu \u2014 yeni depo kur ya da y\xFCkselt`),$t(),nn(),Nt===i&&wa(i))}function n0(i,e=.3){return fc.copy(i.grup.position),fc.y=i.ust+e,fc.project(fi),{x:(fc.x*.5+.5)*gi(),y:(-fc.y*.5+.5)*si()}}function Jw(i,e,t){let n=n0(i),r=Uo(Md[e].parentElement),s=document.createElement("div");s.className=`artis m-${Km[e]}`,s.textContent=`+${Xn(t)}`,s.style.left=n.x+"px",s.style.top=n.y+"px",zo.appendChild(s),setTimeout(()=>s.remove(),1200);for(let a=0;a<6;a++){let o=document.createElement("div");o.className=`ucan i-${Km[e]}`,o.style.left=n.x+(Math.random()-.5)*30+"px",o.style.top=n.y+(Math.random()-.5)*20+"px",zo.appendChild(o),requestAnimationFrame(()=>requestAnimationFrame(()=>{o.style.transitionDelay=a*60+"ms",o.style.transform=`translate(${r.left+12-parseFloat(o.style.left)}px, ${r.top+12-parseFloat(o.style.top)}px) scale(.6)`,o.style.opacity="0.2"})),setTimeout(()=>o.remove(),1100)}}function jw(i,e){let t=n0(i),n=Uo(de("kristal").parentElement),r=document.createElement("div");r.className="artis m-kristal",r.textContent=`+${e}`,r.style.left=t.x+"px",r.style.top=t.y+"px",zo.appendChild(r),setTimeout(()=>r.remove(),1200);for(let s=0;s<Math.min(6,e+1);s++){let a=document.createElement("div");a.className="ucan i-kristal",a.style.left=t.x+(Math.random()-.5)*30+"px",a.style.top=t.y+(Math.random()-.5)*20+"px",zo.appendChild(a),requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.transitionDelay=s*70+"ms",a.style.transform=`translate(${n.left+12-parseFloat(a.style.left)}px, ${n.top+12-parseFloat(a.style.top)}px) scale(.6)`,a.style.opacity="0.2"})),setTimeout(()=>a.remove(),1100)}}zo.addEventListener("pointerdown",i=>{let e=i.target.closest(".kabarcik");e&&(i.stopPropagation(),ev(+e.dataset.uid))});function Qw(i){let e=new Set;for(let t of on.values()){let n=t.yapi,r="",s="",a=n.insa??n.temiz;if(a){let c=Math.max(0,Math.ceil((a.bitis-i)/1e3)),u=1-c/Math.max(1,a.sure);s="sayac",r=`<span>${Wn(c)||"\u2026"}</span><i style="width:${Math.min(100,u*100)}%"></i>`}else{let c=Ro(n,i);c&&c.miktar>=Math.max(10,c.saatlik/60)&&(s=`kabarcik i-${Km[c.kaynak]}${c.miktar>=c.tampon?" tam":""}`,r="")}if(!s)continue;e.add(n.uid);let o=gd.get(n.uid);o||(o=document.createElement("div"),zo.appendChild(o),gd.set(n.uid,o)),o.className="etiket "+s,o.dataset.uid=String(n.uid),o.innerHTML!==r&&(o.innerHTML=r);let l=n0(t);o.style.transform=`translate(${l.x}px, ${l.y}px) translate(-50%, -100%)`}for(let[t,n]of gd)e.has(t)||(n.remove(),gd.delete(t))}var C_=0,I_=Date.now();Ql(le,Date.now()).length&&($t(),Sr());var L_=performance.now();ns.setAnimationLoop(()=>{let i=performance.now()/1e3,e=Date.now(),t=Math.min(.5,(performance.now()-L_)/1e3);if(L_=performance.now(),e-C_>250){C_=e;let n=Ql(le,e);if(n.length){if($t(),n.some(l=>l.id==="ev"))Sr();else for(let l of n)Ta(l),l.id==="duvar"&&yd(l.x,l.z);n.length&&zt("yildiz");for(let l of n)Kt(`\u2705 ${Jt(l.id).ad} seviye ${l.sv} tamamland\u0131`);nn(),Nt!==null&&wa(Nt)}le.test&&((le.kristal??0)<Ss||le.kaynak.altin<Ss||le.kaynak.elektrik<Ss||le.kaynak.petrol<Ss)&&(J_(),nn());let r=Ox(le,e);r.length&&ec(le,"engel",r.length);for(let{yapi:l,kristal:c}of r){let u=on.get(l.uid);u&&(c>0&&jw(u,c),ks.remove(u.grup),on.delete(l.uid)),Nt===l.uid&&$n(),Kt(c>0?`${Jt(l.id).ad} temizlendi \xB7 +${c} Kristal`:`${Jt(l.id).ad} temizlendi`)}r.length&&($t(),nn()),Px(le,e)&&($t(),Sr());let s=document.getElementById("secim-kalan");if(s&&Nt!==null){let l=on.get(Nt)?.yapi,c=l?.insa??l?.temiz;c&&(s.textContent=Wn(Math.ceil((c.bitis-e)/1e3)))}if(Nt!==null&&!de("hizlandir").hidden){let l=on.get(Nt)?.yapi;l?.insa&&(de("hizlandir").innerHTML=`Bitir <span class="ikon i-kristal"></span>${mr(Math.ceil((l.insa.bitis-e)/1e3))}`)}let a=a_(le,e);a&&(ec(le,"arge"),$t(),Kt(`\u{1F52C} ${Tt[a].ad} seviye ${le.askerSv[a]} oldu!`));let o=n_(le,e);o&&(ec(le,"egitim",o),$t(),Ea()||Kt(`\u{1FA96} ${o} asker haz\u0131r`)),w_()&&dc(),e-I_>5e3&&(I_=e,$t())}if(!Rx()){if(A_++,ns.shadowMap.needsUpdate=Ea()||pc||A_%8===0,pc=!1,qx(!Ea()),Ea()){b_(i,t),ad(),ns.render(En,fi);return}Zx(le.ordu,le.yapilar.filter(n=>n.id==="ordu_kampi"&&n.sv>0&&(!ot||ot.uid!==n.uid)).map(n=>({x:n.x,z:n.z})),t,i);for(let n of on.values()){for(let s of n.iskeleAnim)s(i);if(n.yapi.insa)continue;let r=Ro(n.yapi,e);if(!(r&&r.miktar>=r.tampon))for(let s of n.anim)s(i)}if(ax(i),ot&&ot.uid===null)for(let n of ot.anim)n(i);Mr.visible&&(Ym.opacity=.4+Math.sin(i*5)*.15),Qw(e),ad(),ns.render(En,fi)}});Gm.length&&setTimeout(()=>Zw(Gm),1200);D_&&setTimeout(()=>Kt("Yeni s\xFCr\xFCm: deneme bah\xE7esi s\u0131f\u0131rland\u0131 \u2014 Ev art\u0131k yaln\u0131z kaynakla y\xFCkselir"),1500);nx("./",i=>{let e=document.getElementById("yukleniyor");e&&(e.textContent=`Ada y\xFCkleniyor\u2026 %${Math.round(i*100)}`)},[le.ev]).catch(()=>0).finally(()=>{Sr(),Jx(),document.getElementById("yukleniyor")?.remove(),le.ev<20&&Vl(le.ev+1)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
