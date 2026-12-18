(()=>{var Ff=0,wu=1,Bf=2;var wo=1,Of=2,na=3,zs=0,Zn=1,vn=2,fs=0,ia=1,$t=2,Au=3,Ru=4,zf=5;var ur=100,kf=101,Hf=102,Gf=103,Vf=104,Wf=200,qf=201,Xf=202,Yf=203,Cu=204,Iu=205,Kf=206,Zf=207,Jf=208,$f=209,Qf=210,jf=211,e0=212,t0=213,n0=214,zl=0,kl=1,Hl=2,Wr=3,Gl=4,Vl=5,Wl=6,ql=7,Pu=0,i0=1,s0=2,Xi=0,Ao=1,Ro=2,Co=3,dr=4,Io=5,Po=6,Lo=7;var Lu=300,fr=301,sa=302,ks=303,Sc=304,Xl=1e3,ki=1001,Yl=1002,Xn=1003,r0=1004;var Do=1005;var ni=1006,Ec=1007;var ps=1008;var oi=1009,Du=1010,Nu=1011,ra=1012,Tc=1013,Ui=1014,Ei=1015,On=1016,wc=1017,Ac=1018,pr=1020,Uu=35902,Fu=35899,Bu=1021,Ou=1022,Fi=1023,cs=1026,ms=1027,Rc=1028,Cc=1029,Hs=1030,Ic=1031;var Pc=1033,No=33776,Uo=33777,Fo=33778,Bo=33779,Lc=35840,Dc=35841,Nc=35842,Uc=35843,Fc=36196,Bc=37492,Oc=37496,zc=37488,kc=37489,Oo=37490,Hc=37491,Gc=37808,Vc=37809,Wc=37810,qc=37811,Xc=37812,Yc=37813,Kc=37814,Zc=37815,Jc=37816,$c=37817,Qc=37818,jc=37819,eh=37820,th=37821,nh=36492,ih=36494,sh=36495,rh=36283,ah=36284,zo=36285,oh=36286;var Xa=2300,Kl=2301,Bl=2302,pu=2303,mu=2400,gu=2401,xu=2402;var a0=3200;var lh=0,o0=1,gs="",Tn="srgb",Ya="srgb-linear",Ka="linear",Jt="srgb";var Ol=7680;var l0=519,c0=512,h0=513,u0=514,zu=515,d0=516,f0=517,ku=518,Hu=519,Gu=35044,Yi=35048;var Vu="300 es",yi=2e3,qr=2001;function cm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function hm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function p0(){let n=Za("canvas");return n.style.display="block",n}var Kd={},Xr=null;function Ja(...n){let e="THREE."+n.shift();Xr?Xr("log",e,...n):console.log(e,...n)}function m0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function yt(...n){n=m0(n);let e="THREE."+n.shift();if(Xr)Xr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function bt(...n){n=m0(n);let e="THREE."+n.shift();if(Xr)Xr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ha(...n){let e=n.join(" ");e in Kd||(Kd[e]=!0,yt(...n))}function g0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var x0={[zl]:zl,[Hl]:Wl,[Gl]:Gl,[Wr]:Vl,[kl]:kl,[Wl]:Hl,[ql]:ql,[Vl]:Wr},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zd=1234567,Ga=Math.PI/180,Yr=180/Math.PI;function xs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]).toLowerCase()}function Gt(n,e,t){return Math.max(e,Math.min(t,n))}function Wu(n,e){return(n%e+e)%e}function um(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function dm(n,e,t){return n!==e?(t-n)/(e-n):0}function Va(n,e,t){return(1-t)*n+t*e}function fm(n,e,t,i){return Va(n,e,1-Math.exp(-t*i))}function pm(n,e=1){return e-Math.abs(Wu(n,e*2)-e)}function mm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function gm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function xm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function vm(n,e){return n+Math.random()*(e-n)}function ym(n){return n*(.5-Math.random())}function _m(n){n!==void 0&&(Zd=n);let e=Zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mm(n){return n*Ga}function bm(n){return n*Yr}function Sm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Em(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function qu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Tm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*x,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*x,o*c);break;case"ZYZ":n.set(l*x,l*p,o*h,o*c);break;default:yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ch(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xu(n,e){if(e.constructor===Float32Array)return n;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Yu(n,e){if(e.constructor===Float32Array)return n;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ki={DEG2RAD:Ga,RAD2DEG:Yr,generateUUID:xs,clamp:Gt,euclideanModulo:Wu,mapLinear:um,inverseLerp:dm,lerp:Va,damp:fm,pingpong:pm,smoothstep:mm,smootherstep:gm,randInt:xm,randFloat:vm,randFloatSpread:ym,seededRandom:_m,degToRad:Mm,radToDeg:bm,isPowerOfTwo:Sm,ceilPowerOfTwo:Em,floorPowerOfTwo:qu,setQuaternionFromProperEuler:Tm,normalize:Yu,denormalize:Xu},ju=class ju{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ju.prototype.isVector2=!0;var we=ju,Gi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],x=r[a+2],S=r[a+3];if(u!==S||l!==d||c!==p||h!==x){let m=l*d+c*p+h*x+u*S;m<0&&(d=-d,p=-p,x=-x,S=-S,m=-m);let f=1-o;if(m<.9995){let E=Math.acos(m),w=Math.sin(E);f=Math.sin(f*E)/w,o=Math.sin(o*E)/w,l=l*f+d*o,c=c*f+p*o,h=h*f+x*o,u=u*f+S*o}else{l=l*f+d*o,c=c*f+p*o,h=h*f+x*o,u=u*f+S*o;let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+h*u+l*p-c*d,e[t+1]=l*x+h*d+c*u-o*p,e[t+2]=c*x+h*p+o*d-l*u,e[t+3]=h*x-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"YZX":this._x=d*h*u+c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u-d*p*x;break;case"XZY":this._x=d*h*u-c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u+d*p*x;break;default:yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ed=class ed{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this.z=Gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this.z=Gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vh.copy(this).projectOnVector(e),this.sub(Vh)}reflect(e){return this.sub(Vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ed.prototype.isVector3=!0;var D=ed,Vh=new D,Jd=new Gi,td=class td{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],x=i[8],S=s[0],m=s[3],f=s[6],E=s[1],w=s[4],_=s[7],C=s[2],P=s[5],g=s[8];return r[0]=a*S+o*E+l*C,r[3]=a*m+o*w+l*P,r[6]=a*f+o*_+l*g,r[1]=c*S+h*E+u*C,r[4]=c*m+h*w+u*P,r[7]=c*f+h*_+u*g,r[2]=d*S+p*E+x*C,r[5]=d*m+p*w+x*P,r[8]=d*f+p*_+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,x=t*u+i*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=u*S,e[1]=(s*c-h*i)*S,e[2]=(o*i-s*a)*S,e[3]=d*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=p*S,e[7]=(i*l-c*t)*S,e[8]=(a*t-i*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ha("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wh.makeScale(e,t)),this}rotate(e){return Ha("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wh.makeRotation(-e)),this}translate(e,t){return Ha("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};td.prototype.isMatrix3=!0;var Rt=td,Wh=new Rt,$d=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qd=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){let n={enabled:!0,workingColorSpace:Ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ya]:{primaries:e,whitePoint:i,transfer:Ka,toXYZ:$d,fromXYZ:Qd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:i,transfer:Jt,toXYZ:$d,fromXYZ:Qd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}var Ht=wm();function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Tr,Zl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Tr===void 0&&(Tr=Za("canvas")),Tr.width=e.width,Tr.height=e.height;let s=Tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Za("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ls(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ls(t[i]/255)*255):t[i]=ls(t[i]);return{data:t,width:e.width,height:e.height}}else return yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Am=0,Kr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qh(s[a].image)):r.push(qh(s[a]))}else r=qh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(yt("Texture: Unable to serialize Texture."),{})}var Rm=0,Xh=new D,ii=class n extends Hi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ki,s=ki,r=ni,a=ps,o=Fi,l=oi,c=n.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=xs(),this.name="",this.source=new Kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){yt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){yt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xl:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case Yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xl:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case Yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Lu;ii.DEFAULT_ANISOTROPY=1;var nd=class nd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],x=l[9],S=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-S)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+S)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,_=(p+1)/2,C=(f+1)/2,P=(h+d)/4,g=(u+S)/4,A=(x+m)/4;return w>_&&w>C?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=P/i,r=g/i):_>C?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=P/s,r=A/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=g/r,s=A/r),this.set(i,s,r,t),this}let E=Math.sqrt((m-x)*(m-x)+(u-S)*(u-S)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-x)/E,this.y=(u-S)/E,this.z=(d-h)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this.z=Gt(this.z,e.z,t.z),this.w=Gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this.z=Gt(this.z,e,t),this.w=Gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nd.prototype.isVector4=!0;var bn=nd,Jl=class extends Hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bn(0,0,e,t),this.scissorTest=!1,this.viewport=new bn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ii({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Kr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Jl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$a=class extends ii{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $l=class extends ii{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bc=class bc{constructor(e,t,i,s,r,a,o,l,c,h,u,d,p,x,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,p,x,S,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,p,x,S,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=S,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),a=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,x=o*h,S=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+x*c,t[5]=d-S*c,t[9]=-o*l,t[2]=S-d*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,x=c*h,S=c*u;t[0]=d+S*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-x,t[6]=S+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,x=c*h,S=c*u;t[0]=d-S*o,t[4]=-a*u,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*h,t[9]=S-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,x=o*h,S=o*u;t[0]=l*h,t[4]=x*c-p,t[8]=d*c+S,t[1]=l*u,t[5]=S*c+d,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,x=o*l,S=o*c;t[0]=l*h,t[4]=S-d*u,t[8]=x*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+x,t[10]=d-S*u}else if(e.order==="XZY"){let d=a*l,p=a*c,x=o*l,S=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+S,t[5]=a*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=o*h,t[10]=S*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cm,e,Im)}lookAt(e,t,i){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),ws.crossVectors(i,hi),ws.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),ws.crossVectors(i,hi)),ws.normalize(),ol.crossVectors(hi,ws),s[0]=ws.x,s[4]=ol.x,s[8]=hi.x,s[1]=ws.y,s[5]=ol.y,s[9]=hi.y,s[2]=ws.z,s[6]=ol.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],x=i[2],S=i[6],m=i[10],f=i[14],E=i[3],w=i[7],_=i[11],C=i[15],P=s[0],g=s[4],A=s[8],B=s[12],O=s[1],H=s[5],K=s[9],ie=s[13],N=s[2],W=s[6],Y=s[10],te=s[14],le=s[3],j=s[7],J=s[11],ee=s[15];return r[0]=a*P+o*O+l*N+c*le,r[4]=a*g+o*H+l*W+c*j,r[8]=a*A+o*K+l*Y+c*J,r[12]=a*B+o*ie+l*te+c*ee,r[1]=h*P+u*O+d*N+p*le,r[5]=h*g+u*H+d*W+p*j,r[9]=h*A+u*K+d*Y+p*J,r[13]=h*B+u*ie+d*te+p*ee,r[2]=x*P+S*O+m*N+f*le,r[6]=x*g+S*H+m*W+f*j,r[10]=x*A+S*K+m*Y+f*J,r[14]=x*B+S*ie+m*te+f*ee,r[3]=E*P+w*O+_*N+C*le,r[7]=E*g+w*H+_*W+C*j,r[11]=E*A+w*K+_*Y+C*J,r[15]=E*B+w*ie+_*te+C*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],x=e[3],S=e[7],m=e[11],f=e[15],E=l*p-c*d,w=o*p-c*u,_=o*d-l*u,C=a*p-c*h,P=a*d-l*h,g=a*u-o*h;return t*(S*E-m*w+f*_)-i*(x*E-m*C+f*P)+s*(x*w-S*C+f*g)-r*(x*_-S*P+m*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],x=e[12],S=e[13],m=e[14],f=e[15],E=t*o-i*a,w=t*l-s*a,_=t*c-r*a,C=i*l-s*o,P=i*c-r*o,g=s*c-r*l,A=h*S-u*x,B=h*m-d*x,O=h*f-p*x,H=u*m-d*S,K=u*f-p*S,ie=d*f-p*m,N=E*ie-w*K+_*H+C*O-P*B+g*A;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/N;return e[0]=(o*ie-l*K+c*H)*W,e[1]=(s*K-i*ie-r*H)*W,e[2]=(S*g-m*P+f*C)*W,e[3]=(d*P-u*g-p*C)*W,e[4]=(l*O-a*ie-c*B)*W,e[5]=(t*ie-s*O+r*B)*W,e[6]=(m*_-x*g-f*w)*W,e[7]=(h*g-d*_+p*w)*W,e[8]=(a*K-o*O+c*A)*W,e[9]=(i*O-t*K-r*A)*W,e[10]=(x*P-S*_+f*E)*W,e[11]=(u*_-h*P-p*E)*W,e[12]=(o*B-a*H-l*A)*W,e[13]=(t*H-i*B+s*A)*W,e[14]=(S*w-x*C-m*E)*W,e[15]=(h*C-u*w+d*E)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,x=r*u,S=a*h,m=a*u,f=o*u,E=l*c,w=l*h,_=l*u,C=i.x,P=i.y,g=i.z;return s[0]=(1-(S+f))*C,s[1]=(p+_)*C,s[2]=(x-w)*C,s[3]=0,s[4]=(p-_)*P,s[5]=(1-(d+f))*P,s[6]=(m+E)*P,s[7]=0,s[8]=(x+w)*g,s[9]=(m-E)*g,s[10]=(1-(d+S))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),l=wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ai.copy(this);let c=1/a,h=1/o,u=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,t.setFromRotationMatrix(Ai),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=yi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),x,S;if(l)x=r/(a-r),S=a*r/(a-r);else if(o===yi)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===qr)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=yi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),x,S;if(l)x=1/(a-r),S=a/(a-r);else if(o===yi)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===qr)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};bc.prototype.isMatrix4=!0;var jt=bc,wr=new D,Ai=new jt,Cm=new D(0,0,0),Im=new D(1,1,1),ws=new D,ol=new D,hi=new D,jd=new jt,ef=new Gi,Qn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ef.setFromEuler(this),this.setFromQuaternion(ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pm=0,tf=new D,Ar=new Gi,ns=new jt,ll=new D,Ia=new D,Lm=new D,Dm=new Gi,nf=new D(1,0,0),sf=new D(0,1,0),rf=new D(0,0,1),af={type:"added"},Nm={type:"removed"},Rr={type:"childadded",child:null},Yh={type:"childremoved",child:null},Pn=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new Qn,i=new Gi,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Rt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(nf,e)}rotateY(e){return this.rotateOnAxis(sf,e)}rotateZ(e){return this.rotateOnAxis(rf,e)}translateOnAxis(e,t){return tf.copy(e).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nf,e)}translateY(e){return this.translateOnAxis(sf,e)}translateZ(e){return this.translateOnAxis(rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ll.copy(e):ll.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Ia,ll,this.up):ns.lookAt(ll,Ia,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(ns),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(af),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nm),Yh.child=e,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(af),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,e,Lm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,Dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Pn.DEFAULT_UP=new D(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var et=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,i),f=this._getHandJoint(c,S);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},v0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},cl={h:0,s:0,l:0};function Kh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ht.workingColorSpace){if(e=Wu(e,1),t=Gt(t,0,1),i=Gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Kh(a,r,e+1/3),this.g=Kh(a,r,e),this.b=Kh(a,r,e-1/3)}return Ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&yt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:yt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);yt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let i=v0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):yt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return Ht.workingToColorSpace($n.copy(this),e),Math.round(Gt($n.r*255,0,255))*65536+Math.round(Gt($n.g*255,0,255))*256+Math.round(Gt($n.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.workingToColorSpace($n.copy(this),t);let i=$n.r,s=$n.g,r=$n.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ht.workingColorSpace){return Ht.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=Tn){Ht.workingToColorSpace($n.copy(this),e);let t=$n.r,i=$n.g,s=$n.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(cl);let i=Va(As.h,cl.h,t),s=Va(As.s,cl.s,t),r=Va(As.l,cl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new Se;Se.NAMES=v0;var ja=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var nr=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ri=new D,is=new D,Zh=new D,ss=new D,Cr=new D,Ir=new D,of=new D,Jh=new D,$h=new D,Qh=new D,jh=new bn,eu=new bn,tu=new bn,os=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ri.subVectors(e,t),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ri.subVectors(s,t),is.subVectors(i,t),Zh.subVectors(e,t);let a=Ri.dot(Ri),o=Ri.dot(is),l=Ri.dot(Zh),c=is.dot(is),h=is.dot(Zh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(a,ss.y),l.addScaledVector(o,ss.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return jh.setScalar(0),eu.setScalar(0),tu.setScalar(0),jh.fromBufferAttribute(e,t),eu.fromBufferAttribute(e,i),tu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jh,r.x),a.addScaledVector(eu,r.y),a.addScaledVector(tu,r.z),a}static isFrontFacing(e,t,i,s){return Ri.subVectors(i,t),is.subVectors(e,t),Ri.cross(is).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ri.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Cr.subVectors(s,i),Ir.subVectors(r,i),Jh.subVectors(e,i);let l=Cr.dot(Jh),c=Ir.dot(Jh);if(l<=0&&c<=0)return t.copy(i);$h.subVectors(e,s);let h=Cr.dot($h),u=Ir.dot($h);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Cr,a);Qh.subVectors(e,r);let p=Cr.dot(Qh),x=Ir.dot(Qh);if(x>=0&&p<=x)return t.copy(r);let S=p*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(Ir,o);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return of.subVectors(r,s),o=(u-h)/(u-h+(p-x)),t.copy(s).addScaledVector(of,o);let f=1/(m+S+d);return a=S*f,o=d*f,t.copy(i).addScaledVector(Cr,a).addScaledVector(Ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ci):Ci.fromBufferAttribute(r,a),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hl.copy(i.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pa),ul.subVectors(this.max,Pa),Pr.subVectors(e.a,Pa),Lr.subVectors(e.b,Pa),Dr.subVectors(e.c,Pa),Rs.subVectors(Lr,Pr),Cs.subVectors(Dr,Lr),$s.subVectors(Pr,Dr);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-$s.z,$s.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,$s.z,0,-$s.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-$s.y,$s.x,0];return!nu(t,Pr,Lr,Dr,ul)||(t=[1,0,0,0,1,0,0,0,1],!nu(t,Pr,Lr,Dr,ul))?!1:(dl.crossVectors(Rs,Cs),t=[dl.x,dl.y,dl.z],nu(t,Pr,Lr,Dr,ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new D,new D,new D,new D,new D,new D,new D,new D],Ci=new D,hl=new Vi,Pr=new D,Lr=new D,Dr=new D,Rs=new D,Cs=new D,$s=new D,Pa=new D,ul=new D,dl=new D,Qs=new D;function nu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Qs.fromArray(n,r);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=e.dot(Qs),c=t.dot(Qs),h=i.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Un=new D,fl=new we,Fm=0,Mn=class extends Hi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gu,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=e!==void 0?ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fl.fromBufferAttribute(this,t),fl.applyMatrix3(e),this.setXY(t,fl.x,fl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix3(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yu(e,this.array)}};var eo=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var to=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ft=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Bm=new Vi,La=new D,iu=new D,Wi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Bm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;La.subVectors(e,this.center);let t=La.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(La,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(La.copy(e.center).add(iu)),this.expandByPoint(La.copy(e.center).sub(iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Om=0,vi=new jt,su=new Pn,Nr=new D,ui=new Vi,Da=new Vi,Wn=new D,nn=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cm(e)?to:eo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,i){return vi.makeTranslation(e,t,i),this.applyMatrix4(vi),this}scale(e,t,i){return vi.makeScale(e,t,i),this.applyMatrix4(vi),this}lookAt(e){return su.lookAt(e),su.updateMatrix(),this.applyMatrix4(su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Wn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Wn),Wn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Wn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(Wn.addVectors(ui.min,Da.min),ui.expandByPoint(Wn),Wn.addVectors(ui.max,Da.max),ui.expandByPoint(Wn)):(ui.expandByPoint(Da.min),ui.expandByPoint(Da.max))}ui.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Wn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wn.fromBufferAttribute(o,c),l&&(Nr.fromBufferAttribute(e,c),Wn.add(Nr)),s=Math.max(s,i.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new D,l[B]=new D;let h=new D,u=new D,d=new D,p=new we,x=new we,S=new we,m=new D,f=new D;function E(B,O,H){c[B]=c[O]=c[H]=1,h.fromBufferAttribute(i,B),u.fromBufferAttribute(i,O),d.fromBufferAttribute(i,H),p.fromBufferAttribute(r,B),x.fromBufferAttribute(r,O),S.fromBufferAttribute(r,H),u.sub(h),d.sub(h),x.sub(p),S.sub(p);let K=1/(x.x*S.y-S.x*x.y);isFinite(K)&&(m.copy(u).multiplyScalar(S.y).addScaledVector(d,-x.y).multiplyScalar(K),f.copy(d).multiplyScalar(x.x).addScaledVector(u,-S.x).multiplyScalar(K),o[B].add(m),o[O].add(m),o[H].add(m),l[B].add(f),l[O].add(f),l[H].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let B=0,O=w.length;B<O;++B){let H=w[B],K=H.start,ie=H.count;for(let N=K,W=K+ie;N<W;N+=3)E(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new D,C=new D,P=new D,g=new D;function A(B){P.fromBufferAttribute(s,B),g.copy(P);let O=o[B];_.copy(O),_.sub(P.multiplyScalar(P.dot(O))).normalize(),C.crossVectors(g,O);let K=C.dot(l[B])<0?-1:1;a.setXYZW(B,_.x,_.y,_.z,K)}for(let B=0,O=i.count;B<O;++B)c[B]&&A(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),S=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,x=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*h;for(let f=0;f<h;f++)d[x++]=c[p++]}return new Mn(d,h,u)}if(this.index===null)return yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ql=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gu,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function lf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=xs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ti=new D,no=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?ch(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ja("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ja("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yu(e,this.data.array)}},ru=new D,zm=new D,km=new Rt,Ii=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ru.subVectors(i,t).cross(zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ru),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||km.getNormalMatrix(e),s=this.coplanarPoint(ru).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hm=0,Pi=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=ia,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Iu,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=l0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ol,this.stencilZFail=Ol,this.stencilZPass=Ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){yt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){yt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ii().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new we().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},di=class extends Pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ur,Na=new D,Fr=new D,Br=new D,Or=new we,Ua=new we,y0=new jt,pl=new D,Fa=new D,ml=new D,cf=new we,au=new we,hf=new we,_i=class extends Pn{constructor(e=new di){if(super(),this.isSprite=!0,this.type="Sprite",Ur===void 0){Ur=new nn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ql(t,5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute("position",new no(i,3,0,!1)),Ur.setAttribute("uv",new no(i,2,3,!1))}this.geometry=Ur,this.material=e,this.center=new we(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&bt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),y0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Br.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;gl(pl.set(-.5,-.5,0),Br,a,Fr,s,r),gl(Fa.set(.5,-.5,0),Br,a,Fr,s,r),gl(ml.set(.5,.5,0),Br,a,Fr,s,r),cf.set(0,0),au.set(1,0),hf.set(1,1);let o=e.ray.intersectTriangle(pl,Fa,ml,!1,Na);if(o===null&&(gl(Fa.set(-.5,.5,0),Br,a,Fr,s,r),au.set(0,1),o=e.ray.intersectTriangle(pl,ml,Fa,!1,Na),o===null))return;let l=e.ray.origin.distanceTo(Na);l<e.near||l>e.far||t.push({distance:l,point:Na.clone(),uv:os.getInterpolation(Na,pl,Fa,ml,cf,au,hf,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function gl(n,e,t,i,s,r){Or.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ua.x=r*Or.x-s*Or.y,Ua.y=s*Or.x+r*Or.y):Ua.copy(Or),n.copy(e),n.x+=Ua.x,n.y+=Ua.y,n.applyMatrix4(y0)}var as=new D,ou=new D,xl=new D,vl=new D,Jr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ou.copy(e).add(t).multiplyScalar(.5),xl.copy(t).sub(e).normalize(),vl.copy(this.origin).sub(ou);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xl),o=vl.dot(this.direction),l=-vl.dot(xl),c=vl.lengthSq(),h=Math.abs(1-a*a),u,d,p,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let S=1/h;u*=S,d*=S,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ou).addScaledVector(xl,d),p}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,p=e.z-a.z,x=t.x-a.x,S=t.y-a.y,m=t.z-a.z,f=i.x-a.x,E=i.y-a.y,w=i.z-a.z,_=Math.abs(l),C=Math.abs(c),P=Math.abs(h),g,A,B,O,H,K,ie,N,W,Y,te,le;if(_>=C&&_>=P?(B=l,K=u,W=x,le=f,l>=0?(g=c,A=h,O=d,H=p,ie=S,N=m,Y=E,te=w):(g=h,A=c,O=p,H=d,ie=m,N=S,Y=w,te=E)):C>=P?(B=c,K=d,W=S,le=E,c>=0?(g=h,A=l,O=p,H=u,ie=m,N=x,Y=w,te=f):(g=l,A=h,O=u,H=p,ie=x,N=m,Y=f,te=w)):(B=h,K=p,W=m,le=w,h>=0?(g=l,A=c,O=u,H=d,ie=x,N=S,Y=f,te=E):(g=c,A=l,O=d,H=u,ie=S,N=x,Y=E,te=f)),B===0)return null;let j=g/B,J=A/B,ee=1/B,fe=O-j*K,$=H-J*K,V=ie-j*W,q=N-J*W,he=Y-j*le,Ze=te-J*le,Ce=he*q-Ze*V,st=fe*Ze-$*he,Ot=V*$-q*fe;if(s){if(Ce<0||st<0||Ot<0)return null}else if((Ce<0||st<0||Ot<0)&&(Ce>0||st>0||Ot>0))return null;let tt=Ce+st+Ot;if(tt===0)return null;let pt=ee*(Ce*K+st*W+Ot*le);return(tt>0?pt<0:pt>0)?null:this.at(pt/tt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uf=new jt,js=new Jr,yl=new Wi,df=new D,_l=new D,Ml=new D,bl=new D,lu=new D,Sl=new D,ff=new D,El=new D,Qe=class extends Pn{constructor(e=new nn,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Sl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(lu.fromBufferAttribute(u,e),a?Sl.addScaledVector(lu,h):Sl.addScaledVector(lu.sub(t),h))}t.add(Sl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yl.copy(i.boundingSphere),yl.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(yl.containsPoint(js.origin)===!1&&(js.intersectSphere(yl,df)===null||js.origin.distanceToSquared(df)>(e.far-e.near)**2))&&(uf.copy(r).invert(),js.copy(e.ray).applyMatrix4(uf),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=d.length;x<S;x++){let m=d[x],f=a[m.materialIndex],E=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,C=w;_<C;_+=3){let P=o.getX(_),g=o.getX(_+1),A=o.getX(_+2);s=Tl(this,f,e,i,c,h,u,P,g,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=x,f=S;m<f;m+=3){let E=o.getX(m),w=o.getX(m+1),_=o.getX(m+2);s=Tl(this,a,e,i,c,h,u,E,w,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=d.length;x<S;x++){let m=d[x],f=a[m.materialIndex],E=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,C=w;_<C;_+=3){let P=_,g=_+1,A=_+2;s=Tl(this,f,e,i,c,h,u,P,g,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=x,f=S;m<f;m+=3){let E=m,w=m+1,_=m+2;s=Tl(this,a,e,i,c,h,u,E,w,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Gm(n,e,t,i,s,r,a,o){let l;if(e.side===Zn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===zs,o),l===null)return null;El.copy(o),El.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(El);return c<t.near||c>t.far?null:{distance:c,point:El.clone(),object:n}}function Tl(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,_l),n.getVertexPosition(l,Ml),n.getVertexPosition(c,bl);let h=Gm(n,e,t,i,_l,Ml,bl,ff);if(h){let u=new D;os.getBarycoord(ff,_l,Ml,bl,u),s&&(h.uv=os.getInterpolatedAttribute(s,o,l,c,u,new we)),r&&(h.uv1=os.getInterpolatedAttribute(r,o,l,c,u,new we)),a&&(h.normal=os.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};os.getNormal(_l,Ml,bl,d.normal),h.face=d,h.barycoord=u}return h}var io=class extends ii{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Xn,h=Xn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var so=class extends Mn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new jt,pf=new jt,wl=[],mf=new Vi,Vm=new jt,Ba=new Qe,Oa=new Wi,ir=class extends Qe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new so(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zr),mf.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(mf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zr),Oa.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(i),e.ray.intersectsSphere(Oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),pf.multiplyMatrices(i,zr),Ba.matrixWorld=pf,Ba.raycast(e,wl);for(let a=0,o=wl.length;a<o;a++){let l=wl[a];l.instanceId=r,l.object=this,t.push(l)}wl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new so(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new io(new Float32Array(s*this.count),s,this.count,Rc,Ei));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},er=new Wi,Wm=new we(.5,.5),Al=new D,Ps=class{constructor(e=new Ii,t=new Ii,i=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],x=r[8],S=r[9],m=r[10],f=r[11],E=r[12],w=r[13],_=r[14],C=r[15];if(s[0].setComponents(c-a,p-h,f-x,C-E).normalize(),s[1].setComponents(c+a,p+h,f+x,C+E).normalize(),s[2].setComponents(c+o,p+u,f+S,C+w).normalize(),s[3].setComponents(c-o,p-u,f-S,C-w).normalize(),i)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,p-d,f-m,C-_).normalize();else if(s[4].setComponents(c-l,p-d,f-m,C-_).normalize(),t===yi)s[5].setComponents(c+l,p+d,f+m,C+_).normalize();else if(t===qr)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=Wm.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Al.x=s.normal.x>0?e.max.x:e.min.x,Al.y=s.normal.y>0?e.max.y:e.min.y,Al.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gf=new jt,jl=class n{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ps),i[s].setFromProjectionMatrix(gf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ps),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var $r=class extends Pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ec=new D,tc=new D,xf=new jt,za=new Jr,Rl=new Wi,cu=new D,vf=new D,nc=class extends Pn{constructor(e=new nn,t=new $r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ec.fromBufferAttribute(t,s-1),tc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ec.distanceTo(tc);e.setAttribute("lineDistance",new Ft(i,1))}else yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,e.ray.intersectsSphere(Rl)===!1)return;xf.copy(s).invert(),za.copy(e.ray).applyMatrix4(xf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let S=p,m=x-1;S<m;S+=c){let f=h.getX(S),E=h.getX(S+1),w=Cl(this,e,za,l,f,E,S);w&&t.push(w)}if(this.isLineLoop){let S=h.getX(x-1),m=h.getX(p),f=Cl(this,e,za,l,S,m,x-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let S=p,m=x-1;S<m;S+=c){let f=Cl(this,e,za,l,S,S+1,S);f&&t.push(f)}if(this.isLineLoop){let S=Cl(this,e,za,l,x-1,p,x-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(ec.fromBufferAttribute(o,s),tc.fromBufferAttribute(o,r),t.distanceSqToSegment(ec,tc,cu,vf)>i)return;cu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(cu);if(!(c<e.near||c>e.far))return{distance:c,point:vf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var yf=new D,_f=new D,ro=class extends nc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)yf.fromBufferAttribute(t,s),_f.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+yf.distanceTo(_f);e.setAttribute("lineDistance",new Ft(i,1))}else yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ic=class extends Pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mf=new jt,vu=new Jr,Il=new Wi,Pl=new D,Ls=class extends Pn{constructor(e=new nn,t=new ic){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(s),Il.radius+=r,e.ray.intersectsSphere(Il)===!1)return;Mf.copy(s).invert(),vu.copy(e.ray).applyMatrix4(Mf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=d,S=p;x<S;x++){let m=c.getX(x);Pl.fromBufferAttribute(u,m),bf(Pl,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,S=p;x<S;x++)Pl.fromBufferAttribute(u,x),bf(Pl,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bf(n,e,t,i,s,r,a){let o=vu.distanceSqToPoint(n);if(o<t){let l=new D;vu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ao=class extends ii{constructor(e=[],t=fr,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mi=class extends ii{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hs=class extends ii{constructor(e,t,i=Ui,s,r,a,o=Xn,l=Xn,c,h=cs,u=1){if(h!==cs&&h!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oo=class extends hs{constructor(e,t=Ui,i=fr,s,r,a=Xn,o=Xn,l,c=cs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lo=class extends ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cn=class n extends nn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function x(S,m,f,E,w,_,C,P,g,A,B){let O=_/g,H=C/A,K=_/2,ie=C/2,N=P/2,W=g+1,Y=A+1,te=0,le=0,j=new D;for(let J=0;J<Y;J++){let ee=J*H-ie;for(let fe=0;fe<W;fe++){let $=fe*O-K;j[S]=$*E,j[m]=ee*w,j[f]=N,c.push(j.x,j.y,j.z),j[S]=0,j[m]=0,j[f]=P>0?1:-1,h.push(j.x,j.y,j.z),u.push(fe/g),u.push(1-J/A),te+=1}}for(let J=0;J<A;J++)for(let ee=0;ee<g;ee++){let fe=d+ee+W*J,$=d+ee+W*(J+1),V=d+(ee+1)+W*(J+1),q=d+(ee+1)+W*J;l.push(fe,$,q),l.push($,V,q),le+=6}o.addGroup(p,le,B),p+=le,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var bi=class n extends nn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new we;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(o,3)),this.setAttribute("uv",new Ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},un=class n extends nn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],x=0,S=[],m=i/2,f=0;E(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(p,2));function E(){let _=new D,C=new D,P=0,g=(t-e)/i;for(let A=0;A<=r;A++){let B=[],O=A/r,H=O*(t-e)+e;for(let K=0;K<=s;K++){let ie=K/s,N=ie*l+o,W=Math.sin(N),Y=Math.cos(N);C.x=H*W,C.y=-O*i+m,C.z=H*Y,u.push(C.x,C.y,C.z),_.set(W,g,Y).normalize(),d.push(_.x,_.y,_.z),p.push(ie,1-O),B.push(x++)}S.push(B)}for(let A=0;A<s;A++)for(let B=0;B<r;B++){let O=S[B][A],H=S[B+1][A],K=S[B+1][A+1],ie=S[B][A+1];(e>0||B!==0)&&(h.push(O,H,ie),P+=3),(t>0||B!==r-1)&&(h.push(H,K,ie),P+=3)}c.addGroup(f,P,0),f+=P}function w(_){let C=x,P=new we,g=new D,A=0,B=_===!0?e:t,O=_===!0?1:-1;for(let K=1;K<=s;K++)u.push(0,m*O,0),d.push(0,O,0),p.push(.5,.5),x++;let H=x;for(let K=0;K<=s;K++){let N=K/s*l+o,W=Math.cos(N),Y=Math.sin(N);g.x=B*Y,g.y=m*O,g.z=B*W,u.push(g.x,g.y,g.z),d.push(0,O,0),P.x=W*.5+.5,P.y=Y*.5*O+.5,p.push(P.x,P.y),x++}for(let K=0;K<s;K++){let ie=C+K,N=H+K;_===!0?h.push(N,N+1,ie):h.push(N+1,N,ie),A+=3}c.addGroup(f,A,_===!0?1:2),f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Li=class n extends un{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sr=class n extends nn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let w=new D,_=new D,C=new D;for(let P=0;P<t.length;P+=3)p(t[P+0],w),p(t[P+1],_),p(t[P+2],C),l(w,_,C,E)}function l(E,w,_,C){let P=C+1,g=[];for(let A=0;A<=P;A++){g[A]=[];let B=E.clone().lerp(_,A/P),O=w.clone().lerp(_,A/P),H=P-A;for(let K=0;K<=H;K++)K===0&&A===P?g[A][K]=B:g[A][K]=B.clone().lerp(O,K/H)}for(let A=0;A<P;A++)for(let B=0;B<2*(P-A)-1;B++){let O=Math.floor(B/2);B%2===0?(d(g[A][O+1]),d(g[A+1][O]),d(g[A][O])):(d(g[A][O+1]),d(g[A+1][O+1]),d(g[A+1][O]))}}function c(E){let w=new D;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(E),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function h(){let E=new D;for(let w=0;w<r.length;w+=3){E.x=r[w+0],E.y=r[w+1],E.z=r[w+2];let _=m(E)/2/Math.PI+.5,C=f(E)/Math.PI+.5;a.push(_,1-C)}x(),u()}function u(){for(let E=0;E<a.length;E+=6){let w=a[E+0],_=a[E+2],C=a[E+4],P=Math.max(w,_,C),g=Math.min(w,_,C);P>.9&&g<.1&&(w<.2&&(a[E+0]+=1),_<.2&&(a[E+2]+=1),C<.2&&(a[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function p(E,w){let _=E*3;w.x=e[_+0],w.y=e[_+1],w.z=e[_+2]}function x(){let E=new D,w=new D,_=new D,C=new D,P=new we,g=new we,A=new we;for(let B=0,O=0;B<r.length;B+=9,O+=6){E.set(r[B+0],r[B+1],r[B+2]),w.set(r[B+3],r[B+4],r[B+5]),_.set(r[B+6],r[B+7],r[B+8]),P.set(a[O+0],a[O+1]),g.set(a[O+2],a[O+3]),A.set(a[O+4],a[O+5]),C.copy(E).add(w).add(_).divideScalar(3);let H=m(C);S(P,O+0,E,H),S(g,O+2,w,H),S(A,O+4,_,H)}}function S(E,w,_,C){C<0&&E.x===1&&(a[w]=E.x-1),_.x===0&&_.z===0&&(a[w]=C/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},co=class n extends sr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){yt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new we:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new jt;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Gt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Gt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends fi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new we){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sc=class extends Qr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ku(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Sf=new D,Ef=new D,hu=new Ku,uu=new Ku,du=new Ku,us=class extends fi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ef.subVectors(s[0],s[1]).add(s[0]),c=Ef);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Sf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),S=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);S<1e-4&&(S=1),x<1e-4&&(x=S),m<1e-4&&(m=S),hu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,S,m),uu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,S,m),du.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,S,m)}else this.curveType==="catmullrom"&&(hu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),uu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),du.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(hu.calc(l),uu.calc(l),du.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function qm(n,e){let t=1-n;return t*t*e}function Xm(n,e){return 2*(1-n)*n*e}function Ym(n,e){return n*n*e}function Wa(n,e,t,i){return qm(n,e)+Xm(n,t)+Ym(n,i)}function Km(n,e){let t=1-n;return t*t*t*e}function Zm(n,e){let t=1-n;return 3*t*t*n*e}function Jm(n,e){return 3*(1-n)*n*n*e}function $m(n,e){return n*n*n*e}function qa(n,e,t,i,s){return Km(n,e)+Zm(n,t)+Jm(n,i)+$m(n,s)}var ho=class extends fi{constructor(e=new we,t=new we,i=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new we){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qa(e,s.x,r.x,a.x,o.x),qa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends fi{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(qa(e,s.x,r.x,a.x,o.x),qa(e,s.y,r.y,a.y,o.y),qa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends fi{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends fi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends fi{constructor(e=new we,t=new we,i=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new we){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Wa(e,s.x,r.x,a.x),Wa(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends fi{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Wa(e,s.x,r.x,a.x),Wa(e,s.y,r.y,a.y),Wa(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Tf(o,l.x,c.x,h.x,u.x),Tf(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:us,CubicBezierCurve:ho,CubicBezierCurve3:rc,EllipseCurve:Qr,LineCurve:uo,LineCurve3:ac,QuadraticBezierCurve:fo,QuadraticBezierCurve3:po,SplineCurve:mo}),lc=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},go=class extends lc{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new uo(this.currentPoint.clone(),new we(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new fo(this.currentPoint.clone(),new we(e,t),new we(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new ho(this.currentPoint.clone(),new we(e,t),new we(i,s),new we(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new mo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Qr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ds=class extends go{constructor(e){super(e),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new go().fromJSON(s))}return this}};function Qm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=_0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=ig(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<s;d+=t){let p=n[d],x=n[d+1];p<o&&(o=p),x<l&&(l=x),p>h&&(h=p),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return xo(r,a,t,o,l,c,0),a}function _0(n,e,t,i,s){let r;if(s===pg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=wf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=wf(a/i|0,n[a],n[a+1],r);return r&&jr(r,r.next)&&(yo(r),r=r.next),r}function rr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(jr(t,t.next)||wn(t.prev,t,t.next)===0)){if(yo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function xo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&lg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?eg(n,i,s,r):jm(n)){e.push(l.i,n.i,c.i),yo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=tg(rr(n),e),xo(n,e,t,i,s,r,2)):a===2&&ng(n,e,t,i,s,r):xo(rr(n),e,t,i,s,r,1);break}}}function jm(n){let e=n.prev,t=n,i=n.next;if(wn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=p&&ka(s,o,r,l,a,c,x.x,x.y)&&wn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function eg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(wn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),x=Math.min(h,u,d),S=Math.max(o,l,c),m=Math.max(h,u,d),f=yu(p,x,e,t,i),E=yu(S,m,e,t,i),w=n.prevZ,_=n.nextZ;for(;w&&w.z>=f&&_&&_.z<=E;){if(w.x>=p&&w.x<=S&&w.y>=x&&w.y<=m&&w!==s&&w!==a&&ka(o,h,l,u,c,d,w.x,w.y)&&wn(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=p&&_.x<=S&&_.y>=x&&_.y<=m&&_!==s&&_!==a&&ka(o,h,l,u,c,d,_.x,_.y)&&wn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=f;){if(w.x>=p&&w.x<=S&&w.y>=x&&w.y<=m&&w!==s&&w!==a&&ka(o,h,l,u,c,d,w.x,w.y)&&wn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=E;){if(_.x>=p&&_.x<=S&&_.y>=x&&_.y<=m&&_!==s&&_!==a&&ka(o,h,l,u,c,d,_.x,_.y)&&wn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function tg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!jr(i,s)&&b0(i,t,t.next,s)&&vo(i,s)&&vo(s,i)&&(e.push(i.i,t.i,s.i),yo(t),yo(t.next),t=n=s),t=t.next}while(t!==n);return rr(t)}function ng(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ug(a,o)){let l=S0(a,o);a=rr(a,a.next),l=rr(l,l.next),xo(a,e,t,i,s,r,0),xo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function ig(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=_0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(hg(c))}s.sort(sg);for(let r=0;r<s.length;r++)t=rg(s[r],t);return t}function sg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function rg(n,e){let t=ag(n,e);if(!t)return e;let i=S0(t,n);return rr(i,i.next),rr(t,t.next)}function ag(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(jr(n,t))return t;do{if(jr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&M0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);vo(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&og(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function og(n,e){return wn(n.prev,n,e.prev)<0&&wn(e.next,n,n.next)<0}function lg(n,e,t,i){let s=n;do s.z===0&&(s.z=yu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,cg(s)}function cg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function yu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function hg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function M0(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ka(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&M0(n,e,t,i,s,r,a,o)}function ug(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!dg(n,e)&&(vo(n,e)&&vo(e,n)&&fg(n,e)&&(wn(n.prev,n,e.prev)||wn(n,e.prev,e))||jr(n,e)&&wn(n.prev,n,n.next)>0&&wn(e.prev,e,e.next)>0)}function wn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function jr(n,e){return n.x===e.x&&n.y===e.y}function b0(n,e,t,i){let s=Dl(wn(n,e,t)),r=Dl(wn(n,e,i)),a=Dl(wn(t,i,n)),o=Dl(wn(t,i,e));return!!(s!==r&&a!==o||s===0&&Ll(n,t,e)||r===0&&Ll(n,i,e)||a===0&&Ll(t,n,i)||o===0&&Ll(t,e,i))}function Ll(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Dl(n){return n>0?1:n<0?-1:0}function dg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&b0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function vo(n,e){return wn(n.prev,n,n.next)<0?wn(n,e,n.next)>=0&&wn(n,n.prev,e)>=0:wn(n,e,n.prev)<0||wn(n,n.next,e)<0}function fg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function S0(n,e){let t=_u(n.i,n.x,n.y),i=_u(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function wf(n,e,t,i){let s=_u(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function yo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _u(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Mu=class{static triangulate(e,t,i=2){return Qm(e,t,i)}},tr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Af(e),Rf(i,e);let a=e.length;t.forEach(Af);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Rf(i,t[l]);let o=Mu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Af(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Rf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ar=class n extends nn{constructor(e=new Ds([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ft(s,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:mg,w,_=!1,C,P,g,A;if(f){w=f.getSpacedPoints(h),_=!0,d=!1;let ve=f.isCatmullRomCurve3?f.closed:!1;C=f.computeFrenetFrames(h,ve),P=new D,g=new D,A=new D}d||(m=0,p=0,x=0,S=0);let B=o.extractPoints(c),O=B.shape,H=B.holes;if(!tr.isClockWise(O)){O=O.reverse();for(let ve=0,Fe=H.length;ve<Fe;ve++){let Ie=H[ve];tr.isClockWise(Ie)&&(H[ve]=Ie.reverse())}}function ie(ve){let Ie=10000000000000001e-36,Ve=ve[0];for(let Ue=1;Ue<=ve.length;Ue++){let gt=Ue%ve.length,rt=ve[gt],wt=rt.x-Ve.x,It=rt.y-Ve.y,Wt=wt*wt+It*It,Z=Math.max(Math.abs(rt.x),Math.abs(rt.y),Math.abs(Ve.x),Math.abs(Ve.y)),ln=Ie*Z*Z;if(Wt<=ln){ve.splice(gt,1),Ue--;continue}Ve=rt}}ie(O),H.forEach(ie);let N=H.length,W=O;for(let ve=0;ve<N;ve++){let Fe=H[ve];O=O.concat(Fe)}function Y(ve,Fe,Ie){return Fe||bt("ExtrudeGeometry: vec does not exist"),ve.clone().addScaledVector(Fe,Ie)}let te=O.length;function le(ve,Fe,Ie){let Ve,Ue,gt,rt=ve.x-Fe.x,wt=ve.y-Fe.y,It=Ie.x-ve.x,Wt=Ie.y-ve.y,Z=rt*rt+wt*wt,ln=rt*Wt-wt*It;if(Math.abs(ln)>Number.EPSILON){let Lt=Math.sqrt(Z),Zt=Math.sqrt(It*It+Wt*Wt),Ge=Fe.x-wt/Lt,Xt=Fe.y+rt/Lt,dt=Ie.x-Wt/Zt,mt=Ie.y+It/Zt,U=((dt-Ge)*Wt-(mt-Xt)*It)/(rt*Wt-wt*It);Ve=Ge+rt*U-ve.x,Ue=Xt+wt*U-ve.y;let R=Ve*Ve+Ue*Ue;if(R<=2)return new we(Ve,Ue);gt=Math.sqrt(R/2)}else{let Lt=!1;rt>Number.EPSILON?It>Number.EPSILON&&(Lt=!0):rt<-Number.EPSILON?It<-Number.EPSILON&&(Lt=!0):Math.sign(wt)===Math.sign(Wt)&&(Lt=!0),Lt?(Ve=-wt,Ue=rt,gt=Math.sqrt(Z)):(Ve=rt,Ue=wt,gt=Math.sqrt(Z/2))}return new we(Ve/gt,Ue/gt)}let j=[];for(let ve=0,Fe=W.length,Ie=Fe-1,Ve=ve+1;ve<Fe;ve++,Ie++,Ve++)Ie===Fe&&(Ie=0),Ve===Fe&&(Ve=0),j[ve]=le(W[ve],W[Ie],W[Ve]);let J=[],ee,fe=j.concat();for(let ve=0,Fe=N;ve<Fe;ve++){let Ie=H[ve];ee=[];for(let Ve=0,Ue=Ie.length,gt=Ue-1,rt=Ve+1;Ve<Ue;Ve++,gt++,rt++)gt===Ue&&(gt=0),rt===Ue&&(rt=0),ee[Ve]=le(Ie[Ve],Ie[gt],Ie[rt]);J.push(ee),fe=fe.concat(ee)}let $;if(m===0)$=tr.triangulateShape(W,H);else{let ve=[],Fe=[];for(let Ie=0;Ie<m;Ie++){let Ve=Ie/m,Ue=p*Math.cos(Ve*Math.PI/2),gt=x*Math.sin(Ve*Math.PI/2)+S;for(let rt=0,wt=W.length;rt<wt;rt++){let It=Y(W[rt],j[rt],gt);st(It.x,It.y,-Ue),Ve===0&&ve.push(It)}for(let rt=0,wt=N;rt<wt;rt++){let It=H[rt];ee=J[rt];let Wt=[];for(let Z=0,ln=It.length;Z<ln;Z++){let Lt=Y(It[Z],ee[Z],gt);st(Lt.x,Lt.y,-Ue),Ve===0&&Wt.push(Lt)}Ve===0&&Fe.push(Wt)}}$=tr.triangulateShape(ve,Fe)}let V=$.length,q=x+S;for(let ve=0;ve<te;ve++){let Fe=d?Y(O[ve],fe[ve],q):O[ve];_?(g.copy(C.normals[0]).multiplyScalar(Fe.x),P.copy(C.binormals[0]).multiplyScalar(Fe.y),A.copy(w[0]).add(g).add(P),st(A.x,A.y,A.z)):st(Fe.x,Fe.y,0)}for(let ve=1;ve<=h;ve++)for(let Fe=0;Fe<te;Fe++){let Ie=d?Y(O[Fe],fe[Fe],q):O[Fe];_?(g.copy(C.normals[ve]).multiplyScalar(Ie.x),P.copy(C.binormals[ve]).multiplyScalar(Ie.y),A.copy(w[ve]).add(g).add(P),st(A.x,A.y,A.z)):st(Ie.x,Ie.y,u/h*ve)}for(let ve=m-1;ve>=0;ve--){let Fe=ve/m,Ie=p*Math.cos(Fe*Math.PI/2),Ve=x*Math.sin(Fe*Math.PI/2)+S;for(let Ue=0,gt=W.length;Ue<gt;Ue++){let rt=Y(W[Ue],j[Ue],Ve);st(rt.x,rt.y,u+Ie)}for(let Ue=0,gt=H.length;Ue<gt;Ue++){let rt=H[Ue];ee=J[Ue];for(let wt=0,It=rt.length;wt<It;wt++){let Wt=Y(rt[wt],ee[wt],Ve);_?st(Wt.x,Wt.y+w[h-1].y,w[h-1].x+Ie):st(Wt.x,Wt.y,u+Ie)}}}he(),Ze();function he(){let ve=s.length/3;if(d){let Fe=0,Ie=te*Fe;for(let Ve=0;Ve<V;Ve++){let Ue=$[Ve];Ot(Ue[2]+Ie,Ue[1]+Ie,Ue[0]+Ie)}Fe=h+m*2,Ie=te*Fe;for(let Ve=0;Ve<V;Ve++){let Ue=$[Ve];Ot(Ue[0]+Ie,Ue[1]+Ie,Ue[2]+Ie)}}else{for(let Fe=0;Fe<V;Fe++){let Ie=$[Fe];Ot(Ie[2],Ie[1],Ie[0])}for(let Fe=0;Fe<V;Fe++){let Ie=$[Fe];Ot(Ie[0]+te*h,Ie[1]+te*h,Ie[2]+te*h)}}i.addGroup(ve,s.length/3-ve,0)}function Ze(){let ve=s.length/3,Fe=0;Ce(W,Fe),Fe+=W.length;for(let Ie=0,Ve=H.length;Ie<Ve;Ie++){let Ue=H[Ie];Ce(Ue,Fe),Fe+=Ue.length}i.addGroup(ve,s.length/3-ve,1)}function Ce(ve,Fe){let Ie=ve.length;for(;--Ie>=0;){let Ve=Ie,Ue=Ie-1;Ue<0&&(Ue=ve.length-1);for(let gt=0,rt=h+m*2;gt<rt;gt++){let wt=te*gt,It=te*(gt+1),Wt=Fe+Ve+wt,Z=Fe+Ue+wt,ln=Fe+Ue+It,Lt=Fe+Ve+It;tt(Wt,Z,ln,Lt)}}}function st(ve,Fe,Ie){l.push(ve),l.push(Fe),l.push(Ie)}function Ot(ve,Fe,Ie){pt(ve),pt(Fe),pt(Ie);let Ve=s.length/3,Ue=E.generateTopUV(i,s,Ve-3,Ve-2,Ve-1);vt(Ue[0]),vt(Ue[1]),vt(Ue[2])}function tt(ve,Fe,Ie,Ve){pt(ve),pt(Fe),pt(Ve),pt(Fe),pt(Ie),pt(Ve);let Ue=s.length/3,gt=E.generateSideWallUV(i,s,Ue-6,Ue-3,Ue-2,Ue-1);vt(gt[0]),vt(gt[1]),vt(gt[3]),vt(gt[1]),vt(gt[2]),vt(gt[3])}function pt(ve){s.push(l[ve*3+0]),s.push(l[ve*3+1]),s.push(l[ve*3+2])}function vt(ve){r.push(ve.x),r.push(ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return gg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new oc[s.type]().fromJSON(s)),new n(i,e.options)}},mg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new we(r,a),new we(o,l),new we(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],p=e[s*3+1],x=e[s*3+2],S=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new we(a,1-l),new we(c,1-u),new we(d,1-x),new we(S,1-f)]:[new we(o,1-l),new we(h,1-u),new we(p,1-x),new we(m,1-f)]}};function gg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ns=class n extends sr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Di=class n extends sr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},or=class n extends nn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],x=[],S=[],m=[];for(let f=0;f<h;f++){let E=f*d-a;for(let w=0;w<c;w++){let _=w*u-r;x.push(_,-E,0),S.push(0,0,1),m.push(w/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){let w=E+c*f,_=E+c*(f+1),C=E+1+c*(f+1),P=E+1+c*f;p.push(w,_,P),p.push(_,C,P)}this.setIndex(p),this.setAttribute("position",new Ft(x,3)),this.setAttribute("normal",new Ft(S,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ds=class n extends nn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new D,x=new we;for(let S=0;S<=s;S++){for(let m=0;m<=i;m++){let f=r+m/i*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let S=0;S<s;S++){let m=S*(i+1);for(let f=0;f<i;f++){let E=f+m,w=E,_=E+i+1,C=E+i+2,P=E+1;o.push(w,_,P),o.push(_,C,P)}}this.setIndex(o),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ni=class n extends nn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,p=[],x=[],S=[],m=[];for(let f=0;f<=i;f++){let E=[],w=f/i,_=a+w*o,C=e*Math.cos(_),P=Math.sqrt(e*e-C*C),g=0;f===0&&a===0?g=.5/t:f===i&&l===Math.PI&&(g=-.5/t);for(let A=0;A<=t;A++){let B=A/t,O=s+B*r;u.x=-P*Math.cos(O),u.y=C,u.z=P*Math.sin(O),x.push(u.x,u.y,u.z),d.copy(u).normalize(),S.push(d.x,d.y,d.z),m.push(B+g,1-w),E.push(c++)}h.push(E)}for(let f=0;f<i;f++)for(let E=0;E<t;E++){let w=h[f][E+1],_=h[f][E],C=h[f+1][E],P=h[f+1][E+1];(f!==0||a>0)&&p.push(w,_,P),(f!==i-1||l<Math.PI)&&p.push(_,C,P)}this.setIndex(p),this.setAttribute("position",new Ft(x,3)),this.setAttribute("normal",new Ft(S,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},_o=class n extends sr{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},dn=class n extends nn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new D,p=new D,x=new D;for(let S=0;S<=i;S++){let m=a+S/i*o;for(let f=0;f<=s;f++){let E=f/s*r;p.x=(e+t*Math.cos(m))*Math.cos(E),p.y=(e+t*Math.cos(m))*Math.sin(E),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),d.x=e*Math.cos(E),d.y=e*Math.sin(E),x.subVectors(p,d).normalize(),h.push(x.x,x.y,x.z),u.push(f/s),u.push(S/i)}}for(let S=1;S<=i;S++)for(let m=1;m<=s;m++){let f=(s+1)*S+m-1,E=(s+1)*(S-1)+m-1,w=(s+1)*(S-1)+m,_=(s+1)*S+m;l.push(f,E,_),l.push(E,w,_)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Us=class n extends nn{constructor(e=new po(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new we,h=new D,u=[],d=[],p=[],x=[];S(),this.setIndex(x),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(p,2));function S(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),E(),f()}function m(w){h=e.getPointAt(w/t,h);let _=a.normals[w],C=a.binormals[w];for(let P=0;P<=s;P++){let g=P/s*Math.PI*2,A=Math.sin(g),B=-Math.cos(g);l.x=B*_.x+A*C.x,l.y=B*_.y+A*C.y,l.z=B*_.z+A*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let w=1;w<=t;w++)for(let _=1;_<=s;_++){let C=(s+1)*(w-1)+(_-1),P=(s+1)*w+(_-1),g=(s+1)*w+_,A=(s+1)*(w-1)+_;x.push(C,P,A),x.push(P,g,A)}}function E(){for(let w=0;w<=t;w++)for(let _=0;_<=s;_++)c.x=w/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new oc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function mr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Cf(s))s.isRenderTargetTexture?(yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Cf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function jn(n){let e={};for(let t=0;t<n.length;t++){let i=mr(n[t]);for(let s in i)e[s]=i[s]}return e}function Cf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function xg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}var vs={clone:mr,merge:jn},vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vg,this.fragmentShader=yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=xg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Se().setHex(s.value);break;case"v2":this.uniforms[i].value=new we().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new bn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ea=class extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xn=class extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var cc=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=a0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hc=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function kr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Nl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gu:r=e,o=2*t-i;break;case xu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gu:a=e,l=2*i-t;break;case xu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-t)/(s-t),S=x*x,m=S*x,f=-d*m+2*d*S-d*x,E=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*x+1,w=(-1-p)*m+(1.5+p)*S+.5*x,_=p*m-p*S;for(let C=0;C!==o;++C)r[C]=f*a[h+C]+E*a[c+C]+w*a[l+C]+_*a[u+C];return r}},dc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},fc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pc=class extends Fs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(i-t)/(s-t),S=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*S+a[l+m]*x;return r}let d=o*2,p=e-1;for(let x=0;x!==o;++x){let S=a[c+x],m=a[l+x],f=p*d+x*2,E=u[f],w=u[f+1],_=e*d+x*2,C=h[_],P=h[_+1],g=Mg(i,t,E,C,s);r[x]=E0(g,S,w,P,m)}return r}};function E0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function _g(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Mg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=E0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=_g(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kr(t,this.TimeBufferType),this.values=kr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:kr(e.times,Array),values:kr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Nl(e.settings)&&(i.settings={inTangents:kr(e.settings.inTangents,Array),outTangents:kr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xa:t=this.InterpolantFactoryMethodDiscrete;break;case Kl:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth;break;case pu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return yt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return Kl;case this.InterpolantFactoryMethodSmooth:return Bl;case this.InterpolantFactoryMethodBezier:return pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Nl(this.settings)&&(If(this.settings.inTangents,e),If(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Nl(this.settings)&&(Pf(this.settings.inTangents,e),Pf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(bt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(bt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){bt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){bt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&hm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){bt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let x=0;x!==i;++x){let S=t[u+x];if(S!==t[d+x]||S!==t[p+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function If(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Pf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Kl;var Bs=class extends pi{constructor(e,t,i){super(e,t,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Xa;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};mc.prototype.ValueTypeName="color";var gc=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};gc.prototype.ValueTypeName="number";var xc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Gi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Mo=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends pi{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Xa;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};vc.prototype.ValueTypeName="vector";var yc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},T0=new yc,_c=class{constructor(e){this.manager=e!==void 0?e:T0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_c.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends Pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bo=class extends lr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fu=new jt,Lf=new D,Df=new D,So=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lf),Df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(fu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===qr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ul=new D,Fl=new Gi,zi=new D,Eo=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ul,Fl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Fl,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ul,Fl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Fl,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Is=new D,Nf=new we,Uf=new we,qn=class extends Eo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Is.x,Is.y).multiplyScalar(-e/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-e/Is.z)}getViewSize(e,t){return this.getViewBounds(e,Nf,Uf),t.subVectors(Uf,Nf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ga*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bu=class extends So{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}},Si=class extends lr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cr=class extends Eo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Su=class extends So{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new Su}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hr=class extends lr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Hr=-90,Gr=1,ta=class extends Pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(Hr,Gr,e,t);s.layers=this.layers,this.add(s);let r=new qn(Hr,Gr,e,t);r.layers=this.layers,this.add(r);let a=new qn(Hr,Gr,e,t);a.layers=this.layers,this.add(a);let o=new qn(Hr,Gr,e,t);o.layers=this.layers,this.add(o);let l=new qn(Hr,Gr,e,t);l.layers=this.layers,this.add(l);let c=new qn(Hr,Gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Mc=class extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},To=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=bg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function bg(){this._document.hidden===!1&&this.reset()}var Ju="\\[\\]\\.:\\/",Sg=new RegExp("["+Ju+"]","g"),$u="[^"+Ju+"]",Eg="[^"+Ju.replace("\\.","")+"]",Tg=/((?:WC+[\/:])*)/.source.replace("WC",$u),wg=/(WCOD+)?/.source.replace("WCOD",Eg),Ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$u),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$u),Cg=new RegExp("^"+Tg+wg+Ag+Rg+"$"),Ig=["material","materials","bones","map"],Eu=class{constructor(e,t,i){let s=i||mn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(e){let t=Cg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ig.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=Eu;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uS=new Float32Array(1);var id=class id{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};id.prototype.isMatrix2=!0;var Tu=id;function Qu(n,e,t,i){let s=Pg(i);switch(t){case Bu:return n*e;case Rc:return n*e/s.components*s.byteLength;case Cc:return n*e/s.components*s.byteLength;case Hs:return n*e*2/s.components*s.byteLength;case Ic:return n*e*2/s.components*s.byteLength;case Ou:return n*e*3/s.components*s.byteLength;case Fi:return n*e*4/s.components*s.byteLength;case Pc:return n*e*4/s.components*s.byteLength;case No:case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Uc:return Math.max(n,16)*Math.max(e,8)/4;case Lc:case Nc:return Math.max(n,8)*Math.max(e,8)/2;case Fc:case Bc:case zc:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oc:case Oo:case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case eh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case nh:case ih:case sh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rh:case ah:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zo:case oh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pg(n){switch(n){case oi:case Du:return{byteLength:1,components:1};case ra:case Nu:case On:return{byteLength:2,components:1};case wc:case Ac:return{byteLength:2,components:4};case Ui:case Tc:case Ei:return{byteLength:4,components:1};case Uu:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Y0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Dg(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],S=u[p];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++d,u[d]=S)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let S=u[p];n.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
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
#endif`,Fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kg=`#ifdef USE_AOMAP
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
#endif`,Hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gg=`#ifdef USE_BATCHING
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
#endif`,Vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Kg=`#ifdef USE_BUMPMAP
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ix=`#define PI 3.141592653589793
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
} // validated`,sx=`vec3 transformedNormal = objectNormal;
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
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ux=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_x=`#ifdef USE_GRADIENTMAP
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
}`,Mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ex=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tx=`#ifdef USE_ENVMAP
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
#endif`,wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ix=`PhysicalMaterial material;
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
#endif`,Px=`uniform sampler2D dfgLUT;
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
}`,Lx=`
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ux=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vx=`#if defined( USE_POINTS_UV )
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
#endif`,Wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`#ifdef USE_MORPHTARGETS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nv=`#ifdef USE_NORMALMAP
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
#endif`,iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,av=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vv=`float getShadowMask() {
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
}`,yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_v=`#ifdef USE_SKINNING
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
#endif`,Mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,Sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Av=`#ifdef USE_TRANSMISSION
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
#endif`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nv=`uniform sampler2D t2D;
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`uniform float backgroundBlurriness;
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`#include <common>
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
}`,kv=`#if DEPTH_PACKING == 3200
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
}`,Hv=`#define DISTANCE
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
}`,Gv=`#define DISTANCE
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qv=`uniform float scale;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Zv=`#define LAMBERT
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
}`,Jv=`#define LAMBERT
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
}`,$v=`#define MATCAP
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
}`,Qv=`#define MATCAP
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
}`,jv=`#define NORMAL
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
}`,ey=`#define NORMAL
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
}`,ty=`#define PHONG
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
}`,ny=`#define PHONG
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
}`,iy=`#define STANDARD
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
}`,sy=`#define STANDARD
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
}`,ry=`#define TOON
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
}`,ay=`#define TOON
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
}`,oy=`uniform float size;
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,hy=`uniform vec3 color;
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
}`,uy=`uniform float rotation;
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
}`,dy=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Ng,alphahash_pars_fragment:Ug,alphamap_fragment:Fg,alphamap_pars_fragment:Bg,alphatest_fragment:Og,alphatest_pars_fragment:zg,aomap_fragment:kg,aomap_pars_fragment:Hg,batching_pars_vertex:Gg,batching_vertex:Vg,begin_vertex:Wg,beginnormal_vertex:qg,bsdfs:Xg,iridescence_fragment:Yg,bumpmap_pars_fragment:Kg,clipping_planes_fragment:Zg,clipping_planes_pars_fragment:Jg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:Qg,color_fragment:jg,color_pars_fragment:ex,color_pars_vertex:tx,color_vertex:nx,common:ix,defaultnormal_vertex:sx,displacementmap_pars_vertex:rx,displacementmap_vertex:ax,emissivemap_fragment:ox,emissivemap_pars_fragment:lx,colorspace_fragment:cx,colorspace_pars_fragment:hx,envmap_fragment:ux,envmap_common_pars_fragment:dx,envmap_pars_fragment:fx,envmap_pars_vertex:px,envmap_physical_pars_fragment:Tx,envmap_vertex:mx,fog_vertex:gx,fog_pars_vertex:xx,fog_fragment:vx,fog_pars_fragment:yx,gradientmap_pars_fragment:_x,lightmap_pars_fragment:Mx,lights_lambert_fragment:bx,lights_lambert_pars_fragment:Sx,lights_pars_begin:Ex,lights_toon_fragment:wx,lights_toon_pars_fragment:Ax,lights_phong_fragment:Rx,lights_phong_pars_fragment:Cx,lights_physical_fragment:Ix,lights_physical_pars_fragment:Px,lights_fragment_begin:Lx,lights_fragment_maps:Dx,lights_fragment_end:Nx,lightprobes_pars_fragment:Ux,logdepthbuf_fragment:Fx,logdepthbuf_pars_fragment:Bx,logdepthbuf_pars_vertex:Ox,logdepthbuf_vertex:zx,map_fragment:kx,map_pars_fragment:Hx,map_particle_fragment:Gx,map_particle_pars_fragment:Vx,metalnessmap_fragment:Wx,metalnessmap_pars_fragment:qx,morphinstance_vertex:Xx,morphcolor_vertex:Yx,morphnormal_vertex:Kx,morphtarget_pars_vertex:Zx,morphtarget_vertex:Jx,normal_fragment_begin:$x,normal_fragment_maps:Qx,normal_pars_fragment:jx,normal_pars_vertex:ev,normal_vertex:tv,normalmap_pars_fragment:nv,clearcoat_normal_fragment_begin:iv,clearcoat_normal_fragment_maps:sv,clearcoat_pars_fragment:rv,iridescence_pars_fragment:av,opaque_fragment:ov,packing:lv,premultiplied_alpha_fragment:cv,project_vertex:hv,dithering_fragment:uv,dithering_pars_fragment:dv,roughnessmap_fragment:fv,roughnessmap_pars_fragment:pv,shadowmap_pars_fragment:mv,shadowmap_pars_vertex:gv,shadowmap_vertex:xv,shadowmask_pars_fragment:vv,skinbase_vertex:yv,skinning_pars_vertex:_v,skinning_vertex:Mv,skinnormal_vertex:bv,specularmap_fragment:Sv,specularmap_pars_fragment:Ev,tonemapping_fragment:Tv,tonemapping_pars_fragment:wv,transmission_fragment:Av,transmission_pars_fragment:Rv,uv_pars_fragment:Cv,uv_pars_vertex:Iv,uv_vertex:Pv,worldpos_vertex:Lv,background_vert:Dv,background_frag:Nv,backgroundCube_vert:Uv,backgroundCube_frag:Fv,cube_vert:Bv,cube_frag:Ov,depth_vert:zv,depth_frag:kv,distance_vert:Hv,distance_frag:Gv,equirect_vert:Vv,equirect_frag:Wv,linedashed_vert:qv,linedashed_frag:Xv,meshbasic_vert:Yv,meshbasic_frag:Kv,meshlambert_vert:Zv,meshlambert_frag:Jv,meshmatcap_vert:$v,meshmatcap_frag:Qv,meshnormal_vert:jv,meshnormal_frag:ey,meshphong_vert:ty,meshphong_frag:ny,meshphysical_vert:iy,meshphysical_frag:sy,meshtoon_vert:ry,meshtoon_frag:ay,points_vert:oy,points_frag:ly,shadow_vert:cy,shadow_frag:hy,sprite_vert:uy,sprite_frag:dy},je={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},Ji={basic:{uniforms:jn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:jn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:jn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:jn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:jn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new Se(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:jn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:jn([je.points,je.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:jn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:jn([je.common,je.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:jn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:jn([je.sprite,je.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:jn([je.common,je.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:jn([je.lights,je.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Ji.physical={uniforms:jn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var hh={r:0,b:0,g:0},fy=new jt,K0=new Rt;K0.set(-1,0,0,0,1,0,0,0,1);function py(n,e,t,i,s,r){let a=new Se(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function p(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let _=E.backgroundBlurriness>0;w=e.get(w,_)}return w}function x(E){let w=!1,_=p(E);_===null?m(a,o):_&&_.isColor&&(m(_,1),w=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(E,w){let _=p(w);_&&_.isCubeTexture?(c===void 0&&(c=new Qe(new Cn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:mr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,P,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fy.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(K0),c.material.toneMapped=Ht.getTransfer(_.colorSpace)!==Jt,(h!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Qe(new or(2,2),new sn({name:"BackgroundMaterial",uniforms:mr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ht.getTransfer(_.colorSpace)!==Jt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,w){E.getRGB(hh,Zu(n)),t.buffers.color.setClear(hh.r,hh.g,hh.b,w,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,m(a,o)},render:x,addToRenderList:S,dispose:f}}function my(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(H,K,ie,N,W){let Y=!1,te=u(H,N,ie,K);r!==te&&(r=te,c(r.object)),Y=p(H,N,ie,W),Y&&x(H,N,ie,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(H,K,ie,N),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(H){return n.bindVertexArray(H)}function h(H){return n.deleteVertexArray(H)}function u(H,K,ie,N){let W=N.wireframe===!0,Y=i[K.id];Y===void 0&&(Y={},i[K.id]=Y);let te=H.isInstancedMesh===!0?H.id:0,le=Y[te];le===void 0&&(le={},Y[te]=le);let j=le[ie.id];j===void 0&&(j={},le[ie.id]=j);let J=j[W];return J===void 0&&(J=d(l()),j[W]=J),J}function d(H){let K=[],ie=[],N=[];for(let W=0;W<t;W++)K[W]=0,ie[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:ie,attributeDivisors:N,object:H,attributes:{},index:null}}function p(H,K,ie,N){let W=r.attributes,Y=K.attributes,te=0,le=ie.getAttributes();for(let j in le)if(le[j].location>=0){let ee=W[j],fe=Y[j];if(fe===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(fe=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(fe=H.instanceColor)),ee===void 0||ee.attribute!==fe||fe&&ee.data!==fe.data)return!0;te++}return r.attributesNum!==te||r.index!==N}function x(H,K,ie,N){let W={},Y=K.attributes,te=0,le=ie.getAttributes();for(let j in le)if(le[j].location>=0){let ee=Y[j];ee===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(ee=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(ee=H.instanceColor));let fe={};fe.attribute=ee,ee&&ee.data&&(fe.data=ee.data),W[j]=fe,te++}r.attributes=W,r.attributesNum=te,r.index=N}function S(){let H=r.newAttributes;for(let K=0,ie=H.length;K<ie;K++)H[K]=0}function m(H){f(H,0)}function f(H,K){let ie=r.newAttributes,N=r.enabledAttributes,W=r.attributeDivisors;ie[H]=1,N[H]===0&&(n.enableVertexAttribArray(H),N[H]=1),W[H]!==K&&(n.vertexAttribDivisor(H,K),W[H]=K)}function E(){let H=r.newAttributes,K=r.enabledAttributes;for(let ie=0,N=K.length;ie<N;ie++)K[ie]!==H[ie]&&(n.disableVertexAttribArray(ie),K[ie]=0)}function w(H,K,ie,N,W,Y,te){te===!0?n.vertexAttribIPointer(H,K,ie,W,Y):n.vertexAttribPointer(H,K,ie,N,W,Y)}function _(H,K,ie,N){S();let W=N.attributes,Y=ie.getAttributes(),te=K.defaultAttributeValues;for(let le in Y){let j=Y[le];if(j.location>=0){let J=W[le];if(J===void 0&&(le==="instanceMatrix"&&H.instanceMatrix&&(J=H.instanceMatrix),le==="instanceColor"&&H.instanceColor&&(J=H.instanceColor)),J!==void 0){let ee=J.normalized,fe=J.itemSize,$=e.get(J);if($===void 0)continue;let V=$.buffer,q=$.type,he=$.bytesPerElement,Ze=q===n.INT||q===n.UNSIGNED_INT||J.gpuType===Tc;if(J.isInterleavedBufferAttribute){let Ce=J.data,st=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,Ot=J.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let tt=0;tt<j.locationSize;tt++)f(j.location+tt,Ce.meshPerAttribute);H.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let tt=0;tt<j.locationSize;tt++)m(j.location+tt);n.bindBuffer(n.ARRAY_BUFFER,V);for(let tt=0;tt<j.locationSize;tt++)w(j.location+tt,fe/j.locationSize,q,ee,st*he,(Ot+fe/j.locationSize*tt)*he,Ze)}else{if(J.isInstancedBufferAttribute){for(let Ce=0;Ce<j.locationSize;Ce++)f(j.location+Ce,J.meshPerAttribute);H.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ce=0;Ce<j.locationSize;Ce++)m(j.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,V);for(let Ce=0;Ce<j.locationSize;Ce++)w(j.location+Ce,fe/j.locationSize,q,ee,fe*he,fe/j.locationSize*Ce*he,Ze)}}else if(te!==void 0){let ee=te[le];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(j.location,ee);break;case 3:n.vertexAttrib3fv(j.location,ee);break;case 4:n.vertexAttrib4fv(j.location,ee);break;default:n.vertexAttrib1fv(j.location,ee)}}}}E()}function C(){B();for(let H in i){let K=i[H];for(let ie in K){let N=K[ie];for(let W in N){let Y=N[W];for(let te in Y)h(Y[te].object),delete Y[te];delete N[W]}}delete i[H]}}function P(H){if(i[H.id]===void 0)return;let K=i[H.id];for(let ie in K){let N=K[ie];for(let W in N){let Y=N[W];for(let te in Y)h(Y[te].object),delete Y[te];delete N[W]}}delete i[H.id]}function g(H){for(let K in i){let ie=i[K];for(let N in ie){let W=ie[N];if(W[H.id]===void 0)continue;let Y=W[H.id];for(let te in Y)h(Y[te].object),delete Y[te];delete W[H.id]}}}function A(H){for(let K in i){let ie=i[K],N=H.isInstancedMesh===!0?H.id:0,W=ie[N];if(W!==void 0){for(let Y in W){let te=W[Y];for(let le in te)h(te[le].object),delete te[le];delete W[Y]}delete ie[N],Object.keys(ie).length===0&&delete i[K]}}}function B(){O(),a=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:O,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfObject:A,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:m,disableUnusedAttributes:E}}function gy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Fi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let A=g===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==oi&&g!==Ei&&!A&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:_,maxSamples:C,samples:P}}function vy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ii,o=new Rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,S=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let E=r?0:i,w=E*4,_=f.clippingState||null;l.value=_,_=h(x,d,w,p);for(let C=0;C!==w;++C)_[C]=t[C];f.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,x){let S=u!==null?u.length:0,m=null;if(S!==0){if(m=l.value,x!==!0||m===null){let f=p+S*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,_=p;w!==S;++w,_+=4)a.copy(u[w]).applyMatrix4(E,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var Go=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ao(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:fs});r.uniforms.tEquirect.value=t;let a=new Qe(s,r),o=t.minFilter;return t.minFilter===ps&&(t.minFilter=ni),new ta(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},w0=256,yy=3,_y=20,Z0=256,J0=16,My=3,by=new D,Sy=new Se,Gs=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ta(1,10,null),this._boxMesh=new Qe(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=by}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(Sy));let m=new ta(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=x,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=C0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(w0,qu(e))}_fromTexture(e,t){e.mapping===fr||e.mapping===sa?this._setSize(e.image.length===0?w0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=A0(e,!1,!1),i=Math.log2(e)-yy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=A0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fr||e.mapping===sa?(this._cubemapMaterial===null&&(this._cubemapMaterial=C0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=R0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ey(),this._integrationMaterial=Ty());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/J0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-My)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Z0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function A0(n,e,t){return new Go(n,{minFilter:ps,generateMipmaps:e,type:On,colorSpace:Ya,depthBuffer:t})}function Vo(n,e,t){return new sn({name:n,uniforms:e,vertexShader:Bt.cube_vert,fragmentShader:t,side:Zn,blending:fs,depthTest:!1,depthWrite:!1})}function Ey(){return Vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Z0}u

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
	`)}function Ty(){return Vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:J0}},`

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
	`)}function wy(){return Vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_y}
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
	`)}function R0(){return Vo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function C0(){return Vo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ay(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===ks||p===Sc)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let S=new Go(x.height);return S.fromEquirectangularTexture(n,d),e.set(d,S),d.addEventListener("dispose",c),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,x=p===ks||p===Sc,S=p===fr||p===sa;if(x||S){let m=t.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Gs(n)),m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let E=d.image;return x&&E&&E.height>0||S&&E&&l(E)?(i===null&&(i=new Gs(n)),m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===ks?d.mapping=fr:p===Sc&&(d.mapping=sa),d}function l(d){let p=0,x=6;for(let S=0;S<x;S++)d[S]!==void 0&&p++;return p===x}function c(d){let p=d.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Ry(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ha("WebGLRenderer: "+i+" extension not supported."),s}}}function Cy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(e.remove(S),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(x){let S=x.attributes;for(let m in S)e.update(S[m],n.ARRAY_BUFFER)}function u(x){let S=x.index,m=x.attributes.position,f=0;if(m===void 0)return;let E=S!==null?S.array.length:m.array.length/3-1,w=m.count>=65535?to:eo,_=new w(Math.ceil(E/3)*6,1),C=_.array;if(S!==null){let g=S.array;f=S.version;for(let A=0,B=0;A<E;A+=3){let O=g[A+0],H=g[A+1],K=g[A+2];C[B++]=O,C[B++]=H,C[B++]=H,C[B++]=K,C[B++]=K,C[B++]=O}}else{f=m.version;for(let g=0,A=0;g<E;g+=3){let B=g+0,O=g+1,H=g+2;C[A++]=B,C[A++]=O,C[A++]=O,C[A++]=H,C[A++]=H,C[A++]=B}}_.version=f;let P=r.get(x);P&&e.remove(P),r.set(x,_)}function d(x){let S=r.get(x);if(S){let m=x.index;m!==null&&S.version<m.version&&u(x)}else u(x);return r.get(x)}function p(){for(let x in s){let S=s[x].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Iy(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*a,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let S=0;for(let m=0;m<p;m++)S+=d[m];t.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Py(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:bt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ly(n,e,t){let i=new WeakMap,s=new bn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let B=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",B)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],w=0;p===!0&&(w=1),x===!0&&(w=2),S===!0&&(w=3);let _=o.attributes.position.count*w,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let P=new Float32Array(_*C*4*u),g=new $a(P,_,C,u);g.type=Ei,g.needsUpdate=!0;let A=w*4;for(let O=0;O<u;O++){let H=m[O],K=f[O],ie=E[O],N=_*C*4*O;for(let W=0;W<H.count;W++){let Y=W*A;p===!0&&(s.fromBufferAttribute(H,W),P[N+Y+0]=s.x,P[N+Y+1]=s.y,P[N+Y+2]=s.z,P[N+Y+3]=0),x===!0&&(s.fromBufferAttribute(K,W),P[N+Y+4]=s.x,P[N+Y+5]=s.y,P[N+Y+6]=s.z,P[N+Y+7]=0),S===!0&&(s.fromBufferAttribute(ie,W),P[N+Y+8]=s.x,P[N+Y+9]=s.y,P[N+Y+10]=s.z,P[N+Y+11]=ie.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new we(_,C)},i.set(o,d),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Dy(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ny={[Ao]:"LINEAR_TONE_MAPPING",[Ro]:"REINHARD_TONE_MAPPING",[Co]:"CINEON_TONE_MAPPING",[dr]:"ACES_FILMIC_TONE_MAPPING",[Po]:"AGX_TONE_MAPPING",[Lo]:"NEUTRAL_TONE_MAPPING",[Io]:"CUSTOM_TONE_MAPPING"};function Uy(n,e,t,i,s,r){let a=new In(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new nn;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let u=new ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Qe(h,u),p=new cr(-1,1,1,-1,0,1),x=null,S=null,m=!1,f,E=null,w=[],_=!1;this.setSize=function(C,P){a.setSize(C,P),o!==null&&o.setSize(C,P),l!==null&&l.setSize(C,P);for(let g=0;g<w.length;g++){let A=w[g];A.setSize&&A.setSize(C,P)}},this.setEffects=function(C){w=C,_=w.length>0&&w[0].isRenderPass===!0;let P=a.width,g=a.height;w.length>0&&o===null&&(o=new In(P,g,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new In(P,g,{type:On,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&w.some(B=>B.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new hs(P,g),r===!0&&(c.format=ms,c.type=pr)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let B=0;B<w.length;B++){let O=w[B];O.setSize&&O.setSize(P,g),A&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(C,P){if(m||C.toneMapping===Xi&&w.length===0)return!1;if(E=P,P!==null){let g=P.width,A=P.height;(a.width!==g||a.height!==A)&&this.setSize(g,A)}return _===!1&&C.setRenderTarget(a),f=C.toneMapping,C.toneMapping=Xi,!0},this.hasRenderPass=function(){return _},this.end=function(C,P){C.toneMapping=f,m=!0;let g=a,A=o;for(let B=0;B<w.length;B++){let O=w[B];O.enabled!==!1&&(O.render(C,A,g,P),O.needsSwap!==!1&&(g=A,A=A===o?l:o))}if(x!==C.outputColorSpace||S!==C.toneMapping){x=C.outputColorSpace,S=C.toneMapping,u.defines={},Ht.getTransfer(x)===Jt&&(u.defines.SRGB_TRANSFER="");let B=Ny[S];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,C.setRenderTarget(E),C.render(d,p),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var $0=new ii,Q0=new hs(1,1),j0=new oo(1),ep=new $a,tp=new $l,np=new ao,I0=[],P0=[],L0=new Float32Array(16),D0=new Float32Array(9),N0=new Float32Array(4);function oa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=I0[s];if(r===void 0&&(r=new Float32Array(s),I0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function zn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fh(n,e){let t=P0[e];t===void 0&&(t=new Int32Array(e),P0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Fy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2fv(this.addr,e),kn(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zn(t,e))return;n.uniform3fv(this.addr,e),kn(t,e)}}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4fv(this.addr,e),kn(t,e)}}function ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,i))return;N0.set(i),n.uniformMatrix2fv(this.addr,!1,N0),kn(t,i)}}function Hy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,i))return;D0.set(i),n.uniformMatrix3fv(this.addr,!1,D0),kn(t,i)}}function Gy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,i))return;L0.set(i),n.uniformMatrix4fv(this.addr,!1,L0),kn(t,i)}}function Vy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2iv(this.addr,e),kn(t,e)}}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;n.uniform3iv(this.addr,e),kn(t,e)}}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4iv(this.addr,e),kn(t,e)}}function Yy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2uiv(this.addr,e),kn(t,e)}}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;n.uniform3uiv(this.addr,e),kn(t,e)}}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4uiv(this.addr,e),kn(t,e)}}function ph(n){return n.version===0&&(n.compareFunction=Hu,n.needsUpdate=!0),n}function $y(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ph(Q0):r=$0,t.setTexture2D(e||r,s)}function Qy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tp,s)}function jy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ph(j0):r=np,t.setTextureCube(e||r,s)}function e1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ep,s)}function t1(n){switch(n){case 5126:return Fy;case 35664:return By;case 35665:return Oy;case 35666:return zy;case 35674:return ky;case 35675:return Hy;case 35676:return Gy;case 5124:case 35670:return Vy;case 35667:case 35671:return Wy;case 35668:case 35672:return qy;case 35669:case 35673:return Xy;case 5125:return Yy;case 36294:return Ky;case 36295:return Zy;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return e1}}function n1(n,e){n.uniform1fv(this.addr,e)}function i1(n,e){let t=oa(e,this.size,2);n.uniform2fv(this.addr,t)}function s1(n,e){let t=oa(e,this.size,3);n.uniform3fv(this.addr,t)}function r1(n,e){let t=oa(e,this.size,4);n.uniform4fv(this.addr,t)}function a1(n,e){let t=oa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function o1(n,e){let t=oa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function l1(n,e){let t=oa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function c1(n,e){n.uniform1iv(this.addr,e)}function h1(n,e){n.uniform2iv(this.addr,e)}function u1(n,e){n.uniform3iv(this.addr,e)}function d1(n,e){n.uniform4iv(this.addr,e)}function f1(n,e){n.uniform1uiv(this.addr,e)}function p1(n,e){n.uniform2uiv(this.addr,e)}function m1(n,e){n.uniform3uiv(this.addr,e)}function g1(n,e){n.uniform4uiv(this.addr,e)}function x1(n,e,t){let i=this.cache,s=e.length,r=fh(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ph(Q0):a=$0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function v1(n,e,t){let i=this.cache,s=e.length,r=fh(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||tp,r[a])}function y1(n,e,t){let i=this.cache,s=e.length,r=fh(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ph(j0):a=np;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function _1(n,e,t){let i=this.cache,s=e.length,r=fh(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ep,r[a])}function M1(n){switch(n){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return r1;case 35674:return a1;case 35675:return o1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return h1;case 35668:case 35672:return u1;case 35669:case 35673:return d1;case 5125:return f1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return _1}}var ad=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=t1(t.type)}},od=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M1(t.type)}},ld=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},sd=/(\w+)(\])?(\[|\.)?/g;function U0(n,e){n.seq.push(e),n.map[e.id]=e}function b1(n,e,t){let i=n.name,s=i.length;for(sd.lastIndex=0;;){let r=sd.exec(i),a=sd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){U0(t,c===void 0?new ad(o,n,e):new od(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new ld(o),U0(t,u)),t=u}}}var aa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);b1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function F0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var S1=37297,E1=0;function T1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var B0=new Rt;function w1(n){Ht._getMatrix(B0,Ht.workingColorSpace,n);let e=`mat3( ${B0.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(n)){case Ka:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return yt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function O0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+T1(n.getShaderSource(e),o)}else return r}function A1(n,e){let t=w1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var R1={[Ao]:"Linear",[Ro]:"Reinhard",[Co]:"Cineon",[dr]:"ACESFilmic",[Po]:"AgX",[Lo]:"Neutral",[Io]:"Custom"};function C1(n,e){let t=R1[e];return t===void 0?(yt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uh=new D;function I1(){Ht.getLuminanceCoefficients(uh);let n=uh.x.toFixed(4),e=uh.y.toFixed(4),t=uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function L1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ho(n){return n!==""}function z0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function k0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var N1=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(n){return n.replace(N1,U1)}function U1(n,e){let t=Bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cd(t)}var F1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function H0(n){return n.replace(F1,B1)}function B1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function G0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var O1={[wo]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};function z1(n){return O1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var k1={[sa]:"ENVMAP_MODE_REFRACTION"};function H1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":k1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G1={[Pu]:"ENVMAP_BLENDING_MULTIPLY",[i0]:"ENVMAP_BLENDING_MIX",[s0]:"ENVMAP_BLENDING_ADD"};function V1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":G1[n.combine]||"ENVMAP_BLENDING_NONE"}function W1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=z1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=H1(t),u=V1(t),d=P1(t),p=L1(r),x=s.createProgram(),S,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ho).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ho).join(`
`),m.length>0&&(m+=`
`)):(S=[G0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),m=[G0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Bt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?C1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,A1("linearToOutputTexel",t.outputColorSpace),I1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),a=cd(a),a=z0(a,t),a=k0(a,t),o=cd(o),o=z0(o,t),o=k0(o,t),a=H0(a),o=H0(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=f+S+a,w=f+m+o,_=F0(s,s.VERTEX_SHADER,E),C=F0(s,s.FRAGMENT_SHADER,w);s.attachShader(x,_),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(O){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(x)||"",K=s.getShaderInfoLog(_)||"",ie=s.getShaderInfoLog(C)||"",N=H.trim(),W=K.trim(),Y=ie.trim(),te=!0,le=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,_,C);else{let j=O0(s,_,"vertex"),J=O0(s,C,"fragment");bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+N+`
`+j+`
`+J)}else N!==""?yt("WebGLProgram: Program Info Log:",N):(W===""||Y==="")&&(le=!1);le&&(O.diagnostics={runnable:te,programLog:N,vertexShader:{log:W,prefix:S},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(_),s.deleteShader(C),g=new aa(s,x),A=D1(s,x)}let g;this.getUniforms=function(){return g===void 0&&P(this),g};let A;this.getAttributes=function(){return A===void 0&&P(this),A};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(x,S1)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=E1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=C,this}var q1=0,hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ud(e),t.set(e,i)),i}},ud=class{constructor(e){this.id=q1++,this.code=e,this.usedTimes=0}};function X1(n){return n===Hs||n===Oo||n===zo}function Y1(n,e,t,i,s,r){let a=new Qa,o=new hd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,A,B,O,H,K){let ie=O.fog,N=H.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?O.environment:null,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,te=e.get(g.envMap||W,Y),le=d[g.type],j=i.precision;g.precision!==null&&(j=i.getMaxPrecision(g.precision),j!==g.precision&&yt("WebGLProgram.getParameters:",g.precision,"not supported, using",j,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ee=J!==void 0?J.length:0,fe=0;N.morphAttributes.position!==void 0&&(fe=1),N.morphAttributes.normal!==void 0&&(fe=2),N.morphAttributes.color!==void 0&&(fe=3);let $,V,q,he;if(le){let z=Ji[le];$=z.vertexShader,V=z.fragmentShader}else{$=g.vertexShader,V=g.fragmentShader;let z=o.getVertexShaderStage(g),Q=o.getFragmentShaderStage(g);o.update(g,z,Q),q=z.id,he=Q.id}let Ze=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),st=H.isInstancedMesh===!0,Ot=H.isBatchedMesh===!0,tt=!!g.map,pt=!!g.matcap,vt=!!te,ve=vt&&te.isPMREMTexture===!0,Fe=!!g.aoMap,Ie=!!g.lightMap,Ve=!!g.bumpMap&&g.wireframe===!1,Ue=!!g.normalMap,gt=!!g.displacementMap,rt=!!g.emissiveMap,wt=!!g.metalnessMap,It=!!g.roughnessMap,Wt=g.anisotropy>0,Z=g.clearcoat>0,ln=g.diffuseRoughness>0,Lt=g.dispersion>0,Zt=g.retroreflectivity>0,Ge=g.iridescence>0,Xt=g.sheen>0,dt=g.transmission>0,mt=Wt&&!!g.anisotropyMap,U=Z&&!!g.clearcoatMap,R=Z&&!!g.clearcoatNormalMap,ne=Z&&!!g.clearcoatRoughnessMap,Ae=ln&&!!g.diffuseRoughnessMap,ge=Ge&&!!g.iridescenceMap,He=Ge&&!!g.iridescenceThicknessMap,Be=Xt&&!!g.sheenColorMap,pe=Xt&&!!g.sheenRoughnessMap,me=!!g.specularMap,Xe=!!g.specularColorMap,F=!!g.specularIntensityMap,ue=dt&&!!g.transmissionMap,de=dt&&!!g.thicknessMap,Oe=!!g.gradientMap,Pe=!!g.alphaMap,ze=g.alphaTest>0,ct=!!g.alphaHash,Et=!!g.extensions,v=Xi;g.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(v=n.toneMapping);let b=ve?te.isCompressedCubeTexture?te.image[0].mipmaps:te.mipmaps:null,T={shaderID:le,shaderType:g.type,shaderName:g.name,vertexShader:$,fragmentShader:V,defines:g.defines,customVertexShaderID:q,customFragmentShaderID:he,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:j,batching:Ot,batchingColor:Ot&&H._colorsTexture!==null,instancing:st,instancingColor:st&&H.instanceColor!==null,instancingMorph:st&&H.morphTexture!==null,outputColorSpace:Ze===null?n.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:tt,matcap:pt,envMap:vt,envMapMode:vt&&te.mapping,envMapPMREM:ve,envMapMaxLod:ve?b.length-1:null,envMapSize:ve?b[0].width:null,aoMap:Fe,lightMap:Ie,bumpMap:Ve,normalMap:Ue,displacementMap:gt,emissiveMap:rt,normalMapObjectSpace:Ue&&g.normalMapType===o0,normalMapTangentSpace:Ue&&g.normalMapType===lh,packedNormalMap:Ue&&g.normalMapType===lh&&X1(g.normalMap.format),metalnessMap:wt,roughnessMap:It,anisotropy:Wt,anisotropyMap:mt,clearcoat:Z,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:ne,diffuseRoughness:ln,diffuseRoughnessMap:Ae,dispersion:Lt,retroreflection:Zt,iridescence:Ge,iridescenceMap:ge,iridescenceThicknessMap:He,sheen:Xt,sheenColorMap:Be,sheenRoughnessMap:pe,specularMap:me,specularColorMap:Xe,specularIntensityMap:F,transmission:dt,transmissionMap:ue,thicknessMap:de,gradientMap:Oe,opaque:g.transparent===!1&&g.blending===ia&&g.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ze,alphaHash:ct,combine:g.combine,mapUv:tt&&p(g.map.channel),aoMapUv:Fe&&p(g.aoMap.channel),lightMapUv:Ie&&p(g.lightMap.channel),bumpMapUv:Ve&&p(g.bumpMap.channel),normalMapUv:Ue&&p(g.normalMap.channel),displacementMapUv:gt&&p(g.displacementMap.channel),emissiveMapUv:rt&&p(g.emissiveMap.channel),metalnessMapUv:wt&&p(g.metalnessMap.channel),roughnessMapUv:It&&p(g.roughnessMap.channel),anisotropyMapUv:mt&&p(g.anisotropyMap.channel),clearcoatMapUv:U&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:He&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:pe&&p(g.sheenRoughnessMap.channel),specularMapUv:me&&p(g.specularMap.channel),specularColorMapUv:Xe&&p(g.specularColorMap.channel),specularIntensityMapUv:F&&p(g.specularIntensityMap.channel),transmissionMapUv:ue&&p(g.transmissionMap.channel),thicknessMapUv:de&&p(g.thicknessMap.channel),alphaMapUv:Pe&&p(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ue||Wt),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!N.attributes.uv&&(tt||Pe),fog:!!ie,useFog:g.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&Ue===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:fe,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:K.filter(z=>z.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:v,decodeVideoTexture:tt&&g.map.isVideoTexture===!0&&Ht.getTransfer(g.map.colorSpace)===Jt,decodeVideoTextureEmissive:rt&&g.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(g.emissiveMap.colorSpace)===Jt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===vn,flipSided:g.side===Zn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Et&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&g.extensions.multiDraw===!0||Ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return T.vertexUv1s=l.has(1),T.vertexUv2s=l.has(2),T.vertexUv3s=l.has(3),l.clear(),T}function S(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let B in g.defines)A.push(B),A.push(g.defines[B]);return g.isRawShaderMaterial===!1&&(m(A,g),f(A,g),A.push(n.outputColorSpace)),A.push(g.customProgramCacheKey),A.join()}function m(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapPMREM),g.push(A.envMapMaxLod),g.push(A.envMapSize),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.diffuseRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbes),g.push(A.numLightProbeGrids),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function f(g,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function E(g){let A=d[g.type],B;if(A){let O=Ji[A];B=vs.clone(O.uniforms)}else B=g.uniforms;return B}function w(g,A){let B=h.get(A);return B!==void 0?++B.usedTimes:(B=new W1(n,A,g,s),c.push(B),h.set(A,B)),B}function _(g){if(--g.usedTimes===0){let A=c.indexOf(g);c[A]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function P(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:E,acquireProgram:w,releaseProgram:_,releaseShaderCache:C,programs:c,dispose:P}}function K1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Z1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function V0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function W0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,x,S,m,f){let E=n[e];return E===void 0?(E={id:d.id,object:d,geometry:p,material:x,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:f},n[e]=E):(E.id=d.id,E.object=d,E.geometry=p,E.material=x,E.materialVariant=a(d),E.groupOrder=S,E.renderOrder=d.renderOrder,E.z=m,E.group=f),e++,E}function l(d,p,x,S,m,f,E){E.reversedDepth===!0&&(m=-m);let w=o(d,p,x,S,m,f);x.transmission>0?i.push(w):x.transparent===!0?s.push(w):t.push(w)}function c(d,p,x,S,m,f){let E=o(d,p,x,S,m,f);x.transmission>0?i.unshift(E):x.transparent===!0?s.unshift(E):t.unshift(E)}function h(d,p){t.length>1&&t.sort(d||Z1),i.length>1&&i.sort(p||V0),s.length>1&&s.sort(p||V0)}function u(){for(let d=e,p=n.length;d<p;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function J1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new W0,n.set(i,[a])):s>=r.length?(a=new W0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function $1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Se};break;case"SpotLight":t={position:new D,direction:new D,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Q1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var j1=0;function e_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function t_(n){let e=new $1,t=Q1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new jt,a=new jt;function o(c){let h=0,u=0,d=0;for(let K=0;K<9;K++)i.probe[K].set(0,0,0);let p=0,x=0,S=0,m=0,f=0,E=0,w=0,_=0,C=0,P=0,g=0,A=0,B=0,O=0;c.sort(e_);for(let K=0,ie=c.length;K<ie;K++){let N=c[K],W=N.color,Y=N.intensity,te=N.distance,le=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Hs?le=N.shadow.map.texture:le=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=W.r*Y,u+=W.g*Y,d+=W.b*Y;else if(N.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(N.sh.coefficients[j],Y);O++}else if(N.isSunLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,ee=t.get(N);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[x]=ee,i.sunShadowMap[x]=le;let fe=J.getViewportCount();for(let $=0;$<fe;$++)i.sunShadowMatrix[S+$]=J.getMatrix($),i.sunShadowCascade[S+$]=J._cascadeData[$];S+=fe,x++}i.sun[p]=j,p++}else if(N.isDirectionalLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,ee=t.get(N);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,i.directionalShadow[m]=ee,i.directionalShadowMap[m]=le,i.directionalShadowMatrix[m]=N.shadow.matrix,C++}i.directional[m]=j,m++}else if(N.isSpotLight){let j=e.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(W).multiplyScalar(Y),j.distance=te,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,i.spot[E]=j;let J=N.shadow;if(N.map&&(i.spotLightMap[A]=N.map,A++,J.updateMatrices(N),N.castShadow&&B++),i.spotLightMatrix[E]=J.matrix,N.castShadow){let ee=t.get(N);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,i.spotShadow[E]=ee,i.spotShadowMap[E]=le,g++}E++}else if(N.isRectAreaLight){let j=e.get(N);j.color.copy(W).multiplyScalar(Y),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),i.rectArea[w]=j,w++}else if(N.isPointLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let J=N.shadow,ee=t.get(N);ee.shadowIntensity=J.intensity,ee.shadowBias=J.bias,ee.shadowNormalBias=J.normalBias,ee.shadowRadius=J.radius,ee.shadowMapSize=J.mapSize,ee.shadowCameraNear=J.camera.near,ee.shadowCameraFar=J.camera.far,i.pointShadow[f]=ee,i.pointShadowMap[f]=le,i.pointShadowMatrix[f]=N.shadow.matrix,P++}i.point[f]=j,f++}else if(N.isHemisphereLight){let j=e.get(N);j.skyColor.copy(N.color).multiplyScalar(Y),j.groundColor.copy(N.groundColor).multiplyScalar(Y),i.hemi[_]=j,_++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=je.LTC_FLOAT_1,i.rectAreaLTC2=je.LTC_FLOAT_2):(i.rectAreaLTC1=je.LTC_HALF_1,i.rectAreaLTC2=je.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let H=i.hash;(H.sunLength!==p||H.directionalLength!==m||H.pointLength!==f||H.spotLength!==E||H.rectAreaLength!==w||H.hemiLength!==_||H.numSunShadows!==x||H.numDirectionalShadows!==C||H.numPointShadows!==P||H.numSpotShadows!==g||H.numSpotMaps!==A||H.numLightProbes!==O)&&(i.sun.length=p,i.directional.length=m,i.spot.length=E,i.rectArea.length=w,i.point.length=f,i.hemi.length=_,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+A-B,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=O,H.sunLength=p,H.directionalLength=m,H.pointLength=f,H.spotLength=E,H.rectAreaLength=w,H.hemiLength=_,H.numSunShadows=x,H.numDirectionalShadows=C,H.numPointShadows=P,H.numSpotShadows=g,H.numSpotMaps=A,H.numLightProbes=O,i.version=j1++)}function l(c,h){let u=0,d=0,p=0,x=0,S=0,m=0,f=h.matrixWorldInverse;for(let E=0,w=c.length;E<w;E++){let _=c[E];if(_.isSunLight){let C=i.sun[u];C.direction.setFromMatrixPosition(_.matrixWorld),C.direction.transformDirection(f),u++}else if(_.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),d++}else if(_.isSpotLight){let C=i.spot[x];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),x++}else if(_.isRectAreaLight){let C=i.rectArea[S];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(f),a.identity(),r.copy(_.matrixWorld),r.premultiply(f),a.extractRotation(r),C.halfWidth.set(_.width*.5,0,0),C.halfHeight.set(0,_.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(_.isPointLight){let C=i.point[p];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(_.matrixWorld),C.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function q0(n){let e=new t_(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function n_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new q0(n),e.set(s,[o])):r>=a.length?(o=new q0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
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
}`,r_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],a_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],X0=new jt,ko=new D,rd=new D;function o_(n,e,t){let i=new Ps,s=new we,r=new we,a=new bn,o=new cc,l=new hc,c={},h=t.maxTextureSize,u={[zs]:Zn,[Zn]:zs,[vn]:vn},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:i_,fragmentShader:s_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new nn;x.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Qe(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let f=this.type;this.render=function(P,g,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;this.type===Of&&(yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wo);let B=n.getRenderTarget(),O=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),K=n.state;K.setBlending(fs),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let ie=f!==this.type;ie&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(W=>W.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,W=P.length;N<W;N++){let Y=P[N],te=Y.shadow;if(te===void 0){yt("WebGLShadowMap:",Y,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let le=te.getFrameExtents();s.multiply(le),r.copy(te.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,te.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,te.mapSize.y=r.y));let j=n.state.buffers.depth.getReversed();if(te.camera._reversedDepth=j,te.map===null||ie===!0){if(te.map!==null&&(te.map.depthTexture!==null&&(te.map.depthTexture.dispose(),te.map.depthTexture=null),te.map.dispose()),this.type===na){if(Y.isPointLight){yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}te.map=new In(s.x,s.y,{format:Hs,type:On,minFilter:ni,magFilter:ni,generateMipmaps:!1}),te.map.texture.name=Y.name+".shadowMap",te.map.depthTexture=new hs(s.x,s.y,Ei),te.map.depthTexture.name=Y.name+".shadowMapDepth",te.map.depthTexture.format=cs,te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=Xn,te.map.depthTexture.magFilter=Xn}else Y.isPointLight?(te.map=new Go(s.x),te.map.depthTexture=new oo(s.x,Ui)):(te.map=new In(s.x,s.y),te.map.depthTexture=new hs(s.x,s.y,Ui)),te.map.depthTexture.name=Y.name+".shadowMap",te.map.depthTexture.format=cs,this.type===wo?(te.map.depthTexture.compareFunction=j?ku:zu,te.map.depthTexture.minFilter=ni,te.map.depthTexture.magFilter=ni):(te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=Xn,te.map.depthTexture.magFilter=Xn);te.camera.updateProjectionMatrix()}te.map.isWebGLCubeRenderTarget!==!0&&(te.map.width!==s.x||te.map.height!==s.y)&&te.map.setSize(s.x,s.y);let J=te.map.isWebGLCubeRenderTarget?6:te.getViewportCount();Y.isPointLight!==!0&&te.updateMatrices(Y,A);let ee=(te.camera.layers.mask&4294967294)!==0?te.camera.layers:A.layers;for(let fe=0;fe<J;fe++){let $=te.getCamera(fe);if(Y.isPointLight){let V=te.camera,q=te.matrix,he=Y.distance||V.far;he!==V.far&&(V.far=he,V.updateProjectionMatrix()),ko.setFromMatrixPosition(Y.matrixWorld),V.position.copy(ko),rd.copy(V.position),rd.add(r_[fe]),V.up.copy(a_[fe]),V.lookAt(rd),V.updateMatrixWorld(),q.makeTranslation(-ko.x,-ko.y,-ko.z),X0.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),te._frustum.setFromProjectionMatrix(X0,V.coordinateSystem,V.reversedDepth)}if(te.map.isWebGLCubeRenderTarget)n.setRenderTarget(te.map,fe),n.clear();else{fe===0&&(n.setRenderTarget(te.map),n.clear());let V=te.getViewport(fe);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),K.viewport(a)}i=te.getFrustum(fe),_(g,A,$,Y,ee,this.type)}te.isPointLightShadow!==!0&&this.type===na&&E(te,A),te.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(B,O,H)};function E(P,g){let A=e.update(S);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null?P.mapPass=new In(s.x,s.y,{format:Hs,type:On}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),d.uniforms.shadow_pass.value=P.map.depthTexture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(g,null,A,d,S,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value.set(P.map.width,P.map.height),p.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(g,null,A,p,S,null)}function w(P,g,A,B){let O=null,H=A.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(H!==void 0)O=H;else if(O=A.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let K=O.uuid,ie=g.uuid,N=c[K];N===void 0&&(N={},c[K]=N);let W=N[ie];W===void 0&&(W=O.clone(),N[ie]=W,g.addEventListener("dispose",C)),O=W}if(O.visible=g.visible,O.wireframe=g.wireframe,B===na?O.side=g.shadowSide!==null?g.shadowSide:g.side:O.side=g.shadowSide!==null?g.shadowSide:u[g.side],O.alphaMap=g.alphaMap,O.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,O.map=g.map,O.clipShadows=g.clipShadows,O.clippingPlanes=g.clippingPlanes,O.clipIntersection=g.clipIntersection,O.displacementMap=g.displacementMap,O.displacementScale=g.displacementScale,O.displacementBias=g.displacementBias,O.wireframeLinewidth=g.wireframeLinewidth,O.linewidth=g.linewidth,A.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let K=n.properties.get(O);K.light=A}return O}function _(P,g,A,B,O,H){if(P.visible===!1)return;if(P.layers.test(O)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&H===na)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,P.matrixWorld);let N=e.update(P),W=P.material;if(Array.isArray(W)){let Y=N.groups;for(let te=0,le=Y.length;te<le;te++){let j=Y[te],J=W[j.materialIndex];if(J&&J.visible){let ee=w(P,J,B,H);P.onBeforeShadow(n,P,g,A,N,ee,j),n.renderBufferDirect(A,null,N,ee,P,j),P.onAfterShadow(n,P,g,A,N,ee,j)}}}else if(W.visible){let Y=w(P,W,B,H);P.onBeforeShadow(n,P,g,A,N,Y,null),n.renderBufferDirect(A,null,N,Y,P,null),P.onAfterShadow(n,P,g,A,N,Y,null)}}let ie=P.children;for(let N=0,W=ie.length;N<W;N++)_(ie[N],g,A,B,O,H)}function C(P){P.target.removeEventListener("dispose",C);for(let A in c){let B=c[A],O=P.target.uuid;O in B&&(B[O].dispose(),delete B[O])}}}function l_(n,e){function t(){let F=!1,ue=new bn,de=null,Oe=new bn(0,0,0,0);return{setMask:function(Pe){de!==Pe&&!F&&(n.colorMask(Pe,Pe,Pe,Pe),de=Pe)},setLocked:function(Pe){F=Pe},setClear:function(Pe,ze,ct,Et,v){v===!0&&(Pe*=Et,ze*=Et,ct*=Et),ue.set(Pe,ze,ct,Et),Oe.equals(ue)===!1&&(n.clearColor(Pe,ze,ct,Et),Oe.copy(ue))},reset:function(){F=!1,de=null,Oe.set(-1,0,0,0)}}}function i(){let F=!1,ue=!1,de=null,Oe=null,Pe=null;return{setReversed:function(ze){if(ue!==ze){let ct=e.get("EXT_clip_control");ze?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),ue=ze;let Et=Pe;Pe=null,this.setClear(Et)}},getReversed:function(){return ue},setTest:function(ze){ze?Ce(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(ze){de!==ze&&!F&&(n.depthMask(ze),de=ze)},setFunc:function(ze){if(ue&&(ze=x0[ze]),Oe!==ze){switch(ze){case zl:n.depthFunc(n.NEVER);break;case kl:n.depthFunc(n.ALWAYS);break;case Hl:n.depthFunc(n.LESS);break;case Wr:n.depthFunc(n.LEQUAL);break;case Gl:n.depthFunc(n.EQUAL);break;case Vl:n.depthFunc(n.GEQUAL);break;case Wl:n.depthFunc(n.GREATER);break;case ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Oe=ze}},setLocked:function(ze){F=ze},setClear:function(ze){Pe!==ze&&(Pe=ze,ue&&(ze=1-ze),n.clearDepth(ze))},reset:function(){F=!1,de=null,Oe=null,Pe=null,ue=!1}}}function s(){let F=!1,ue=null,de=null,Oe=null,Pe=null,ze=null,ct=null,Et=null,v=null;return{setTest:function(b){F||(b?Ce(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(b){ue!==b&&!F&&(n.stencilMask(b),ue=b)},setFunc:function(b,T,z){(de!==b||Oe!==T||Pe!==z)&&(n.stencilFunc(b,T,z),de=b,Oe=T,Pe=z)},setOp:function(b,T,z){(ze!==b||ct!==T||Et!==z)&&(n.stencilOp(b,T,z),ze=b,ct=T,Et=z)},setLocked:function(b){F=b},setClear:function(b){v!==b&&(n.clearStencil(b),v=b)},reset:function(){F=!1,ue=null,de=null,Oe=null,Pe=null,ze=null,ct=null,Et=null,v=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,x=[],S=null,m=!1,f=null,E=null,w=null,_=null,C=null,P=null,g=null,A=new Se(0,0,0),B=0,O=!1,H=null,K=null,ie=null,N=null,W=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,le=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(j)[1]),te=le>=1):j.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),te=le>=2);let J=null,ee={},fe=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),V=new bn().fromArray(fe),q=new bn().fromArray($);function he(F,ue,de,Oe){let Pe=new Uint8Array(4),ze=n.createTexture();n.bindTexture(F,ze),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ct=0;ct<de;ct++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(ue+ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return ze}let Ze={};Ze[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),Ze[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ze[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ce(n.DEPTH_TEST),a.setFunc(Wr),Ve(!1),Ue(wu),Ce(n.CULL_FACE),Fe(fs);function Ce(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function st(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Ot(F,ue){return d[F]!==ue?(n.bindFramebuffer(F,ue),d[F]=ue,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ue),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function tt(F,ue){let de=x,Oe=!1;if(F){de=p.get(ue),de===void 0&&(de=[],p.set(ue,de));let Pe=F.textures;if(de.length!==Pe.length||de[0]!==n.COLOR_ATTACHMENT0){for(let ze=0,ct=Pe.length;ze<ct;ze++)de[ze]=n.COLOR_ATTACHMENT0+ze;de.length=Pe.length,Oe=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Oe=!0);Oe&&n.drawBuffers(de)}function pt(F){return S!==F?(n.useProgram(F),S=F,!0):!1}let vt={[ur]:n.FUNC_ADD,[kf]:n.FUNC_SUBTRACT,[Hf]:n.FUNC_REVERSE_SUBTRACT};vt[Gf]=n.MIN,vt[Vf]=n.MAX;let ve={[Wf]:n.ZERO,[qf]:n.ONE,[Xf]:n.SRC_COLOR,[Cu]:n.SRC_ALPHA,[Qf]:n.SRC_ALPHA_SATURATE,[Jf]:n.DST_COLOR,[Kf]:n.DST_ALPHA,[Yf]:n.ONE_MINUS_SRC_COLOR,[Iu]:n.ONE_MINUS_SRC_ALPHA,[$f]:n.ONE_MINUS_DST_COLOR,[Zf]:n.ONE_MINUS_DST_ALPHA,[jf]:n.CONSTANT_COLOR,[e0]:n.ONE_MINUS_CONSTANT_COLOR,[t0]:n.CONSTANT_ALPHA,[n0]:n.ONE_MINUS_CONSTANT_ALPHA};function Fe(F,ue,de,Oe,Pe,ze,ct,Et,v,b){if(F===fs){m===!0&&(st(n.BLEND),m=!1);return}if(m===!1&&(Ce(n.BLEND),m=!0),F!==zf){if(F!==f||b!==O){if((E!==ur||C!==ur)&&(n.blendEquation(n.FUNC_ADD),E=ur,C=ur),b)switch(F){case ia:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $t:n.blendFunc(n.ONE,n.ONE);break;case Au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ru:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:bt("WebGLState: Invalid blending: ",F);break}else switch(F){case ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $t:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Au:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",F);break}w=null,_=null,P=null,g=null,A.set(0,0,0),B=0,f=F,O=b}return}Pe=Pe||ue,ze=ze||de,ct=ct||Oe,(ue!==E||Pe!==C)&&(n.blendEquationSeparate(vt[ue],vt[Pe]),E=ue,C=Pe),(de!==w||Oe!==_||ze!==P||ct!==g)&&(n.blendFuncSeparate(ve[de],ve[Oe],ve[ze],ve[ct]),w=de,_=Oe,P=ze,g=ct),(Et.equals(A)===!1||v!==B)&&(n.blendColor(Et.r,Et.g,Et.b,v),A.copy(Et),B=v),f=F,O=!1}function Ie(F,ue){F.side===vn?st(n.CULL_FACE):Ce(n.CULL_FACE);let de=F.side===Zn;ue&&(de=!de),Ve(de),F.blending===ia&&F.transparent===!1?Fe(fs):Fe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Oe=F.stencilWrite;o.setTest(Oe),Oe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),rt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ce(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(F){H!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),H=F)}function Ue(F){F!==Ff?(Ce(n.CULL_FACE),F!==K&&(F===wu?n.cullFace(n.BACK):F===Bf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),K=F}function gt(F){F!==ie&&(te&&n.lineWidth(F),ie=F)}function rt(F,ue,de){F?(Ce(n.POLYGON_OFFSET_FILL),(N!==ue||W!==de)&&(N=ue,W=de,a.getReversed()&&(ue=-ue,de=-de),n.polygonOffset(ue,de))):st(n.POLYGON_OFFSET_FILL)}function wt(F){F?Ce(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function It(F){F===void 0&&(F=n.TEXTURE0+Y-1),J!==F&&(n.activeTexture(F),J=F)}function Wt(F,ue,de){de===void 0&&(J===null?de=n.TEXTURE0+Y-1:de=J);let Oe=ee[de];Oe===void 0&&(Oe={type:void 0,texture:void 0},ee[de]=Oe),(Oe.type!==F||Oe.texture!==ue)&&(J!==de&&(n.activeTexture(de),J=de),n.bindTexture(F,ue||Ze[F]),Oe.type=F,Oe.texture=ue)}function Z(){let F=ee[J];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ln(){try{n.compressedTexImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function Lt(){try{n.compressedTexImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function Zt(){try{n.texSubImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function Ge(){try{n.texSubImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function dt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function mt(){try{n.texStorage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function U(){try{n.texStorage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function R(){try{n.texImage2D(...arguments)}catch(F){bt("WebGLState:",F)}}function ne(){try{n.texImage3D(...arguments)}catch(F){bt("WebGLState:",F)}}function Ae(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function ge(F,ue){u[F]!==ue&&(n.pixelStorei(F,ue),u[F]=ue)}function He(F){V.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),V.copy(F))}function Be(F){q.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),q.copy(F))}function pe(F,ue){let de=c.get(ue);de===void 0&&(de=new WeakMap,c.set(ue,de));let Oe=de.get(F);Oe===void 0&&(Oe=n.getUniformBlockIndex(ue,F.name),n.uniformBlockBinding(ue,Oe,Oe),de.set(F,Oe))}function me(F,ue,de){let Pe=c.get(ue).get(F);l[Pe]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,Pe,de),l[Pe]=de)}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,ee={},d={},l={},p=new WeakMap,x=[],S=null,m=!1,f=null,E=null,w=null,_=null,C=null,P=null,g=null,A=new Se(0,0,0),B=0,O=!1,H=null,K=null,ie=null,N=null,W=null,V.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ce,disable:st,bindFramebuffer:Ot,drawBuffers:tt,useProgram:pt,setBlending:Fe,setMaterial:Ie,setFlipSided:Ve,setCullFace:Ue,setLineWidth:gt,setPolygonOffset:rt,setScissorTest:wt,activeTexture:It,bindTexture:Wt,unbindTexture:Z,compressedTexImage2D:ln,compressedTexImage3D:Lt,texImage2D:R,texImage3D:ne,pixelStorei:ge,getParameter:Ae,updateUBOMapping:pe,uniformBlockBinding:me,texStorage2D:mt,texStorage3D:U,texSubImage2D:Zt,texSubImage3D:Ge,compressedTexSubImage2D:Xt,compressedTexSubImage3D:dt,scissor:He,viewport:Be,reset:Xe}}function c_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,u=new Set,d,p=new WeakMap,x=new Set,S=new FinalizationRegistry(U=>x.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(U,R){return m?new OffscreenCanvas(U,R):Za("canvas")}function E(U,R,ne){let Ae=1,ge=mt(U);if((ge.width>ne||ge.height>ne)&&(Ae=ne/Math.max(ge.width,ge.height)),Ae<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let He=Math.floor(Ae*ge.width),Be=Math.floor(Ae*ge.height);d===void 0&&(d=f(He,Be));let pe=R?f(He,Be):d;return pe.width=He,pe.height=Be,pe.getContext("2d").drawImage(U,0,0,He,Be),yt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+He+"x"+Be+")."),pe}else return"data"in U&&yt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),U;return U}function w(U){return U.generateMipmaps}function _(U){n.generateMipmap(U)}function C(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(U,R,ne,Ae,ge,He=!1){if(U!==null){if(n[U]!==void 0)return n[U];yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Be;Ae&&(Be=e.get("EXT_texture_norm16"),Be||yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=R;if(R===n.RED&&(ne===n.FLOAT&&(pe=n.R32F),ne===n.HALF_FLOAT&&(pe=n.R16F),ne===n.UNSIGNED_BYTE&&(pe=n.R8),ne===n.UNSIGNED_SHORT&&Be&&(pe=Be.R16_EXT),ne===n.SHORT&&Be&&(pe=Be.R16_SNORM_EXT)),R===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(pe=n.R8UI),ne===n.UNSIGNED_SHORT&&(pe=n.R16UI),ne===n.UNSIGNED_INT&&(pe=n.R32UI),ne===n.BYTE&&(pe=n.R8I),ne===n.SHORT&&(pe=n.R16I),ne===n.INT&&(pe=n.R32I)),R===n.RG&&(ne===n.FLOAT&&(pe=n.RG32F),ne===n.HALF_FLOAT&&(pe=n.RG16F),ne===n.UNSIGNED_BYTE&&(pe=n.RG8),ne===n.UNSIGNED_SHORT&&Be&&(pe=Be.RG16_EXT),ne===n.SHORT&&Be&&(pe=Be.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(pe=n.RG8UI),ne===n.UNSIGNED_SHORT&&(pe=n.RG16UI),ne===n.UNSIGNED_INT&&(pe=n.RG32UI),ne===n.BYTE&&(pe=n.RG8I),ne===n.SHORT&&(pe=n.RG16I),ne===n.INT&&(pe=n.RG32I)),R===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),ne===n.UNSIGNED_INT&&(pe=n.RGB32UI),ne===n.BYTE&&(pe=n.RGB8I),ne===n.SHORT&&(pe=n.RGB16I),ne===n.INT&&(pe=n.RGB32I)),R===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),ne===n.UNSIGNED_INT&&(pe=n.RGBA32UI),ne===n.BYTE&&(pe=n.RGBA8I),ne===n.SHORT&&(pe=n.RGBA16I),ne===n.INT&&(pe=n.RGBA32I)),R===n.RGB&&(ne===n.UNSIGNED_SHORT&&Be&&(pe=Be.RGB16_EXT),ne===n.SHORT&&Be&&(pe=Be.RGB16_SNORM_EXT),ne===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),ne===n.UNSIGNED_INT_10F_11F_11F_REV&&(pe=n.R11F_G11F_B10F)),R===n.RGBA){let me=He?Ka:Ht.getTransfer(ge);ne===n.FLOAT&&(pe=n.RGBA32F),ne===n.HALF_FLOAT&&(pe=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(pe=me===Jt?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT&&Be&&(pe=Be.RGBA16_EXT),ne===n.SHORT&&Be&&(pe=Be.RGBA16_SNORM_EXT),ne===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function g(U,R){let ne;return U?R===null||R===Ui||R===pr?ne=n.DEPTH24_STENCIL8:R===Ei?ne=n.DEPTH32F_STENCIL8:R===ra&&(ne=n.DEPTH24_STENCIL8,yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ui||R===pr?ne=n.DEPTH_COMPONENT24:R===Ei?ne=n.DEPTH_COMPONENT32F:R===ra&&(ne=n.DEPTH_COMPONENT16),ne}function A(U,R){return w(U)===!0||U.isFramebufferTexture&&U.minFilter!==Xn&&U.minFilter!==ni?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function B(U){let R=new WeakRef(U);i.get(U).__ref=R,x.add(R),S.register(U,R,R)}function O(U){let R=i.get(U).__ref;R!==void 0&&(x.delete(R),S.unregister(R))}function H(U){ie(U.target)}function K(U){N(U.target)}function ie(U){U.removeEventListener("dispose",H),O(U),Y(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function N(U){U.removeEventListener("dispose",K),O(U),le(U)}function W(){for(let U of x){let R=U.deref();R!==void 0&&(R.isRenderTarget===!0?N(R):ie(R))}x.clear(),u.clear()}function Y(U){let R=i.get(U);if(R.__webglInit===void 0)return;let ne=U.source,Ae=p.get(ne);if(Ae){let ge=Ae[R.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&te(U),Object.keys(Ae).length===0&&p.delete(ne)}i.remove(U)}function te(U){let R=i.get(U);n.deleteTexture(R.__webglTexture);let ne=U.source,Ae=p.get(ne);delete Ae[R.__cacheKey],a.memory.textures--}function le(U){let R=i.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();let ne=U.depthTexture;if(ne&&ne.renderTarget===U&&ie(ne),U.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(R.__webglFramebuffer[ge]))for(let He=0;He<R.__webglFramebuffer[ge].length;He++)n.deleteFramebuffer(R.__webglFramebuffer[ge][He]);else n.deleteFramebuffer(R.__webglFramebuffer[ge]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ge])}else{if(Array.isArray(R.__webglFramebuffer))for(let ge=0;ge<R.__webglFramebuffer.length;ge++)n.deleteFramebuffer(R.__webglFramebuffer[ge]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ge=0;ge<R.__webglColorRenderbuffer.length;ge++)R.__webglColorRenderbuffer[ge]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ge]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Ae=U.textures;for(let ge=0,He=Ae.length;ge<He;ge++){let Be=i.get(Ae[ge]);Be.__webglTexture&&(n.deleteTexture(Be.__webglTexture),a.memory.textures--),i.remove(Ae[ge])}i.remove(U)}let j=0;function J(){j=0}function ee(){return j}function fe(U){j=U}function $(){let U=j;return U>=s.maxTextures&&yt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,U}function V(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function q(U,R){let ne=i.get(U);if(U.isVideoTexture&&Xt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ne.__version!==U.version){let Ae=U.image;if(Ae===null)yt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)yt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(ne,U,R);return}}else U.isExternalTexture&&(ne.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+R)}function he(U,R){let ne=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ne.__version!==U.version){Ie(ne,U,R);return}else U.isExternalTexture&&(ne.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+R)}function Ze(U,R){let ne=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ne.__version!==U.version){Ie(ne,U,R);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+R)}function Ce(U,R){let ne=i.get(U);if(U.version>0&&ne.__version!==U.version){Ve(ne,U,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+R)}let st={[Xl]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},Ot={[Xn]:n.NEAREST,[r0]:n.NEAREST_MIPMAP_NEAREST,[Do]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[Ec]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},tt={[c0]:n.NEVER,[Hu]:n.ALWAYS,[h0]:n.LESS,[zu]:n.LEQUAL,[u0]:n.EQUAL,[ku]:n.GEQUAL,[d0]:n.GREATER,[f0]:n.NOTEQUAL};function pt(U,R){if(R.type===Ei&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===ni||R.magFilter===Ec||R.magFilter===Do||R.magFilter===ps||R.minFilter===ni||R.minFilter===Ec||R.minFilter===Do||R.minFilter===ps)&&yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,st[R.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,st[R.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,st[R.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Ot[R.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Ot[R.minFilter]),R.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,tt[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Xn||R.minFilter!==Do&&R.minFilter!==ps||R.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function vt(U,R){let ne=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",H),B(R));let Ae=R.source,ge=p.get(Ae);ge===void 0&&(ge={},p.set(Ae,ge));let He=V(R);if(He!==U.__cacheKey){ge[He]===void 0&&(ge[He]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),ge[He].usedTimes++;let Be=ge[U.__cacheKey];Be!==void 0&&(ge[U.__cacheKey].usedTimes--,Be.usedTimes===0&&te(R)),U.__cacheKey=He,U.__webglTexture=ge[He].texture}return ne}function ve(U,R,ne){return Math.floor(Math.floor(U/ne)/R)}function Fe(U,R,ne,Ae){let He=U.updateRanges;if(He.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,ne,Ae,R.data);else{He.sort((F,ue)=>F.start-ue.start);let Be=0;for(let F=1;F<He.length;F++){let ue=He[Be],de=He[F],Oe=ue.start+ue.count,Pe=ve(de.start,R.width,4),ze=ve(ue.start,R.width,4);de.start<=Oe+1&&Pe===ze&&ve(de.start+de.count-1,R.width,4)===Pe?ue.count=Math.max(ue.count,de.start+de.count-ue.start):(++Be,He[Be]=de)}He.length=Be+1;let pe=t.getParameter(n.UNPACK_ROW_LENGTH),me=t.getParameter(n.UNPACK_SKIP_PIXELS),Xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let F=0,ue=He.length;F<ue;F++){let de=He[F],Oe=Math.floor(de.start/4),Pe=Math.ceil(de.count/4),ze=Oe%R.width,ct=Math.floor(Oe/R.width),Et=Pe,v=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(n.UNPACK_SKIP_ROWS,ct),t.texSubImage2D(n.TEXTURE_2D,0,ze,ct,Et,v,ne,Ae,R.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,pe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Xe)}}function Ie(U,R,ne){let Ae=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Ae=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Ae=n.TEXTURE_3D);let ge=vt(U,R),He=R.source;t.bindTexture(Ae,U.__webglTexture,n.TEXTURE0+ne);let Be=i.get(He);if(He.version!==Be.__version||ge===!0){if(t.activeTexture(n.TEXTURE0+ne),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let v=Ht.getPrimaries(Ht.workingColorSpace),b=R.colorSpace===gs?null:Ht.getPrimaries(R.colorSpace),T=R.colorSpace===gs||v===b?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,T)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let me=E(R.image,!1,s.maxTextureSize);me=dt(R,me);let Xe=r.convert(R.format,R.colorSpace),F=r.convert(R.type),ue=P(R.internalFormat,Xe,F,R.normalized,R.colorSpace,R.isVideoTexture);pt(Ae,R);let de,Oe=R.mipmaps,Pe=R.isVideoTexture!==!0,ze=Be.__version===void 0||ge===!0,ct=He.dataReady,Et=A(R,me);if(R.isDepthTexture)ue=g(R.format===ms,R.type),ze&&(Pe?t.texStorage2D(n.TEXTURE_2D,1,ue,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,ue,me.width,me.height,0,Xe,F,null));else if(R.isDataTexture)if(Oe.length>0){Pe&&ze&&t.texStorage2D(n.TEXTURE_2D,Et,ue,Oe[0].width,Oe[0].height);for(let v=0,b=Oe.length;v<b;v++)de=Oe[v],Pe?ct&&t.texSubImage2D(n.TEXTURE_2D,v,0,0,de.width,de.height,Xe,F,de.data):t.texImage2D(n.TEXTURE_2D,v,ue,de.width,de.height,0,Xe,F,de.data);R.generateMipmaps=!1}else Pe?(ze&&t.texStorage2D(n.TEXTURE_2D,Et,ue,me.width,me.height),ct&&Fe(R,me,Xe,F)):t.texImage2D(n.TEXTURE_2D,0,ue,me.width,me.height,0,Xe,F,me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Pe&&ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Et,ue,Oe[0].width,Oe[0].height,me.depth);for(let v=0,b=Oe.length;v<b;v++)if(de=Oe[v],R.format!==Fi)if(Xe!==null)if(Pe){if(ct)if(R.layerUpdates.size>0){let T=Qu(de.width,de.height,R.format,R.type);for(let z of R.layerUpdates){let Q=de.data.subarray(z*T/de.data.BYTES_PER_ELEMENT,(z+1)*T/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,v,0,0,z,de.width,de.height,1,Xe,Q)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,v,0,0,0,de.width,de.height,me.depth,Xe,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,v,ue,de.width,de.height,me.depth,0,de.data,0,0);else yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?ct&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,v,0,0,0,de.width,de.height,me.depth,Xe,F,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,v,ue,de.width,de.height,me.depth,0,Xe,F,de.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Pe&&ze&&t.texStorage2D(n.TEXTURE_2D,Et,ue,Oe[0].width,Oe[0].height);for(let v=0,b=Oe.length;v<b;v++)de=Oe[v],R.format!==Fi?Xe!==null?Pe?ct&&t.compressedTexSubImage2D(n.TEXTURE_2D,v,0,0,de.width,de.height,Xe,de.data):t.compressedTexImage2D(n.TEXTURE_2D,v,ue,de.width,de.height,0,de.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?ct&&t.texSubImage2D(n.TEXTURE_2D,v,0,0,de.width,de.height,Xe,F,de.data):t.texImage2D(n.TEXTURE_2D,v,ue,de.width,de.height,0,Xe,F,de.data)}else if(R.isDataArrayTexture)if(Pe){if(ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Et,ue,me.width,me.height,me.depth),ct)if(R.layerUpdates.size>0){let v=Qu(me.width,me.height,R.format,R.type);for(let b of R.layerUpdates){let T=me.data.subarray(b*v/me.data.BYTES_PER_ELEMENT,(b+1)*v/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,b,me.width,me.height,1,Xe,F,T)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Xe,F,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ue,me.width,me.height,me.depth,0,Xe,F,me.data);else if(R.isData3DTexture)Pe?(ze&&t.texStorage3D(n.TEXTURE_3D,Et,ue,me.width,me.height,me.depth),ct&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Xe,F,me.data)):t.texImage3D(n.TEXTURE_3D,0,ue,me.width,me.height,me.depth,0,Xe,F,me.data);else if(R.isFramebufferTexture){if(ze)if(Pe)t.texStorage2D(n.TEXTURE_2D,Et,ue,me.width,me.height);else{let v=me.width,b=me.height;for(let T=0;T<Et;T++)t.texImage2D(n.TEXTURE_2D,T,ue,v,b,0,Xe,F,null),v>>=1,b>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let v=n.canvas;if(v.hasAttribute("layoutsubtree")||v.setAttribute("layoutsubtree","true"),me.parentNode!==v){v.appendChild(me),u.add(R),v.onpaint=b=>{let T=b.changedElements;for(let z of u)T.includes(z.image)&&(z.needsUpdate=!0)},v.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,me);else{let T=n.RGBA,z=n.RGBA,Q=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,T,z,Q,me)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(Pe&&ze){let v=mt(Oe[0]);t.texStorage2D(n.TEXTURE_2D,Et,ue,v.width,v.height)}for(let v=0,b=Oe.length;v<b;v++)de=Oe[v],Pe?ct&&t.texSubImage2D(n.TEXTURE_2D,v,0,0,Xe,F,de):t.texImage2D(n.TEXTURE_2D,v,ue,Xe,F,de);R.generateMipmaps=!1}else if(Pe){if(ze){let v=mt(me);t.texStorage2D(n.TEXTURE_2D,Et,ue,v.width,v.height)}ct&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Xe,F,me)}else t.texImage2D(n.TEXTURE_2D,0,ue,Xe,F,me);w(R)&&R.mipmapsAutoUpdate===!0&&_(Ae),Be.__version=He.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Ve(U,R,ne){if(R.image.length!==6)return;let Ae=vt(U,R),ge=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+ne);let He=i.get(ge);if(ge.version!==He.__version||Ae===!0){t.activeTexture(n.TEXTURE0+ne);let Be=Ht.getPrimaries(Ht.workingColorSpace),pe=R.colorSpace===gs?null:Ht.getPrimaries(R.colorSpace),me=R.colorSpace===gs||Be===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Xe=R.isCompressedTexture||R.image[0].isCompressedTexture,F=R.image[0]&&R.image[0].isDataTexture,ue=[];for(let z=0;z<6;z++)!Xe&&!F?ue[z]=E(R.image[z],!0,s.maxCubemapSize):ue[z]=F?R.image[z].image:R.image[z],ue[z]=dt(R,ue[z]);let de=ue[0],Oe=r.convert(R.format,R.colorSpace),Pe=r.convert(R.type),ze=P(R.internalFormat,Oe,Pe,R.normalized,R.colorSpace),ct=R.isVideoTexture!==!0,Et=He.__version===void 0||Ae===!0,v=ge.dataReady,b=A(R,de);pt(n.TEXTURE_CUBE_MAP,R);let T;if(R.isDepthTexture){if(ze=g(R.format===ms,R.type),Et)if(ct)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ze,de.width,de.height);else for(let z=0;z<6;z++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,ze,de.width,de.height,0,Oe,Pe,null)}else if(Xe){ct&&Et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,b,ze,de.width,de.height);for(let z=0;z<6;z++){T=ue[z].mipmaps;for(let Q=0;Q<T.length;Q++){let xe=T[Q];R.format!==Fi?Oe!==null?ct?v&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q,0,0,xe.width,xe.height,Oe,xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q,ze,xe.width,xe.height,0,xe.data):yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q,0,0,xe.width,xe.height,Oe,Pe,xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q,ze,xe.width,xe.height,0,Oe,Pe,xe.data)}}}else{if(T=R.mipmaps,ct&&Et){T.length>0&&b++;let z=mt(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,b,ze,z.width,z.height)}for(let z=0;z<6;z++)if(F){ct?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,ue[z].width,ue[z].height,Oe,Pe,ue[z].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,ze,ue[z].width,ue[z].height,0,Oe,Pe,ue[z].data);for(let Q=0;Q<T.length;Q++){let _e=T[Q].image[z].image;ct?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q+1,0,0,_e.width,_e.height,Oe,Pe,_e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q+1,ze,_e.width,_e.height,0,Oe,Pe,_e.data)}}else{ct?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,Oe,Pe,ue[z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,ze,Oe,Pe,ue[z]);for(let Q=0;Q<T.length;Q++){let xe=T[Q];ct?v&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q+1,0,0,Oe,Pe,xe.image[z]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+z,Q+1,ze,Oe,Pe,xe.image[z])}}}w(R)&&R.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),He.__version=ge.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Ue(U,R,ne,Ae,ge,He){let Be=r.convert(ne.format,ne.colorSpace),pe=r.convert(ne.type),me=P(ne.internalFormat,Be,pe,ne.normalized,ne.colorSpace),Xe=i.get(R),F=i.get(ne);if(F.__renderTarget=R,!Xe.__hasExternalTextures){let ue=Math.max(1,R.width>>He),de=Math.max(1,R.height>>He);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,He,me,ue,de,R.depth,0,Be,pe,null):t.texImage2D(ge,He,me,ue,de,0,Be,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Ge(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,ge,F.__webglTexture,0,Zt(R)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ae,ge,F.__webglTexture,He),t.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(U,R,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,U),R.depthBuffer){let Ae=R.depthTexture,ge=Ae&&Ae.isDepthTexture?Ae.type:null,He=g(R.stencilBuffer,ge),Be=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ge(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(R),He,R.width,R.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(R),He,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,He,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,U)}else{let Ae=R.textures;for(let ge=0;ge<Ae.length;ge++){let He=Ae[ge],Be=r.convert(He.format,He.colorSpace),pe=r.convert(He.type),me=P(He.internalFormat,Be,pe,He.normalized,He.colorSpace);Ge(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(R),me,R.width,R.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(R),me,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,me,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function rt(U,R,ne){let Ae=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=i.get(R.depthTexture);ge.__renderTarget=R;let He=Ae?R.depthTexture.image[0]:R.depthTexture.image;(!ge.__webglTexture||He.width!==R.width||He.height!==R.height)&&(He.width=R.width,He.height=R.height,R.depthTexture.needsUpdate=!0),Ae?Ce(R.depthTexture,0):q(R.depthTexture,0);let Be=ge.__webglTexture,pe=Zt(R),me=Ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+ne:n.TEXTURE_2D,Xe=R.depthTexture.format===ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===cs)Ge(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Xe,me,Be,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,Xe,me,Be,0);else if(R.depthTexture.format===ms)Ge(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Xe,me,Be,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,Xe,me,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(U){let R=i.get(U),ne=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let Ae=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Ae){let ge=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Ae.removeEventListener("dispose",ge)};Ae.addEventListener("dispose",ge),R.__depthDisposeCallback=ge}R.__boundDepthTexture=Ae}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(ne)for(let Ae=0;Ae<6;Ae++)rt(R.__webglFramebuffer[Ae],U,Ae);else U.texture.mipmaps.length>0?rt(R.__webglFramebuffer[0],U,0):rt(R.__webglFramebuffer,U,0);else if(ne){R.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[Ae]),R.__webglDepthbuffer[Ae]===void 0)R.__webglDepthbuffer[Ae]=n.createRenderbuffer(),gt(R.__webglDepthbuffer[Ae],U,!1);else{let ge=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=R.__webglDepthbuffer[Ae];n.bindRenderbuffer(n.RENDERBUFFER,He),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,He)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),gt(R.__webglDepthbuffer,U,!1);else{let ge=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,He),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,He)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function It(U,R,ne){let Ae=i.get(U);R!==void 0&&Ue(Ae.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&wt(U)}function Wt(U){let R=U.texture,ne=i.get(U),Ae=i.get(R);U.addEventListener("dispose",K),B(U);let ge=U.textures,He=U.isWebGLCubeRenderTarget===!0,Be=ge.length>1;if(Be||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture()),Ae.__version=R.version,a.memory.textures++),He){ne.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(R.mipmaps.length>0){ne.__webglFramebuffer[pe]=[];for(let me=0;me<R.mipmaps.length;me++)ne.__webglFramebuffer[pe][me]=n.createFramebuffer()}else ne.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(R.mipmaps.length>0){ne.__webglFramebuffer=[];for(let pe=0;pe<R.mipmaps.length;pe++)ne.__webglFramebuffer[pe]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if(Be)for(let pe=0,me=ge.length;pe<me;pe++){let Xe=i.get(ge[pe]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&Ge(U)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let pe=0;pe<ge.length;pe++){let me=ge[pe];ne.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[pe]);let Xe=r.convert(me.format,me.colorSpace),F=r.convert(me.type),ue=P(me.internalFormat,Xe,F,me.normalized,me.colorSpace,U.isXRRenderTarget===!0),de=Zt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,ue,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,ne.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(ne.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(He){t.bindTexture(n.TEXTURE_CUBE_MAP,Ae.__webglTexture),pt(n.TEXTURE_CUBE_MAP,R);for(let pe=0;pe<6;pe++)if(R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)Ue(ne.__webglFramebuffer[pe][me],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,me);else Ue(ne.__webglFramebuffer[pe],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);w(R)?_(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Be){for(let pe=0,me=ge.length;pe<me;pe++){let Xe=ge[pe],F=i.get(Xe),ue=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ue=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,F.__webglTexture),pt(ue,Xe),Ue(ne.__webglFramebuffer,U,Xe,n.COLOR_ATTACHMENT0+pe,ue,0),w(Xe)&&_(ue)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(pe=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Ae.__webglTexture),pt(pe,R),R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)Ue(ne.__webglFramebuffer[me],U,R,n.COLOR_ATTACHMENT0,pe,me);else Ue(ne.__webglFramebuffer,U,R,n.COLOR_ATTACHMENT0,pe,0);w(R)?_(pe):R.mipmaps.length>0&&n.texParameteri(pe,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&wt(U)}function Z(U){let R=U.textures;for(let ne=0,Ae=R.length;ne<Ae;ne++){let ge=R[ne];if(w(ge)&&ge.mipmapsAutoUpdate===!0){let He=C(U),Be=i.get(ge).__webglTexture;t.bindTexture(He,Be),_(He),t.unbindTexture()}}}let ln=[];function Lt(U){if(U.samples>0){if(Ge(U)===!1){let R=U.textures,ne=U.width,Ae=U.height,ge=n.COLOR_BUFFER_BIT,He=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=i.get(U),pe=R.length>1;if(pe)for(let Xe=0;Xe<R.length;Xe++)t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Xe=0;Xe<R.length;Xe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Xe]);let F=i.get(R[Xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,ne,Ae,0,0,ne,Ae,ge,n.NEAREST),l===!0&&(ln.length=0,ln.push(n.COLOR_ATTACHMENT0+Xe),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ln.push(He),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ln))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Xe=0;Xe<R.length;Xe++){t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Xe]);let F=i.get(R[Xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let R=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Zt(U){return Math.min(s.maxSamples,U.samples)}function Ge(U){let R=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Xt(U){let R=a.render.frame;h.get(U)!==R&&(h.set(U,R),U.update())}function dt(U,R){let ne=U.colorSpace,Ae=U.format,ge=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ne!==Ya&&ne!==gs&&(Ht.getTransfer(ne)===Jt?(Ae!==Fi||ge!==oi)&&yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",ne)),R}function mt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=J,this.getTextureUnits=ee,this.setTextureUnits=fe,this.setTexture2D=q,this.setTexture2DArray=he,this.setTexture3D=Ze,this.setTextureCube=Ce,this.rebindTextures=It,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Ge,this.dispose=W}function h_(n,e){function t(i,s=gs){let r,a=Ht.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Du)return n.BYTE;if(i===Nu)return n.SHORT;if(i===ra)return n.UNSIGNED_SHORT;if(i===Tc)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===Bu)return n.ALPHA;if(i===Ou)return n.RGB;if(i===Fi)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===Rc)return n.RED;if(i===Cc)return n.RED_INTEGER;if(i===Hs)return n.RG;if(i===Ic)return n.RG_INTEGER;if(i===Pc)return n.RGBA_INTEGER;if(i===No||i===Uo||i===Fo||i===Bo)if(a===Jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lc||i===Dc||i===Nc||i===Uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fc||i===Bc||i===Oc||i===zc||i===kc||i===Oo||i===Hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fc||i===Bc)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zc)return r.COMPRESSED_R11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Oo)return r.COMPRESSED_RG11_EAC;if(i===Hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gc||i===Vc||i===Wc||i===qc||i===Xc||i===Yc||i===Kc||i===Zc||i===Jc||i===$c||i===Qc||i===jc||i===eh||i===th)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$c)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nh||i===ih||i===sh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===nh)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rh||i===ah||i===zo||i===oh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===rh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var u_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`,dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new sn({vertexShader:u_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new or(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fd=class extends Hi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,x=null,S=typeof XRWebGLBinding<"u",m=new dd,f={},E=t.getContextAttributes(),w=null,_=null,C=[],P=[],g=new we,A=null,B=null,O=new qn;O.viewport=new bn;let H=new qn;H.viewport=new bn;let K=[O,H],ie=new Mc,N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let q=C[V];return q===void 0&&(q=new Zr,C[V]=q),q.getTargetRaySpace()},this.getControllerGrip=function(V){let q=C[V];return q===void 0&&(q=new Zr,C[V]=q),q.getGripSpace()},this.getHand=function(V){let q=C[V];return q===void 0&&(q=new Zr,C[V]=q),q.getHandSpace()};function Y(V){let q=P.indexOf(V.inputSource);if(q===-1)return;let he=C[q];he!==void 0&&(he.update(V.inputSource,V.frame,c||a),he.dispatchEvent({type:V.type,data:V.inputSource}))}function te(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",le);for(let V=0;V<C.length;V++){let q=P[V];q!==null&&(P[V]=null,C[V].disconnect(q))}N=null,W=null,m.reset();for(let V in f)delete f[V];if(e.setRenderTarget(w),p=null,d=null,u=null,s=null,_=null,$.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(g.width,g.height,!1),B!==null){let V=B.camera;V.fov=B.fov,V.zoom=B.zoom,V.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",te),s.addEventListener("inputsourceschange",le),E.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ze=null,Ce=null;E.depth&&(Ce=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=E.stencil?ms:cs,Ze=E.stencil?pr:Ui);let st={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(st),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new In(d.textureWidth,d.textureHeight,{format:Fi,type:oi,depthTexture:new hs(d.textureWidth,d.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let he={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new In(p.framebufferWidth,p.framebufferHeight,{format:Fi,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$.setContext(s),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(V){for(let q=0;q<V.removed.length;q++){let he=V.removed[q],Ze=P.indexOf(he);Ze>=0&&(P[Ze]=null,C[Ze].disconnect(he))}for(let q=0;q<V.added.length;q++){let he=V.added[q],Ze=P.indexOf(he);if(Ze===-1){for(let st=0;st<C.length;st++)if(st>=P.length){P.push(he),Ze=st;break}else if(P[st]===null){P[st]=he,Ze=st;break}if(Ze===-1)break}let Ce=C[Ze];Ce&&Ce.connect(he)}}function j(V,q){q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let q=V.near,he=V.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(he=m.depthFar)),ie.near=H.near=O.near=q,ie.far=H.far=O.far=he,(N!==ie.near||W!==ie.far)&&(s.updateRenderState({depthNear:ie.near,depthFar:ie.far}),N=ie.near,W=ie.far),ie.layers.mask=V.layers.mask|6,O.layers.mask=ie.layers.mask&-5,H.layers.mask=ie.layers.mask&-3;let Ze=V.parent,Ce=ie.cameras;j(ie,Ze);for(let st=0;st<Ce.length;st++)j(Ce[st],Ze);ie.projectionMatrix.copy(O.projectionMatrix),ie.projectionMatrixInverse.copy(O.projectionMatrixInverse),B===null&&V.isPerspectiveCamera&&(B={camera:V,fov:V.fov,zoom:V.zoom}),J(V,ie,Ze)};function J(V,q,he){he===null?V.matrix.copy(q.matrixWorld):(V.matrix.copy(he.matrixWorld),V.matrix.invert(),V.matrix.multiply(q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Yr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(ie)},this.getCameraTexture=function(V){return f[V]};let ee=null;function fe(V,q){if(h=q.getViewerPose(c||a),x=q,h!==null){let he=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ze=!1;he.length!==ie.cameras.length&&(ie.cameras.length=0,Ze=!0);for(let tt=0;tt<he.length;tt++){let pt=he[tt],vt=null;if(p!==null)vt=p.getViewport(pt);else{let Fe=u.getViewSubImage(d,pt);vt=Fe.viewport,tt===0&&(e.setRenderTargetTextures(_,Fe.colorTexture,Fe.depthStencilTexture),e.setRenderTarget(_))}let ve=K[tt];ve===void 0&&(ve=new qn,ve.layers.enable(tt),ve.viewport=new bn,K[tt]=ve),ve.matrix.fromArray(pt.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(pt.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(vt.x,vt.y,vt.width,vt.height),tt===0&&(ie.matrix.copy(ve.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),Ze===!0&&ie.cameras.push(ve)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=i.getBinding();let tt=u.getDepthInformation(he[0]);tt&&tt.isValid&&tt.texture&&m.init(tt,s.renderState)}if(Ce&&Ce.includes("camera-access")&&S){e.state.unbindTexture(),u=i.getBinding();for(let tt=0;tt<he.length;tt++){let pt=he[tt].camera;if(pt){let vt=f[pt];vt||(vt=new lo,f[pt]=vt);let ve=u.getCameraImage(pt);vt.sourceTexture=ve}}}}for(let he=0;he<C.length;he++){let Ze=P[he],Ce=C[he];Ze!==null&&Ce!==void 0&&Ce.update(Ze,q,c||a)}ee&&ee(V,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),x=null}let $=new Y0;$.setAnimationLoop(fe),this.setAnimationLoop=function(V){ee=V},this.dispose=function(){}}},f_=new jt,ip=new Rt;ip.set(-1,0,0,0,1,0,0,0,1);function p_(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Zu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,E,w,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),S(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,E,w):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Zn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Zn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let E=e.get(f),w=E.envMap,_=E.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ip),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=w*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Zn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function S(m,f){let E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function m_(n,e,t,i){let s={},r={};function a(E,w){let _=w.program;i.uniformBlockBinding(E,_,s[E.id])}function o(E,w){let _=s[E.id];_===void 0&&(x(E),_=l(E),s[E.id]=_,E.addEventListener("dispose",m));let C=w.program;i.updateUBOMapping(E,C);let P=e.render.frame;r[E.id]!==P&&(c(E),r[E.id]=P)}function l(E){let w=n.createBuffer(),_=E.__size,C=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,_,C),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(E){let w=s[E.id],_=E.uniforms,C=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let P=0,g=_.length;P<g;P++){let A=_[P];if(Array.isArray(A))for(let B=0,O=A.length;B<O;B++)h(A[B],P,B,C);else h(A,P,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(E,w,_,C){if(d(E,w,_,C)===!0){let P=E.__offset,g=E.value;if(Array.isArray(g)){let A=0;for(let B=0;B<g.length;B++){let O=g[B],H=S(O,!0);u(O,E.__data,A),A+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,P,E.__data)}}function u(E,w,_){typeof E=="number"||typeof E=="boolean"?w[_]=E:E.isMatrix3?(w[_]=E.elements[0],w[_+1]=E.elements[1],w[_+2]=E.elements[2],w[_+3]=0,w[_+4]=E.elements[3],w[_+5]=E.elements[4],w[_+6]=E.elements[5],w[_+7]=0,w[_+8]=E.elements[6],w[_+9]=E.elements[7],w[_+10]=E.elements[8],w[_+11]=0):ArrayBuffer.isView(E)?w.set(E.subarray(0,w.length-_),_):E.toArray(w,_)}function d(E,w,_,C){let P=E.value,g=w+"_"+_;if(Array.isArray(P)){C[g]===void 0&&(C[g]=[]);let A=C[g],B=!1;for(let O=0;O<P.length;O++)p(P[O],A,O)===!0&&(B=!0);return B}return p(P,C,g)}function p(E,w,_){if(w[_]===void 0)return typeof E=="number"||typeof E=="boolean"?w[_]=E:ArrayBuffer.isView(E)?w[_]=E.slice():w[_]=E.clone(),!0;{let C=w[_];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return w[_]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(C.equals(E)===!1)return C.copy(E),!0}}return!1}function x(E){let w=E.uniforms,_=0,C=16;for(let g=0,A=w.length;g<A;g++){let B=Array.isArray(w[g])?w[g]:[w[g]];for(let O=0,H=B.length;O<H;O++){let K=B[O],ie=Array.isArray(K.value)?K.value:[K.value],N=Array.isArray(w[g])||Array.isArray(K.value),W=_;for(let te=0,le=ie.length;te<le;te++){let j=ie[te],J=S(j,N),ee=_%C,fe=ee%J.boundary,$=ee+fe;_+=fe,$!==0&&C-$<J.storage&&(_+=C-$),te===0&&(W=_),_+=J.storage}let Y=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new Y((_-W)/Float32Array.BYTES_PER_ELEMENT),K.__offset=W}}let P=_%C;return P>0&&(_+=C-P),E.__size=_,E.__cache={},this}function S(E,w){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=16,_.storage=48):E.isMatrix4?(_.boundary=16,_.storage=64):E.isTexture?yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(_.boundary=16,_.storage=E.byteLength):yt("WebGLRenderer: Unsupported uniform value type.",E),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(E){let w=E.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let E in s)n.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:f}}var g_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function x_(){return Zi===null&&(Zi=new io(g_,16,16,Hs,On),Zi.name="DFG_LUT",Zi.minFilter=ni,Zi.magFilter=ni,Zi.wrapS=ki,Zi.wrapT=ki,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var dh=class{constructor(e={}){let{canvas:t=p0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=oi}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let S=p,m=new Set([Pc,Ic,Cc]),f=new Set([oi,Ui,ra,pr,wc,Ac]),E=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},C=null,P=null,g=[],A=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,H=!1,K=null,ie=null,N=null,W=null;this._outputColorSpace=Tn;let Y=0,te=0,le=null,j=-1,J=null,ee=new bn,fe=new bn,$=null,V=new Se(0),q=0,he=t.width,Ze=t.height,Ce=1,st=null,Ot=null,tt=new bn(0,0,he,Ze),pt=new bn(0,0,he,Ze),vt=!1,ve=new Ps,Fe=new jl,Ie=!1,Ve=!1,Ue=new jt,gt=new D,rt=new bn,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function Wt(){return le===null?Ce:1}let Z=i;function ln(I,X){return t.getContext(I,X)}let Lt,Zt,Ge,Xt,dt,mt,U,R,ne,Ae,ge,He,Be,pe,me,Xe,F,ue,de,Oe,Pe,ze,ct;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",b,!1),t.addEventListener("webglcontextrestored",T,!1),t.addEventListener("webglcontextcreationerror",z,!1),Z===null){let X="webgl2";if(Z=ln(X,I),Z===null)throw ln(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(I){throw t.removeEventListener("webglcontextlost",b,!1),t.removeEventListener("webglcontextrestored",T,!1),t.removeEventListener("webglcontextcreationerror",z,!1),bt("WebGLRenderer: "+I.message),I}function Et(){Lt=new Ry(Z),Lt.init(),Pe=new h_(Z,Lt),Zt=new xy(Z,Lt,e,Pe),Ge=new l_(Z,Lt),Zt.reversedDepthBuffer&&d&&Ge.buffers.depth.setReversed(!0),ie=Z.createFramebuffer(),N=Z.createFramebuffer(),W=Z.createFramebuffer(),Xt=new Py(Z),dt=new K1,mt=new c_(Z,Lt,Ge,dt,Zt,Pe,Xt),U=new Ay(O),R=new Dg(Z),ze=new my(Z,R),ne=new Cy(Z,R,Xt,ze),Ae=new Dy(Z,ne,R,ze,Xt),ue=new Ly(Z,Zt,mt),me=new vy(dt),ge=new Y1(O,U,Lt,Zt,ze,me),He=new p_(O,dt),Be=new J1,pe=new n_(Lt),F=new py(O,U,Ge,Ae,x,l),Xe=new o_(O,Ae,Zt),ct=new m_(Z,Xt,Zt,Ge),de=new gy(Z,Lt,Xt),Oe=new Iy(Z,Lt,Xt),Xt.programs=ge.programs,O.capabilities=Zt,O.extensions=Lt,O.properties=dt,O.renderLists=Be,O.shadowMap=Xe,O.state=Ge,O.info=Xt}S!==oi&&(B=new Uy(S,t.width,t.height,o,s,r));let v=new fd(O,Z);this.xr=v,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let I=Lt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Lt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(I){I!==void 0&&(Ce=I,this.setSize(he,Ze,!1))},this.getSize=function(I){return I.set(he,Ze)},this.setSize=function(I,X,ce=!0){if(v.isPresenting){yt("WebGLRenderer: Can't change size while VR device is presenting.");return}he=I,Ze=X,t.width=Math.floor(I*Ce),t.height=Math.floor(X*Ce),ce===!0&&(t.style.width=I+"px",t.style.height=X+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(he*Ce,Ze*Ce).floor()},this.setDrawingBufferSize=function(I,X,ce){he=I,Ze=X,Ce=ce,t.width=Math.floor(I*ce),t.height=Math.floor(X*ce),this.setViewport(0,0,I,X)},this.setEffects=function(I){if(S===oi){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let X=0;X<I.length;X++)if(I[X].isOutputPass===!0){yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ee)},this.getViewport=function(I){return I.copy(tt)},this.setViewport=function(I,X,ce,re){I.isVector4?tt.set(I.x,I.y,I.z,I.w):tt.set(I,X,ce,re),Ge.viewport(ee.copy(tt).multiplyScalar(Wt()).round())},this.getScissor=function(I){return I.copy(pt)},this.setScissor=function(I,X,ce,re){I.isVector4?pt.set(I.x,I.y,I.z,I.w):pt.set(I,X,ce,re),Ge.scissor(fe.copy(pt).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(I){Ge.setScissorTest(vt=I)},this.setOpaqueSort=function(I){st=I},this.setTransparentSort=function(I){Ot=I},this.getClearColor=function(I){return I.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,ce=!0){let re=0;if(I){let oe=!1;if(le!==null){let qe=le.texture.format;oe=m.has(qe)}if(oe){let qe=le.texture.type,De=f.has(qe),ye=F.getClearColor(),Me=F.getClearAlpha(),Ye=ye.r,ot=ye.g,ft=ye.b;De?(E[0]=Ye,E[1]=ot,E[2]=ft,E[3]=Me,Z.clearBufferuiv(Z.COLOR,0,E)):(w[0]=Ye,w[1]=ot,w[2]=ft,w[3]=Me,Z.clearBufferiv(Z.COLOR,0,w))}else re|=Z.COLOR_BUFFER_BIT}X&&(re|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(re|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&Z.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),K=I},this.dispose=function(){t.removeEventListener("webglcontextlost",b,!1),t.removeEventListener("webglcontextrestored",T,!1),t.removeEventListener("webglcontextcreationerror",z,!1),F.dispose(),Be.dispose(),pe.dispose(),mt.dispose(),dt.dispose(),U.dispose(),Ae.dispose(),ne.dispose(),ze.dispose(),ct.dispose(),ge.dispose(),v.dispose(),v.removeEventListener("sessionstart",L),v.removeEventListener("sessionend",Ee),Te.stop()};function b(I){I.preventDefault(),Ja("WebGLRenderer: Context Lost."),H=!0}function T(){Ja("WebGLRenderer: Context Restored."),H=!1;let I=Xt.autoReset,X=Xe.enabled,ce=Xe.autoUpdate,re=Xe.needsUpdate,oe=Xe.type;Et(),Xt.autoReset=I,Xe.enabled=X,Xe.autoUpdate=ce,Xe.needsUpdate=re,Xe.type=oe}function z(I){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Q(I){let X=I.target;X.removeEventListener("dispose",Q),xe(X)}function xe(I){_e(I),dt.remove(I)}function _e(I){let X=dt.get(I).programs;X!==void 0&&(X.forEach(function(ce){ge.releaseProgram(ce)}),I.isShaderMaterial&&ge.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,ce,re,oe,qe){X===null&&(X=wt);let De=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,ye=En(I,X,ce,re,oe);Ge.setMaterial(re,De);let Me=ce.index,Ye=1;if(re.wireframe===!0){if(Me=ne.getWireframeAttribute(ce),Me===void 0)return;Ye=2}let ot=ce.drawRange,ft=ce.attributes.position,nt=ot.start*Ye,At=(ot.start+ot.count)*Ye;qe!==null&&(nt=Math.max(nt,qe.start*Ye),At=Math.min(At,(qe.start+qe.count)*Ye)),Me!==null?(nt=Math.max(nt,0),At=Math.min(At,Me.count)):ft!=null&&(nt=Math.max(nt,0),At=Math.min(At,ft.count));let an=At-nt;if(an<0||an===1/0)return;ze.setup(oe,re,ye,ce,Me);let Kt,tn=de;if(Me!==null&&(Kt=R.get(Me),tn=Oe,tn.setIndex(Kt)),oe.isMesh)re.wireframe===!0?(Ge.setLineWidth(re.wireframeLinewidth*Wt()),tn.setMode(Z.LINES)):tn.setMode(Z.TRIANGLES);else if(oe.isLine){let Bn=re.linewidth;Bn===void 0&&(Bn=1),Ge.setLineWidth(Bn*Wt()),oe.isLineSegments?tn.setMode(Z.LINES):oe.isLineLoop?tn.setMode(Z.LINE_LOOP):tn.setMode(Z.LINE_STRIP)}else oe.isPoints?tn.setMode(Z.POINTS):oe.isSprite&&tn.setMode(Z.TRIANGLES);if(oe.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))tn.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Bn=oe._multiDrawStarts,lt=oe._multiDrawCounts,_t=oe._multiDrawCount,$e=Me?R.get(Me).bytesPerElement:1,kt=dt.get(re).currentProgram.getUniforms();for(let Pt=0;Pt<_t;Pt++)kt.setValue(Z,"_gl_DrawID",Pt),tn.render(Bn[Pt]/$e,lt[Pt])}else if(oe.isInstancedMesh)tn.renderInstances(nt,an,oe.count);else if(ce.isInstancedBufferGeometry){let Bn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,lt=Math.min(ce.instanceCount,Bn);tn.renderInstances(nt,an,lt)}else tn.render(nt,an)};function at(I,X,ce,re){K!==null&&I.isNodeMaterial&&K.setObject(re,I),Ie===!0&&me.setState(I,ce,!1),I.transparent===!0&&I.side===vn&&I.forceSinglePass===!1?(I.side=Zn,I.needsUpdate=!0,Nt(I,X,re),I.side=zs,I.needsUpdate=!0,Nt(I,X,re),I.side=vn):Nt(I,X,re)}this.compile=function(I,X,ce=null){ce===null&&(ce=I),K!==null&&K.renderStart(I,X,ce),P=pe.get(ce),P.init(X),A.push(P),ce.traverseVisible(function(oe){oe.isLight&&oe.layers.test(X.layers)&&(P.pushLight(oe),oe.castShadow&&P.pushShadow(oe))}),I!==ce&&I.traverseVisible(function(oe){oe.isLight&&oe.layers.test(X.layers)&&(P.pushLight(oe),oe.castShadow&&P.pushShadow(oe))}),P.setupLights(),K!==null&&K.updateLights(P.state.lightsArray),Ve=this.localClippingEnabled,Ie=me.init(this.clippingPlanes,Ve),Ie===!0&&me.setGlobalState(this.clippingPlanes,X),K!==null&&Xe.render(P.state.shadowsArray,ce,X);let re=new Set;return I.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let qe=oe.material;if(qe)if(Array.isArray(qe))for(let De=0;De<qe.length;De++){let ye=qe[De];at(ye,ce,X,oe),re.add(ye)}else at(qe,ce,X,oe),re.add(qe)}),P=A.pop(),K!==null&&K.renderEnd(),re},this.compileAsync=function(I,X,ce=null){let re=this.compile(I,X,ce);return new Promise(oe=>{function qe(){if(re.forEach(function(De){let Me=dt.get(De).currentProgram;(Me===void 0||Me.isReady())&&re.delete(De)}),re.size===0){oe(I);return}setTimeout(qe,10)}Lt.get("KHR_parallel_shader_compile")!==null?qe():setTimeout(qe,10)})};let Ke=null;function G(I){Ke&&Ke(I)}function L(){Te.stop()}function Ee(){Te.start()}let Te=new Y0;Te.setAnimationLoop(G),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(I){Ke=I,v.setAnimationLoop(I),I===null?Te.stop():Te.start()},v.addEventListener("sessionstart",L),v.addEventListener("sessionend",Ee),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;K!==null&&K.renderStart(I,X);let ce=v.enabled===!0&&v.isPresenting===!0,re=B!==null&&(le===null||ce)&&B.begin(O,le);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),v.enabled===!0&&v.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(v.cameraAutoUpdate===!0&&v.updateCamera(X),X=v.getCamera()),I.isScene===!0&&I.onBeforeRender(O,I,X,le),P=pe.get(I,A.length),P.init(X),P.state.textureUnits=mt.getTextureUnits(),A.push(P),Ue.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Fe.setFromArrayCamera(X):ve.setFromProjectionMatrix(Ue,yi,X.reversedDepth),Ve=this.localClippingEnabled,Ie=me.init(this.clippingPlanes,Ve),C=Be.get(I,g.length),C.init(),g.push(C),this.info.render.frame++,v.enabled===!0&&v.isPresenting===!0){let De=O.xr.getDepthSensingMesh();De!==null&&Re(De,X,-1/0,O.sortObjects)}Re(I,X,0,O.sortObjects),C.finish(),K!==null&&K.updateLights(P.state.lightsArray),O.sortObjects===!0&&C.sort(st,Ot),It=v.enabled===!1||v.isPresenting===!1||v.hasDepthSensing()===!1,It&&F.addToRenderList(C,I),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&me.beginShadows();let oe=P.state.shadowsArray;if(Xe.render(oe,I,X),Ie===!0&&me.endShadows(),(re&&B.hasRenderPass())===!1){let De=C.opaque,ye=C.transmissive;if(P.setupLights(),X.isArrayCamera){let Me=X.cameras;if(ye.length>0)for(let Ye=0,ot=Me.length;Ye<ot;Ye++){let ft=Me[Ye];We(De,ye,I,ft)}It&&F.render(I);for(let Ye=0,ot=Me.length;Ye<ot;Ye++){let ft=Me[Ye];Le(C,I,ft,ft.viewport)}}else ye.length>0&&We(De,ye,I,X),It&&F.render(I),Le(C,I,X)}le!==null&&te===0&&(mt.updateMultisampleRenderTarget(le),mt.updateRenderTargetMipmap(le)),re&&B.end(O),I.isScene===!0&&I.onAfterRender(O,I,X),ze.resetDefaultState(),j=-1,J=null,A.pop(),A.length>0?(P=A[A.length-1],mt.setTextureUnits(P.state.textureUnits),Ie===!0&&me.setGlobalState(O.clippingPlanes,P.state.camera)):P=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,K!==null&&K.renderEnd()};function Re(I,X,ce,re){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)ce=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)P.pushLight(I),I.castShadow&&P.pushShadow(I);else if(I.isSprite){let De=X.isArrayCamera?Fe:ve;if(!I.frustumCulled||I.intersectsFrustum(De)){re&&rt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ue);let ye=Ae.update(I),Me=I.material;Me.visible&&C.push(I,ye,Me,ce,rt.z,null,X)}}else if(I.isMesh||I.isLine||I.isPoints){let De=X.isArrayCamera?Fe:ve;if(!I.frustumCulled||I.intersectsFrustum(De)){let ye=Ae.update(I),Me=I.material;if(re&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),rt.copy(I.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),rt.copy(ye.boundingSphere.center)),rt.applyMatrix4(I.matrixWorld).applyMatrix4(Ue)),Array.isArray(Me)){let Ye=ye.groups;for(let ot=0,ft=Ye.length;ot<ft;ot++){let nt=Ye[ot],At=Me[nt.materialIndex];At&&At.visible&&C.push(I,ye,At,ce,rt.z,nt,X)}}else Me.visible&&C.push(I,ye,Me,ce,rt.z,null,X)}}}let qe=I.children;for(let De=0,ye=qe.length;De<ye;De++)Re(qe[De],X,ce,re)}function Le(I,X,ce,re){let{opaque:oe,transmissive:qe,transparent:De}=I;P.setupLightsView(ce),Ie===!0&&me.setGlobalState(O.clippingPlanes,ce),re&&Ge.viewport(ee.copy(re)),oe.length>0&&ke(oe,X,ce),qe.length>0&&ke(qe,X,ce),De.length>0&&ke(De,X,ce),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function We(I,X,ce,re){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[re.id]===void 0){let nt=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[re.id]=new In(1,1,{generateMipmaps:!0,type:nt?On:oi,minFilter:ps,samples:Math.max(4,Zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let qe=P.state.transmissionRenderTarget[re.id],De=re.viewport||ee;qe.setSize(De.z*O.transmissionResolutionScale,De.w*O.transmissionResolutionScale);let ye=O.getRenderTarget(),Me=O.getActiveCubeFace(),Ye=O.getActiveMipmapLevel();O.setRenderTarget(qe),O.getClearColor(V),q=O.getClearAlpha(),q<1&&O.setClearColor(16777215,.5),O.clear(),It&&F.render(ce);let ot=O.toneMapping;O.toneMapping=Xi;let ft=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),P.setupLightsView(re),Ie===!0&&me.setGlobalState(O.clippingPlanes,re),ke(I,ce,re),mt.updateMultisampleRenderTarget(qe),mt.updateRenderTargetMipmap(qe),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let At=0,an=X.length;At<an;At++){let Kt=X[At],{object:tn,geometry:Bn,material:lt,group:_t}=Kt;if(lt.side===vn&&tn.layers.test(re.layers)){let $e=lt.side;lt.side=Zn,lt.needsUpdate=!0,ht(tn,ce,re,Bn,lt,_t),lt.side=$e,lt.needsUpdate=!0,nt=!0}}nt===!0&&(mt.updateMultisampleRenderTarget(qe),mt.updateRenderTargetMipmap(qe))}O.setRenderTarget(ye,Me,Ye),O.setClearColor(V,q),ft!==void 0&&(re.viewport=ft),O.toneMapping=ot}function ke(I,X,ce){let re=X.isScene===!0?X.overrideMaterial:null;for(let oe=0,qe=I.length;oe<qe;oe++){let De=I[oe],{object:ye,geometry:Me,group:Ye}=De,ot=De.material;ot.allowOverride===!0&&re!==null&&(ot=re),ye.layers.test(ce.layers)&&ht(ye,X,ce,Me,ot,Ye)}}function ht(I,X,ce,re,oe,qe){K!==null&&oe.isNodeMaterial&&K.setObject(I,oe),I.onBeforeRender(O,X,ce,re,oe,qe),I.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),oe.onBeforeRender(O,X,ce,re,I,qe),oe.transparent===!0&&oe.side===vn&&oe.forceSinglePass===!1?(oe.side=Zn,oe.needsUpdate=!0,O.renderBufferDirect(ce,X,re,oe,I,qe),oe.side=zs,oe.needsUpdate=!0,O.renderBufferDirect(ce,X,re,oe,I,qe),oe.side=vn):O.renderBufferDirect(ce,X,re,oe,I,qe),I.onAfterRender(O,X,ce,re,oe,qe)}function Mt(I){let X=0;for(let ce of I)ce.texture!==null&&X++;return X}function Nt(I,X,ce){X.isScene!==!0&&(X=wt);let re=dt.get(I),oe=P.state.lights,qe=P.state.shadowsArray,De=oe.state.version,ye=ge.getParameters(I,oe.state,qe,X,ce,P.state.lightProbeGridArray),Me=ge.getProgramCacheKey(ye),Ye=re.programs;re.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?X.environment:null,re.fog=X.fog;let ot=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;re.envMap=U.get(I.envMap||re.environment,ot),re.envMapRotation=re.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,Ye===void 0&&(I.addEventListener("dispose",Q),Ye=new Map,re.programs=Ye,re.programVariants=new Map);let ft=Ye.get(Me);if(ft!==void 0){if(re.currentProgram===ft&&re.lightsStateVersion===De)return yn(I,ye),ft}else ye.uniforms=ge.getUniforms(I),K!==null&&I.isNodeMaterial&&K.build(I,ce,ye),I.onBeforeCompile(ye,O),ft=ge.acquireProgram(ye,Me),Ye.set(Me,ft),re.uniforms=ye.uniforms;let nt=re.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(nt.clippingPlanes=me.uniform),yn(I,ye),re.needsLights=Vn(I),re.lightsStateVersion=De,re.needsLights&&(nt.ambientLightColor.value=oe.state.ambient,nt.lightProbe.value=oe.state.probe,nt.sunLights.value=oe.state.sun,nt.sunLightShadows.value=oe.state.sunShadow,nt.directionalLights.value=oe.state.directional,nt.directionalLightShadows.value=oe.state.directionalShadow,nt.spotLights.value=oe.state.spot,nt.spotLightShadows.value=oe.state.spotShadow,nt.rectAreaLights.value=oe.state.rectArea,nt.ltc_1.value=oe.state.rectAreaLTC1,nt.ltc_2.value=oe.state.rectAreaLTC2,nt.pointLights.value=oe.state.point,nt.pointLightShadows.value=oe.state.pointShadow,nt.hemisphereLights.value=oe.state.hemi,nt.sunShadowMatrix.value=oe.state.sunShadowMatrix,nt.sunShadowCascade.value=oe.state.sunShadowCascade,nt.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,nt.spotLightMatrix.value=oe.state.spotLightMatrix,nt.spotLightMap.value=oe.state.spotLightMap,nt.pointShadowMatrix.value=oe.state.pointShadowMatrix),re.numLightProbeGrids=Mt(P.state.lightProbeGridArray),re.currentProgram=ft,re.uniformsList=null,ft}function Vt(I,X,ce,re,oe){let qe=dt.get(I),De=qe.currentProgram.id+","+re+","+oe,ye=qe.programVariants.get(De);return ye===void 0?(ye=Nt(I,X,ce),qe.programVariants.set(De,ye)):(qe.currentProgram=ye,qe.uniformsList=null,qe.outputColorSpace=re,qe.toneMapping=oe),ye}function en(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=aa.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function yn(I,X){let ce=dt.get(I);ce.outputColorSpace=X.outputColorSpace,ce.batching=X.batching,ce.batchingColor=X.batchingColor,ce.instancing=X.instancing,ce.instancingColor=X.instancingColor,ce.instancingMorph=X.instancingMorph,ce.skinning=X.skinning,ce.morphTargets=X.morphTargets,ce.morphNormals=X.morphNormals,ce.morphColors=X.morphColors,ce.morphTargetsCount=X.morphTargetsCount,ce.numClippingPlanes=X.numClippingPlanes,ce.numIntersection=X.numClipIntersection,ce.vertexAlphas=X.vertexAlphas,ce.vertexTangents=X.vertexTangents,ce.toneMapping=X.toneMapping}function En(I,X,ce,re,oe){X.isScene!==!0&&(X=wt),mt.resetTextureUnits();let qe=X.fog,De=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?X.environment:null,ye=le===null?O.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ht.workingColorSpace,Me=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Ye=U.get(re.envMap||De,Me),ot=re.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,ft=!!ce.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),nt=!!ce.morphAttributes.position,At=!!ce.morphAttributes.normal,an=!!ce.morphAttributes.color,Kt=Xi;re.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Kt=O.toneMapping);let tn=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Bn=tn!==void 0?tn.length:0,lt=dt.get(re),_t=P.state.lights;if(Ie===!0&&(Ve===!0||I!==J)){let qt=I===J&&re.id===j;me.setState(re,I,qt)}let $e=!1,kt=!1;re.version===lt.__version?lt.needsLights&&lt.lightsStateVersion!==_t.state.version||oe.isBatchedMesh&&lt.batching===!1||!oe.isBatchedMesh&&lt.batching===!0||oe.isBatchedMesh&&lt.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&lt.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&lt.instancing===!1||!oe.isInstancedMesh&&lt.instancing===!0||oe.isSkinnedMesh&&lt.skinning===!1||!oe.isSkinnedMesh&&lt.skinning===!0||oe.isInstancedMesh&&lt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&lt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&lt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&lt.instancingMorph===!1&&oe.morphTexture!==null||lt.envMap!==Ye||re.fog===!0&&lt.fog!==qe||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==me.numPlanes||lt.numIntersection!==me.numIntersection)||lt.vertexAlphas!==ot||lt.vertexTangents!==ft||lt.morphTargets!==nt||lt.morphNormals!==At||lt.morphColors!==an||lt.morphTargetsCount!==Bn||lt.numLightProbeGrids!==Mt(P.state.lightProbeGridArray)?$e=!0:(lt.outputColorSpace!==ye||lt.toneMapping!==Kt)&&(kt=!0):($e=!0,lt.__version=re.version);let Pt=lt.currentProgram;($e===!0||kt===!0)&&(Pt=kt===!0?Vt(re,X,oe,ye,Kt):Nt(re,X,oe),K&&re.isNodeMaterial&&K.onUpdateProgram(re,Pt,lt));let _n=!1,Nn=!1,Kn=!1,Dt=Pt.getUniforms(),hn=lt.uniforms;if(Ge.useProgram(Pt.program)&&(_n=!0,Nn=!0,Kn=!0),re.id!==j&&(j=re.id,Nn=!0),_n||J!==I){Ge.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Dt.setValue(Z,"projectionMatrix",I.projectionMatrix),Dt.setValue(Z,"viewMatrix",I.matrixWorldInverse);let Qt=Dt.map.cameraPosition;Qt!==void 0&&Qt.setValue(Z,gt.setFromMatrixPosition(I.matrixWorld)),Zt.logarithmicDepthBuffer&&Dt.setValue(Z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Dt.setValue(Z,"isOrthographic",I.isOrthographicCamera===!0),J!==I&&(J=I,Nn=!0,Kn=!0)}if(lt.needsLights&&(_t.state.sunShadowMap.length>0&&Dt.setValue(Z,"sunShadowMap",_t.state.sunShadowMap,mt),_t.state.directionalShadowMap.length>0&&Dt.setValue(Z,"directionalShadowMap",_t.state.directionalShadowMap,mt),_t.state.spotShadowMap.length>0&&Dt.setValue(Z,"spotShadowMap",_t.state.spotShadowMap,mt),_t.state.pointShadowMap.length>0&&Dt.setValue(Z,"pointShadowMap",_t.state.pointShadowMap,mt)),oe.isSkinnedMesh){Dt.setOptional(Z,oe,"bindMatrix"),Dt.setOptional(Z,oe,"bindMatrixInverse");let qt=oe.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Dt.setValue(Z,"boneTexture",qt.boneTexture,mt))}oe.isBatchedMesh&&(Dt.setOptional(Z,oe,"batchingTexture"),Dt.setValue(Z,"batchingTexture",oe._matricesTexture,mt),Dt.setOptional(Z,oe,"batchingIdTexture"),Dt.setValue(Z,"batchingIdTexture",oe._indirectTexture,mt),Dt.setOptional(Z,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Dt.setValue(Z,"batchingColorTexture",oe._colorsTexture,mt));let pn=ce.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&ue.update(oe,ce,Pt),(Nn||lt.receiveShadow!==oe.receiveShadow)&&(lt.receiveShadow=oe.receiveShadow,Dt.setValue(Z,"receiveShadow",oe.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&X.environment!==null&&(hn.envMapIntensity.value=X.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=x_()),Nn){if(Dt.setValue(Z,"toneMappingExposure",O.toneMappingExposure),lt.needsLights&&cn(hn,Kn),qe&&re.fog===!0&&He.refreshFogUniforms(hn,qe),He.refreshMaterialUniforms(hn,re,Ce,Ze,P.state.transmissionRenderTarget[I.id]),lt.needsLights&&lt.numLightProbeGrids>0){let qt=_,Qt=0;for(let ai of P.state.lightProbeGridArray)ai.texture!==null&&(qt.textures[Qt]=ai.texture,qt.min[Qt]=ai.boundingBox.min,qt.max[Qt]=ai.boundingBox.max,qt.resolution[Qt]=ai.resolution,Qt++);for(let ai in qt)qt[ai].length=Qt;hn.probesSH.value=qt.textures,hn.probesMin.value=qt.min,hn.probesMax.value=qt.max,hn.probesResolution.value=qt.resolution}aa.upload(Z,en(lt),hn,mt)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(aa.upload(Z,en(lt),hn,mt),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Dt.setValue(Z,"center",oe.center),Dt.setValue(Z,"modelViewMatrix",oe.modelViewMatrix),Dt.setValue(Z,"normalMatrix",oe.normalMatrix),Dt.setValue(Z,"modelMatrix",oe.matrixWorld),re.uniformsGroups!==void 0){let qt=re.uniformsGroups;for(let Qt=0,ai=qt.length;Qt<ai;Qt++){let Ts=qt[Qt];ct.update(Ts,Pt),ct.bind(Ts,Pt)}}return Pt}function cn(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.sunLights.needsUpdate=X,I.sunLightShadows.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function Vn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(I,X,ce){let re=dt.get(I);re.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),dt.get(I.texture).__webglTexture=X,dt.get(I.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ce,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let ce=dt.get(I);ce.__webglFramebuffer=X,ce.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(I,X=0,ce=0){le=I,Y=X,te=ce;let re=null,oe=!1,qe=!1;if(I){let ye=dt.get(I);if(ye.__useDefaultFramebuffer!==void 0){Ge.bindFramebuffer(Z.FRAMEBUFFER,ye.__webglFramebuffer),ee.copy(I.viewport),fe.copy(I.scissor),$=I.scissorTest,Ge.viewport(ee),Ge.scissor(fe),Ge.setScissorTest($),j=-1;return}else if(ye.__webglFramebuffer===void 0)mt.setupRenderTarget(I);else if(ye.__hasExternalTextures)mt.rebindTextures(I,dt.get(I.texture).__webglTexture,dt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ot=I.depthTexture;if(ye.__boundDepthTexture!==ot){if(ot!==null&&dt.has(ot)&&(I.width!==ot.image.width||I.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(I)}}let Me=I.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(qe=!0);let Ye=dt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ye[X])?re=Ye[X][ce]:re=Ye[X],oe=!0):I.samples>0&&mt.useMultisampledRTT(I)===!1?re=dt.get(I).__webglMultisampledFramebuffer:Array.isArray(Ye)?re=Ye[ce]:re=Ye,ee.copy(I.viewport),fe.copy(I.scissor),$=I.scissorTest}else ee.copy(tt).multiplyScalar(Ce).floor(),fe.copy(pt).multiplyScalar(Ce).floor(),$=vt;if(ce!==0&&(re=ie),Ge.bindFramebuffer(Z.FRAMEBUFFER,re)&&Ge.drawBuffers(I,re),Ge.viewport(ee),Ge.scissor(fe),Ge.setScissorTest($),oe){let ye=dt.get(I.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+X,ye.__webglTexture,ce)}else if(qe){let ye=X;for(let Me=0;Me<I.textures.length;Me++){let Ye=dt.get(I.textures[Me]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Me,Ye.__webglTexture,ce,ye)}}else if(I!==null&&ce!==0){let ye=dt.get(I.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ye.__webglTexture,ce)}j=-1};function ri(I){let X=dt.get(I);return(X.__readFormat!==I.format||X.__readType!==I.type)&&(X.__readFormat=I.format,X.__readType=I.type,X.__formatReadable=Zt.textureFormatReadable(I.format),X.__typeReadable=Zt.textureTypeReadable(I.type)),X}this.readRenderTargetPixels=function(I,X,ce,re,oe,qe,De,ye=0){if(!(I&&I.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=dt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&De!==void 0&&(Me=Me[De],Array.isArray(Me)&&(Me=Me[0])),Me){Ge.bindFramebuffer(Z.FRAMEBUFFER,Me);try{let Ye=I.textures[ye],ot=Ye.format,ft=Ye.type;I.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ye);let nt=ri(Ye);if(nt.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-re&&ce>=0&&ce<=I.height-oe&&Z.readPixels(X,ce,re,oe,Pe.convert(ot),Pe.convert(ft),qe)}finally{let Ye=le!==null?dt.get(le).__webglFramebuffer:null;Ge.bindFramebuffer(Z.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(I,X,ce,re,oe,qe,De,ye=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=dt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&De!==void 0&&(Me=Me[De],Array.isArray(Me)&&(Me=Me[0])),Me)if(X>=0&&X<=I.width-re&&ce>=0&&ce<=I.height-oe){Ge.bindFramebuffer(Z.FRAMEBUFFER,Me);let Ye=I.textures[ye],ot=Ye.format,ft=Ye.type;I.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+ye);let nt=ri(Ye);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,At),Z.bufferData(Z.PIXEL_PACK_BUFFER,qe.byteLength,Z.STREAM_READ),Z.readPixels(X,ce,re,oe,Pe.convert(ot),Pe.convert(ft),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let an=le!==null?dt.get(le).__webglFramebuffer:null;Ge.bindFramebuffer(Z.FRAMEBUFFER,an);let Kt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await g0(Z,Kt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,At),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,qe),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(At),Z.deleteSync(Kt),qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,ce=0){let re=Math.pow(2,-ce),oe=Math.floor(I.image.width*re),qe=Math.floor(I.image.height*re),De=X!==null?X.x:0,ye=X!==null?X.y:0;mt.setTexture2D(I,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ce,0,0,De,ye,oe,qe),Ge.unbindTexture()},this.copyTextureToTexture=function(I,X,ce=null,re=null,oe=0,qe=0){let De,ye,Me,Ye,ot,ft,nt,At,an,Kt=I.isCompressedTexture?I.mipmaps[qe]:I.image;if(ce!==null)De=ce.max.x-ce.min.x,ye=ce.max.y-ce.min.y,Me=ce.isBox3?ce.max.z-ce.min.z:1,Ye=ce.min.x,ot=ce.min.y,ft=ce.isBox3?ce.min.z:0;else{let Dt=Math.pow(2,-oe);De=Math.floor(Kt.width*Dt),ye=Math.floor(Kt.height*Dt),I.isDataArrayTexture?Me=Kt.depth:I.isData3DTexture?Me=Math.floor(Kt.depth*Dt):Me=1,Ye=0,ot=0,ft=0}re!==null?(nt=re.x,At=re.y,an=re.z):(nt=0,At=0,an=0);let tn=Pe.convert(X.format),Bn=Pe.convert(X.type),lt;X.isData3DTexture?(mt.setTexture3D(X,0),lt=Z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(mt.setTexture2DArray(X,0),lt=Z.TEXTURE_2D_ARRAY):(mt.setTexture2D(X,0),lt=Z.TEXTURE_2D),Ge.activeTexture(Z.TEXTURE0),Ge.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,X.flipY),Ge.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Ge.pixelStorei(Z.UNPACK_ALIGNMENT,X.unpackAlignment);let _t=Ge.getParameter(Z.UNPACK_ROW_LENGTH),$e=Ge.getParameter(Z.UNPACK_IMAGE_HEIGHT),kt=Ge.getParameter(Z.UNPACK_SKIP_PIXELS),Pt=Ge.getParameter(Z.UNPACK_SKIP_ROWS),_n=Ge.getParameter(Z.UNPACK_SKIP_IMAGES);Ge.pixelStorei(Z.UNPACK_ROW_LENGTH,Kt.width),Ge.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Kt.height),Ge.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ye),Ge.pixelStorei(Z.UNPACK_SKIP_ROWS,ot),Ge.pixelStorei(Z.UNPACK_SKIP_IMAGES,ft);let Nn=I.isDataArrayTexture||I.isData3DTexture,Kn=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let Dt=dt.get(I),hn=dt.get(X),pn=dt.get(Dt.__renderTarget),qt=dt.get(hn.__renderTarget);Ge.bindFramebuffer(Z.READ_FRAMEBUFFER,pn.__webglFramebuffer),Ge.bindFramebuffer(Z.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Qt=0;Qt<Me;Qt++)Nn&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,dt.get(I).__webglTexture,oe,ft+Qt),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,dt.get(X).__webglTexture,qe,an+Qt)),Z.blitFramebuffer(Ye,ot,Ye+De,ot+ye,nt,At,nt+De,At+ye,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ge.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(oe!==0||I.isRenderTargetTexture||dt.has(I)){let Dt=dt.get(I),hn=dt.get(X);Ge.bindFramebuffer(Z.READ_FRAMEBUFFER,N),Ge.bindFramebuffer(Z.DRAW_FRAMEBUFFER,W);for(let pn=0;pn<Me;pn++)Nn?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Dt.__webglTexture,oe,ft+pn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Dt.__webglTexture,oe),Kn?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,hn.__webglTexture,qe,an+pn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,hn.__webglTexture,qe),oe!==0?Z.blitFramebuffer(Ye,ot,Ye+De,ot+ye,nt,At,nt+De,At+ye,Z.COLOR_BUFFER_BIT,Z.NEAREST):Kn?Z.copyTexSubImage3D(lt,qe,nt,At,an+pn,Ye,ot,De,ye):Z.copyTexSubImage2D(lt,qe,nt,At,Ye,ot,De,ye);Ge.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Kn?I.isDataTexture||I.isData3DTexture?Z.texSubImage3D(lt,qe,nt,At,an,De,ye,Me,tn,Bn,Kt.data):X.isCompressedArrayTexture?Z.compressedTexSubImage3D(lt,qe,nt,At,an,De,ye,Me,tn,Kt.data):Z.texSubImage3D(lt,qe,nt,At,an,De,ye,Me,tn,Bn,Kt):I.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,qe,nt,At,De,ye,tn,Bn,Kt.data):I.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,qe,nt,At,Kt.width,Kt.height,tn,Kt.data):Z.texSubImage2D(Z.TEXTURE_2D,qe,nt,At,De,ye,tn,Bn,Kt);Ge.pixelStorei(Z.UNPACK_ROW_LENGTH,_t),Ge.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,$e),Ge.pixelStorei(Z.UNPACK_SKIP_PIXELS,kt),Ge.pixelStorei(Z.UNPACK_SKIP_ROWS,Pt),Ge.pixelStorei(Z.UNPACK_SKIP_IMAGES,_n),qe===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Z.generateMipmap(lt),Ge.unbindTexture()},this.initRenderTarget=function(I){dt.get(I).__webglFramebuffer===void 0&&mt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?mt.setTextureCube(I,0):I.isData3DTexture?mt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?mt.setTexture2DArray(I,0):mt.setTexture2D(I,0),Ge.unbindTexture()},this.resetState=function(){Y=0,te=0,le=null,Ge.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}};var la={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var mi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},v_=new cr(-1,1,1,-1,0,1),pd=class extends nn{constructor(){super(),this.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ft([0,2,0,0,2,0],2))}},y_=new pd,Vs=class{constructor(e){this._mesh=new Qe(y_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,v_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ca=class extends mi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof sn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vs.clone(e.uniforms),this.material=new sn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Vs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qo=class extends mi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},mh=class extends mi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var gh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new we);this._width=i.width,this._height=i.height,t=new In(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ca(la),this.copyPass.material.blending=fs,this.timer=new To}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}qo!==void 0&&(a instanceof qo?i=!0:a instanceof mh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xh=class extends mi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Se}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var sp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Se(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ha=class n extends mi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new Se(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new In(r,a,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new In(r,a,{type:On,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new In(r,a,{type:On,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=sp;this.highPassUniforms=vs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new we(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vs.clone(la.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:la.vertexShader,fragmentShader:la.fragmentShader,premultipliedAlpha:!0,blending:$t,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Se,this._oldClearAlpha=1,this._basic=new gn,this._fsQuad=new Vs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new we(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new sn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new sn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ha.BlurDirectionX=new we(1,0);ha.BlurDirectionY=new we(0,1);var Xo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var vh=class extends mi{constructor(){super(),this.isOutputPass=!0,this.uniforms=vs.clone(Xo.uniforms),this.material=new ea({name:Xo.name,uniforms:this.uniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader}),this._fsQuad=new Vs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ht.getTransfer(this._outputColorSpace)===Jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ao?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ro?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Co?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===dr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Io&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var be={brand:{title:"DAWNBREAK",cn:"\u7834\u6653\u534F\u8BAE",edition:"2K EDITION",latin:"HODIE \xB7 PRIMUM LUMEN",credit:"AEGIS WORKS \xB7 BUILT FROM SCRATCH ON THREE.JS"},menu:{kicker:"\u4E09\u91CD\u957F\u591C \xB7 \u9ECE\u660E\u6838\u5FC3\u544A\u6025",taglineZh:"\u522B\u7B49\u5929\u4EAE\u3002\u4ECA\u5929\uFF0C\u505A\u7B2C\u4E00\u675F\u5149\u3002",taglineEn:"DON'T WAIT FOR DAWN. BE THE FIRST LIGHT.",intro:"\u795E\u76FE\u5C16\u5854\u60AC\u4E8E\u6C14\u6001\u5DE8\u884C\u661F\u7684\u98CE\u66B4\u4E4B\u4E0A\uFF0C\u9ECE\u660E\u6838\u5FC3\u53EA\u5269\u6700\u540E\u4E00\u7F15\u706B\u3002\u4F60\u662F\u6700\u540E\u7684\u6267\u706B\u8005\u2014\u2014\u63A8\u5F00\u4E09\u91CD\u957F\u591C\uFF1A\u7834\u6653\u5C16\u5854\u3001\u8840\u6708\u5893\u56ED\u3001\u6DF1\u6E0A\u8089\u5DE2\uFF0C\u6BCF\u91CD\u516D\u5341\u8F6E\uFF0C\u65A9\u843D\u4E09\u4F4D\u4E3B\u5BB0\uFF0C\u8BA9\u7B2C\u4E00\u675F\u5149\u91CD\u65B0\u843D\u5728\u4ECA\u5929\u3002",cta:"\u70B9\u71C3\u9ECE\u660E",ctaSub:"IGNITE THE DAWN",meta:["3 \u91CD\u957F\u591C \xB7 180 \u8F6E \xB7 \u6BCF\u5173 60 \u8F6E","3 \u628A\u6B66\u5668 \xB7 \u65F6\u95F4\u51DD\u6EDE \xB7 \u76F8\u4F4D\u51B2\u523A","2K \u539F\u751F \xB7 \u6D4F\u89C8\u5668\u5373\u5F00\u5373\u73A9"],briefTitle:"\u884C\u52A8\u7B80\u62A5",brief:[{label:"\u4EFB\u52A1",text:"\u5B88\u4F4F\u9ECE\u660E\u6838\u5FC3\uFF0C\u95EF\u8FC7\u4E09\u91CD\u957F\u591C\uFF1A\u7834\u6653\u5C16\u5854 \u2192 \u8840\u6708\u5893\u56ED \u2192 \u6DF1\u6E0A\u8089\u5DE2\u3002\u6BCF\u5173 60 \u8F6E\uFF0C\u7B2C 60 \u8F6E\u8FCE\u6218\u8BE5\u5173\u4E3B\u5BB0\uFF1B\u4E09\u4F4D\u4E3B\u5BB0\u5012\u4E0B\uFF0C\u5929\u624D\u4F1A\u4EAE\u3002"},{label:"\u88C5\u5907",text:"\u8109\u51B2\u6B65\u67AA\u3001\u65E5\u5195\u9730\u5F39\u3001\u5947\u70B9\u78C1\u8F68\u968F\u65F6\u5207\u6362\uFF1BQ \u65F6\u95F4\u51DD\u6EDE\uFF0CC \u76F8\u4F4D\u51B2\u523A\uFF0C\u90FD\u662F\u4F60\u7684\u5E95\u724C\u3002"},{label:"\u706B\u79CD",text:"\u6BCF\u8F6E\u7ED3\u675F\uFF0C\u4ECE\u4E09\u5F20\u5F3A\u5316\u724C\u4E2D\u62E9\u4E00\u6DFB\u8FDB\u706B\u79CD\uFF1B\u5F3A\u5316\u8DE8\u5173\u7EE7\u627F\u3002\u8FDE\u51FB\u4E0E\u547D\u4E2D\uFF0C\u51B3\u5B9A\u4F60\u4EE5\u4F55\u79CD\u59FF\u6001\u89C1\u5230\u9ECE\u660E\u3002"}],hint:"\u70B9\u51FB\u8FDB\u5165\u540E\u5C06\u9501\u5B9A\u9F20\u6807\u6307\u9488\u2014\u2014\u5EFA\u8BAE\u6234\u4E0A\u8033\u673A\uFF0C\u542C\u89C1\u9ECE\u660E\u6838\u5FC3\u7684\u4F4E\u9E23\u3002",qualityLabel:"\u753B\u8D28",soundOn:"\u97F3\u6548\u5F00\u542F",soundOff:"\u97F3\u6548\u5173\u95ED"},hud:{wave:"\u6CE2\u6B21",waveEn:"WAVE",score:"\u5F97\u5206",scoreEn:"SCORE",chain:"\u8FDE\u51FB",time:"\u884C\u52A8\u65F6\u957F",shield:"\u62A4\u76FE",health:"\u751F\u547D",reloading:"\u534F\u8BAE\u91CD\u6784\u4E2D",lowAmmo:"\u5F39\u836F\u544A\u6025",chrono:"\u65F6\u95F4\u51DD\u6EDE",dash:"\u76F8\u4F4D\u51B2\u523A",ready:"\u5C31\u7EEA",coreOnline:"\u9ECE\u660E\u6838\u5FC3 \xB7 \u5728\u7EBF",bossLabel:"\u6700\u7EC8\u534F\u8BAE",paused:"\u5DF2\u6682\u505C"},controls:[{keys:"W A S D",label:"\u79FB\u52A8"},{keys:"\u9F20\u6807",label:"\u7784\u51C6"},{keys:"\u5DE6\u952E",label:"\u5F00\u706B"},{keys:"\u53F3\u952E",label:"\u673A\u7784"},{keys:"\u7A7A\u683C",label:"\u8DF3\u8DC3"},{keys:"SHIFT",label:"\u75BE\u8DD1"},{keys:"C",label:"\u76F8\u4F4D\u51B2\u523A"},{keys:"Q",label:"\u65F6\u95F4\u51DD\u6EDE"},{keys:"R",label:"\u88C5\u586B"},{keys:"1 / 2 / 3",label:"\u5207\u6362\u6B66\u5668"},{keys:"ESC",label:"\u6682\u505C"}],weapons:{pulse:{name:"\u8109\u51B2\u6B65\u67AA",en:"PULSE RIFLE",tagline:"\u5168\u81EA\u52A8\u80FD\u91CF\u6B65\u67AA\u3002\u7A33\u5B9A\u3001\u7EF5\u5BC6\uFF0C\u628A\u6D8C\u6765\u7684\u591C\u8272\u4E00\u53D1\u4E00\u53D1\u9489\u56DE\u9ED1\u6697\u3002"},corona:{name:"\u65E5\u5195\u9730\u5F39",en:"CORONA SCATTER",tagline:"\u8FD1\u8DDD\u6563\u5C04\u3002\u9760\u5F97\u8DB3\u591F\u8FD1\uFF0C\u8BA9\u8680\u5F71\u5728\u65E5\u5195\u7684\u6E29\u5EA6\u91CC\u4E00\u8D77\u84B8\u53D1\u3002"},rail:{name:"\u5947\u70B9\u78C1\u8F68",en:"SINGULARITY RAIL",tagline:"\u91CD\u578B\u7A7F\u900F\u78C1\u8F68\u70AE\u3002\u4E00\u7EBF\u6D1E\u7A7F\uFF0C\u56DE\u58F0\u672A\u843D\uFF0C\u957F\u591C\u5DF2\u591A\u4E86\u4E00\u9053\u7F3A\u53E3\u3002"}},enemies:{wraith:{name:"\u8680\u5F71",en:"WRAITH",desc:"\u60AC\u7A7A\u6F02\u6765\u7684\u5E72\u5C38\uFF1A\u5934\u9AA8\u88C2\u6210\u4E24\u534A\uFF0C\u5916\u7FFB\u7684\u808B\u9AA8\u95F4\u60AC\u7740\u4E00\u9897\u71C3\u7740\u7684\u5FC3\uFF0C\u4E24\u6761\u67AF\u81C2\u5782\u5230\u811A\u8E1D\u3002\u6210\u7FA4\u6E38\u8361\uFF0C\u8106\u5F31\u5374\u4E0D\u77E5\u75B2\u5026\u2014\u2014\u522B\u8BA9\u5B83\u4EEC\u628A\u4F60\u56F4\u5728\u4E2D\u592E\u3002"},stalker:{name:"\u88C2\u722A",en:"STALKER",desc:"\u4F4E\u4F0F\u722C\u884C\u7684\u516D\u773C\u63A0\u98DF\u8005\uFF1A\u4E24\u67C4\u9570\u5200\u524D\u80A2\u3001\u56DB\u6761\u8718\u86DB\u817F\u3001\u4E00\u6761\u5E26\u5012\u94A9\u7684\u97AD\u5C3E\u3002\u5B83\u9AD8\u901F\u7A81\u8FDB\u3001\u4E13\u6311\u4FA7\u7FFC\u4E0E\u80CC\u540E\u2014\u2014\u542C\u89C1\u5B83\u7684\u6B65\u70B9\u58F0\u65F6\uFF0C\u5B83\u5DF2\u7ECF\u79BB\u4F60\u5F88\u8FD1\u4E86\u3002"},bulwark:{name:"\u58C1\u5792",en:"BULWARK",desc:"\u88AB\u9489\u8FDB\u94C1\u7B3C\u4E0E\u9AA8\u5323\u7684\u5904\u5211\u8005\uFF0C\u62D6\u7740\u4E00\u9762\u523B\u6EE1\u7B26\u6587\u7684\u5DE8\u76FE\u3002\u6B63\u9762\u62A4\u76FE\u5927\u5E45\u524A\u51CF\u4F24\u5BB3\uFF1B\u5B83\u771F\u6B63\u7684\u5F31\u70B9\uFF0C\u662F\u80CC\u540E\u9AA8\u7B3C\u91CC\u90A3\u9897\u53D1\u5149\u7684\u5FC3\u2014\u2014\u7ED5\u5230\u4FA7\u7FFC\u6216\u80CC\u540E\uFF0C\u5B83\u6162\u5F97\u6765\u4E0D\u53CA\u8F6C\u8EAB\u3002"},boss:{name:"\u591C\u5195",en:"NOCTURNE",title:"\u957F\u591C\u4E4B\u738B",desc:"\u62AB\u7740\u788E\u88C2\u7FBD\u7FFC\u4E0E\u4E03\u5C16\u738B\u51A0\u7684\u4F2A\u5929\u4F7F\uFF1A\u60B2\u6CE3\u7684\u9762\u5177\u88C2\u6210\u4E24\u534A\uFF0C\u7A7A\u8361\u7684\u80F8\u8154\u91CC\u60AC\u7740\u4E00\u9897\u71C3\u70E7\u7684\u5FC3\u3002\u5B83\u5728 66% \u4E0E 33% \u5207\u6362\u8680\u5149\u3001\u88C2\u754C\u3001\u7EC8\u7109\u4E09\u6001\uFF0C\u6BCF\u4E00\u5C42\u90FD\u6BD4\u4E0A\u4E00\u5C42\u66F4\u63A5\u8FD1\u6C38\u591C\u3002"}},stages:[{id:1,roman:"I",name:"\u7834\u6653\u5C16\u5854",en:"THE DAWN SPIRE",subtitle:"\u7B2C\u4E00\u91CD\u591C \xB7 \u957F\u591C\u4E4B\u5195",intro:"\u795E\u76FE\u5C16\u5854\u60AC\u4E8E\u6C14\u6001\u5DE8\u884C\u661F\u7684\u98CE\u66B4\u4E4B\u4E0A\uFF0C\u9ECE\u660E\u6838\u5FC3\u53EA\u5269\u6700\u540E\u4E00\u7F15\u706B\u3002\u4F60\u662F\u6700\u540E\u7684\u6267\u706B\u8005\u2014\u2014\u5B88\u4F4F\u5B83\uFF0C\u8D70\u5B8C\u8FD9\u516D\u5341\u8F6E\u3002",clearQuote:"\u5C16\u5854\u7684\u949F\u58F0\u7B2C\u4E00\u6B21\u4E3A\u4F60\u800C\u9E23\u3002\u7B2C\u4E00\u91CD\u591C\u788E\u4E86\u2014\u2014\u4F46\u8840\u6708\u4E4B\u4E0B\uFF0C\u8FD8\u6709\u516D\u5341\u9053\u95E8\u3002",chapters:[{name:"\u4F59\u70EC",en:"EMBERS",subtitle:"\u6838\u5FC3\u53EA\u5269\u6700\u540E\u4E00\u7F15\u706B\uFF0C\u957F\u591C\u5F00\u59CB\u9760\u8FD1\u3002"},{name:"\u661F\u706B",en:"SPARKS",subtitle:"\u4E00\u70B9\u706B\uFF0C\u4E5F\u80FD\u8BA9\u591C\u8272\u8FDF\u7591\u3002"},{name:"\u5F15\u71C3",en:"KINDLING",subtitle:"\u98CE\u8D77\u4E86\uFF0C\u706B\u820C\u5B66\u4F1A\u4E86\u4F38\u5C55\u3002"},{name:"\u71CE\u539F",en:"WILDFIRE",subtitle:"\u4E00\u5904\u706B\uFF0C\u70E7\u6210\u4E00\u6574\u7247\u5929\u3002"},{name:"\u711A\u591C",en:"PYRE",subtitle:"\u628A\u591C\u8272\u5F53\u67F4\uFF0C\u70E7\u5F97\u518D\u4EAE\u4E00\u4E9B\u3002"},{name:"\u5C06\u660E",en:"FIRST LIGHT",subtitle:"\u5929\u5C06\u4EAE\u672A\u4EAE\uFF0C\u957F\u591C\u505A\u6700\u540E\u7684\u53CD\u6251\u3002"}],boss:{name:"\u591C\u5195",en:"NOCTURNE",title:"\u957F\u591C\u4E4B\u738B",warning:"\u8B66\u62A5 \xB7 \u957F\u591C\u6B63\u5728\u6536\u675F",intro:"\u9ECE\u660E\u6838\u5FC3\u7684\u5149\u5F00\u59CB\u98A4\u6296\u3002\u591C\u5195\u81EA\u5854\u9876\u964D\u4E34\u2014\u2014\u5B83\u6765\u7184\u706D\u6700\u540E\u4E00\u628A\u706B\u3002",phases:["\u5F62\u6001\u4E00 \xB7 \u8680\u5149\uFF1A\u5B83\u541E\u4E0B\u6838\u5FC3\u7684\u5149\uFF0C\u6697\u6F6E\u5F00\u59CB\u4E0A\u6DA8\u3002","\u5F62\u6001\u4E8C \xB7 \u88C2\u754C\uFF1A\u5C16\u5854\u5728\u5B83\u811A\u4E0B\u4F4E\u9E23\uFF0C\u88C2\u9699\u541E\u6CA1\u7ACB\u8DB3\u4E4B\u5730\u3002","\u5F62\u6001\u4E09 \xB7 \u7EC8\u7109\uFF1A\u5B83\u4E0D\u518D\u4FDD\u7559\uFF0C\u6574\u7247\u591C\u8272\u671D\u4F60\u538B\u6765\u3002"],taunts:["\u201C\u706B\uFF1F\u6211\u89C1\u8FC7\u5B83\u4E00\u4E07\u6B21\u7184\u706D\u3002\u201D","\u201C\u4F60\u4E3E\u7740\u7684\uFF0C\u4E0D\u8FC7\u662F\u4E00\u7C92\u5782\u6B7B\u7684\u706B\u661F\u3002\u201D","\u201C\u9ECE\u660E\u4ECE\u4E0D\u66FE\u5230\u6765\uFF0C\u5B83\u53EA\u662F\u4F60\u4EEC\u7684\u4E00\u573A\u5E7B\u89C9\u3002\u201D","\u201C\u518D\u4EAE\u4E00\u70B9\u2014\u2014\u8FD9\u6837\u6211\u78BE\u788E\u4F60\u65F6\uFF0C\u624D\u770B\u5F97\u6E05\u3002\u201D"],death:"\u591C\u5195\u5D29\u89E3\uFF0C\u5316\u4F5C\u6F2B\u5929\u4F59\u70EC\u3002\u957F\u591C\u9000\u6F6E\u2014\u2014\u7B2C\u4E00\u675F\u5149\u843D\u5728\u4F60\u7684\u80A9\u4E0A\u3002",bannerCn:"\u957F\u591C\u5D29\u89E3",bannerEn:"NOCTURNE FALLS"}},{id:2,roman:"II",name:"\u8840\u6708\u5893\u56ED",en:"BLOODMOON NECROPOLIS",subtitle:"\u7B2C\u4E8C\u91CD\u591C \xB7 \u8840\u6708\u53F8\u796D",intro:"\u5C16\u5854\u4E4B\u5916\u4E0D\u662F\u5929\u7A7A\uFF0C\u662F\u5893\u56ED\u3002\u7B2C\u4E8C\u91CD\u591C\u7528\u8840\u6708\u7167\u660E\uFF0C\u6BCF\u4E00\u5757\u5893\u7891\u4E0A\u90FD\u523B\u7740\u4F60\u7684\u540D\u5B57\u2014\u2014\u5B83\u4EEC\u60F3\u628A\u4F60\u7559\u5728\u8FD9\u91CC\uFF0C\u6210\u4E3A\u5176\u4E2D\u6700\u5B89\u9759\u7684\u4E00\u5757\u3002",clearQuote:"\u8840\u6708\u6C89\u4E86\u4E0B\u53BB\uFF0C\u5893\u56ED\u7B2C\u4E00\u6B21\u5B89\u9759\u5F97\u50CF\u9ECE\u660E\u3002\u4F46\u811A\u4E0B\u7684\u77F3\u677F\u5F00\u59CB\u547C\u5438\u2014\u2014\u7B2C\u4E09\u91CD\u591C\uFF0C\u5728\u66F4\u6DF1\u7684\u5730\u65B9\u7B49\u4F60\u3002",chapters:[{name:"\u5893\u95E8",en:"GRAVEGATE",subtitle:"\u4F60\u63A8\u5F00\u4E86\u7B2C\u4E8C\u91CD\u591C\u7684\u95E8\uFF0C\u5893\u571F\u662F\u6696\u7684\u3002"},{name:"\u9001\u846C",en:"CORONACH",subtitle:"\u9001\u846C\u7684\u949F\u58F0\u4E0D\u4E3A\u6B7B\u8005\u800C\u9E23\uFF0C\u5B83\u5728\u6570\u4F60\u3002"},{name:"\u6398\u5893",en:"EXHUME",subtitle:"\u5B83\u4EEC\u4ECE\u516D\u5C3A\u4E4B\u4E0B\u722C\u51FA\uFF0C\u60F3\u628A\u706B\u5149\u4E5F\u62D6\u8FDB\u53BB\u3002"},{name:"\u633D\u6B4C",en:"ELEGY",subtitle:"\u6708\u4EAE\u5F00\u59CB\u6D41\u8840\uFF0C\u5893\u7891\u4E0A\u7684\u540D\u5B57\u5F00\u59CB\u6539\u5199\u3002"},{name:"\u8840\u6708",en:"BLOODMOON",subtitle:"\u8840\u6708\u5347\u5230\u4E2D\u5929\uFF0C\u5893\u5730\u6BD4\u767D\u663C\u66F4\u4EAE\u3002"},{name:"\u591C\u846C",en:"NIGHTBURIAL",subtitle:"\u949F\u58F0\u505C\u4E86\u3002\u7EEF\u6708\u53F8\u796D\u8D70\u4E0B\u796D\u575B\uFF0C\u6765\u6536\u4F60\u7684\u706B\u3002"}],boss:{name:"\u7EEF\u6708",en:"SANGUINE",title:"\u8840\u6708\u53F8\u796D",warning:"\u8B66\u62A5 \xB7 \u8840\u6708\u5347\u81F3\u4E2D\u5929",intro:"\u796D\u575B\u7684\u949F\u58F0\u505C\u4E86\u3002\u7EEF\u6708\u53F8\u796D\u62AB\u7740\u9E7F\u89D2\u4E0E\u8840\u8272\u957F\u888D\u8D70\u4E0B\u53F0\u9636\u2014\u2014\u5979\u4E3A\u8FD9\u573A\u846C\u793C\uFF0C\u7B49\u4E86\u4F60\u5F88\u4E45\u3002",phases:["\u5F62\u6001\u4E00 \xB7 \u8BF5\u7ECF\uFF1A\u5979\u5FF5\u51FA\u4F60\u7684\u540D\u5B57\uFF0C\u5893\u571F\u968F\u58F0\u88C2\u5F00\u3002","\u5F62\u6001\u4E8C \xB7 \u8840\u796D\uFF1A\u8840\u6708\u5782\u843D\uFF0C\u6574\u7247\u5893\u56ED\u4E0E\u5979\u4E00\u540C\u4F4E\u8BED\u3002","\u5F62\u6001\u4E09 \xB7 \u5B89\u9B42\uFF1A\u5979\u5F20\u5F00\u53CC\u81C2\uFF0C\u8981\u628A\u4F60\u6536\u8FDB\u6700\u540E\u4E00\u573A\u5F25\u6492\u3002"],taunts:["\u201C\u522B\u6015\u3002\u5893\u662F\u6696\u7684\u3002\u201D","\u201C\u4F60\u7684\u540D\u5B57\uFF0C\u6211\u523B\u8FC7\u4E00\u5343\u904D\u3002\u201D","\u201C\u706B\u4F1A\u706D\u7684\u3002\u6708\u4EAE\u4E0D\u4F1A\u3002\u201D","\u201C\u8DEA\u4E0B\u6765\u2014\u2014\u6211\u4E3A\u4F60\u5FF5\u6700\u540E\u4E00\u904D\u5B89\u9B42\u66F2\u3002\u201D"],death:"\u8840\u6708\u788E\u4E86\uFF0C\u50CF\u4E00\u679A\u6C89\u5165\u5730\u5E95\u7684\u65E7\u5FBD\u7AE0\u3002\u5893\u56ED\u5B89\u9759\u4E0B\u6765\u2014\u2014\u7B2C\u4E00\u7F15\u4E0D\u5C5E\u4E8E\u8840\u8272\u7684\u5149\uFF0C\u843D\u5728\u4F60\u7684\u80A9\u4E0A\u3002",bannerCn:"\u8840\u6708\u6C89\u843D",bannerEn:"THE BLOOD MOON SETS"}},{id:3,roman:"III",name:"\u6DF1\u6E0A\u8089\u5DE2",en:"ABYSSAL MAW",subtitle:"\u7B2C\u4E09\u91CD\u591C \xB7 \u4E07\u76EE\u51DD\u89C6",intro:"\u5893\u56ED\u5C3D\u5934\u662F\u4E00\u9053\u6253\u5F00\u7684\u88C2\u53E3\u3002\u7B2C\u4E09\u91CD\u591C\u6CA1\u6709\u5929\u7A7A\uFF0C\u53EA\u6709\u4F1A\u547C\u5438\u7684\u77F3\u58C1\u3001\u60AC\u6302\u7684\u9501\u94FE\uFF0C\u548C\u6570\u4E0D\u6E05\u7684\u773C\u775B\u3002\u5B83\u4ECE\u4F60\u51FA\u751F\u524D\u5C31\u5728\u770B\u7740\u4F60\u2014\u2014\u73B0\u5728\uFF0C\u5B83\u60F3\u628A\u4F60\u7559\u4E0B\u3002",clearQuote:"\u8089\u5DE2\u505C\u6B62\u4E86\u547C\u5438\uFF0C\u6240\u6709\u773C\u775B\u540C\u65F6\u9616\u4E0A\u3002\u4E09\u91CD\u957F\u591C\u5230\u6B64\u4E3A\u6B62\u2014\u2014\u5929\uFF0C\u771F\u7684\u8981\u4EAE\u4E86\u3002",chapters:[{name:"\u88C2\u53E3",en:"THE MAW",subtitle:"\u811A\u4E0B\u7684\u77F3\u677F\u8FD8\u5728\uFF0C\u53EA\u662F\u5DF2\u7ECF\u5F00\u59CB\u547C\u5438\u3002"},{name:"\u5FC3\u8DF3",en:"HEARTBEAT",subtitle:"\u6574\u5EA7\u5DE2\u5728\u6570\u4F60\u7684\u5FC3\u8DF3\uFF0C\u4E00\u4E0B\uFF0C\u4E0D\u591A\u4E0D\u5C11\u3002"},{name:"\u5B75\u5316",en:"HATCHING",subtitle:"\u5899\u58C1\u5728\u4EA7\u5375\uFF0C\u5F71\u5B50\u7834\u58F3\u800C\u51FA\u3002"},{name:"\u7FA4\u76EE",en:"THE WATCHERS",subtitle:"\u4F60\u7EC8\u4E8E\u610F\u8BC6\u5230\uFF0C\u90A3\u4E9B\u4E0D\u662F\u661F\u661F\u3002"},{name:"\u541E\u54BD",en:"SWALLOWED",subtitle:"\u957F\u591C\u628A\u4F60\u542B\u5728\u5634\u91CC\uFF0C\u5B83\u4ECE\u4E0D\u7740\u6025\u3002"},{name:"\u6BCD\u5DE2",en:"THE MOTHER",subtitle:"\u4E07\u76EE\u7741\u5F00\u3002\u5B83\u770B\u4E86\u4F60\u5F88\u4E45\u5F88\u4E45\uFF0C\u4ECE\u4F60\u51FA\u751F\u4E4B\u524D\u3002"}],boss:{name:"\u4E07\u76EE",en:"THE WITNESS",title:"\u4E07\u76EE\u51DD\u89C6\u8005",warning:"\u8B66\u62A5 \xB7 \u6240\u6709\u773C\u775B\u540C\u65F6\u7741\u5F00",intro:"\u6BCD\u5DE2\u7684\u7A79\u9876\u88C2\u5F00\uFF0C\u5343\u4E07\u53EA\u773C\u775B\u540C\u65F6\u8F6C\u5411\u4F60\u3002\u4E07\u76EE\u964D\u4E34\u2014\u2014\u5B83\u4E0D\u662F\u6765\u6740\u4F60\u7684\uFF0C\u5B83\u662F\u6765\u786E\u8BA4\u4F60\u7EC8\u4E8E\u8D70\u5230\u4E86\u8FD9\u91CC\u3002",phases:["\u5F62\u6001\u4E00 \xB7 \u51DD\u89C6\uFF1A\u7B2C\u4E00\u53EA\u773C\u770B\u7A7F\u4F60\u7684\u62A4\u76FE\uFF0C\u7B2C\u4E8C\u53EA\u773C\u5F00\u59CB\u6570\u4F60\u7684\u5FC3\u8DF3\u3002","\u5F62\u6001\u4E8C \xB7 \u6495\u626F\uFF1A\u9501\u94FE\u7F20\u4E0A\u5DE2\u58C1\uFF0C\u5B83\u7684\u6BCF\u4E00\u53EA\u773C\u90FD\u5728\u4E0B\u4EE4\u3002","\u5F62\u6001\u4E09 \xB7 \u7EC8\u4E8E\u770B\u89C1\uFF1A\u6240\u6709\u773C\u775B\u540C\u65F6\u805A\u7126\u4E8E\u4F60\u2014\u2014\u5B83\u7B2C\u4E00\u6B21\uFF0C\u8BA4\u771F\u5730\u770B\u4E00\u4E2A\u4EBA\u3002"],taunts:["\u201C\u6211\u89C1\u8FC7\u6BCF\u4E00\u4E2A\u5929\u4EAE\u4E4B\u524D\u7684\u4EBA\u3002\u201D","\u201C\u4F60\u4EE5\u4E3A\u4F60\u5728\u8D70\u5411\u5149\uFF1F\u201D","\u201C\u522B\u7728\u773C\u2014\u2014\u6211\u8981\u597D\u597D\u770B\u770B\u4F60\u3002\u201D","\u201C\u4F60\u7EC8\u4E8E\u6765\u4E86\u3002\u6211\u7B49\u4F60\uFF0C\u6BD4\u591C\u8FD8\u4E45\u3002\u201D"],death:"\u5343\u4E07\u53EA\u773C\u775B\uFF0C\u4E00\u53EA\u4E00\u53EA\u5730\u9616\u4E0A\u3002\u957F\u591C\u5B89\u9759\u4E86\u2014\u2014\u4F60\u7AD9\u5728\u4E16\u754C\u7684\u88C2\u53E3\u524D\uFF0C\u628A\u6700\u540E\u4E00\u628A\u706B\u4E3E\u8FC7\u5934\u9876\u3002",bannerCn:"\u4E07\u76EE\u9616\u4E0A",bannerEn:"ALL EYES CLOSE"}}],stageClear:{kicker:"STAGE CLEAR \xB7 \u957F\u591C\u9000\u6F6E",title:"\u957F\u591C\u9000\u6F6E",en:"THE NIGHT RECEDES",subtitle:"\u4F60\u6495\u5F00\u4E86\u8FD9\u4E00\u91CD\u591C\u7684\u4E00\u89D2\u3002\u706B\u8FD8\u71C3\u7740\uFF0C\u800C\u9ECE\u660E\uFF0C\u5728\u66F4\u6DF1\u7684\u5730\u65B9\u3002",cta:"\u6DF1\u5165\u4E0B\u4E00\u91CD\u591C",ctaSub:"DESCEND",stats:{score:"\u672C\u5173\u5F97\u5206",kills:"\u672C\u5173\u51C0\u5316",accuracy:"\u547D\u4E2D\u7387",time:"\u672C\u5173\u65F6\u957F",combo:"\u6700\u9AD8\u8FDE\u51FB",rank:"\u6267\u706B\u8005\u8BC4\u7EA7"}},upgrades:{overcharge:{name:"\u8FC7\u8F7D",en:"OVERCHARGE",desc:"\u6BCF\u7EA7\u6B66\u5668\u4F24\u5BB3 +20%",flavor:"\u628A\u5B89\u5168\u9608\u503C\u70E7\u65AD\uFF0C\u5F39\u5323\u91CC\u53EA\u5269\u4E0B\u4E00\u79CD\u6E29\u5EA6\u3002",glyph:"\u2301"},overspeed:{name:"\u8D85\u9891",en:"OVERCLOCK",desc:"\u6BCF\u7EA7\u5C04\u901F +8%\uFF0C\u6362\u5F39\u901F\u5EA6 +6%",flavor:"\u6273\u673A\u8FD8\u6CA1\u5230\u5E95\uFF0C\u67AA\u53E3\u5DF2\u7ECF\u5728\u7B49\u4E0B\u4E00\u53D1\u3002",glyph:"\u27DF"},aegis:{name:"\u795E\u76FE",en:"AEGIS",desc:"\u6BCF\u7EA7\u62A4\u76FE\u4E0A\u9650 +15\uFF0C\u62A4\u76FE\u6062\u590D\u901F\u5EA6 +15%",flavor:"\u957F\u591C\u649E\u4E0A\u6765\uFF0C\u788E\u7684\u662F\u957F\u591C\u3002",glyph:"\u25C8"},siphon:{name:"\u8679\u5438",en:"SIPHON",desc:"\u6BCF\u7EA7\u51FB\u6740\u56DE\u590D 2 \u751F\u547D\u4E0E 2 \u62A4\u76FE",flavor:"\u591C\u8680\u6D88\u6563\u65F6\uFF0C\u628A\u6700\u540E\u4E00\u70B9\u6E29\u5EA6\u7559\u7ED9\u4F60\u3002",glyph:"\u2727"},chrono:{name:"\u51DD\u65F6",en:"STASIS",desc:"\u6BCF\u7EA7\u65F6\u95F4\u51DD\u6EDE\u51B7\u5374 -8%\uFF0C\u6301\u7EED\u65F6\u95F4 +0.5 \u79D2",flavor:"\u4E00\u79D2\u949F\u591F\u957F\u4E86\u2014\u2014\u53EA\u8981\u5B83\u80AF\u4E3A\u4F60\u505C\u4F4F\u3002",glyph:"\u25C7"},dash:{name:"\u76F8\u4F4D",en:"PHASE",desc:"\u6BCF\u7EA7\u76F8\u4F4D\u51B2\u523A\u51B7\u5374 -10%\uFF0C\u65E0\u654C\u65F6\u95F4 +0.03 \u79D2",flavor:"\u4F60\u4E0D\u662F\u5728\u9003\uFF0C\u4F60\u53EA\u662F\u6BD4\u9ED1\u6697\u5148\u5230\u4E86\u4E00\u6B65\u3002",glyph:"\u27C1"},pierce:{name:"\u8D2F\u7A7F",en:"PIERCE",desc:"\u6BCF\u7EA7\u8109\u51B2\u6B65\u67AA\u4E0E\u5947\u70B9\u78C1\u8F68\u989D\u5916\u7A7F\u900F 1 \u4E2A\u76EE\u6807",flavor:"\u4E00\u7EBF\u4E4B\u95F4\uFF0C\u6CA1\u6709\u5148\u540E\uFF0C\u53EA\u6709\u4E00\u4E32\u7184\u706D\u7684\u591C\u3002",glyph:"\u2316"},nova:{name:"\u65B0\u661F",en:"NOVA",desc:"\u6BCF\u7EA7\u51FB\u6740\u89E6\u53D1\u65B0\u661F\uFF1A\u8303\u56F4\u4F24\u5BB3 +30\uFF0C\u534A\u5F84 +0.1 \u7C73",flavor:"\u6BCF\u4E00\u58F0\u7EC8\u7ED3\uFF0C\u90FD\u662F\u4E00\u573A\u5FAE\u578B\u7684\u65E5\u51FA\u3002",glyph:"\u2726"},renewal:{name:"\u65B0\u751F",en:"RENEWAL",desc:"\u6BCF\u7EA7\u6BCF\u8F6E\u7ED3\u675F\u56DE\u590D 8 \u70B9\u751F\u547D",flavor:"\u8F6E\u6B21\u4E4B\u95F4\uFF0C\u628A\u706B\u4ECE\u7070\u70EC\u91CC\u91CD\u65B0\u62E2\u8D77\u6765\u3002",glyph:"\u25B3"}},upgradeScreen:{kicker:"\u706B\u79CD \xB7 \u6DFB\u85AA",title:"\u9009\u62E9\u4F60\u7684\u706B\u79CD",subtitle:"\u4E09\u5F20\u724C\uFF0C\u53D6\u4E00\u5F20\u2014\u2014\u4ECA\u665A\u7684\u706B\uFF0C\u7531\u4F60\u6765\u6DFB\u3002",hint:"\u5F3A\u5316\u7ACB\u5373\u751F\u6548\uFF0C\u672C\u5C40\u5168\u7A0B\u6709\u6548\uFF1B\u6570\u5B57\u952E\u6216\u9F20\u6807\uFF0C\u9009\u4E00\u5F20\u5E26\u8D70\u3002",level:"\u5F3A\u5316\u7B49\u7EA7",pickHint:"\u6309\u4E0B 1 / 2 / 3 \u6216\u70B9\u51FB\u5361\u724C"},pause:{kicker:"\u7A0D\u4F5C\u505C\u987F",title:"\u957F\u591C\u6682\u6B47",subtitle:"\u706B\u79CD\u8FD8\u5728\uFF0C\u8DEF\u8FD8\u5728\u3002\u51C6\u5907\u597D\uFF0C\u5C31\u56DE\u5230\u706B\u7EBF\u3002",resume:"\u56DE\u5230\u706B\u7EBF",restart:"\u91CD\u65B0\u5F00\u59CB",quit:"\u79BB\u5F00\u957F\u591C",settingsTitle:"\u8BBE\u7F6E",sensitivity:"\u9F20\u6807\u7075\u654F\u5EA6",masterVolume:"\u4E3B\u97F3\u91CF",musicVolume:"\u97F3\u4E50\u97F3\u91CF",quality:"\u6E32\u67D3\u753B\u8D28",qualityOptions:["2K \u539F\u751F","1080P","\u81EA\u9002\u5E94"],adsMode:"\u5F00\u955C\u65B9\u5F0F",adsOptions:["\u6309\u4F4F\u53F3\u952E","\u5207\u6362\u5F00\u955C"],controlsTitle:"\u64CD\u4F5C\u6307\u5357"},victory:{kicker:"\u4E09\u91CD\u957F\u591C\u5DF2\u5C3D \xB7 \u7B2C\u4E00\u675F\u5149",title:"\u7834\u6653",en:"DAYBREAK",subtitle:"\u4F60\u8D70\u8FC7\u4E86\u5C16\u5854\u3001\u5893\u56ED\u4E0E\u8089\u5DE2\uFF0C\u628A\u4E00\u767E\u516B\u5341\u8F6E\u957F\u591C\u70E7\u6210\u4E86\u4E00\u4E2A\u7F3A\u53E3\u3002\u5149\uFF0C\u4ECE\u90A3\u91CC\u6D8C\u4E86\u8FDB\u6765\u3002",quote:"\u4F60\u5B88\u4F4F\u7684\u4E0D\u4EC5\u662F\u9ECE\u660E\uFF0C\u8FD8\u6709\u90A3\u4E2A\u4E00\u63D0\u8D77\u672A\u6765\u5C31\u4F1A\u53D1\u5149\u7684\u81EA\u5DF1\u3002\u5929\u4EAE\u4E86\u2014\u2014\u4ECA\u5929\uFF0C\u624D\u521A\u521A\u5F00\u59CB\u3002",cta:"\u518D\u71C3\u4E00\u5C40",ctaSub:"REKINDLE",stats:{score:"\u603B\u5F97\u5206",kills:"\u51C0\u5316\u6570",accuracy:"\u547D\u4E2D\u7387",time:"\u884C\u52A8\u65F6\u957F",combo:"\u6700\u9AD8\u8FDE\u51FB",rank:"\u6267\u706B\u8005\u8BC4\u7EA7"}},defeat:{kicker:"\u706B\u79CD\u5C1A\u5B58 \xB7 \u957F\u591C\u672A\u592E",title:"\u706B\u79CD\u672A\u7184",en:"STILL BURNING",subtitle:"\u957F\u591C\u8D62\u4E0B\u4E86\u8FD9\u4E00\u8F6E\uFF0C\u4F46\u5B83\u6CA1\u80FD\u62FF\u8D70\u4F60\u624B\u91CC\u7684\u706B\u3002",quote:"\u5012\u4E0B\u53EA\u662F\u4E0B\u4E00\u6B21\u70B9\u706B\u524D\u7684\u4E00\u5C0F\u6BB5\u9ED1\u6697\u3002\u628A\u706B\u4E3E\u5F97\u66F4\u9AD8\u4E00\u70B9\uFF0C\u56DE\u5230\u957F\u591C\u2014\u2014\u4ECA\u5929\u7684\u9ECE\u660E\uFF0C\u8FD8\u6765\u5F97\u53CA\u7531\u4F60\u6765\u70B9\u3002",cta:"\u91CD\u65B0\u70B9\u71C3",ctaSub:"REIGNITE",stats:{wave:"\u62B5\u8FBE\u5173\u5361",kills:"\u51C0\u5316\u6570",accuracy:"\u547D\u4E2D\u7387",score:"\u603B\u5F97\u5206"}},tips:["\u8109\u51B2\u6B65\u67AA\u538B\u5236\u4E2D\u8DDD\u79BB\uFF0C\u65E5\u5195\u9730\u5F39\u4E13\u6CBB\u8D34\u8138\uFF0C\u5947\u70B9\u78C1\u8F68\u8D1F\u8D23\u4E00\u7EBF\u8D2F\u7A7F\u3002","\u58C1\u5792\u7684\u62A4\u76FE\u53EA\u62A4\u6B63\u9762\u2014\u2014\u7ED5\u5230\u4FA7\u7FFC\u6216\u80CC\u540E\uFF0C\u5B83\u6162\u5F97\u6765\u4E0D\u53CA\u8F6C\u8EAB\u3002","\u65F6\u95F4\u51DD\u6EDE\uFF08Q\uFF09\u4E0E\u76F8\u4F4D\u51B2\u523A\uFF08C\uFF09\u662F\u4F60\u7684\u4E24\u5F20\u5E95\u724C\uFF1B\u51B2\u523A\u7684\u65E0\u654C\u65F6\u95F4\uFF0C\u80FD\u5E26\u4F60\u7A7F\u8FC7\u6700\u5BC6\u7684\u706B\u529B\u3002","\u8FDE\u51FB\u8D8A\u957F\uFF0C\u5F97\u5206\u8D8A\u9AD8\u3002\u51C6\u661F\u7A33\u4E00\u70B9\uFF0C\u6BD4\u5F00\u67AA\u5FEB\u4E00\u70B9\u66F4\u503C\u94B1\u3002","\u62A4\u76FE\u4F1A\u81EA\u884C\u6062\u590D\uFF0C\u751F\u547D\u4E0D\u4F1A\uFF1B\u4E2D\u5F39\u540E\u5148\u62C9\u5F00\u8DDD\u79BB\uFF0C\u522B\u7528\u5269\u4E0B\u7684\u8840\u53BB\u6362\u4E00\u4E2A\u8FDE\u6740\u3002","\u6BCF\u8F6E\u7ED3\u675F\uFF0C\u4E09\u9009\u4E00\u5F3A\u5316\u2014\u2014\u6CA1\u6709\u552F\u4E00\u6B63\u786E\u7684\u706B\uFF0C\u53EA\u6709\u4F60\u4ECA\u665A\u60F3\u600E\u4E48\u70E7\u3002"],floaters:{waveClear:"\u957F\u591C\u9000\u53BB\u4E00\u7A0B",coreResonance:"\u6838\u5FC3\u5171\u9E23 +",shieldBreak:"\u62A4\u76FE\u788E\u88C2",chrono:"\u4E07\u7C41\u51DD\u6EDE",bossPhase:"\u4E3B\u5BB0 \xB7 \u8715\u53D8",dashReady:"\u76F8\u4F4D\u5C31\u7EEA"},rank:{S:"\u6267\u706B\u8005 \xB7 \u4F60\u8BA9\u9ECE\u660E\u63D0\u524D\u5230\u6765",A:"\u71C3\u706F\u4EBA \xB7 \u957F\u591C\u4E3A\u4F60\u9000\u8BA9\u4E09\u5206",B:"\u5B88\u706B\u4EBA \xB7 \u706B\u79CD\u672A\u7184\uFF0C\u5C1A\u5F85\u71CE\u539F",C:"\u62B1\u85AA\u8005 \xB7 \u5148\u62A4\u4F4F\u8FD9\u7C07\u706B\uFF0C\u518D\u8C08\u5929\u4EAE"}};var fn=45,$i=fn-1.9,Yo=fn*.62,Ln=Math.PI*2,rp=Ki.clamp,DT=Ki.lerp;function yh(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ko(n,e,t,i=$i){let s=!1;for(let r=0;r<2;r++)for(let a of t)if(a.kind==="circle"){let o=n.x-a.x,l=n.z-a.z,c=a.r+e,h=o*o+l*l;if(h<c*c){let u=Math.sqrt(h)||1e-4,d=(c-u)/u;n.x+=o*d,n.z+=l*d,s=!0}}else if(a.kind==="box"){let o=n.x-a.x,l=n.z-a.z,c=Math.cos(a.rot),h=Math.sin(a.rot),u=o*c-l*h,d=o*h+l*c,p=rp(u,-a.hx,a.hx),x=rp(d,-a.hz,a.hz),S=u-p,m=d-x,f=S*S+m*m;if(f>e*e)continue;let E=u,w=d;if(f>1e-8){let P=Math.sqrt(f),g=e-P;E+=S/P*g,w+=m/P*g}else{let P=a.hx-Math.abs(u),g=a.hz-Math.abs(d);P<g?E=(u>=0?1:-1)*(a.hx+e):w=(d>=0?1:-1)*(a.hz+e)}let _=E*c+w*h,C=-E*h+w*c;n.x=a.x+_,n.z=a.z+C,s=!0}if(i){let r=Math.hypot(n.x,n.z),a=i-e;r>a&&(n.x*=a/r,n.z*=a/r,s=!0)}return s}function ap(n,e,t,i,s=!0){let r=null,a=(o,l,c)=>{o>5e-4&&o<t&&(!r||o<r.t)&&(r={t:o,normal:l?l.clone():new D(0,1,0),kind:c,point:null})};if(s&&e.y<-1e-5){let o=-n.y/e.y;o>0&&a(o,new D(0,1,0),"floor")}for(let o of i)if(o.kind==="circle"){let l=n.x-o.x,c=n.z-o.z,h=e.x*e.x+e.z*e.z;if(h<1e-9)continue;let u=2*(l*e.x+c*e.z),d=l*l+c*c-o.r*o.r,p=u*u-4*h*d;if(p<0)continue;let x=Math.sqrt(p),S=(-u-x)/(2*h);if(S<5e-4&&(S=(-u+x)/(2*h)),S<5e-4)continue;let m=n.y+e.y*S;if(m<0||m>o.h||m<.001)continue;let f=n.x+e.x*S-o.x,E=n.z+e.z*S-o.z;a(S,new D(f,0,E).normalize(),"static")}else if(o.kind==="box"){let l=Math.cos(o.rot),c=Math.sin(o.rot),h=n.x-o.x,u=n.z-o.z,d=h*l-u*c,p=h*c+u*l,x=n.y,S=e.x*l-e.z*c,m=e.x*c+e.z*l,f=e.y,E=-1/0,w=1/0,_=-1,C=1,P=[[d,S,-o.hx,o.hx,0],[x,f,0,o.h,1],[p,m,-o.hz,o.hz,2]],g=!1;for(let[H,K,ie,N,W]of P){if(Math.abs(K)<1e-7){if(H<ie||H>N){g=!0;break}continue}let Y=(ie-H)/K,te=(N-H)/K,le=-1;if(Y>te){let j=Y;Y=te,te=j,le=1}if(Y>E&&(E=Y,_=W,C=le),te<w&&(w=te),E>w){g=!0;break}}if(g||w<5e-4)continue;let A=E>5e-4?E:w;if(A>=t)continue;let B=_===0?new D(C,0,0):_===1?new D(0,C,0):new D(0,0,C),O=new D(B.x*l+B.z*c,B.y,-B.x*c+B.z*l);a(A,O,"static")}return r&&(r.point=n.clone().addScaledVector(e,r.t)),r}var __=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position.z = gl_Position.w;
}
`,M_=`
precision highp float;
uniform float uTime;
uniform vec3 uSunDir;
uniform float uTheme;
uniform vec3 uBodyDir;
uniform float uBodyRadius;
uniform vec3 uBodyCol;
uniform vec3 uBodyGlow;
uniform vec3 uSkyTop;
uniform vec3 uSkyHorizon;
uniform vec3 uHazeA;
uniform vec3 uHazeB;
uniform vec3 uHorizonGlow;
varying vec3 vDir;

float hash11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash31(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 6; i++) { s += a * noise(p); p = m * p; a *= 0.5; }
  return s;
}
vec3 starLayer(vec3 dir, float scale, float density, float size, float seed) {
  vec3 p = (dir + seed) * scale;
  vec3 ip = floor(p), fp = fract(p);
  vec3 rnd = vec3(hash31(ip + 1.7), hash31(ip + 4.3), hash31(ip + 9.1));
  float h = hash31(ip + 13.7 + seed);
  float d = length(fp - rnd);
  float star = smoothstep(size, 0.0, d) * step(1.0 - density, h);
  float tw = 0.62 + 0.38 * sin(uTime * (0.5 + h * 2.2) + h * 41.0);
  vec3 col = mix(vec3(0.62, 0.78, 1.0), vec3(1.0, 0.82, 0.62), hash31(ip + 21.3));
  return col * star * tw;
}
vec3 starField(vec3 dir) {
  vec3 s = vec3(0.0);
  s += starLayer(dir, 130.0, 0.016, 0.060, 0.0) * 1.35;
  s += starLayer(dir, 230.0, 0.011, 0.052, 3.1) * 0.95;
  s += starLayer(dir, 75.0, 0.008, 0.075, 7.7) * 1.1;
  return s;
}

// Stage 0: starlit dawn spire
vec3 dawnSky(vec3 dir) {
  vec3 col = mix(vec3(0.010, 0.013, 0.040), vec3(0.002, 0.003, 0.012), smoothstep(0.0, 0.75, dir.y));
  float above = smoothstep(-0.02, 0.22, dir.y);

  // Nebula fields - cyan/violet veils behind the arena
  vec2 np = dir.xz * 2.2 + dir.y * 0.75;
  float warp = fbm(np * 1.6 + vec2(uTime * 0.004, 0.0));
  float n1 = fbm(np * 1.9 + warp * 1.5 + 3.7);
  float n2 = fbm(np * 3.0 - warp * 0.9 + 8.1);
  float band = smoothstep(0.40, 0.82, n1);
  vec3 neb = mix(vec3(0.035, 0.075, 0.30), vec3(0.40, 0.10, 0.50), smoothstep(0.30, 0.80, n2));
  neb += vec3(0.04, 0.32, 0.38) * pow(n2, 3.0);
  col += neb * band * 0.55 * above;

  // Stars
  col += starField(dir) * smoothstep(-0.03, 0.28, dir.y);

  // Aurora curtains
  float aMask = fbm(vec2(dir.x * 3.0 + uTime * 0.015, dir.y * 7.0));
  float ribbon = exp(-pow((dir.y - 0.36 - 0.10 * sin(dir.x * 5.0 + uTime * 0.04)) * 4.5, 2.0));
  vec3 aur = mix(vec3(0.10, 0.85, 0.65), vec3(0.25, 0.35, 0.95), 0.5 + 0.5 * sin(dir.x * 2.5 + 1.2));
  col += aur * smoothstep(0.38, 0.78, aMask) * ribbon * 0.38 * smoothstep(0.05, 0.35, dir.y);

  // Warm dawn horizon swept toward the hidden sun
  vec3 sunFlat = normalize(vec3(uSunDir.x, 0.0, uSunDir.z));
  vec3 dirFlat = normalize(vec3(dir.x, 0.0001, dir.z));
  float sunAz = pow(max(dot(dirFlat, sunFlat), 0.0), 3.2);
  vec3 horCol = mix(vec3(0.11, 0.065, 0.24), vec3(1.0, 0.43, 0.20), sunAz);
  col += horCol * exp(-abs(dir.y) * 8.5) * 0.95;

  // First light - the distant sun
  float sd = max(dot(dir, uSunDir), 0.0);
  float sunHalo = pow(sd, 380.0) * 1.6 + pow(sd, 48.0) * 0.48 + pow(sd, 9.0) * 0.16;
  float sunDisc = smoothstep(0.99955, 0.99984, sd);
  col += vec3(1.0, 0.70, 0.40) * sunHalo;
  col += vec3(1.0, 0.93, 0.80) * sunDisc * 4.5;
  float streak = pow(max(dot(dirFlat, sunFlat), 0.0), 220.0) * exp(-abs(dir.y - uSunDir.y) * 34.0);
  col += vec3(1.0, 0.52, 0.24) * streak * 1.9;

  // Ringed planet, upper right
  vec3 cen = normalize(vec3(0.52, 0.34, -0.78));
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), cen));
  vec3 up = cross(cen, right);
  float R = 0.205;
  if (dot(dir, cen) > 0.4) {
    vec2 q = vec2(dot(dir, right), dot(dir, up));
    float r = length(q) / R;
    // ring system: ray / tilted plane through planet center at distance 1
    vec3 rn = normalize(vec3(0.32, 0.90, 0.28));
    float denom = dot(dir, rn);
    if (abs(denom) > 0.02) {
      float t = dot(cen, rn) / denom;
      if (t > 0.35 && t < 2.6) {
        vec3 pp = dir * t - cen;
        vec3 e1 = normalize(cross(rn, vec3(0.0, 1.0, 0.0)));
        vec3 e2 = cross(rn, e1);
        float rr = length(pp) / R;
        float rn1 = (rr - 1.38) / 1.32;
        if (rn1 > 0.0 && rn1 < 1.0) {
          float ringNoise = fbm(vec2(rr * 22.0, 1.7));
          float gaps = smoothstep(0.22, 0.30, rn1) * smoothstep(0.36, 0.34, rn1) + smoothstep(0.62, 0.68, rn1) * smoothstep(0.73, 0.70, rn1);
          float ra = smoothstep(0.0, 0.08, rn1) * smoothstep(1.0, 0.86, rn1) * (1.0 - gaps * 0.9);
          ra *= 0.38 + 0.5 * ringNoise;
          vec3 rc = mix(vec3(0.62, 0.46, 0.40), vec3(0.30, 0.44, 0.62), smoothstep(0.2, 0.8, rn1));
          // only show ring on the side facing the viewer / around the limb
          col = mix(col, rc, clamp(ra, 0.0, 0.85) * smoothstep(0.75, 1.25, rr));
        }
      }
    }
    if (r < 1.0) {
      float z = sqrt(max(1.0 - r * r, 0.0));
      vec3 n = normalize(right * q.x / R + up * q.y / R - cen * z);
      float ndl = max(dot(n, uSunDir), 0.0);
      vec2 bp = vec2(q.y / R * 2.6 + 0.4 * sin(q.x * 4.0), q.x / R * 1.1 + z * 0.3);
      float bands = fbm(bp * 1.8 + 2.0);
      vec3 pcol = mix(vec3(0.025, 0.06, 0.16), vec3(0.16, 0.36, 0.55), bands);
      pcol = mix(pcol, vec3(0.64, 0.32, 0.20), smoothstep(0.52, 0.82, fbm(bp * 3.1 + 9.0)) * 0.55);
      pcol *= 0.10 + 1.65 * ndl;
      float rim = pow(1.0 - z, 2.6);
      pcol += vec3(0.28, 0.58, 1.0) * rim * (0.25 + 0.9 * ndl);
      float edge = smoothstep(1.0, 0.975, r);
      col = mix(col, pcol, edge);
    }
  }

  // Below the horizon - deep abyss lit by the gas giant
  col = mix(col, vec3(0.008, 0.012, 0.032) + vec3(0.03, 0.07, 0.12) * pow(max(-dir.y, 0.0), 0.6), smoothstep(0.0, -0.35, dir.y) * 0.8);
  return col;
}

// Stage 1: blood moon necropolis
vec3 bloodSky(vec3 dir) {
  vec3 col = mix(uSkyHorizon, uSkyTop, smoothstep(-0.06, 0.72, dir.y));
  vec2 cp = dir.xz * 2.0 + dir.y * 0.85;
  float w = fbm(cp * 1.4 + vec2(uTime * 0.008, 0.0));
  float cl = fbm(cp * 2.4 + w * 1.7 + 3.1);
  float cloud = smoothstep(0.40, 0.86, cl);
  col += uHazeA * cloud * (0.30 + 0.70 * (1.0 - smoothstep(-0.1, 0.6, dir.y)));
  col *= 1.0 - 0.35 * smoothstep(0.55, 0.9, fbm(cp * 4.2 + 17.0)) * cloud;
  col += starField(dir) * vec3(1.0, 0.52, 0.46) * 0.32 * (1.0 - cloud);

  vec3 bodyFlat = normalize(vec3(uBodyDir.x, 0.0001, uBodyDir.z));
  vec3 dirFlat = normalize(vec3(dir.x, 0.0001, dir.z));
  float az = pow(max(dot(dirFlat, bodyFlat), 0.0), 3.0);
  col += uHorizonGlow * exp(-abs(dir.y) * 6.5) * (0.35 + 0.65 * az);

  float sd = max(dot(dir, uBodyDir), 0.0);
  col += uBodyGlow * (pow(sd, 9.0) * 0.22 + pow(sd, 46.0) * 0.5 + pow(sd, 180.0) * 0.9);

  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), uBodyDir));
  vec3 up = cross(uBodyDir, right);
  vec2 q = vec2(dot(dir, right), dot(dir, up)) / max(uBodyRadius, 0.001);
  float r = length(q);
  if (r < 1.0) {
    float z = sqrt(max(1.0 - r * r, 0.0));
    float mare = fbm(q * 2.4 + 4.2);
    float fine = fbm(q * 6.8 + 9.1);
    vec3 moon = mix(uBodyCol * 1.5, uBodyCol * 0.42, smoothstep(0.34, 0.74, mare));
    moon *= 0.78 + 0.34 * fine;
    moon *= mix(0.42, 1.0, smoothstep(1.0, 0.45, r));
    vec3 qn = normalize(vec3(q, z));
    float shade = smoothstep(0.15, 0.75, dot(qn, normalize(vec3(0.35, -0.30, 0.88))));
    moon *= 0.55 + 0.45 * shade;
    col = mix(col, moon, smoothstep(1.0, 0.93, r));
  }

  // below the horizon: black-red abyss
  col = mix(col, vec3(0.010, 0.003, 0.007) + uHorizonGlow * 0.22 * pow(max(-dir.y, 0.0), 0.55), smoothstep(0.0, -0.30, dir.y) * 0.85);
  return col;
}

// Stage 2: abyssal maw
vec3 mawSky(vec3 dir) {
  vec3 col = mix(uSkyHorizon, uSkyTop, smoothstep(-0.06, 0.7, dir.y));
  vec2 np = dir.xz * 2.1 + dir.y * 1.15;
  float w = fbm(np * 1.5 + vec2(uTime * 0.006, uTime * 0.0025));
  float h1 = fbm(np * 2.0 + w * 1.9 + 3.3);
  float h2 = fbm(np * 3.4 - w * 1.3 + 8.7);
  float band = smoothstep(0.36, 0.84, h1);
  col += uHazeA * band * 0.65;
  col += uHazeB * pow(h2, 3.0) * 0.9;
  // dark wet vein ridges in the haze
  float vein = smoothstep(0.07, 0.0, abs(h2 - 0.5)) * smoothstep(0.25, 0.7, h1);
  col *= 1.0 - 0.45 * vein;
  col += starField(dir) * uHazeB * 1.4;
  float hz = exp(-abs(dir.y) * 5.2);
  col += uHorizonGlow * hz * (0.55 + 0.45 * sin(dir.x * 3.1 + uTime * 0.15));
  float sd = max(dot(dir, uBodyDir), 0.0);
  col += uBodyGlow * (pow(sd, 9.0) * 0.3 + pow(sd, 70.0) * 0.55);
  col += uBodyCol * smoothstep(1.0, 0.994, sd) * 0.75;
  col = mix(col, vec3(0.006, 0.013, 0.008) + uHazeB * 0.16 * pow(max(-dir.y, 0.0), 0.55), smoothstep(0.0, -0.32, dir.y) * 0.85);
  return col;
}

void main() {
  vec3 dir = normalize(vDir);
  vec3 col;
  if (uTheme < 0.5) col = dawnSky(dir);
  else if (uTheme < 1.5) col = bloodSky(dir);
  else col = mawSky(dir);
  gl_FragColor = vec4(col, 1.0);
}
`,b_=`
varying vec3 vWorld;
void main() {
  vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,S_=`
precision highp float;
uniform float uTime;
uniform vec3 uPlayer;
uniform float uBoss;
uniform float uVictory;
uniform float uPower;
uniform float uTheme;
uniform vec3 uBaseCol;
uniform vec3 uBaseVar;
uniform vec3 uBaseHi;
uniform vec3 uGlowA;
uniform vec3 uGlowB;
uniform vec3 uGlowC;
uniform vec3 uAccent;
uniform vec3 uCorePool;
uniform vec3 uPlayerGlow;
uniform vec3 uRimSpill;
uniform vec3 uRimViolet;
uniform vec3 uRuneColor;
uniform float uRune;
uniform float uMembrane;
varying vec3 vWorld;

float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 3; i++) { s += a * noise(p); p = m * p; a *= 0.5; }
  return s;
}
float ring(float r, float rc, float w) { return smoothstep(w, 0.0, abs(r - rc)); }
const float TAU = 6.28318530718;

// Angular rune glyphs carved into two bands (stage 1)
float runeGlyphs(float r, float a, float S) {
  float band1 = smoothstep(21.6 * S, 21.9 * S, r) * smoothstep(24.4 * S, 24.1 * S, r);
  float band2 = smoothstep(13.4 * S, 13.7 * S, r) * smoothstep(15.6 * S, 15.3 * S, r);
  float band = max(band1, band2);
  if (band <= 0.001) return 0.0;
  float ang = a / TAU * 42.0;
  float ci = floor(ang);
  float cf = fract(ang);
  float isOuter = step(0.5, band1 / max(band, 0.0001));
  float rr = (isOuter > 0.5 ? (r - 23.0 * S) : (r - 14.5 * S)) / (2.4 * S);
  float h = hash21(vec2(ci, isOuter + 1.0));
  if (h < 0.42) return 0.0;
  vec2 q = vec2((cf - 0.5) * 1.5, rr);
  float angR = floor(h * 4.0) * 1.5707963;
  float cs = cos(angR), sn = sin(angR);
  q = vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y);
  float s = 0.0;
  s += smoothstep(0.10, 0.03, abs(q.x)) * step(abs(q.y), 0.32);
  s += smoothstep(0.10, 0.03, abs(q.y - 0.16)) * step(abs(q.x), 0.26) * step(0.35, fract(h * 13.7));
  s += smoothstep(0.09, 0.03, abs(q.x - 0.20)) * step(abs(q.y + 0.12), 0.2) * step(0.55, fract(h * 7.9));
  s += smoothstep(0.36, 0.24, length(q - vec2(-0.18, -0.10))) * step(0.7, fract(h * 5.3)) * 0.7;
  return min(s, 1.0) * band;
}

void main() {
  vec2 p = vWorld.xz;
  float r = length(p);
  float a = atan(p.y, p.x);
  float S = ${fn.toFixed(1)} / 30.0;
  float n = fbm(p * (0.42 / S) + 3.1);
  float n2 = fbm(p * (1.35 / S) + 11.0);
  // Base plating
  vec3 col = uBaseCol;
  col += uBaseVar * n;
  col += uBaseHi * smoothstep(0.55, 0.8, n2);

  // polar panel seams
  float sectorPos = fract(a / TAU * 24.0 + 0.5);
  float sectorLine = min(sectorPos, 1.0 - sectorPos);
  float seams = smoothstep(0.022, 0.0, sectorLine);
  float innerSeams = smoothstep(0.04, 0.0, abs(fract(a / TAU * 12.0 + 0.5) - 0.5));
  // rings
  float rings = 0.0;
  rings += ring(r, 4.25 * S, 0.060 * S) * 1.0;
  rings += ring(r, 5.05 * S, 0.022 * S) * 0.7;
  rings += ring(r, 8.90 * S, 0.026 * S) * 0.5;
  rings += ring(r, 12.8 * S, 0.045 * S) * 0.8;
  rings += ring(r, 18.6 * S, 0.055 * S) * 0.9;
  rings += ring(r, 21.2 * S, 0.022 * S) * 0.5;
  rings += ring(r, 25.2 * S, 0.050 * S) * 0.9;
  rings += ring(r, 28.55 * S, 0.060 * S) * 1.2;
  // glyph spokes between 4.25 and 6.0
  float spoke = smoothstep(0.05, 0.0, abs(fract(a / TAU * 18.0 + 0.25) - 0.5));
  float glyph = spoke * smoothstep(4.25 * S, 4.35 * S, r) * smoothstep(6.0 * S, 5.9 * S, r) * 0.85;
  glyph += ring(r, 6.0 * S, 0.024 * S) * 0.65;
  // outer radial seams
  float radial = smoothstep(0.025, 0.0, sectorLine) * smoothstep(18.6 * S, 18.75 * S, r) * smoothstep(28.55 * S, 28.45 * S, r);
  float tickPos = abs(fract(a / TAU * 108.0 + 0.5) - 0.5);
  float ticks = smoothstep(0.09, 0.02, tickPos) * smoothstep(27.92 * S, 28.0 * S, r) * smoothstep(28.7 * S, 28.5 * S, r);
  // inner seam lines
  float inner = innerSeams * smoothstep(5.05 * S, 5.2 * S, r) * smoothstep(12.8 * S, 12.65 * S, r) * 0.35;

  // moving energy pulse
  float wave = 0.5 + 0.5 * sin(r * (0.52 / S) - uTime * 1.55);
  float pulseBand = pow(0.5 + 0.5 * sin(r * (0.46 / S) - uTime * 1.25), 10.0);

  // hairline cracks
  float crackN = fbm(p * (0.62 / S) + 7.0);
  float crack = smoothstep(0.935, 0.99, crackN) * smoothstep(5.5 * S, 11.0 * S, r) * (1.0 - smoothstep(24.0 * S, 29.0 * S, r));
  crack += smoothstep(0.94, 0.995, fbm(p * (1.8 / S) + 2.0)) * 0.45 * smoothstep(8.0 * S, 15.0 * S, r) * smoothstep(27.0 * S, 20.0 * S, r);

  vec3 baseGlow = mix(uGlowA, uGlowB, clamp(uBoss, 0.0, 1.0) * 0.85);
  baseGlow = mix(baseGlow, uGlowC, clamp(uVictory, 0.0, 1.0));
  vec3 accent = mix(uAccent, uGlowC, clamp(uVictory, 0.0, 1.0));

  float lines = rings * 1.35 + glyph * 0.9 + radial * 0.55 + ticks * 0.95 + seams * 0.0;
  vec3 glow = baseGlow * lines * (0.68 + 0.42 * wave) * uPower;
  glow += baseGlow * pulseBand * 0.22 * uPower * (0.4 + 0.6 * n);
  glow += accent * (crack * (0.95 + 0.35 * wave) + inner * 0.35);
  // keep the combat floor from getting too loud: dim the center, let the rim breathe
  glow *= mix(0.78, 1.05, smoothstep(4.0 * S, 25.0 * S, r));
  // seams are darker grooves with a faint under-glow
  col *= 1.0 - 0.42 * max(seams, innerSeams * 0.6);
  col += baseGlow * seams * 0.05;

  // pools of light: core, player, horizon spill
  float corePool = exp(-(r / S) * 0.22) * (0.25 + 0.08 * sin(uTime * 1.8));
  col += uCorePool * corePool * 0.42 * uPower;
  float pd = length(p - uPlayer.xz);
  col += uPlayerGlow * exp(-pd * 0.42) * 0.34 * (0.55 + 0.45 * n);
  float rim = smoothstep(19.0 * S, 29.5 * S, r);
  float sunAz = max(dot(normalize(vec3(cos(a), sin(a))), normalize(vec2(-0.55, -0.83))), 0.0);
  col += uRimSpill * rim * (0.5 + 0.9 * sunAz * sunAz);
  col += uRimViolet * rim * (1.0 - sunAz) * 0.4;

  // Stage 1: glowing crimson runes carved into the obsidian
  if (uRune > 0.001) {
    float rune = runeGlyphs(r, a, S);
    float rp = 0.72 + 0.28 * sin(uTime * 1.4 + floor(r / (2.4 * S)) * 1.7);
    col += uRuneColor * rune * (rp * 0.95 + 0.12) * uRune;
  }

  // Stage 2: pulsing fleshy membrane, swollen veins and ribs over the plating
  if (uMembrane > 0.001) {
    vec2 fp = p * (0.9 / S);
    float fw = fbm(fp * 1.1 + vec2(uTime * 0.03, -uTime * 0.02));
    float fn = fbm(fp * 2.4 + fw * 2.2 + 5.0);
    vec3 flesh = mix(vec3(0.055, 0.010, 0.012), vec3(0.16, 0.03, 0.025), smoothstep(0.25, 0.8, fn));
    col = mix(col, flesh + col * 0.35, uMembrane * 0.85);
    float vein = smoothstep(0.085, 0.0, abs(fn - 0.52));
    float vein2 = smoothstep(0.05, 0.0, abs(fbm(fp * 1.6 + 13.0) - 0.47));
    float beat = 0.55 + 0.45 * sin(r * (0.42 / S) - uTime * 1.8 + fn * 5.0);
    col += vec3(1.0, 0.22, 0.10) * (vein * 0.42 + vein2 * 0.22) * beat * uMembrane;
    float rib = smoothstep(0.085, 0.0, abs(fract(r * (0.48 / S) + 0.10 * sin(a * 6.0) + 0.05 * sin(a * 13.0)) - 0.5));
    float ribMask = smoothstep(6.0 * S, 10.0 * S, r) * (0.35 + 0.65 * smoothstep(0.35, 0.7, fn));
    col += vec3(0.55, 0.46, 0.24) * rib * ribMask * 0.10 * uMembrane;
    col *= 1.0 - 0.25 * rib * ribMask * uMembrane;
    col += vec3(0.10, 0.18, 0.05) * pow(fn, 3.0) * 0.5 * uMembrane;
  }

  col += glow;
  gl_FragColor = vec4(col, 1.0);
}
`,E_=`
precision highp float;
uniform vec3 uColor;
uniform float uTime;
uniform float uPower;
varying vec2 vUv;
void main() {
  float fade = smoothstep(1.0, 0.12, vUv.y) * smoothstep(0.0, 0.05, vUv.y);
  float stripes = 0.65 + 0.35 * sin(vUv.y * 26.0 - uTime * 3.2 + sin(vUv.x * 18.85) * 1.5);
  gl_FragColor = vec4(uColor * (0.55 + 0.45 * stripes) * uPower, fade * 0.42 * uPower);
}
`,T_=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,w_=`
varying vec3 vN;
varying vec3 vW;
void main() {
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,A_=`
precision highp float;
uniform float uTime;
uniform vec3 uDeep;
uniform vec3 uMid;
uniform vec3 uBand;
uniform vec3 uVein;
uniform vec3 uRimCol;
varying vec3 vN;
varying vec3 vW;
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { float s = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6); for (int i = 0; i < 4; i++) { s += a * noise(p); p = m * p; a *= 0.5; } return s; }
void main() {
  vec3 n = normalize(vN);
  vec3 p = normalize(vW - vec3(0.0, -335.0, -10.0));
  float lat = p.y, lon = atan(p.z, p.x);
  float swirl = fbm(vec2(lon * 2.2 + sin(lat * 9.0 + uTime * 0.015) * 0.55 + uTime * 0.006, lat * 10.0));
  float bands = fbm(vec2(lon * 1.0, lat * 17.0 + swirl * 1.5));
  vec3 col = mix(uDeep, uMid, swirl);
  col = mix(col, uBand, smoothstep(0.52, 0.84, bands) * 0.6);
  col += uVein * smoothstep(0.62, 0.9, swirl) * 0.5;
  float lit = clamp(p.y * 1.0 + 0.45 + 0.12 * p.x, 0.0, 1.0);
  col *= 0.22 + 1.05 * lit;
  vec3 view = normalize(cameraPosition - vW);
  float fres = pow(1.0 - max(dot(view, n), 0.0), 3.0);
  col += uRimCol * fres * 0.85;
  gl_FragColor = vec4(col, 1.0);
}
`,R_=`
precision highp float;
uniform float uTime;
uniform float uFlash;
uniform vec3 uColor;
varying vec2 vUv;
void main() {
  vec2 c = vUv - 0.5;
  float r = length(c) * 2.0;
  float rings = 0.5 + 0.5 * sin(r * 22.0 - uTime * 5.0);
  float a = smoothstep(1.0, 0.55, r) * (0.10 + 0.22 * rings + 0.38 * uFlash);
  float core = smoothstep(0.42, 0.0, r) * (0.34 + 0.5 * uFlash);
  gl_FragColor = vec4(uColor * (0.55 + uFlash), a + core);
}
`,C_=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,I_=`
varying vec3 vObj;
varying vec3 vNw;
varying vec3 vW;
void main() {
  vObj = normalize(position);
  vNw = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,P_=`
precision highp float;
uniform float uTime;
uniform vec3 uLook;
uniform float uBlink;
uniform vec3 uSclera;
uniform vec3 uIris;
uniform vec3 uPupil;
varying vec3 vObj;
void main() {
  vec3 n = normalize(vObj);
  vec3 g = normalize(uLook);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), g) + vec3(0.0001, 0.0, 0.0));
  vec3 up = cross(g, right);
  float f = dot(n, g);
  vec2 q = vec2(dot(n, right), dot(n, up));
  float r = length(q);
  float ang = atan(q.y, q.x);
  float iris = smoothstep(0.345, 0.30, r) * step(0.0, f);
  float slit = smoothstep(0.085, 0.025, abs(q.x)) * smoothstep(0.26, 0.17, abs(q.y)) * step(0.0, f);
  float fib = 0.72 + 0.28 * sin(ang * 26.0 + r * 30.0 + uTime * 1.3);
  vec3 col = uSclera * (0.45 + 0.45 * smoothstep(-0.4, 0.7, f));
  // bloodshot veins in the sclera
  float vn = abs(sin(ang * 5.0 + sin(f * 7.0) * 2.0 + r * 9.0));
  col = mix(col, vec3(0.55, 0.08, 0.06), smoothstep(0.86, 0.98, vn) * smoothstep(0.28, 0.9, r) * 0.6);
  col = mix(col, uIris * fib, iris);
  col = mix(col, uPupil, slit);
  // wet highlight
  float spec = pow(max(dot(n, normalize(vec3(0.35, 0.6, 0.8))), 0.0), 42.0);
  col += vec3(0.9, 1.0, 0.7) * spec * 0.5;
  // eyelids close from above and below
  float lidEdge = mix(1.02, -0.06, uBlink);
  float lid = max(smoothstep(lidEdge - 0.06, lidEdge + 0.06, n.y), smoothstep(lidEdge - 0.06, lidEdge + 0.06, -n.y));
  vec3 lidCol = vec3(0.09, 0.05, 0.04) + vec3(0.16, 0.05, 0.03) * smoothstep(-0.2, 0.9, n.y);
  col = mix(col, lidCol, lid);
  // fade on the back of the eyeball
  col *= 0.35 + 0.65 * smoothstep(-0.5, 0.45, f);
  gl_FragColor = vec4(col, 1.0);
}
`,L_=`
attribute float aSeed;
uniform float uTime;
varying float vA;
void main() {
  vec3 p = position;
  p.y += sin(uTime * (0.2 + aSeed * 0.5) + aSeed * 40.0) * 1.4;
  p.x += sin(uTime * 0.18 + aSeed * 21.0) * 1.6;
  p.z += cos(uTime * 0.15 + aSeed * 13.0) * 1.6;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  vA = 0.35 + 0.65 * abs(sin(uTime * (0.6 + aSeed * 1.4) + aSeed * 60.0));
  gl_PointSize = (3.0 + aSeed * 7.0) * (26.0 / max(-mv.z, 1.0));
}
`,D_=`
precision highp float;
uniform vec3 uColor;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.0, d); a *= a;
  gl_FragColor = vec4(uColor * (0.8 + vA), a * vA * 0.85);
}
`,N_=[{name:"Starlit Dawn",fogColor:395282,fogDensity:.0032,envIntensity:.72,hemiSky:8228351,hemiGround:1839142,hemiIntensity:.85,ambientColor:2240597,ambientIntensity:.55,sunColor:16758660,sunIntensity:2.3,rimColor:4156927,rimIntensity:1.15,lightDir:[-.55,.065,-.83],sky:{bodyDir:[-.55,.065,-.83],bodyRadius:.2,bodyCol:[0,0,0],bodyGlow:[0,0,0],top:[0,0,0],horizon:[0,0,0],hazeA:[0,0,0],hazeB:[0,0,0],horizonGlow:[0,0,0]},giant:{deep:[.012,.03,.085],mid:[.08,.22,.36],band:[.46,.2,.22],vein:[.05,.2,.24],rim:[.2,.48,.95]},floor:{baseCol:[.01,.015,.028],baseVar:[.014,.022,.04],baseHi:[.016,.02,.034],glowA:[.06,.72,1],glowB:[1,.12,.42],glowC:[1,.7,.26],accent:[1,.46,.15],corePool:[.389,.713,.741],playerGlow:[.1,.42,.65],rimSpill:[.045,.065,.11],rimViolet:[.1,.04,.15],rune:0,runeColor:[1.35,.1,.08],membrane:0},core:{base:2611711,boss:16725596,victory:16761946,crystalColor:732730,inner:[1.6,2.6,3],halo:[[2.7,1.65,.5],[.3,1.9,2.8],[2.4,.55,1.2]],shardColor:1780538,shardEmissive:2873855,warmColor:16753226,warmIntensity:30},rim:{base:[.16,1.6,2.4],boss:[2.4,.5,.85],victory:[2.6,1.8,.6]},pedestalGold:[2.8,1.55,.42],rimUnder:[2,.5,.18],pylon:{bandA:[.18,1.8,2.6],bandB:[2.6,1.2,.35],crystalA:[.28,1.9,2.8],crystalB:[2.8,1.35,.42]},cover:{tip:[.2,1.6,2.3],slit:[.12,1.2,1.9],emblem:[2.4,1.15,.35]},portalA:[2.3,.45,3.2],portalB:[2.3,.45,3.2],crownEmissive:531494,crownGlow:[.1,1,1.5],monoGlowA:[.12,1.2,1.7],monoGlowB:[1.8,.85,.3],motes:[.35,.85,1]},{name:"Bloodmoon Necropolis",fogColor:1311501,fogDensity:.0052,envIntensity:.78,hemiSky:16738906,hemiGround:1968930,hemiIntensity:.9,ambientColor:3806754,ambientIntensity:.6,sunColor:16734790,sunIntensity:2.15,rimColor:10110719,rimIntensity:1.15,lightDir:[.22,.3,-.93],sky:{bodyDir:[.22,.3,-.93],bodyRadius:.25,bodyCol:[1,.2,.095],bodyGlow:[1.15,.16,.1],top:[.02,.004,.016],horizon:[.25,.022,.048],hazeA:[.48,.045,.07],hazeB:[.5,.06,.08],horizonGlow:[.62,.07,.055]},giant:{deep:[.03,.006,.018],mid:[.26,.05,.085],band:[.1,.02,.1],vein:[.42,.06,.08],rim:[.9,.16,.22]},floor:{baseCol:[.008,.006,.014],baseVar:[.018,.01,.026],baseHi:[.02,.012,.032],glowA:[1,.08,.1],glowB:[.75,.18,1],glowC:[1,.7,.26],accent:[.75,.22,1],corePool:[.55,.12,.14],playerGlow:[.5,.13,.14],rimSpill:[.14,.025,.035],rimViolet:[.11,.03,.16],rune:1,runeColor:[1.35,.1,.08],membrane:0},core:{base:16722486,boss:11816191,victory:16761946,crystalColor:3803922,inner:[3,.55,.65],halo:[[3,.65,.45],[2.2,.35,3],[3,.25,.35]],shardColor:3806752,shardEmissive:16730682,warmColor:16734762,warmIntensity:34},rim:{base:[2.6,.35,.4],boss:[2.2,.4,3],victory:[2.6,1.8,.6]},pedestalGold:[3,.5,.55],rimUnder:[2.4,.25,.3],pylon:{bandA:[2.6,.3,.35],bandB:[1.8,.35,2.9],crystalA:[3,.4,.45],crystalB:[2.2,.45,3]},cover:{tip:[2.6,.35,.4],slit:[2.2,.28,.35],emblem:[2.4,.45,2.8]},portalA:[2.8,.3,.36],portalB:[1.5,.35,3],crownEmissive:2492424,crownGlow:[1.3,.15,.2],monoGlowA:[1.5,.2,.25],monoGlowB:[2.2,.45,.4],motes:[1,.32,.34]},{name:"Abyssal Maw",fogColor:726280,fogDensity:.0058,envIntensity:.82,hemiSky:10931298,hemiGround:1712660,hemiIntensity:.9,ambientColor:2767388,ambientIntensity:.62,sunColor:14082160,sunIntensity:2.05,rimColor:4181914,rimIntensity:1.2,lightDir:[.1,.17,-.98],sky:{bodyDir:[.1,.17,-.98],bodyRadius:.2,bodyCol:[.62,.78,.22],bodyGlow:[.45,.62,.18],top:[.006,.02,.018],horizon:[.13,.17,.055],hazeA:[.17,.3,.1],hazeB:[.4,.48,.1],horizonGlow:[.34,.44,.12]},giant:{deep:[.008,.028,.016],mid:[.12,.22,.07],band:[.24,.18,.03],vein:[.2,.36,.08],rim:[.35,.75,.25]},floor:{baseCol:[.012,.018,.012],baseVar:[.022,.026,.014],baseHi:[.03,.022,.016],glowA:[.32,1,.28],glowB:[1,.55,.15],glowC:[1,.75,.3],accent:[.85,.95,.2],corePool:[.35,.62,.22],playerGlow:[.22,.48,.16],rimSpill:[.07,.1,.03],rimViolet:[.1,.07,.02],rune:0,runeColor:[1.35,.1,.08],membrane:1},core:{base:9305914,boss:16734762,victory:16761946,crystalColor:1849869,inner:[1.6,3,.75],halo:[[2.4,3,.55],[1.4,2.6,.5],[.4,2.4,1.4]],shardColor:1978392,shardEmissive:8257338,warmColor:13172570,warmIntensity:30},rim:{base:[.5,2.4,.55],boss:[2.8,1.4,.25],victory:[2.6,1.8,.6]},pedestalGold:[.65,2.6,.45],rimUnder:[.45,1.9,.35],pylon:{bandA:[.45,2.4,.6],bandB:[2.2,2.2,.4],crystalA:[.55,2.8,.65],crystalB:[2.6,2.3,.45]},cover:{tip:[.5,2.4,.65],slit:[.42,2,.5],emblem:[2.4,2,.35]},portalA:[.55,2.8,.62],portalB:[1.7,2.5,.38],crownEmissive:796168,crownGlow:[.55,1.2,.38],monoGlowA:[.45,1.3,.45],monoGlowB:[1.6,1.5,.35],motes:[.62,.95,.3]}];function op(n,e){let t=yh(20261218),i=[],s=[],r=[],a=[],o=[],l=[],c=[],h=null,u=null;n.fog=new ja(395282,.0032);let d=document.createElement("canvas");d.width=512,d.height=256;let p=d.getContext("2d"),x=p.createLinearGradient(0,0,0,256);x.addColorStop(0,"#04050d"),x.addColorStop(.38,"#101533"),x.addColorStop(.52,"#4a2c54"),x.addColorStop(.56,"#c56b3a"),x.addColorStop(.66,"#17112e"),x.addColorStop(1,"#02030a"),p.fillStyle=x,p.fillRect(0,0,512,256);let S=(G,L,Ee,Te)=>{let Re=p.createRadialGradient(G,L,0,G,L,Ee);Re.addColorStop(0,Te),Re.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=Re,p.fillRect(G-Ee,L-Ee,Ee*2,Ee*2)};S(105,140,120,"rgba(255,160,90,0.85)"),S(360,95,100,"rgba(50,190,255,0.55)"),S(430,170,90,"rgba(180,70,255,0.45)");let m=new Mi(d);m.mapping=ks,m.colorSpace=Tn;let f=new Gs(e),E=f.fromEquirectangular(m);n.environment=E.texture,n.environmentIntensity=.72,m.dispose(),f.dispose();let w=new D(-.55,.065,-.83).normalize(),_=new sn({uniforms:{uTime:{value:0},uSunDir:{value:w},uTheme:{value:0},uBodyDir:{value:new D(.22,.3,-.93).normalize()},uBodyRadius:{value:.25},uBodyCol:{value:new Se(1,.2,.095)},uBodyGlow:{value:new Se(1.15,.16,.1)},uSkyTop:{value:new Se(.02,.004,.016)},uSkyHorizon:{value:new Se(.25,.022,.048)},uHazeA:{value:new Se(.48,.045,.07)},uHazeB:{value:new Se(.5,.06,.08)},uHorizonGlow:{value:new Se(.62,.07,.055)}},vertexShader:__,fragmentShader:M_,side:Zn,depthWrite:!1,depthTest:!1,fog:!1}),C=new Qe(new Ni(1,72,48),_);C.frustumCulled=!1,C.renderOrder=-100,n.add(C);let P=new sn({uniforms:{uTime:{value:0},uDeep:{value:new Se(.012,.03,.085)},uMid:{value:new Se(.08,.22,.36)},uBand:{value:new Se(.46,.2,.22)},uVein:{value:new Se(.05,.2,.24)},uRimCol:{value:new Se(.2,.48,.95)}},vertexShader:w_,fragmentShader:A_,fog:!1}),g=new Qe(new Ni(280,64,48),P);g.position.set(0,-335,-10),g.renderOrder=-90,n.add(g);let A=new bo(8228351,1839142,.85);n.add(A);let B=new hr(2240597,.55);n.add(B);let O=new qi(16758660,2.3);O.position.copy(w).multiplyScalar(80),n.add(O);let H=new qi(4156927,1.15);H.position.set(50,26,60),n.add(H);let K=new xn({color:725277,metalness:.92,roughness:.32}),ie=new xn({color:1581882,metalness:.85,roughness:.38}),N=new xn({color:2761267,metalness:.8,roughness:.42}),W=(G,L,Ee)=>new Se(G,L,Ee),Y=(G,L,Ee,Te={})=>new gn({color:W(G,L,Ee),...Te}),te=new sn({uniforms:{uTime:{value:0},uPlayer:{value:new D(0,0,Yo)},uBoss:{value:0},uVictory:{value:0},uPower:{value:1},uTheme:{value:0},uBaseCol:{value:new Se(.01,.015,.028)},uBaseVar:{value:new Se(.014,.022,.04)},uBaseHi:{value:new Se(.016,.02,.034)},uGlowA:{value:new Se(.06,.72,1)},uGlowB:{value:new Se(1,.12,.42)},uGlowC:{value:new Se(1,.7,.26)},uAccent:{value:new Se(1,.46,.15)},uCorePool:{value:new Se(.389,.713,.741)},uPlayerGlow:{value:new Se(.1,.42,.65)},uRimSpill:{value:new Se(.045,.065,.11)},uRimViolet:{value:new Se(.1,.04,.15)},uRuneColor:{value:new Se(1.35,.1,.08)},uRune:{value:0},uMembrane:{value:0}},vertexShader:b_,fragmentShader:S_,fog:!1}),le=new Qe(new bi(fn,128),te);le.rotation.x=-Math.PI/2,le.position.y=.005,n.add(le);let j=new Qe(new un(fn,fn*.93,2.6,96,1,!1),K);j.position.y=-1.3,n.add(j);let J=new Qe(new Li(fn*.92,15,64,1,!0),K);J.rotation.x=Math.PI,J.position.y=-10.1,n.add(J);let ee=new Qe(new dn(fn+.1,.26,8,160),ie);ee.rotation.x=Math.PI/2,ee.position.y=.04,n.add(ee);let fe=new Qe(new dn(fn-.12,.055,6,160),Y(.16,1.6,2.4));fe.rotation.x=Math.PI/2,fe.position.y=.1,n.add(fe);let $=new Qe(new dn(fn*.95,.12,6,160),Y(2,.5,.18));$.rotation.x=Math.PI/2,$.position.y=-2.55,n.add($);for(let G=0;G<24;G++){let L=G/24*Ln,Ee=new Qe(new Cn(.35,3.4,2.6),ie);Ee.position.set(Math.cos(L)*(fn-.4),-3.5,Math.sin(L)*(fn-.4)),Ee.rotation.y=-L+Math.PI/2,Ee.rotation.z=.25,n.add(Ee)}for(let G=0;G<12;G++){let L=G/12*Ln,Ee=fn*.902,Te=Math.cos(L)*Ee,Re=Math.sin(L)*Ee,Le=new et;Le.position.set(Te,0,Re),Le.rotation.y=-L;let We=new Qe(new un(1.15,1.45,.7,6),K);We.position.y=.35,Le.add(We);let ke=new Qe(new un(.3,.82,7.2,4,1),ie);ke.position.y=4.2,ke.rotation.y=Math.PI/4,Le.add(ke);let ht=new Qe(new un(.52,.28,.55,4),K);ht.position.y=8,ht.rotation.y=Math.PI/4,Le.add(ht);let Mt=G%2===0?Y(.18,1.8,2.6):Y(2.6,1.2,.35);l.push({mat:Mt,key:G%2===0?"bandA":"bandB"});for(let en=0;en<4;en++){let yn=new Qe(new un(.7-en*.11,.74-en*.11,.055,4),Mt);yn.position.y=2.2+en*1.45,yn.rotation.y=Math.PI/4,Le.add(yn)}let Nt=Y(G%2===0?.28:2.8,G%2===0?1.9:1.35,G%2===0?2.8:.42);l.push({mat:Nt,key:G%2===0?"crystalA":"crystalB"});let Vt=new Qe(new Di(.36,0),Nt);Vt.position.y=9.35,Le.add(Vt),Le.userData={crystal:Vt,phase:G*1.3},n.add(Le),i.push({obj:Vt,kind:"float",baseY:9.35,phase:G*1.3}),a.push({kind:"circle",x:Te,z:Re,r:1.05,h:8.5,tag:"pylon"})}let V=[{radius:fn*.26,offsetDeg:0,count:6,scale:.82},{radius:fn*.52,offsetDeg:22.5,count:8,scale:1}];for(let G of V)for(let L=0;L<G.count;L++){let Te=(G.offsetDeg+L/G.count*360)*Math.PI/180,Re=G.radius,Le=Math.cos(Te)*Re,We=Math.sin(Te)*Re,ke=-(Te+Math.PI/2),ht=new et;ht.position.set(Le,0,We),ht.rotation.y=ke,ht.scale.setScalar(G.scale);let Mt=new Qe(new Cn(5.4,1.55,.86),ie);Mt.position.y=.86,ht.add(Mt);let Nt=new Qe(new Cn(5.9,.22,1.25),K);Nt.position.y=.11,ht.add(Nt);let Vt=new Qe(new Cn(5.55,.14,1),N);Vt.position.y=1.68,ht.add(Vt);let en=Y(.2,1.6,2.3);for(let Vn of[-2.72,2.72]){let ri=new Qe(new un(.22,.4,2.1,4),K);ri.position.set(Vn,1.05,0),ri.rotation.y=Math.PI/4,ht.add(ri);let I=new Qe(new Di(.19,0),en);I.position.set(Vn,2.35,0),ht.add(I)}let yn=Y(.12,1.2,1.9),En=Y(2.4,1.15,.35);for(let Vn of[-1.5,0,1.5]){let ri=new Qe(new Cn(.62,.62,.92),yn);ri.position.set(Vn,.9,0),ht.add(ri)}let cn=new Qe(new dn(.27,.035,6,20),En);cn.position.set(0,1.28,0),ht.add(cn),c.push({mat:en,key:"tip"},{mat:yn,key:"slit"},{mat:En,key:"emblem"}),n.add(ht),a.push({kind:"box",x:Le,z:We,hx:2.85*G.scale,hz:.58*G.scale,h:2.1*G.scale,rot:ke,tag:"cover"})}let q=new et;q.position.set(0,0,0),n.add(q);let he=new Qe(new un(2.65,3.25,.82,8),K);he.position.y=.41,he.rotation.y=Math.PI/8,q.add(he);let Ze=new Qe(new un(1.95,2.5,.35,8),ie);Ze.position.y=.98,Ze.rotation.y=Math.PI/8,q.add(Ze);let Ce=new Qe(new dn(2.35,.06,6,64),Y(.25,1.9,2.8));Ce.rotation.x=Math.PI/2,Ce.position.y=1.17,q.add(Ce);let st=new Qe(new dn(2.72,.035,6,64),Y(2.8,1.55,.42));st.rotation.x=Math.PI/2,st.position.y=.82,q.add(st);let Ot=new xn({color:732730,emissive:2611711,emissiveIntensity:2.8,metalness:.4,roughness:.15}),tt=new Qe(new Di(1.05,0),Ot);tt.scale.set(.78,1.55,.78),tt.position.y=3.45,q.add(tt);let pt=new Qe(new Di(.48,0),Y(1.6,2.6,3));pt.scale.set(.8,1.5,.8),pt.position.y=3.45,q.add(pt);let vt=new et;vt.position.y=3.45,q.add(vt);let ve=[[1.55,.035,.4,0,.2],[1.9,.045,-.6,.5,0],[2.25,.028,.2,-.7,.6]],Fe=[Y(2.7,1.65,.5),Y(.3,1.9,2.8),Y(2.4,.55,1.2)];ve.forEach(([G,L,Ee,Te,Re],Le)=>{let We=new Qe(new dn(G,L,6,72),Fe[Le]);We.rotation.set(Ee,Re,Te),We.userData.baseRot=We.rotation.clone(),vt.add(We),i.push({obj:We,kind:"halo",speed:[.35,-.27,.21][Le]})});let Ie=new xn({color:1780538,emissive:2873855,emissiveIntensity:1.2,metalness:.8,roughness:.25});for(let G=0;G<5;G++){let L=new Qe(new _o(.17,0),G%2?Fe[0]:Ie);L.position.set(Math.cos(G*1.256)*1.35,0,Math.sin(G*1.256)*1.35),vt.add(L)}let Ve=new Qe(new un(.55,1.25,60,24,1,!0),new sn({uniforms:{uTime:{value:0},uPower:{value:.55},uColor:{value:W(.25,.9,1.25)}},vertexShader:T_,fragmentShader:E_,transparent:!0,blending:$t,depthWrite:!1,side:vn,fog:!1}));Ve.position.y=30.2,q.add(Ve);let Ue=new Si(4839679,150,fn*1.6,2);Ue.position.set(0,3.6,0),q.add(Ue);let gt=new Si(16753226,30,fn*.7,2);gt.position.set(0,1.6,0),q.add(gt),a.push({kind:"circle",x:0,z:0,r:2.85,h:5.5,tag:"core"});for(let G=0;G<12;G++){let L=(15+G*30)*Math.PI/180,Ee=fn*.844,Te=Math.cos(L)*Ee,Re=Math.sin(L)*Ee;r.push(new D(Te,0,Re));let Le=new et;Le.position.set(Te,0,Re),Le.lookAt(0,0,0);let We=new Se(2.3,.45,3.2),ke=new gn({color:We.clone(),transparent:!0,opacity:.4,blending:$t,depthWrite:!1}),ht=new Qe(new dn(1.42,.075,6,48),ke);ht.position.y=2.25,Le.add(ht);let Mt=new gn({color:We.clone().multiplyScalar(.75),transparent:!0,opacity:.3,blending:$t,depthWrite:!1}),Nt=new Qe(new dn(1.05,.035,6,40),Mt);Nt.position.set(0,2.25,.04),Le.add(Nt);let Vt=new sn({uniforms:{uTime:{value:0},uFlash:{value:0},uColor:{value:We.clone()}},vertexShader:C_,fragmentShader:R_,transparent:!0,blending:$t,depthWrite:!1,side:vn,fog:!1}),en=new Qe(new bi(1.36,40),Vt);en.position.y=2.25,Le.add(en);let yn=new gn({color:We.clone(),transparent:!0,opacity:.35,blending:$t,depthWrite:!1}),En=new Qe(new dn(1.5,.04,6,48),yn);En.rotation.x=Math.PI/2,En.position.y=.07,Le.add(En);for(let cn of[-1.7,1.7]){let Vn=new Qe(new Cn(.16,2.6,.4),ie);Vn.position.set(cn,1.4,0),Le.add(Vn)}n.add(Le),s.push({group:Le,ring:ht,ring2:Nt,disc:en,discMat:Vt,ringMat:ke,ringMat2:Mt,groundRing:En,groundMat:yn,flash:0,phase:G*.8,alt:G%2})}let rt=new et,wt=new xn({color:461846,metalness:.9,roughness:.5,emissive:531494,emissiveIntensity:.6}),It=Y(.1,1,1.5),Wt=[[86,4.5,1.15,0,2.4,34],[97,2,.8,2.4,-5,26],[108,-7.5,1.35,4.2,2,30]];for(let[G,L,Ee,Te,Re,Le]of Wt){let We=new Qe(new dn(G,Ee,6,96,Re*Math.PI/180),wt);We.rotation.x=Math.PI/2,We.rotation.z=0;let ke=new et;ke.rotation.y=Te,ke.position.y=L,We.rotation.z=0,ke.add(We);let ht=new Qe(new dn(G-Ee*.65,.06,4,80,Re*Math.PI/180),It);ht.rotation.x=Math.PI/2,ke.add(ht),ht.position.y=.05,rt.add(ke)}n.add(rt);let Z=new et;n.add(Z);let ln=new xn({color:461588,metalness:.82,roughness:.55}),Lt=Y(.12,1.2,1.7),Zt=Y(1.8,.85,.3);for(let G=0;G<16;G++){let L=t()*Ln,Ee=fn+22+t()*95,Te=10+t()*46,Re=2.2+t()*5,Le=-16+(G<9?t()*30:t()*56),We=new et;We.position.set(Math.cos(L)*Ee,Le,Math.sin(L)*Ee),We.rotation.y=t()*Ln,We.rotation.z=(t()-.5)*.35;let ke=new Qe(new un(Re*.38,Re*.72,Te,4,1),ln);ke.rotation.y=Math.PI/4,We.add(ke);let ht=new Qe(new Li(Re*.38,Te*.28,4),ln);if(ht.position.y=Te*.64,ht.rotation.y=Math.PI/4,We.add(ht),G%2===0){let Mt=new Qe(new Cn(.14,Te*.55,.14),G%4===0?Lt:Zt);Mt.position.set(0,-Te*.1,Re*.52),We.add(Mt)}else{let Mt=new Qe(new dn(Re*.55,.1,4,16),Lt);Mt.rotation.x=Math.PI/2,Mt.position.y=Te*.18,We.add(Mt)}Z.add(We)}for(let G=0;G<28;G++){let L=t()*Ln,Ee=fn+3+t()*30,Te=.4+t()*1.6,Re=new Qe(new co(Te,0),ln);Re.position.set(Math.cos(L)*Ee,-3-t()*12,Math.sin(L)*Ee),Re.rotation.set(t()*3,t()*3,t()*3),Z.add(Re)}let Ge=560,Xt=new Float32Array(Ge*3),dt=new Float32Array(Ge);for(let G=0;G<Ge;G++){let L=t()*Ln,Ee=4+Math.sqrt(t())*(fn*1.2);Xt[G*3]=Math.cos(L)*Ee,Xt[G*3+1]=.3+t()*17,Xt[G*3+2]=Math.sin(L)*Ee,dt[G]=t()}let mt=new nn;mt.setAttribute("position",new Mn(Xt,3)),mt.setAttribute("aSeed",new Mn(dt,1));let U=new sn({uniforms:{uTime:{value:0},uColor:{value:new Se(.35,.85,1)},uPixelRatio:{value:Math.min(e.getPixelRatio(),2)}},vertexShader:`
      attribute float aSeed; uniform float uTime; varying float vA;
      void main() {
        vec3 p = position;
        p.y += sin(uTime * (0.08 + aSeed * 0.10) + aSeed * 30.0) * 2.2;
        p.x += sin(uTime * 0.07 + aSeed * 44.0) * 1.2;
        p.z += cos(uTime * 0.06 + aSeed * 17.0) * 1.2;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        vA = 0.28 + 0.72 * abs(sin(uTime * (0.25 + aSeed * 0.6) + aSeed * 55.0));
        gl_PointSize = (2.0 + aSeed * 5.0) * (18.0 / max(-mv.z, 1.0));
      }
    `,fragmentShader:`
      precision highp float; uniform vec3 uColor; varying float vA;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float a = smoothstep(0.5, 0.0, d); a *= a;
        gl_FragColor = vec4(uColor * (0.7 + vA * 0.7), a * vA * 0.75);
      }
    `,transparent:!0,blending:$t,depthWrite:!1,fog:!1}),R=new Ls(mt,U);R.frustumCulled=!1,n.add(R);let ne=new Pn,Ae=new D(0,1,0),ge=new D,He=new D;function Be(G,L,Ee,Te){if(!Te.length)return null;let Re=new ir(L,Ee,Te.length);for(let Le=0;Le<Te.length;Le++){let We=Te[Le];ne.position.set(We.x||0,We.y||0,We.z||0),ne.rotation.set(We.rx||0,We.ry||0,We.rz||0);let ke=We.s??1;ne.scale.set(We.sx??ke,We.sy??ke,We.sz??ke),ne.updateMatrix(),Re.setMatrixAt(Le,ne.matrix)}return Re.instanceMatrix.needsUpdate=!0,Re.frustumCulled=!1,G.add(Re),Re}function pe(G,L,Ee,Te,Re,Le,We,ke){let ht=yh(ke),Mt=new Float32Array(L*3),Nt=new Float32Array(L);for(let En=0;En<L;En++){let cn=ht()*Ln,Vn=Ee+Math.sqrt(ht())*(Te-Ee);Mt[En*3]=Math.cos(cn)*Vn,Mt[En*3+1]=Re+ht()*(Le-Re),Mt[En*3+2]=Math.sin(cn)*Vn,Nt[En]=ht()}let Vt=new nn;Vt.setAttribute("position",new Mn(Mt,3)),Vt.setAttribute("aSeed",new Mn(Nt,1));let en=new sn({uniforms:{uTime:{value:0},uColor:{value:new Se(We[0],We[1],We[2])}},vertexShader:L_,fragmentShader:D_,transparent:!0,blending:$t,depthWrite:!1,fog:!1}),yn=new Ls(Vt,en);return yn.frustumCulled=!1,G.add(yn),en}function me(){let G=new et;G.visible=!1;let L=yh(453431309),Ee=new xn({color:2761780,roughness:.92,metalness:.08,emissive:1574153,emissiveIntensity:.75,flatShading:!0,fog:!1}),Te=new xn({color:1183514,roughness:.9,metalness:.12,emissive:852743,emissiveIntensity:.6,flatShading:!0,fog:!1}),Re=new xn({color:1775394,roughness:.5,metalness:.8,emissive:2492432,emissiveIntensity:.5,fog:!1}),Le=new xn({color:1445913,roughness:.95,metalness:0,emissive:1180682,emissiveIntensity:.5,fog:!1}),We=new gn({color:591375,fog:!1}),ke=Y(2.8,.85,.3),ht=Y(2.6,.3,.22),Mt=Y(1.4,.25,.5),Nt=new Ds,Vt=.85,en=2.85;Nt.moveTo(-Vt,0),Nt.lineTo(-Vt,en-Vt),Nt.absarc(0,en-Vt,Vt,Math.PI,0,!0),Nt.lineTo(Vt,0),Nt.closePath();let yn=new ar(Nt,{depth:.38,bevelEnabled:!1,curveSegments:10});yn.translate(0,0,-.19);let En=[];for(let _t=0;_t<84;_t++){let $e=L()*Ln,kt=49.5+Math.pow(L(),.8)*17,Pt=.8+L()*.9;En.push({x:Math.cos($e)*kt,y:-.25,z:Math.sin($e)*kt,ry:-$e-Math.PI/2+(L()-.5)*.7,rx:(L()-.5)*.18,rz:(L()-.5)*.42,sx:Pt*(.85+L()*.3),sy:Pt*(.85+L()*.5),sz:Pt})}Be(G,yn,Ee,En);let cn=new Ds;cn.moveTo(-.17,0),cn.lineTo(-.17,1.55),cn.lineTo(-.62,1.55),cn.lineTo(-.62,1.9),cn.lineTo(-.17,1.9),cn.lineTo(-.17,2.65),cn.lineTo(.17,2.65),cn.lineTo(.17,1.9),cn.lineTo(.62,1.9),cn.lineTo(.62,1.55),cn.lineTo(.17,1.55),cn.lineTo(.17,0),cn.closePath();let Vn=new ar(cn,{depth:.22,bevelEnabled:!1});Vn.translate(0,0,-.11);let ri=[];for(let _t=0;_t<26;_t++){let $e=L()*Ln,kt=50.5+L()*16,Pt=1+L()*.8;ri.push({x:Math.cos($e)*kt,y:-.25,z:Math.sin($e)*kt,ry:-$e-Math.PI/2+(L()-.5)*.7,rx:(L()-.5)*.2,rz:(L()-.5)*.52,s:Pt})}Be(G,Vn,Te,ri);let I=new Cn(1,1,1);I.translate(0,.5,0);let X=[];for(let _t=0;_t<10;_t++){let $e=L()*Ln,kt=58+L()*16;X.push({x:Math.cos($e)*kt,y:-.4,z:Math.sin($e)*kt,ry:-$e-Math.PI/2+(L()-.5)*.5,rz:(L()-.5)*.12,sx:4.2+L()*2.2,sy:3.4+L()*1.8,sz:4.2+L()*2})}Be(G,I,Te,X);let ce=[];for(let _t=0;_t<15;_t++){let $e=L()*Ln,kt=53+L()*25,Pt=new D(Math.cos($e)*kt,-.6,Math.sin($e)*kt),_n=5+L()*5,Nn=L()*Ln,Kn=.12+L()*.32,Dt=new D(Math.sin(Kn)*Math.cos(Nn),1,Math.sin(Kn)*Math.sin(Nn)).normalize(),hn=(pn,qt,Qt,ai,Ts)=>{let rl=pn.clone().addScaledVector(qt,Qt);if(ce.push({a:pn,b:rl,r:ai}),Ts<=0)return;let Gh=Ts>=2?L()<.6?3:2:L()<.5?2:1;for(let Er=0;Er<Gh;Er++){let lm=new D(L()-.5,L()*.4,L()-.5).normalize(),al=qt.clone().applyAxisAngle(lm,.5+L()*.55);al.y=Math.abs(al.y)*.8+.28,al.normalize(),hn(rl,al,Qt*(.62+L()*.16),ai*(.62+L()*.12),Ts-1)}};hn(Pt,Dt,_n*.55,.38+L()*.22,3)}let re=new un(.5,1,1,5,1,!0),oe=new ir(re,Le,ce.length);for(let _t=0;_t<ce.length;_t++){let $e=ce[_t];He.subVectors($e.b,$e.a);let kt=He.length();ge.addVectors($e.a,$e.b).multiplyScalar(.5),He.multiplyScalar(1/kt),ne.position.copy(ge),ne.quaternion.setFromUnitVectors(Ae,He),ne.scale.set($e.r,kt,$e.r),ne.updateMatrix(),oe.setMatrixAt(_t,ne.matrix)}oe.instanceMatrix.needsUpdate=!0,oe.frustumCulled=!1,G.add(oe);let qe=[],De=66;for(let _t=0;_t<De;_t++){if(L()<.2)continue;let $e=_t/De*Ln+(L()-.5)*.02,kt=47.6+(L()-.5)*.5,Pt=Math.cos($e)*kt,_n=Math.sin($e)*kt,Nn=-Math.sin($e),Kn=Math.cos($e),Dt=Ln*kt/De*.96,hn=-$e-Math.PI/2,pn=2.3+L()*.7,qt=(L()-.5)*.22;for(let Qt of[-.47,.47])qe.push({x:Pt+Nn*Qt*Dt,y:(pn+.6)*.5,z:_n+Kn*Qt*Dt,ry:hn,rz:qt,sx:.24,sy:pn+.6,sz:.24});for(let Qt of[-.3,-.1,.1,.3])qe.push({x:Pt+Nn*Qt*Dt,y:pn*.5,z:_n+Kn*Qt*Dt,ry:hn,rz:qt*.5,sx:.11,sy:pn,sz:.11});for(let Qt of[pn*.34,pn*.78])qe.push({x:Pt,y:Qt,z:_n,ry:hn,rz:qt*.3,sx:Dt,sy:.1,sz:.12})}Be(G,new Cn(1,1,1),Re,qe);let ye=new Ds,Me=3,Ye=5.2,ot=10.4,ft=.62;ye.moveTo(-Me,0),ye.lineTo(-Me,Ye),ye.quadraticCurveTo(-Me,ot-1.6,0,ot),ye.quadraticCurveTo(Me,ot-1.6,Me,Ye),ye.lineTo(Me,0),ye.lineTo(Me-ft,0),ye.lineTo(Me-ft,Ye),ye.quadraticCurveTo(Me-ft,ot-1.6-ft,0,ot-ft),ye.quadraticCurveTo(-Me+ft,ot-1.6-ft,-Me+ft,Ye),ye.lineTo(-Me+ft,0),ye.closePath();let nt=new ar(ye,{depth:.7,bevelEnabled:!1,curveSegments:10});nt.translate(0,0,-.35);let At=new xn({color:2301228,roughness:.92,metalness:.08,emissive:2229770,emissiveIntensity:.8,flatShading:!0,fog:!1}),an=[];for(let _t=0;_t<14;_t++){let $e=_t/14*Ln+(L()-.5)*.2,kt=62+L()*16,Pt=1+L()*.7;an.push({x:Math.cos($e)*kt,y:-.5,z:Math.sin($e)*kt,ry:-$e-Math.PI/2+(L()-.5)*.25,rz:(L()-.5)*.1,sx:Pt,sy:Pt*(.9+L()*.25),sz:Pt})}Be(G,nt,At,an);let Kt=(_t,$e,kt)=>{let Pt=new et,_n=(pn,qt,Qt,ai,Ts,rl,Gh)=>{let Er=new Qe(new Cn(pn,qt,Qt),Gh);return Er.position.set(ai,Ts,rl),Pt.add(Er),Er};_n(20,26,14,0,13,0,We),_n(8,18,20,-14,9,2,We),_n(8,18,20,14,9,2,We),_n(8,46,8,-14,23,-2,We),_n(8,46,8,14,23,-2,We);let Nn=new Li(6.2,18,4);for(let pn of[-14,14]){let qt=new Qe(Nn,We);qt.position.set(pn,55,-2),qt.rotation.y=Math.PI/4,Pt.add(qt)}let Kn=new Qe(new Li(6.5,16,4),We);Kn.position.set(0,34,0),Kn.rotation.y=Math.PI/4,Pt.add(Kn);let Dt=new Qe(new bi(3.4,24),ht);Dt.position.set(0,17,7.1),Pt.add(Dt);let hn=new Qe(new dn(3.7,.35,6,24),We);return hn.position.set(0,17,7.2),Pt.add(hn),_n(1.6,6.5,.4,-14,30,2.2,Mt),_n(1.6,6.5,.4,14,30,2.2,Mt),_n(1.6,5,.4,-14,16,2.2,Mt),_n(1.6,5,.4,14,16,2.2,Mt),_n(3.6,6.5,.4,0,3.4,7.2,Mt),Pt.position.set(Math.cos($e)*_t,0,Math.sin($e)*_t),Pt.rotation.y=-$e-Math.PI/2,Pt.scale.setScalar(kt),Pt};G.add(Kt(112,.85,1.25)),G.add(Kt(128,4.15,1.4));let tn=[],Bn=[];for(let _t=0;_t<30;_t++){let $e=_t/30*Ln+(L()-.5)*.12,kt=48.2+L()*2.4,Pt=Math.cos($e)*kt,_n=Math.sin($e)*kt,Nn=2.6+L()*.9;tn.push({x:Pt,y:Nn*.5,z:_n,ry:-$e,sx:.18,sy:Nn,sz:.18}),Bn.push({x:Pt,y:Nn+.25,z:_n,s:.26+L()*.1,ry:L()*Ln})}Be(G,new Cn(1,1,1),Re,tn),Be(G,new Di(1,0),ke,Bn);let lt=pe(G,130,46.5,86,.6,16,[1,.34,.16],19226);return G.userData.animate=_t=>{lt.uniforms.uTime.value=_t;let $e=.74+.26*Math.sin(_t*5.1)*Math.sin(_t*1.7+1.2);ke.color.setRGB(2.8*$e,.85*$e,.3*$e);let kt=.82+.18*Math.sin(_t*1.3+.5);ht.color.setRGB(2.6*kt,.3*kt,.22*kt)},G}function Xe(){let G=new et;G.visible=!1;let L=yh(700757),Ee=new xn({color:7035974,roughness:.85,metalness:.05,emissive:2371599,emissiveIntensity:.7,flatShading:!0,fog:!1}),Te=new xn({color:8007208,roughness:.8,metalness:.05,emissive:3411980,emissiveIntensity:.8,flatShading:!0,fog:!1}),Re=new xn({color:3818532,roughness:.75,metalness:.08,emissive:1845772,emissiveIntensity:.8,flatShading:!0,fog:!1}),Le=new xn({color:2369055,roughness:.45,metalness:.75,emissive:857610,emissiveIntensity:.6,fog:!1}),We=new us([new D(0,0,0),new D(.5,5,1),new D(-.4,11,2.6),new D(.3,17,4.8),new D(-.2,22,7.6),new D(.4,25,10.5)]),ke=new Us(We,22,.95,7,!1),ht=[],Mt=[];for(let De=0;De<24;De++){let ye=De/24*Ln+(L()-.5)*.2,Me=57+L()*19,Ye=.7+L()*.65,ot={x:Math.cos(ye)*Me,y:-.8,z:Math.sin(ye)*Me,ry:-ye-Math.PI/2+(L()-.5)*.3,rz:(L()-.5)*.12,sx:Ye,sy:Ye*(.85+L()*.3),sz:Ye};De%3===0?Mt.push(ot):ht.push(ot)}Be(G,ke,Ee,ht),Be(G,ke,Te,Mt);let Nt=new us([new D(0,0,0),new D(.6,2.6,.3),new D(-.5,5.4,.9),new D(.7,8.2,.5),new D(.1,10.6,1.5),new D(1.1,12.2,2.6),new D(2.4,12.9,3)]),Vt=new Us(Nt,26,.62,6,!1),en=26,yn=new ir(Vt,Re,en);yn.instanceMatrix.setUsage(Yi),yn.frustumCulled=!1;let En=[];for(let De=0;De<en;De++){let ye=De/en*Ln+(L()-.5)*.18,Me=50.5+L()*16;En.push({x:Math.cos(ye)*Me,z:Math.sin(ye)*Me,ry:-ye-Math.PI/2+(L()-.5)*.4,s:.75+L()*.9,phase:L()*Ln,speed:.5+L()*.6,amp:.05+L()*.08})}G.add(yn);function cn(De){for(let ye=0;ye<En.length;ye++){let Me=En[ye],Ye=Math.sin(De*Me.speed+Me.phase)*Me.amp,ot=Math.cos(De*Me.speed*.7+Me.phase*1.7)*Me.amp*.7;ne.position.set(Me.x,-.8,Me.z),ne.rotation.set(ot,Me.ry,Ye),ne.scale.set(Me.s,Me.s*1.05,Me.s),ne.updateMatrix(),yn.setMatrixAt(ye,ne.matrix)}yn.instanceMatrix.needsUpdate=!0}cn(0);let Vn=[];for(let De=0;De<13;De++){let ye=L()*Ln,Me=47.5+L()*14,Ye=24+L()*16,ot=7+L()*16,ft=Math.floor(ot/.82),nt=(L()-.5)*.14,At=(L()-.5)*.14;for(let an=0;an<ft;an++){let Kt=Ye-an*.82;Vn.push({x:Math.cos(ye)*Me+nt*(Ye-Kt),y:Kt,z:Math.sin(ye)*Me+At*(Ye-Kt),rx:L()*.2-.1,ry:(an%2===0?0:Math.PI/2)+ye,rz:L()*.2-.1,s:.85+L()*.3})}}Be(G,new dn(.42,.11,5,9),Le,Vn);let ri=new Ni(1,32,22),I=[],X=[[.55,100,30,11,[.8,.82,.34],[.42,1,.24]],[1.75,122,36,14,[.76,.8,.3],[.5,1,.2]],[2.95,108,26,10,[.82,.84,.36],[.36,.95,.22]],[4.05,132,40,15,[.78,.8,.32],[.46,1,.26]],[5.3,112,32,12,[.8,.83,.34],[.4,1,.22]]];for(let[De,ye,Me,Ye,ot,ft]of X){let nt=new sn({uniforms:{uTime:{value:0},uLook:{value:new D(0,0,1)},uBlink:{value:0},uSclera:{value:new Se(ot[0],ot[1],ot[2])},uIris:{value:new Se(ft[0],ft[1],ft[2])},uPupil:{value:new Se(.015,.04,.01)}},vertexShader:I_,fragmentShader:P_}),At=new Qe(ri,nt);At.position.set(Math.cos(De)*ye,Me,Math.sin(De)*ye),At.scale.set(Ye,Ye*.96,Ye),At.frustumCulled=!1,G.add(At),I.push({mesh:At,mat:nt,phase:I.length*1.7+.4})}let ce=new D,re=new D;function oe(De,ye){ce.set(ye.x,1.7,ye.z);for(let Me=0;Me<I.length;Me++){let Ye=I[Me];re.subVectors(ce,Ye.mesh.position).normalize(),re.x+=Math.sin(De*.7+Ye.phase)*.12,re.y+=Math.sin(De*.5+Ye.phase*2.1)*.06,re.normalize(),Ye.mat.uniforms.uLook.value.copy(re),Ye.mat.uniforms.uTime.value=De;let ot=Math.sin(De*.62+Ye.phase),ft=ot>.965?(ot-.965)/.035:0;ft=ft*ft*(3-2*ft),Ye.mat.uniforms.uBlink.value=ft}}let qe=pe(G,150,46,92,.8,20,[.62,.95,.3],30634);return G.userData.animate=(De,ye,Me)=>{qe.uniforms.uTime.value=De,cn(De),oe(De,Me),Ee.emissiveIntensity=.62+.22*Math.sin(De*.8),Te.emissiveIntensity=.72+.28*Math.sin(De*1.1+1)},G}h=me(),u=Xe(),n.add(h),n.add(u);let F={time:0,boss:0,bossTarget:0,victory:0,victoryTarget:0,power:1,powerTarget:1},ue=new Se,de=new Se(2611711),Oe=new Se(16725596),Pe=new Se(16761946),ze=new Se(.16,1.6,2.4),ct=new Se(2.4,.5,.85),Et=new Se(2.6,1.8,.6),v=[new Se(2.3,.45,3.2),new Se(2.3,.45,3.2)],b=(G,L)=>G.setRGB(L[0],L[1],L[2]);function T(){let G=F.boss>.01||F.victory>.01;for(let L of s)ue.copy(v[L.alt]),F.boss>.01&&ue.setRGB(1.6+1.2*F.boss,.25,.9+.8*F.boss),F.victory>.01&&ue.setRGB(1.6,1.1,.5),L.ringMat.color.copy(ue),L.groundMat.color.copy(ue),L.ringMat2.color.copy(ue),G||L.ringMat2.color.multiplyScalar(.75),L.discMat.uniforms.uColor.value.copy(ue)}function z(G){G=G===1?1:G===2?2:0;let L=N_[G];Ke.stage=G,n.fog.color.setHex(L.fogColor),n.fog.density=L.fogDensity,n.environmentIntensity!==void 0&&(n.environmentIntensity=L.envIntensity),A.color.setHex(L.hemiSky),A.groundColor.setHex(L.hemiGround),A.intensity=L.hemiIntensity,B.color.setHex(L.ambientColor),B.intensity=L.ambientIntensity,O.color.setHex(L.sunColor),O.intensity=L.sunIntensity,w.set(L.lightDir[0],L.lightDir[1],L.lightDir[2]).normalize(),O.position.copy(w).multiplyScalar(80),H.color.setHex(L.rimColor),H.intensity=L.rimIntensity;let Ee=_.uniforms;Ee.uTheme.value=G,Ee.uBodyDir.value.set(L.sky.bodyDir[0],L.sky.bodyDir[1],L.sky.bodyDir[2]).normalize(),Ee.uBodyRadius.value=L.sky.bodyRadius,b(Ee.uBodyCol.value,L.sky.bodyCol),b(Ee.uBodyGlow.value,L.sky.bodyGlow),b(Ee.uSkyTop.value,L.sky.top),b(Ee.uSkyHorizon.value,L.sky.horizon),b(Ee.uHazeA.value,L.sky.hazeA),b(Ee.uHazeB.value,L.sky.hazeB),b(Ee.uHorizonGlow.value,L.sky.horizonGlow);let Te=P.uniforms;b(Te.uDeep.value,L.giant.deep),b(Te.uMid.value,L.giant.mid),b(Te.uBand.value,L.giant.band),b(Te.uVein.value,L.giant.vein),b(Te.uRimCol.value,L.giant.rim);let Re=te.uniforms;Re.uTheme.value=G,b(Re.uBaseCol.value,L.floor.baseCol),b(Re.uBaseVar.value,L.floor.baseVar),b(Re.uBaseHi.value,L.floor.baseHi),b(Re.uGlowA.value,L.floor.glowA),b(Re.uGlowB.value,L.floor.glowB),b(Re.uGlowC.value,L.floor.glowC),b(Re.uAccent.value,L.floor.accent),b(Re.uCorePool.value,L.floor.corePool),b(Re.uPlayerGlow.value,L.floor.playerGlow),b(Re.uRimSpill.value,L.floor.rimSpill),b(Re.uRimViolet.value,L.floor.rimViolet),b(Re.uRuneColor.value,L.floor.runeColor),Re.uRune.value=L.floor.rune,Re.uMembrane.value=L.floor.membrane,de.setHex(L.core.base),Oe.setHex(L.core.boss),Pe.setHex(L.core.victory),Ot.color.setHex(L.core.crystalColor),Ot.emissive.copy(de).lerp(Pe,F.victory).lerp(Oe,F.boss*.55),b(pt.material.color,L.core.inner);for(let Le=0;Le<Fe.length;Le++)b(Fe[Le].color,L.core.halo[Le]);Ie.color.setHex(L.core.shardColor),Ie.emissive.setHex(L.core.shardEmissive),gt.color.setHex(L.core.warmColor),gt.intensity=L.core.warmIntensity,Ue.color.copy(de).lerp(Pe,F.victory).lerp(Oe,F.boss*.5),Ve.material.uniforms.uColor.value.copy(de).lerp(Pe,F.victory).lerp(Oe,F.boss*.45).multiplyScalar(1.15),ze.setRGB(L.rim.base[0],L.rim.base[1],L.rim.base[2]),ct.setRGB(L.rim.boss[0],L.rim.boss[1],L.rim.boss[2]),Et.setRGB(L.rim.victory[0],L.rim.victory[1],L.rim.victory[2]),st.material.color.setRGB(L.pedestalGold[0],L.pedestalGold[1],L.pedestalGold[2]),$.material.color.setRGB(L.rimUnder[0],L.rimUnder[1],L.rimUnder[2]),ue.copy(ze).lerp(ct,F.boss).lerp(Et,F.victory),fe.material.color.copy(ue),Ce.material.color.copy(ue);for(let Le of l)b(Le.mat.color,L.pylon[Le.key]);for(let Le of c)b(Le.mat.color,L.cover[Le.key]);wt.emissive.setHex(L.crownEmissive),b(It.color,L.crownGlow),b(Lt.color,L.monoGlowA),b(Zt.color,L.monoGlowB),b(U.uniforms.uColor.value,L.motes),b(v[0],L.portalA),b(v[1],L.portalB),T(),h.visible=G===1,u.visible=G===2}function Q(G){let L=s[G%s.length];L&&(L.flash=1)}function xe(G){F.bossTarget=G?1:0}function _e(G){F.victoryTarget=G?1:0}function at(G,L,Ee,Te,Re={}){F.time=L,F.boss+=(F.bossTarget-F.boss)*Math.min(1,G*1.6),F.victory+=(F.victoryTarget-F.victory)*Math.min(1,G*2.2),Re.power!==void 0&&(F.power+=(Re.power-F.power)*Math.min(1,G*2.5));let Le=.86+.14*Math.sin(L*2.1);C.position.copy(Ee.position),_.uniforms.uTime.value=L,P.uniforms.uTime.value=L,te.uniforms.uTime.value=L*(Re.timeScale??1),te.uniforms.uPlayer.value.copy(Te),te.uniforms.uBoss.value=F.boss,te.uniforms.uVictory.value=F.victory,te.uniforms.uPower.value=F.power,U.uniforms.uTime.value=L,ue.copy(ze).lerp(ct,F.boss).lerp(Et,F.victory),fe.material.color.copy(ue),fe.material.color.multiplyScalar(Le),Ce.material.color.copy(ze).lerp(ct,F.boss).lerp(Et,F.victory),tt.rotation.y+=G*(.45+F.boss*.7),tt.position.y=3.45+Math.sin(L*1.25)*.13,pt.rotation.y-=G*.8,pt.position.y=tt.position.y,vt.position.y=tt.position.y,vt.rotation.y+=G*.35;for(let ke of i)ke.kind==="halo"?ke.obj.rotation.z+=G*ke.speed:ke.kind==="float"&&(ke.obj.position.y=ke.baseY+Math.sin(L*1.1+ke.phase)*.22,ke.obj.rotation.y+=G*.6);let We=F.boss*.55+F.victory*(1-F.boss*.55);Ot.emissive.copy(de).lerp(Pe,F.victory).lerp(Oe,F.boss*.55),Ot.emissiveIntensity=(2.8+F.victory*3.5)*Le*(.75+.25*F.power),Ue.color.copy(de).lerp(Pe,F.victory).lerp(Oe,F.boss*.5),Ue.intensity=(110+F.victory*100)*Le*(.7+.3*F.power),Ve.material.uniforms.uTime.value=L,Ve.material.uniforms.uPower.value=(.5+F.victory*1.9)*(.65+.35*F.power),Ve.material.uniforms.uColor.value.copy(de).lerp(Pe,F.victory).lerp(Oe,F.boss*.45).multiplyScalar(1.15),Ve.scale.x=Ve.scale.z=1+F.victory*.7;for(let ke of s){ke.flash=Math.max(0,ke.flash-G*.85),ke.ring.rotation.z+=G*(.25+ke.flash*3.5),ke.ring2.rotation.z-=G*(.5+ke.flash*4.5);let ht=.3+.08*Math.sin(L*1.7+ke.phase);ke.ringMat.opacity=ht+ke.flash*.55,ke.ringMat2.opacity=ht*.8+ke.flash*.5,ke.groundMat.opacity=ht*.8+ke.flash*.5;let Mt=1+ke.flash*.22;ke.ring.scale.setScalar(Mt),ke.disc.scale.setScalar(1+ke.flash*.12),ke.discMat.uniforms.uTime.value=L,ke.discMat.uniforms.uFlash.value=ke.flash,ue.copy(v[ke.alt]),F.boss>.01&&ue.setRGB(1.6+1.2*F.boss,.25,.9+.8*F.boss),F.victory>.01&&ue.setRGB(1.6,1.1,.5),ke.ringMat.color.copy(ue),ke.ringMat2.color.copy(ue),ke.groundMat.color.copy(ue),F.boss<=.01&&F.victory<=.01&&ke.ringMat2.color.multiplyScalar(.75),ke.discMat.uniforms.uColor.value.copy(ue)}rt.rotation.y+=G*.008,Z.rotation.y+=G*.0025,h.visible&&h.userData.animate&&h.userData.animate(L,G,Te),u.visible&&u.userData.animate&&u.userData.animate(L,G,Te)}let Ke={sky:C,giant:g,floor:le,coreGroup:q,coreCrystal:tt,coreHalo:vt,coreLight:Ue,coreBeam:Ve,portals:s,spawnPoints:r,colliders:a,sunDir:w,flashPortal:Q,setBossMode:xe,setVictory:_e,update:at,setStage:z,stage:0,state:F};return z(0),Ke}var gi=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n);var U_=new D(0,1,0);function Qi(n,e=1){return Array.isArray(n)?[n[0]*e,n[1]*e,n[2]*e]:n&&n.isColor?[n.r*e,n.g*e,n.b*e]:[e,e,e]}function lp(n,e){let i=new Float32Array(10800),s=new Float32Array(3600*3),r=new Float32Array(3600),a=new Float32Array(3600),o=[],l=new nn;l.setAttribute("position",new Mn(i,3).setUsage(Yi)),l.setAttribute("aColor",new Mn(s,3).setUsage(Yi)),l.setAttribute("aSize",new Mn(r,1).setUsage(Yi)),l.setAttribute("aAlpha",new Mn(a,1).setUsage(Yi)),l.setDrawRange(0,0);let c=new sn({uniforms:{uScale:{value:1100}},vertexShader:`
      attribute vec3 aColor; attribute float aSize; attribute float aAlpha;
      uniform float uScale; varying vec3 vColor; varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.35), 1.0, 190.0);
        vColor = aColor; vAlpha = aAlpha;
      }
    `,fragmentShader:`
      precision highp float; varying vec3 vColor; varying float vAlpha;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float a = smoothstep(0.5, 0.0, d);
        a = pow(a, 1.8);
        float core = smoothstep(0.16, 0.0, d) * 0.65;
        gl_FragColor = vec4(vColor * (1.0 + core), a * vAlpha);
      }
    `,transparent:!0,blending:$t,depthWrite:!1,depthTest:!0,fog:!1}),h=new Ls(l,c);h.frustumCulled=!1,h.renderOrder=40,n.add(h);function u(J,ee,fe,$,V,q,he,Ze,Ce,st=0,Ot=0,tt=0,pt=!1){if(o.length>=3600)return;let vt={x:J,y:ee,z:fe,vx:$,vy:V,vz:q,life:he,maxLife:he,size:Ze,r:Ce[0],g:Ce[1],b:Ce[2],gravity:st,drag:Ot,grow:tt,floor:pt};o.push(vt)}function d(J,ee={}){let fe=ee.count??14,$=Qi(ee.color??[.4,.9,1.6],ee.intensity??1),V=ee.speedMin??1.5,q=ee.speedMax??7.5,he=ee.life??.55,Ze=ee.size??.11,Ce=ee.gravity??2.2,st=ee.drag??1.6,Ot=ee.grow??-.08,tt=ee.radius??.05,pt=ee.dir||null,vt=ee.cone??0,ve=ee.up??0;for(let Fe=0;Fe<fe;Fe++){let Ie=gi(-1,1),Ve=gi(-1,1),Ue=gi(-1,1),gt=Math.hypot(Ie,Ve,Ue)||1;if(Ie/=gt,Ve/=gt,Ue/=gt,pt){Ie=pt.x+Ie*vt,Ve=pt.y+Ve*vt,Ue=pt.z+Ue*vt;let It=Math.hypot(Ie,Ve,Ue)||1;Ie/=It,Ve/=It,Ue/=It}let rt=gi(V,q),wt=gi(.82,1.22);u(J.x+gi(-tt,tt),J.y+gi(-tt,tt),J.z+gi(-tt,tt),Ie*rt+gi(-1,1)*(ee.jitter??.7),Ve*rt+ve+gi(-1,1)*(ee.jitter??.7),Ue*rt+gi(-1,1)*(ee.jitter??.7),he*gi(.55,1.15),Ze*gi(.6,1.35),[$[0]*wt,$[1]*wt,$[2]*wt],Ce,st,Ot,ee.floor??!1)}}let p=220,x=new Float32Array(p*6),S=new Float32Array(p*6),m=[],f=new nn;f.setAttribute("position",new Mn(x,3).setUsage(Yi)),f.setAttribute("color",new Mn(S,3).setUsage(Yi)),f.setDrawRange(0,0);let E=new $r({vertexColors:!0,transparent:!0,opacity:1,blending:$t,depthWrite:!1,depthTest:!1,fog:!1}),w=new ro(f,E);w.frustumCulled=!1,w.renderOrder=60,n.add(w);function _(J,ee,fe,$={}){m.length>=p&&m.shift();let V=Qi(fe,$.intensity??1.9);m.push({x1:J.x,y1:J.y,z1:J.z,x2:ee.x,y2:ee.y,z2:ee.z,r:V[0],g:V[1],b:V[2],life:$.life??.065,maxLife:$.life??.065})}let C=new un(1,1,1,6,1,!0),P=[];for(let J=0;J<28;J++){let ee=new gn({color:16777215,transparent:!0,opacity:1,blending:$t,depthWrite:!1,fog:!1}),fe=new Qe(C,ee);fe.visible=!1,fe.frustumCulled=!1,fe.renderOrder=50,n.add(fe),P.push({mesh:fe,mat:ee,life:0,maxLife:1,intensity:1,radius:.05})}function g(J,ee,fe,$={}){let V=$.radius??.05,q=$.life??.12,he=Qi(fe,$.intensity??1.8),Ze=P.find(Ot=>Ot.life<=0)||P[0],Ce=new D().subVectors(ee,J),st=Ce.length();st<.001||(Ce.multiplyScalar(1/st),Ze.mesh.position.copy(J).addScaledVector(Ce,st*.5),Ze.mesh.quaternion.setFromUnitVectors(U_,Ce),Ze.mesh.scale.set(V,st,V),Ze.mesh.visible=!0,Ze.mat.color.setRGB(he[0],he[1],he[2]),Ze.mat.opacity=1,Ze.life=q,Ze.maxLife=q,Ze.intensity=$.fade??1,Ze.radius=V)}let A=new ds(.8,1,72),B=[];for(let J=0;J<22;J++){let ee=new gn({color:16777215,transparent:!0,opacity:0,side:vn,blending:$t,depthWrite:!1,fog:!1}),fe=new Qe(A,ee);fe.visible=!1,fe.frustumCulled=!1,fe.renderOrder=45,n.add(fe),B.push({mesh:fe,mat:ee,life:0,maxLife:1,from:.2,to:5,intensity:1,billboard:!1})}function O(J,ee,fe={}){if(fe.billboard&&!e)return;let $=B.find(he=>he.life<=0)||B[0],V=Qi(ee,fe.intensity??1.4);$.mesh.position.copy(J),fe.floor&&($.mesh.position.y+=fe.yOffset??.04),$.mesh.visible=!0,$.mat.color.setRGB(V[0],V[1],V[2]),$.mat.opacity=1,fe.billboard?($.mesh.quaternion.copy(e.quaternion),$.billboard=!0):($.mesh.rotation.set(-Math.PI/2,0,0),$.billboard=!1);let q=fe.from??.3;$.mesh.scale.setScalar(q),$.life=fe.life??.45,$.maxLife=fe.life??.45,$.from=q,$.to=fe.to??4.5,$.intensity=fe.fade??1,$.ease=fe.ease??3}let H=[];for(let J=0;J<4;J++){let ee=new Si(16777215,0,16,2);ee.userData.life=0,ee.userData.maxLife=1,ee.userData.base=0,n.add(ee),H.push(ee)}function K(J,ee,fe=30,$=14,V=.12){let q=H.find(Ze=>Ze.userData.life<=0)||H[0];q.position.copy(J);let he=Array.isArray(ee)?new Se(ee[0],ee[1],ee[2]):ee;q.color.copy(he),q.distance=$,q.intensity=fe,q.userData.base=fe,q.userData.life=V,q.userData.maxLife=V}function ie(J,ee,fe,$=1){let V=Qi(fe,1.5),q=ee?ee.clone().normalize():new D(0,1,0);d(J,{count:Math.round(7*$),color:V,speedMin:1.5,speedMax:6.5,life:.34,size:.085,dir:q,cone:.9,gravity:7,drag:2.5,grow:-.12,radius:.04}),d(J,{count:Math.round(3*$),color:[2.2,1.7,1.2],speedMin:.4,speedMax:2.2,life:.22,size:.13,dir:q,cone:.7,gravity:0,drag:3,grow:.1,radius:.02}),O(J,V,{billboard:!0,from:.08,to:.55*$,life:.22,intensity:.8})}function N(J,ee,fe={}){let $=fe.scale??1,V=Qi(ee,1.7);K(J,Array.isArray(ee)?new Se(ee[0],ee[1],ee[2]):ee,85*$,22*$,.26),d(J,{count:Math.round(24*$),color:V,speedMin:2.5,speedMax:11*$,life:.62,size:.15*$,gravity:3.5,drag:2.2,grow:-.14,radius:.35,up:.5}),d(J,{count:Math.round(10*$),color:[2.6,2,1.4],speedMin:1,speedMax:5.5*$,life:.34,size:.19*$,gravity:1.2,drag:3,grow:.15,radius:.25}),d(J,{count:Math.round(14*$),color:Qi(ee,1.1),speedMin:.4,speedMax:2.4,life:1.15,size:.075*$,gravity:-.6,drag:.8,radius:.4,up:1.1}),O(J,V,{billboard:!0,from:.3*$,to:3.6*$,life:.4,intensity:1.3}),O(new D(J.x,.04,J.z),V,{floor:!0,from:.5*$,to:5.2*$,life:.55,intensity:1.1})}function W(J,ee,fe,$=1){let V=Qi(fe,2.2);K(J,Array.isArray(fe)?new Se(fe[0],fe[1],fe[2]):fe,28*$,12,.07),d(J,{count:Math.round(6*$),color:V,speedMin:5,speedMax:16,life:.16,size:.075,dir:ee,cone:.32,gravity:.5,drag:3.5,grow:-.2,radius:.02,intensity:1.1})}function Y(J,ee,fe=1){let $=Qi(ee,1.5);O(new D(J.x,.05,J.z),$,{floor:!0,from:.2,to:2.8*fe,life:.6,intensity:1}),d(new D(J.x,1,J.z),{count:Math.round(14*fe),color:$,speedMin:1.2,speedMax:5.5,life:.7,size:.1,gravity:-1.4,drag:1.5,radius:.8,up:1.8}),g(new D(J.x,.1,J.z),new D(J.x,7,J.z),$,{radius:.07,life:.35,intensity:1.2})}function te(J,ee){let fe=Qi(ee,1.6);d(J,{count:18,color:fe,speedMin:1.2,speedMax:4.5,life:.55,size:.11,gravity:-1.6,drag:2,radius:.2,up:1.2}),O(J,fe,{billboard:!0,from:.1,to:1.6,life:.32,intensity:1.2})}function le(J){for(let $=o.length-1;$>=0;$--){let V=o[$];if(V.life-=J,V.life<=0){o[$]=o[o.length-1],o.pop();continue}let q=1/(1+V.drag*J);V.vx*=q,V.vz*=q,V.vy=V.vy*q+V.gravity*J,V.x+=V.vx*J,V.y+=V.vy*J,V.z+=V.vz*J,V.floor&&V.y<.04&&(V.y=.04,V.vy=Math.abs(V.vy)*.32,V.vx*=.65,V.vz*=.65),V.size=Math.max(.005,V.size+V.grow*J)}let ee=Math.min(o.length,3600);for(let $=0;$<ee;$++){let V=o[$],q=V.life/V.maxLife;i[$*3]=V.x,i[$*3+1]=V.y,i[$*3+2]=V.z,s[$*3]=V.r,s[$*3+1]=V.g,s[$*3+2]=V.b,r[$]=V.size,a[$]=Math.min(1,q*2.2)*Math.min(1,q*1.8+.15)}l.setDrawRange(0,ee),ee>0&&(l.attributes.position.needsUpdate=!0,l.attributes.aColor.needsUpdate=!0,l.attributes.aSize.needsUpdate=!0,l.attributes.aAlpha.needsUpdate=!0);for(let $=m.length-1;$>=0;$--)m[$].life-=J,m[$].life<=0&&(m[$]=m[m.length-1],m.pop());let fe=Math.min(m.length,p);for(let $=0;$<fe;$++){let V=m[$],q=Math.max(0,V.life/V.maxLife);x[$*6]=V.x1,x[$*6+1]=V.y1,x[$*6+2]=V.z1,x[$*6+3]=V.x2,x[$*6+4]=V.y2,x[$*6+5]=V.z2,S[$*6]=V.r*q,S[$*6+1]=V.g*q,S[$*6+2]=V.b*q,S[$*6+3]=V.r*q,S[$*6+4]=V.g*q,S[$*6+5]=V.b*q}f.setDrawRange(0,fe*2),fe>0&&(f.attributes.position.needsUpdate=!0,f.attributes.color.needsUpdate=!0);for(let $ of P){if($.life<=0)continue;if($.life-=J,$.life<=0){$.mesh.visible=!1;continue}let V=$.life/$.maxLife;$.mat.opacity=Math.pow(V,.7)*$.intensity;let q=.65+.35*V;$.mesh.scale.x=$.mesh.scale.z=$.radius*q}for(let $ of B){if($.life<=0)continue;if($.life-=J,$.life<=0){$.mesh.visible=!1;continue}let V=1-$.life/$.maxLife,q=1-Math.pow(1-V,$.ease);$.mesh.scale.setScalar($.from+($.to-$.from)*q),$.mat.opacity=Math.pow(1-V,1.5)*$.intensity,$.billboard&&$.mesh.quaternion.copy(e.quaternion)}for(let $ of H){if($.userData.life<=0){$.intensity!==0&&($.intensity=0);continue}$.userData.life-=J;let V=Math.max(0,$.userData.life/$.userData.maxLife);$.intensity=$.userData.base*V*V}}function j(J,ee){c.uniforms.uScale.value=J*Math.min(ee,2)*.62}return{update:le,setViewport:j,burst:d,tracer:_,beam:g,ring:O,flashLight:K,hitSpark:ie,explosion:N,muzzle:W,spawnBurst:Y,pickupBurst:te,particles:o,tracers:m}}var F_=Math.PI*2,ua=Ki.lerp,cp=Ki.clamp;function B_(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.9)"),t.addColorStop(.45,"rgba(255,255,255,0.3)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.globalCompositeOperation="lighter",e.fillStyle="rgba(255,255,255,0.75)",e.beginPath(),e.moveTo(64,4),e.lineTo(69,58),e.lineTo(124,64),e.lineTo(69,70),e.lineTo(64,124),e.lineTo(59,70),e.lineTo(4,64),e.lineTo(59,58),e.closePath(),e.fill();let i=new Mi(n);return i.colorSpace=Tn,i}function O_(){let n=document.createElement("canvas");n.width=256,n.height=128;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#05060e"),t.addColorStop(.42,"#171a3a"),t.addColorStop(.55,"#5a2a4a"),t.addColorStop(.62,"#d0783c"),t.addColorStop(.75,"#1a1236"),t.addColorStop(1,"#03040a"),e.fillStyle=t,e.fillRect(0,0,256,128);let i=(r,a,o,l)=>{let c=e.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,l),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(r-o,a-o,o*2,o*2)};i(60,82,56,"rgba(255,170,100,0.9)"),i(185,48,62,"rgba(70,190,255,0.6)"),i(228,96,50,"rgba(190,80,255,0.4)");let s=new Mi(n);return s.mapping=ks,s.colorSpace=Tn,s}function Ws(n,e,t,i=0,s=0){return new xn({color:n,metalness:e,roughness:t,emissive:i,emissiveIntensity:s})}function _h(n,e,t,i=1){return new gn({color:new Se(n,e,t),transparent:i<1,opacity:i,toneMapped:!1,fog:!1})}function it(n,e,t=0,i=0,s=0,r=1,a=1,o=1,l=0,c=0,h=0){let u=new Qe(n,e);return u.position.set(t,i,s),u.scale.set(r,a,o),u.rotation.set(l,c,h),u}function hp(n){let e=new nr,t=new qn(55,1,.01,20);e.add(t);let i=new et;e.add(i);let s=new Gs(n),r=O_();e.environment=s.fromEquirectangular(r).texture,e.environmentIntensity=.85,r.dispose(),s.dispose(),e.add(new hr(9676031,.55));let a=new qi(16762010,2.6);a.position.set(-1.2,1.8,1.4),e.add(a);let o=new qi(5209599,1.8);o.position.set(1.4,.5,.8),e.add(o);let l=new qi(16731530,1.3);l.position.set(.2,.6,-1.6),e.add(l);let c=new Si(16777215,0,4,2);c.position.set(.08,.08,-.75),t.add(c);let h=B_(),u={dark:Ws(658711,.88,.3,197900,.35),mid:Ws(1778231,.78,.36,395538,.4),light:Ws(3884128,.7,.32,658454,.3),rubber:Ws(526864,.15,.85),brass:Ws(11897402,.9,.3),cyan:_h(.25,1.9,2.8),cyanSoft:Ws(532522,.5,.3,2611711,2.4),orange:_h(2.8,1.15,.35),orangeSoft:Ws(2758152,.5,.35,16742938,2.3),violet:_h(1.5,.55,3),violetSoft:Ws(1444394,.5,.3,10114559,2.4),gold:_h(2.6,1.7,.6),glass:new gn({color:new Se(.35,1.6,2.2),transparent:!0,opacity:.28,blending:$t,depthWrite:!1,side:vn,toneMapped:!1})},d={box:new Cn(1,1,1),cyl:new un(1,1,1,12),cyl8:new un(1,1,1,8),torus:new dn(1,.08,8,32),sphere:new Ni(1,16,12),plane:new or(1,1)};function p(){let g=new et;g.add(it(d.box,u.dark,0,0,.02,.105,.13,.44)),g.add(it(d.box,u.mid,0,.085,0,.075,.045,.5)),g.add(it(d.box,u.mid,0,-.02,-.19,.095,.09,.16)),g.add(it(d.cyl,u.dark,0,.022,-.36,.07,.32,.07,Math.PI/2)),g.add(it(d.cyl,u.light,0,.022,-.55,.042,.16,.042,Math.PI/2)),g.add(it(d.cyl,u.mid,0,.022,-.615,.085,.07,.085,Math.PI/2)),g.add(it(d.cyl,u.cyan,0,.022,-.654,.062,.012,.062,Math.PI/2)),g.add(it(d.box,u.cyan,-.055,.025,0,.012,.028,.3)),g.add(it(d.box,u.cyan,.055,.025,0,.012,.028,.3)),g.add(it(d.box,u.cyan,0,.112,-.08,.02,.012,.22)),g.add(it(d.box,u.mid,-.055,.025,.24,.03,.07,.08)),g.add(it(d.box,u.rubber,.02,-.15,.05,.06,.22,.12,-.16)),g.add(it(d.box,u.cyan,.02,-.15,.112,.032,.16,.012,-.16)),g.add(it(d.box,u.rubber,0,-.135,.2,.055,.17,.08,-.36)),g.add(it(d.torus,u.mid,0,-.075,.14,.045,.035,.05,0,0,0)),g.add(it(d.box,u.mid,0,-.015,.32,.06,.1,.24)),g.add(it(d.box,u.dark,0,-.035,.44,.075,.16,.035)),g.add(it(d.box,u.mid,0,-.065,-.28,.06,.055,.22)),g.add(it(d.box,u.rubber,0,-.105,-.22,.045,.09,.06,.3)),g.add(it(d.box,u.dark,-.04,.15,.02,.015,.075,.1)),g.add(it(d.box,u.dark,.04,.15,.02,.015,.075,.1)),g.add(it(d.box,u.dark,0,.192,.02,.095,.016,.1)),g.add(it(d.plane,u.glass,0,.155,.022,.066,.06,1)),g.add(it(d.plane,u.cyan,0,.155,.024,.012,.012,1));let A=new _i(new di({map:h,color:new Se(.5,1.8,2.8),transparent:!0,opacity:0,blending:$t,depthWrite:!1,depthTest:!1,toneMapped:!1}));return A.position.set(0,.022,-.69),g.add(A),{key:"pulse",group:g,flash:A,flashColor:7332863,flashSize:.34,kick:.5,basePos:new D(.27,-.235,-.56),baseRot:new Qn(.015,-.055,-.015),adsPos:new D(0,-.185,-.44),adsRot:new Qn(0,0,0),muzzle:new D(0,.022,-.69)}}function x(){let g=new et;g.add(it(d.box,u.dark,0,0,.03,.135,.145,.42)),g.add(it(d.box,u.mid,0,.03,-.2,.125,.125,.26)),g.add(it(d.cyl8,u.light,-.037,.035,-.42,.062,.52,.062,Math.PI/2)),g.add(it(d.cyl8,u.light,.037,.035,-.42,.062,.52,.062,Math.PI/2)),g.add(it(d.cyl8,u.dark,-.037,.035,-.68,.075,.06,.075,Math.PI/2)),g.add(it(d.cyl8,u.dark,.037,.035,-.68,.075,.06,.075,Math.PI/2)),g.add(it(d.box,u.orange,-.068,.035,-.24,.012,.02,.34)),g.add(it(d.box,u.orange,.068,.035,-.24,.012,.02,.34)),g.add(it(d.box,u.rubber,0,-.055,-.25,.13,.085,.22));for(let B=0;B<4;B++)g.add(it(d.box,u.mid,0,-.055,-.32+B*.046,.14,.06,.018));g.add(it(d.box,u.mid,0,.105,-.26,.08,.025,.36));for(let B=0;B<5;B++)g.add(it(d.box,u.orange,0,.121,-.15-B*.062,.05,.012,.022));g.add(it(d.box,u.mid,0,.08,.06,.1,.05,.26));for(let B=0;B<4;B++)g.add(it(d.cyl,u.brass,-.085,.01,-.02+B*.036,.022,.075,.022)),g.add(it(d.cyl,u.orange,-.085,-.028+B*0,-.02+B*.036,.018,.018,.018,0,0,0));g.add(it(d.box,u.rubber,0,-.14,.2,.06,.18,.085,-.38)),g.add(it(d.box,u.mid,0,-.06,.32,.085,.13,.3,.08)),g.add(it(d.box,u.rubber,0,-.085,.475,.1,.19,.04,.08)),g.add(it(d.box,u.orange,0,.02,.42,.02,.035,.12)),g.add(it(d.sphere,u.orange,0,.13,-.52,.014,.014,.014)),g.add(it(d.box,u.dark,0,.12,-.42,.02,.035,.05));let A=new _i(new di({map:h,color:new Se(3,1.35,.45),transparent:!0,opacity:0,blending:$t,depthWrite:!1,depthTest:!1,toneMapped:!1}));return A.position.set(0,.035,-.73),g.add(A),{key:"corona",group:g,flash:A,flashColor:16753226,flashSize:.55,kick:1.25,basePos:new D(.29,-.265,-.53),baseRot:new Qn(.02,-.065,-.01),adsPos:new D(0,-.2,-.42),adsRot:new Qn(0,0,0),muzzle:new D(0,.035,-.73)}}function S(){let g=new et;g.add(it(d.box,u.dark,0,0,.04,.095,.125,.52)),g.add(it(d.box,u.mid,0,.075,.02,.075,.05,.46)),g.add(it(d.box,u.dark,0,.02,-.44,.06,.07,.56));for(let B=0;B<5;B++){let O=-.24-B*.1;g.add(it(d.torus,B%2?u.violet:u.cyan,0,.022,O,.058-B*.004,.058-B*.004,.09))}g.add(it(d.box,u.mid,-.045,.025,-.78,.026,.04,.26)),g.add(it(d.box,u.mid,.045,.025,-.78,.026,.04,.26)),g.add(it(d.box,u.violet,-.045,.05,-.76,.012,.012,.22)),g.add(it(d.box,u.violet,.045,.05,-.76,.012,.012,.22)),g.add(it(d.sphere,u.gold,0,.025,-.92,.026,.026,.026));for(let B of[-1,1])g.add(it(d.cyl,u.mid,B*.072,.035,-.12,.042,.2,.042,Math.PI/2)),g.add(it(d.cyl,u.violet,B*.072,.035,-.12,.048,.025,.048,Math.PI/2)),g.add(it(d.cyl,u.cyan,B*.072,.035,-.022,.048,.014,.048,Math.PI/2)),g.add(it(d.box,u.violet,B*.051,.03,.06,.012,.022,.28));g.add(it(d.cyl,u.dark,0,.15,0,.045,.22,.045,Math.PI/2)),g.add(it(d.cyl,u.light,0,.15,-.115,.055,.035,.055,Math.PI/2)),g.add(it(d.cyl,u.light,0,.15,.115,.055,.035,.055,Math.PI/2)),g.add(it(d.plane,u.glass,0,.15,-.137,.07,.07,1)),g.add(it(d.box,u.dark,-.035,.115,.04,.022,.05,.03)),g.add(it(d.box,u.dark,.035,.115,.04,.022,.05,.03)),g.add(it(d.box,u.rubber,.02,-.13,.06,.065,.18,.13,-.1)),g.add(it(d.box,u.violet,.02,-.13,.128,.03,.13,.012,-.1)),g.add(it(d.box,u.rubber,0,-.14,.22,.055,.17,.08,-.36)),g.add(it(d.box,u.mid,0,-.01,.36,.06,.11,.28)),g.add(it(d.box,u.rubber,0,-.04,.5,.08,.17,.04)),g.add(it(d.box,u.cyan,0,.05,.36,.015,.015,.22));let A=new _i(new di({map:h,color:new Se(2,1.1,3.2),transparent:!0,opacity:0,blending:$t,depthWrite:!1,depthTest:!1,toneMapped:!1}));return A.position.set(0,.025,-.94),g.add(A),{key:"rail",group:g,flash:A,flashColor:11893759,flashSize:.5,kick:1.4,basePos:new D(.26,-.235,-.5),baseRot:new Qn(.012,-.05,-.01),adsPos:new D(0,-.155,-.34),adsRot:new Qn(0,0,0),muzzle:new D(0,.025,-.94)}}let m={pulse:p(),corona:x(),rail:S()};for(let g of Object.values(m))g.group.visible=!1,i.add(g.group);let f={current:"pulse",recoil:0,flashT:0,switchT:0,ads:0,swayX:0,swayY:0,bobPhase:0,bobAmp:0,landing:0,reloading:!1,reloadK:0,time:0,moveSpeed:0};m.pulse.group.visible=!0;function E(g){if(!(!m[g]||f.current===g)){f.current=g,f.switchT=.3,f.recoil=0,f.flashT=0;for(let[A,B]of Object.entries(m))B.group.visible=A===g}}function w(g=1,A=1){let B=m[f.current];f.recoil=Math.min(1.6,f.recoil+.75*g*B.kick+.2),f.flashT=.06,B.flash.material.opacity=1,B.flash.material.rotation=Math.random()*F_,c.color.setHex(B.flashColor),c.intensity=7*A}function _(g,A){f.time+=g;let B=m[f.current],O=A.ads?1:0;f.ads+=(O-f.ads)*Math.min(1,g*12),f.swayX+=((A.swayX??0)-f.swayX)*Math.min(1,g*10),f.swayY+=((A.swayY??0)-f.swayY)*Math.min(1,g*10),f.moveSpeed+=((A.moveSpeed??0)-f.moveSpeed)*Math.min(1,g*8),f.landing=Math.max(0,(f.landing??0)-g*4.5),A.landing&&(f.landing=Math.max(f.landing,A.landing)),f.recoil*=Math.exp(-g*13),f.flashT=Math.max(0,f.flashT-g),f.switchT=Math.max(0,f.switchT-g),f.reloading=!!A.reloading,f.reloadK=A.reloadK??0,c.intensity*=Math.exp(-g*26);let H=cp(f.moveSpeed/7,0,1.5);f.bobPhase+=g*(4.6+f.moveSpeed*.85);let K=(A.grounded?H:.25*H)*(1-f.ads*.78);f.bobAmp+=(K-f.bobAmp)*Math.min(1,g*8);let ie=Math.sin(f.bobPhase)*.014*f.bobAmp,N=Math.abs(Math.cos(f.bobPhase))*.012*f.bobAmp,W=Math.sin(f.time*1.3)*.0022*(1-f.ads*.6),Y=f.ads,te=f.switchT>0?Math.pow(f.switchT/.3,1.6):0,le=f.reloading?Math.sin(Math.PI*cp(f.reloadK,0,1)):0,j=f.recoil,J=ua(B.basePos.x,B.adsPos.x,Y)+ie-f.swayX*.055*(1-Y*.7)-le*.035+te*.05,ee=ua(B.basePos.y,B.adsPos.y,Y)+N+W-le*.17-te*.3-f.landing*.035+j*.012*B.kick,fe=ua(B.basePos.z,B.adsPos.z,Y)+j*.055*B.kick;i.position.set(J,ee,fe);let $=ua(B.baseRot.x,B.adsRot.x,Y)+f.swayY*.035*(1-Y*.6)+le*.3-te*.35-j*.055*B.kick+Math.abs(Math.cos(f.bobPhase))*.008*f.bobAmp,V=ua(B.baseRot.y,B.adsRot.y,Y)+f.swayX*.06*(1-Y*.6)+le*.16+te*.2,q=ua(B.baseRot.z,B.adsRot.z,Y)+Math.sin(f.bobPhase)*.012*f.bobAmp+le*.42+te*.28+(A.strafe??0)*.025;i.rotation.set($,V,q,"YXZ");let he=B.flash;if(f.flashT>0){let Ze=f.flashT/.06;he.material.opacity=Math.min(1,Ze*1.6);let Ce=B.flashSize*(.55+(1-Ze)*.8+Math.random()*.18);he.scale.set(Ce*1.05,Ce*1.05,1)}else he.material.opacity=0,he.scale.set(.001,.001,1)}function C(g){i.visible=g}function P(g){t.aspect=g,t.updateProjectionMatrix()}return{scene:e,camera:t,switchTo:E,fire:w,update:_,setVisible:C,resize:P,state:f,models:m}}var bh=.12096774193548387,Mh=bh*16,z_=25,k_=.12,up=bh*3,md=.36,H_=.5,G_=.9,V_=.62,dp=680,W_=1.18,da=(n,e,t)=>n<e?e:n>t?t:n,An=n=>440*Math.pow(2,(n-69)/12),Fn={Dm:{root:38,pad:[50,57,62,65,69],arp:[62,65,69,74,77,81],boss:[63,68]},Bb:{root:34,pad:[46,53,58,62,65,69],arp:[58,62,65,70,74,77],boss:[59,64]},F:{root:41,pad:[53,60,65,69,72,76],arp:[65,69,72,77,81,84]},C:{root:36,pad:[48,55,60,64,67,72],arp:[60,64,67,72,76,79]},Gm:{root:43,pad:[43,50,55,58,62,65],arp:[55,58,62,67,70,74],boss:[56,61]},A:{root:33,pad:[45,52,57,61,64,69],arp:[57,61,64,69,73,76],boss:[58,63]},G:{root:43,pad:[43,50,55,59,62,67],arp:[67,71,74,79,83,86]},Am:{root:45,pad:[45,52,57,60,64,69],arp:[57,60,64,69,72,76]}},fp=[[Fn.Dm,Fn.Bb,Fn.F,Fn.C],[Fn.Dm,Fn.Bb,Fn.F,Fn.C],[Fn.Dm,Fn.Bb,Fn.F,Fn.C],[Fn.Dm,Fn.Bb,Fn.Gm,Fn.A],[Fn.F,Fn.C,Fn.G,Fn.Am]],q_=[null,[0,null,0,null,0,null,12,null,0,null,0,null,0,null,12,null],[0,0,12,0,0,0,12,0,0,0,12,0,0,12,0,12],[0,0,0,12,0,0,12,0,0,0,0,12,0,12,13,12],[0,null,0,null,0,null,7,null,0,null,0,null,0,null,12,null]],X_=[null,{hi:720,lo:170,q:3,vol:.42},{hi:1500,lo:190,q:5,vol:.46},{hi:2e3,lo:170,q:7,vol:.48},{hi:1100,lo:220,q:3,vol:.42}],Y_=[[0,null,null,null,2,null,null,null,4,null,null,null,3,null,null,null],[0,null,2,null,4,null,null,null,0,null,2,null,4,null,3,null],[0,1,2,3,4,3,2,1,0,1,2,3,4,5,4,3],[0,2,1,3,2,4,3,2,0,2,1,3,5,4,3,2],[0,2,4,5,4,2,3,1,0,2,4,5,4,3,2,1]],K_={hi:2100,lo:900,q:1.2,vol:.15,dec:.34,w1:"triangle",w2:"sine",send:.8,pan:.35},Z_=[null,{hi:2600,lo:850,q:2,vol:.14,dec:.22,w1:"triangle",w2:"sawtooth",send:.55,pan:.28},{hi:3300,lo:720,q:2.4,vol:.115,dec:.17,w1:"sawtooth",w2:"square",send:.5,pan:.3},{hi:2400,lo:480,q:3.2,vol:.12,dec:.15,w1:"square",w2:"sawtooth",send:.45,pan:.36},{hi:4200,lo:1e3,q:1.5,vol:.12,dec:.22,w1:"triangle",w2:"sawtooth",send:.55,pan:.28}],J_=[null,[0,8],[0,4,8,12],[0,4,7,8,12,14],[0,8]],$_=[null,[12],[4,12],[4,12],[4,12]],Q_=[1,.82,.88,.84,1],j_=[.85,.82,.92,.98,.8],eM=[1,.82,.9,.9,1],tM=[.55,.55,.85,1,.62];function pp(){let n=null,e=null,t=null,i=null,s=null,r=null,a=null,o=null,l=null,c=null,h=null,u=null,d=null,p=null,x=null,S=null,m=null,f=null,E=null,w=null,_=null,C=null,P=null,g=null,A=.8,B=.9,O=!1,H=!1,K=!1,ie=0,N=!0,W=!1,Y=null,te=0,le=0,j=null,J=null,ee=new Set;function fe(v,b,T){try{let z=n.currentTime;v.cancelScheduledValues(z),v.setTargetAtTime(b,z,Math.max(.005,T))}catch{}}function $(v,b,T){try{for(let Q=0;Q<v.length;Q++)try{v[Q].stop(T)}catch{}let z=v[v.length-1];if(!z)return;z.onended=function(){for(let Q=0;Q<v.length;Q++)try{v[Q].disconnect()}catch{}for(let Q=0;Q<b.length;Q++)try{b[Q].disconnect()}catch{}}}catch{}}function V(v,b,T){try{for(let xe=0;xe<v.length;xe++)ee.add(v[xe]);$(v,b,T);let z=v[v.length-1];if(!z)return;let Q=z.onended;z.onended=function(xe){for(let _e=0;_e<v.length;_e++)try{ee.delete(v[_e])}catch{}if(Q)try{Q.call(this,xe)}catch{}}}catch{}}function q(v,b){let T=v+.1;try{let z=n;if(!z)return T;let Q=Math.max(.008,b.dur==null?.2:b.dur),xe=Math.max(.001,b.att==null?.004:b.att),_e=Math.max(0,b.hold||0),at=Math.max(2e-4,b.vol==null?.2:b.vol),Ke=Math.max(8,b.f0==null?440:b.f0);T=v+xe+_e+Q;let G=[],L=[],Ee=z.createOscillator();if(Ee.type=b.type||"sine",Ee.frequency.setValueAtTime(Ke,v),b.f1){let Le=Math.max(.005,b.glide==null?xe+_e+Q:b.glide);Ee.frequency.exponentialRampToValueAtTime(Math.max(8,b.f1),v+Le)}b.detune&&Ee.detune.setValueAtTime(b.detune,v);let Te=Ee;if(b.filter){let Le=z.createBiquadFilter();Le.type=b.filter.type||"lowpass",Le.frequency.setValueAtTime(Math.max(20,b.filter.freq||1200),v),b.filter.to&&Le.frequency.exponentialRampToValueAtTime(Math.max(20,b.filter.to),T),Le.Q.value=b.filter.q==null?.8:b.filter.q,Te.connect(Le),Te=Le,L.push(Le)}if(b.drive&&g){let Le=z.createWaveShaper();Le.curve=g,Le.oversample="2x",Te.connect(Le),Te=Le,L.push(Le)}let Re=z.createGain();if(Re.gain.setValueAtTime(1e-4,v),Re.gain.linearRampToValueAtTime(at,v+xe),_e>0&&Re.gain.setValueAtTime(at,v+xe+_e),Re.gain.exponentialRampToValueAtTime(1e-4,T),Te.connect(Re),Re.connect(b.dest),L.push(Re),b.trem){let Le=z.createOscillator();Le.type="sine",Le.frequency.value=Math.max(.5,b.trem.rate||20);let We=z.createGain();We.gain.value=Math.min(b.trem.depth==null?at*.4:b.trem.depth,at*.85),Le.connect(We),We.connect(Re.gain),L.push(We),Le.start(v),G.push(Le)}Ee.start(v),G.push(Ee),b.music?V(G,L,T+.04):$(G,L,T+.04)}catch{}return T}function he(v,b){let T=v+.1;try{let z=n;if(!z||!P)return T;let Q=Math.max(.008,b.dur==null?.2:b.dur),xe=Math.max(.001,b.att==null?.002:b.att),_e=Math.max(0,b.hold||0),at=Math.max(2e-4,b.vol==null?.2:b.vol);T=v+xe+_e+Q;let Ke=z.createBufferSource();Ke.buffer=P,Ke.loop=!0,b.rate&&(Ke.playbackRate.value=b.rate);let G=Ke,L=[];if(b.hp){let Te=z.createBiquadFilter();Te.type="highpass",Te.frequency.setValueAtTime(Math.max(20,b.hp),v),Te.Q.value=b.hpQ||.7,G.connect(Te),G=Te,L.push(Te)}if(b.type&&b.freq){let Te=z.createBiquadFilter();Te.type=b.type,Te.frequency.setValueAtTime(Math.max(20,b.freq),v),b.freqTo&&Te.frequency.exponentialRampToValueAtTime(Math.max(20,b.freqTo),T),Te.Q.value=b.q==null?b.type==="bandpass"?1:.7:b.q,G.connect(Te),G=Te,L.push(Te)}let Ee=z.createGain();Ee.gain.setValueAtTime(1e-4,v),b.attackExp?Ee.gain.exponentialRampToValueAtTime(at,v+xe):Ee.gain.linearRampToValueAtTime(at,v+xe),_e>0&&Ee.gain.setValueAtTime(at,v+xe+_e),Ee.gain.exponentialRampToValueAtTime(1e-4,T),G.connect(Ee),Ee.connect(b.dest),L.push(Ee),Ke.start(v,Math.random()*1.2),b.music?V([Ke],L,T+.04):$([Ke],L,T+.04)}catch{}return T}function Ze(v){let b=n.sampleRate||44100,T=Math.max(1,Math.floor(b*v)),z=n.createBuffer(1,T,b),Q=z.getChannelData(0);for(let xe=0;xe<T;xe++)Q[xe]=Math.random()*2-1;return z}function Ce(v,b){let T=n.sampleRate||44100,z=Math.max(1,Math.floor(T*v)),Q=n.createBuffer(2,z,T),xe=Math.floor(T*.012);for(let _e=0;_e<2;_e++){let at=Q.getChannelData(_e),Ke=0;for(let G=0;G<z;G++){let L=Math.random()*2-1;if(Ke+=.32*(L-Ke),G<xe){at[G]=0;continue}at[G]=Ke*Math.pow(1-G/z,b)}}return Q}function st(){let b=new Float32Array(512);for(let T=0;T<512;T++){let z=T/511*2-1;b[T]=Math.tanh(3*z)}return b}function Ot(){let v=n;s=v.createGain(),s.gain.value=1,i=v.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=18,i.ratio.value=6,i.attack.value=.003,i.release.value=.2,e=v.createGain(),e.gain.value=1e-4,t=v.createGain(),t.gain.value=H?1e-4:1,s.connect(i),i.connect(e),e.connect(t),t.connect(v.destination),r=v.createGain(),r.gain.value=G_,r.connect(s),a=v.createGain(),a.gain.value=1,o=v.createGain(),o.gain.value=1,l=v.createBiquadFilter(),l.type="lowpass",l.frequency.value=K?dp:18e3,l.Q.value=K?1.8:.6,c=v.createGain(),c.gain.value=1e-4,a.connect(o),o.connect(l),l.connect(c),c.connect(s),h=v.createGain(),h.gain.value=1,h.connect(a),u=v.createGain(),u.gain.value=1,u.connect(a),d=v.createGain(),d.gain.value=1,d.connect(a),p=v.createGain(),p.gain.value=1,p.connect(a),x=v.createGain(),x.gain.value=1,S=v.createConvolver(),S.buffer=Ce(2.2,2.4),m=v.createGain(),m.gain.value=.55,x.connect(S),S.connect(m),m.connect(a),f=v.createDelay(1.5),f.delayTime.value=up,E=v.createBiquadFilter(),E.type="lowpass",E.frequency.value=2600,E.Q.value=.6,w=v.createGain(),w.gain.value=md,_=v.createGain(),_.gain.value=.34,f.connect(E),E.connect(w),w.connect(f),f.connect(_),_.connect(a),C=v.createGain(),C.gain.value=.5,C.connect(f),P=Ze(2),g=st()}function tt(v,b,T){try{let z=n,Q=Mh,_e=v+Q+.55,at=T===3?760:T===4?1500:T===0?950:1150,Ke=z.createBiquadFilter();Ke.type="lowpass",Ke.Q.value=.8,Ke.frequency.setValueAtTime(at*1.7,v),Ke.frequency.exponentialRampToValueAtTime(at*.8,_e);let G=z.createGain(),L=G.gain,Ee=T===0?.65:.35;L.setValueAtTime(1e-4,v),L.linearRampToValueAtTime(1,v+Ee),L.linearRampToValueAtTime(.8,v+Ee+.6),L.setValueAtTime(.8,v+Q),L.exponentialRampToValueAtTime(1e-4,_e),Ke.connect(G),G.connect(h);let Te=z.createGain();Te.gain.value=T===0?.7:.5,G.connect(Te),Te.connect(x);let Re=[],Le=[Ke,G,Te],We=b.pad,ke=.045*(T===0?1.08:1);for(let ht=0;ht<We.length;ht++){let Mt=An(We[ht]);for(let Nt=0;Nt<2;Nt++){let Vt=z.createOscillator();Vt.type="sawtooth",Vt.frequency.setValueAtTime(Mt,v),Vt.detune.setValueAtTime(Nt===0?-6-ht%3:6+ht%3,v);let en=z.createGain();en.gain.value=ke,Vt.connect(en),en.connect(Ke),Vt.start(v),Re.push(Vt),Le.push(en)}}if(T===3&&b.boss)for(let ht=0;ht<b.boss.length;ht++){let Mt=z.createOscillator();Mt.type="sawtooth",Mt.frequency.setValueAtTime(An(b.boss[ht]),v);let Nt=z.createGain();Nt.gain.value=.022,Mt.connect(Nt),Nt.connect(Ke),Mt.start(v),Re.push(Mt),Le.push(Nt)}V(Re,Le,_e+.06)}catch{}}function pt(v,b,T,z){try{let Q=n,xe=An(b),_e=Q.createBiquadFilter();_e.type="lowpass",_e.frequency.value=170,_e.Q.value=.6;let at=Q.createGain();at.gain.setValueAtTime(1e-4,v),at.gain.linearRampToValueAtTime(.26*z,v+.06),at.gain.setValueAtTime(.26*z,v+T),at.gain.exponentialRampToValueAtTime(1e-4,v+T+.2),_e.connect(at),at.connect(u);let Ke=Q.createOscillator();Ke.type="sine",Ke.frequency.setValueAtTime(xe,v);let G=Q.createOscillator();G.type="triangle",G.frequency.setValueAtTime(xe,v),G.detune.setValueAtTime(4,v);let L=Q.createGain();L.gain.value=.4,Ke.connect(_e),G.connect(L),L.connect(_e),Ke.start(v),G.start(v),V([Ke,G],[_e,at,L],v+T+.26)}catch{}}function vt(v,b,T,z){try{let Q=n,xe=X_[T];if(!xe)return;let _e=An(b),at=bh*(T===3?.74:.84),Ke=v+at+.05,G=Q.createBiquadFilter();G.type="lowpass",G.Q.value=xe.q,G.frequency.setValueAtTime(xe.hi,v),G.frequency.exponentialRampToValueAtTime(xe.lo,v+at);let L=Q.createGain();L.gain.setValueAtTime(1e-4,v),L.gain.linearRampToValueAtTime(xe.vol*z,v+.005),L.gain.exponentialRampToValueAtTime(1e-4,Ke),G.connect(L),L.connect(u);let Ee=[],Te=[G,L],Re=(Le,We,ke)=>{let ht=Q.createOscillator();ht.type=Le,ht.frequency.setValueAtTime(_e,v),ke&&ht.detune.setValueAtTime(ke,v);let Mt=Q.createGain();Mt.gain.value=We,ht.connect(Mt),Mt.connect(G),ht.start(v),Ee.push(ht),Te.push(Mt)};Re("sawtooth",.5,0),T===2||T===3?Re("square",.24,6):Re("triangle",.38,3),V(Ee,Te,Ke+.05)}catch{}}function ve(v,b,T,z,Q){try{let xe=n,_e=T===0?K_:Z_[T];if(!_e)return;let at=An(b),Ke=v+_e.dec+.06,G=xe.createBiquadFilter();G.type="lowpass",G.Q.value=_e.q,G.frequency.setValueAtTime(_e.hi,v),G.frequency.exponentialRampToValueAtTime(_e.lo,v+_e.dec);let L=xe.createGain();L.gain.setValueAtTime(1e-4,v),L.gain.linearRampToValueAtTime(_e.vol*z,v+.004),L.gain.exponentialRampToValueAtTime(1e-4,v+_e.dec),G.connect(L);let Ee=[],Te=[G,L],Re=L;if(xe.createStereoPanner){let ke=xe.createStereoPanner();ke.pan.setValueAtTime((Q%2?1:-1)*_e.pan,v),L.connect(ke),Re=ke,Te.push(ke)}Re.connect(d);let Le=xe.createGain();Le.gain.value=_e.send,Re.connect(Le),Le.connect(C),Te.push(Le);let We=(ke,ht,Mt)=>{let Nt=xe.createOscillator();Nt.type=ke,Nt.frequency.setValueAtTime(at,v),Mt&&Nt.detune.setValueAtTime(Mt,v);let Vt=xe.createGain();Vt.gain.value=ht,Nt.connect(Vt),Vt.connect(G),Nt.start(v),Ee.push(Nt),Te.push(Vt)};We(_e.w1,1,0),We(_e.w2,.42,7),V(Ee,Te,Ke+.05)}catch{}}function Fe(v,b,T,z){try{let Q=n,xe=Q.createOscillator();xe.type="sine",xe.frequency.setValueAtTime(T?165:150,v),xe.frequency.exponentialRampToValueAtTime(T?40:46,v+(T?.15:.105));let _e=Q.createGain(),at=(z?.5:.95)*b;_e.gain.setValueAtTime(1e-4,v),_e.gain.linearRampToValueAtTime(at,v+.004),_e.gain.exponentialRampToValueAtTime(1e-4,v+(z?.25:T?.42:.3)),xe.connect(_e),_e.connect(p),xe.start(v),V([xe],[_e],v+(z?.3:T?.47:.35)),z||he(v,{att:.001,dur:.018,vol:.12*b,dest:p,type:"highpass",freq:1800,music:!0})}catch{}}function Ie(v,b,T){try{he(v,{att:.002,dur:T?.22:.16,vol:(T?.42:.32)*b,dest:p,type:"bandpass",freq:T?1600:1900,q:.8,music:!0}),he(v,{att:.001,dur:.09,vol:.12*b,dest:p,type:"highpass",freq:5e3,music:!0}),q(v,{type:"triangle",f0:T?200:190,f1:T?135:150,glide:.09,dur:.11,vol:(T?.34:.24)*b,dest:p,att:.002,music:!0})}catch{}}function Ve(v,b){he(v,{att:.001,dur:.045,vol:.2*b,dest:p,type:"highpass",freq:7500,q:.7,music:!0})}function Ue(v,b){he(v,{att:.002,dur:.24,vol:.19*b,dest:p,type:"highpass",freq:6500,q:.7,music:!0})}function gt(v,b,T){q(v,{type:"sine",f0:T*1.7,f1:T*.62,glide:.2,dur:.28,vol:.55*b,dest:p,att:.003,music:!0}),he(v,{att:.002,dur:.1,vol:.12*b,dest:p,type:"lowpass",freq:450,q:.9,music:!0})}function rt(v,b){he(v,{att:.001,dur:.16,vol:.22*b,dest:p,type:"bandpass",freq:340,q:5,music:!0}),q(v,{type:"square",f0:82,f1:60,dur:.1,vol:.16*b,dest:p,filter:{type:"lowpass",freq:500,q:1},music:!0})}function wt(v,b){he(v,{att:.004,dur:1.15,vol:.26*b,dest:p,type:"highpass",freq:4200,q:.6,music:!0}),he(v,{att:.002,dur:.5,vol:.12*b,dest:p,type:"bandpass",freq:8200,q:.8,music:!0})}function It(v,b,T){try{let z=n,Q=z.createGain();Q.gain.value=1,Q.connect(p);let xe=z.createGain();xe.gain.value=.6,Q.connect(xe),xe.connect(x);let _e=he(v,{att:b*.92,dur:.06,vol:T,dest:Q,type:"bandpass",freq:260,freqTo:7e3,q:1.4,attackExp:!0,music:!0}),at=he(v,{att:b*.92,dur:.06,vol:T*.45,dest:Q,type:"highpass",freq:4500,q:.7,attackExp:!0,music:!0}),Ke=Math.max(_e,at);setTimeout(function(){try{Q.disconnect()}catch{}try{xe.disconnect()}catch{}},Math.max(60,(Ke-z.currentTime+.4)*1e3))}catch{}}function Wt(v,b){try{let T=Math.floor(v/16),z=v%16,Q=ie,xe=fp[Q]||fp[0],_e=xe[T%xe.length];if(z===0&&(tt(b,_e,Q),Q>=2&&T>0&&T%4===0&&wt(b,Q===3?1:.8),Q>=2&&T%4===3&&It(b,Mh*.95,Q===3?.2:.15)),Q===0)z===0?pt(b,_e.root,Mh*.47,1):z===8&&pt(b,_e.root+7,Mh*.45,.78);else{let G=q_[Q],L=G?G[z]:null;if(L!=null){let Ee=z%4===0?1:z%2===0?.84:.72;vt(b,_e.root+L,Q,Ee)}}let at=Y_[Q],Ke=at?at[z]:null;if(Ke!=null){let G=_e.arp,L=G[(Ke%G.length+G.length)%G.length],Ee=z%4===0?1:z%2===0?.82:.68;ve(b,L,Q,Ee,z)}if(Q===0)z===0&&Fe(b,.32,!1,!0);else{let G=J_[Q];G&&G.indexOf(z)>=0&&Fe(b,Q===3?1:Q===1?.7:.88,Q===3,!1);let L=$_[Q];L&&L.indexOf(z)>=0&&Ie(b,Q===1?.5:Q===3?1:Q===4?.7:.9,Q===3),Q===1?z%4===2&&Ve(b,.55):Q===2||Q===3?z!==14&&Ve(b,(z%2===0?.8:.5)*(Q===3?1.1:1)):Q===4&&z%2===0&&z!==14&&Ve(b,.62),z===14&&Ue(b,Q===3?1:Q===1?.5:.85),Q===3&&((z===10||z===15)&&gt(b,.95,z===10?118:92),(z===3||z===11)&&rt(b,.8))}}catch{}}function Z(){try{if(!n||!W||H||n.state!=="running")return;let v=n.currentTime;le<v-.05&&(le=v+.06);let b=0;for(;le<v+k_&&b<24;)Wt(te,le),te++,le+=bh,b++}catch{}}function ln(){try{for(let v of Array.from(ee))try{v.stop(0)}catch{}if(ee.clear(),n&&o){let v=n.currentTime;o.gain.cancelScheduledValues(v),o.gain.setValueAtTime(1,v)}if(n&&w){let v=n.currentTime;w.gain.cancelScheduledValues(v),w.gain.setValueAtTime(md,v)}if(n&&_){let v=n.currentTime;_.gain.cancelScheduledValues(v),_.gain.setValueAtTime(.34,v)}}catch{}}function Lt(v,b,T){try{let z=n,Q=[],xe=[],_e=z.createBiquadFilter();_e.type="lowpass",_e.Q.value=2,_e.frequency.setValueAtTime(520,v),_e.frequency.exponentialRampToValueAtTime(160,v+1.25);let at=z.createWaveShaper();at.curve=g,at.oversample="2x";let Ke=z.createGain();Ke.gain.value=.5;let G=z.createGain();G.gain.setValueAtTime(1e-4,v),G.gain.linearRampToValueAtTime(.6,v+.08),G.gain.setValueAtTime(.6,v+.95),G.gain.exponentialRampToValueAtTime(1e-4,v+1.62),_e.connect(at),at.connect(Ke),Ke.connect(G),G.connect(b),xe.push(_e,at,Ke,G);let L=[[58,-14],[58,17],[41,5]];for(let Re=0;Re<L.length;Re++){let Le=L[Re][0]*T,We=z.createOscillator();We.type="sawtooth",We.frequency.setValueAtTime(Le,v),We.frequency.exponentialRampToValueAtTime(Le*.84,v+1.2),We.detune.setValueAtTime(L[Re][1],v);let ke=z.createGain();ke.gain.value=.5,We.connect(ke),ke.connect(_e),We.start(v),Q.push(We),xe.push(ke)}let Ee=z.createOscillator();Ee.type="sine",Ee.frequency.value=24;let Te=z.createGain();Te.gain.value=.3,Ee.connect(Te),Te.connect(Ke.gain),Ee.start(v),Q.push(Ee),xe.push(Te),$(Q,xe,v+1.72)}catch{}return q(v,{type:"sine",f0:44*T,f1:30*T,glide:.3,dur:1.1,vol:.4,att:.06,hold:.6,dest:b}),he(v,{att:.05,dur:.8,vol:.2,dest:b,type:"bandpass",freq:700*T,freqTo:260*T,q:1}),q(v+.12,{type:"square",f0:320*T,f1:300*T,glide:.7,dur:.8,vol:.09,att:.02,dest:b,filter:{type:"bandpass",freq:950*T,to:700*T,q:7}}),q(v+.12,{type:"triangle",f0:467*T,f1:440*T,glide:.8,dur:.7,vol:.07,att:.03,dest:b,filter:{type:"bandpass",freq:1300*T,q:9}}),v+1.75}function Zt(v,b,T){try{let z=n,Q=[],xe=[],_e=z.createBiquadFilter();_e.type="bandpass",_e.frequency.setValueAtTime(1900*T,v),_e.frequency.exponentialRampToValueAtTime(1200*T,v+.9),_e.Q.value=1.3;let at=z.createWaveShaper();at.curve=g,at.oversample="2x";let Ke=z.createGain();Ke.gain.value=.5;let G=z.createGain();G.gain.setValueAtTime(1e-4,v),G.gain.linearRampToValueAtTime(.55,v+.02),G.gain.setValueAtTime(.55,v+.62),G.gain.exponentialRampToValueAtTime(1e-4,v+.92),_e.connect(at),at.connect(Ke),Ke.connect(G),G.connect(b),xe.push(_e,at,Ke,G);let L=[[210,-8,"sawtooth"],[213,9,"square"],[420,0,"sawtooth"]];for(let Re=0;Re<L.length;Re++){let Le=L[Re][0]*T,We=z.createOscillator();We.type=L[Re][2],We.frequency.setValueAtTime(Le,v),We.frequency.exponentialRampToValueAtTime(Le*.93,v+.6),We.detune.setValueAtTime(L[Re][1],v);let ke=z.createGain();ke.gain.value=.45,We.connect(ke),ke.connect(_e),We.start(v),Q.push(We),xe.push(ke)}let Ee=z.createOscillator();Ee.type="square",Ee.frequency.value=46;let Te=z.createGain();Te.gain.value=.32,Ee.connect(Te),Te.connect(Ke.gain),Ee.start(v),Q.push(Ee),xe.push(Te),$(Q,xe,v+.98)}catch{}return he(v,{att:.01,dur:.7,vol:.14,dest:b,type:"highpass",freq:2400*T,freqTo:5200*T,q:.7}),q(v,{type:"sine",f0:74*T,f1:58*T,glide:.6,dur:.7,vol:.3,att:.01,hold:.2,dest:b}),v+1}function Ge(v,b,T,z,Q){let xe=b+.4,_e=(Ke,G)=>{G.dest=T,Q&&(G.music=!0);let L=q(Ke,G);return L>xe&&(xe=L),L},at=(Ke,G)=>{G.dest=T,Q&&(G.music=!0);let L=he(Ke,G);return L>xe&&(xe=L),L};try{if(v==="waveStart"){let Ke=[62,69,74,77,81,86];for(let G=0;G<Ke.length;G++){let L=Ke[G];_e(b+G*.065,{type:G<2?"triangle":"sawtooth",f0:An(L)*z,dur:.34,vol:.11,att:.004,filter:{type:"lowpass",freq:3600,to:1400,q:2}}),_e(b+G*.065,{type:"sine",f0:An(L+12)*z,dur:.2,vol:.03,att:.004})}_e(b,{type:"sine",f0:84*z,f1:45*z,glide:.12,dur:.38,vol:.32,att:.004}),at(b,{att:.28,dur:.14,vol:.07,type:"bandpass",freq:1200*z,freqTo:6e3*z,q:1.4,attackExp:!0})}else if(v==="waveClear"){let Ke=[72,77,81,84,89,93];for(let G=0;G<Ke.length;G++){let L=Ke[G];_e(b+G*.06,{type:G%2?"sine":"triangle",f0:An(L)*z,dur:.42,vol:.1,att:.004}),_e(b+G*.06,{type:"sine",f0:An(L+12)*z,dur:.25,vol:.028,att:.004})}_e(b,{type:"triangle",f0:An(41)*z,dur:.5,vol:.2,att:.02,hold:.35})}else if(v==="boss"){let Ke=[38,45,51];for(let G=0;G<Ke.length;G++)_e(b+G*.02,{type:"sawtooth",f0:An(Ke[G])*z,detune:G%2?8:-8,dur:.6,vol:.14,att:.14,hold:.45,filter:{type:"lowpass",freq:620,to:280,q:1.6},drive:!0});_e(b,{type:"sine",f0:55*z,f1:34*z,glide:.6,dur:.7,vol:.5,att:.05,hold:.5}),_e(b+.1,{type:"square",f0:328*z,f1:300*z,glide:.7,dur:.8,vol:.08,att:.05,filter:{type:"bandpass",freq:900,q:8}}),at(b,{att:.3,dur:.5,vol:.14,type:"bandpass",freq:300,freqTo:2200,q:1.5,attackExp:!0})}else if(v==="victory"){let Ke=[53,60,65,69,72,76];for(let L=0;L<Ke.length;L++)_e(b,{type:"sawtooth",f0:An(Ke[L])*z,detune:(L%3-1)*6,dur:.8,vol:.055,att:.1,hold:.9,filter:{type:"lowpass",freq:1500,to:800,q:.8}});let G=[65,69,72,77,81,84,89];for(let L=0;L<G.length;L++)_e(b+.05+L*.085,{type:L%2?"sine":"triangle",f0:An(G[L])*z,dur:.55,vol:.1,att:.004}),_e(b+.05+L*.085,{type:"sine",f0:An(G[L]+12)*z,dur:.3,vol:.03,att:.004});_e(b,{type:"sine",f0:An(41)*z,dur:.9,vol:.28,att:.03,hold:.8}),at(b+.25,{att:.25,dur:.6,vol:.06,type:"highpass",freq:6e3,q:.7})}else if(v==="defeat"){let Ke=[69,65,62,57];for(let L=0;L<Ke.length;L++)_e(b+L*.24,{type:"triangle",f0:An(Ke[L])*z,dur:.55,vol:.13,att:.004,filter:{type:"lowpass",freq:1600,to:700,q:1.5}}),_e(b+L*.24,{type:"sawtooth",f0:An(Ke[L]-12)*z,dur:.6,vol:.06,att:.004,filter:{type:"lowpass",freq:700,q:1}});let G=[38,45,50,53];for(let L=0;L<G.length;L++)_e(b+.9,{type:"sawtooth",f0:An(G[L])*z,detune:L%2?7:-7,dur:.9,vol:.05,att:.35,hold:.8,filter:{type:"lowpass",freq:700,to:350,q:.8}});_e(b+.9,{type:"sine",f0:73.4*z,f1:46*z,glide:1.2,dur:1,vol:.25,att:.1,hold:.7})}else if(v==="upgrade"){let Ke=[74,78,81,86,90];for(let G=0;G<Ke.length;G++)_e(b+G*.055,{type:G%2?"sine":"triangle",f0:An(Ke[G])*z,dur:.32,vol:.1,att:.004}),_e(b+G*.055,{type:"sine",f0:An(Ke[G]+12)*z,dur:.2,vol:.03,att:.004});at(b+.05,{att:.16,dur:.25,vol:.05,type:"highpass",freq:6500*z,q:.7})}}catch{}return xe}let Xt={shoot_pulse(v,b,T){return q(v,{type:"sawtooth",f0:1500*T,f1:240*T,glide:.055,dur:.06,vol:.14,att:.001,dest:b,filter:{type:"lowpass",freq:3200*T,to:900*T,q:3}}),q(v,{type:"square",f0:300*T,f1:90*T,glide:.04,dur:.05,vol:.09,att:.001,dest:b,filter:{type:"lowpass",freq:900*T,q:1}}),q(v,{type:"sine",f0:165*T,f1:52*T,glide:.08,dur:.13,vol:.5,att:.002,dest:b}),he(v,{att:.001,dur:.03,vol:.13,dest:b,type:"highpass",freq:3500*T,q:.7}),he(v,{att:.001,dur:.05,vol:.1,dest:b,type:"bandpass",freq:1800*T,freqTo:700*T,q:2}),v+.2},shoot_corona(v,b,T){he(v,{att:.002,dur:.24,vol:.42,dest:b,type:"bandpass",freq:1400*T,freqTo:260*T,q:.8}),he(v,{att:.002,dur:.1,vol:.2,dest:b,type:"highpass",freq:1200*T,q:.7}),q(v,{type:"sine",f0:130*T,f1:42*T,glide:.12,dur:.32,vol:.62,att:.003,dest:b}),q(v,{type:"triangle",f0:230*T,f1:70*T,glide:.18,dur:.2,vol:.22,att:.002,dest:b,filter:{type:"lowpass",freq:800*T,q:1}});let z=[.02,.055,.095,.14];for(let Q=0;Q<z.length;Q++)he(v+z[Q],{att:.001,dur:.035,vol:.12-Q*.02,dest:b,type:"bandpass",freq:(2400-Q*350)*T,q:3});return v+.42},shoot_rail(v,b,T){return q(v,{type:"sawtooth",f0:1900*T,f1:140*T,glide:.12,dur:.22,vol:.24,att:.001,dest:b,filter:{type:"lowpass",freq:5200*T,to:1200*T,q:2}}),he(v,{att:.001,dur:.16,vol:.38,dest:b,type:"bandpass",freq:3200*T,freqTo:700*T,q:2}),he(v+.02,{att:.01,dur:.5,vol:.3,dest:b,type:"bandpass",freq:3600*T,freqTo:280*T,q:1.2}),he(v+.02,{att:.03,dur:.35,vol:.12,dest:b,type:"highpass",freq:5e3*T,freqTo:1200*T,q:.7}),q(v,{type:"sine",f0:95*T,f1:32*T,glide:.22,dur:.6,vol:.85,att:.003,dest:b}),q(v,{type:"triangle",f0:190*T,f1:58*T,glide:.2,dur:.28,vol:.3,att:.002,dest:b,filter:{type:"lowpass",freq:700*T,q:1}}),q(v+.015,{type:"square",f0:2600*T,f1:420*T,glide:.3,dur:.3,vol:.06,att:.005,dest:b,filter:{type:"lowpass",freq:4e3*T,to:900*T,q:4}}),v+.8},hit(v,b,T){return q(v,{type:"triangle",f0:1500*T,f1:1250*T,glide:.04,dur:.055,vol:.22,att:.001,dest:b}),q(v,{type:"square",f0:2900*T,dur:.02,vol:.06,att:.001,dest:b,filter:{type:"lowpass",freq:5e3*T,q:1}}),he(v,{att:.001,dur:.015,vol:.1,dest:b,type:"highpass",freq:5e3*T,q:.7}),v+.1},kill(v,b,T){let z=[880,1109,1397,1760];for(let Q=0;Q<z.length;Q++)q(v+Q*.045,{type:Q%2?"sine":"triangle",f0:z[Q]*T,f1:z[Q]*1.05*T,dur:.1,vol:.15-Q*.02,att:.002,dest:b});return he(v,{att:.02,dur:.2,vol:.07,dest:b,type:"highpass",freq:5e3*T,freqTo:9e3*T,q:.7}),v+.3},explosion(v,b,T){return he(v,{att:.004,dur:.65,vol:.62,dest:b,type:"lowpass",freq:2200*T,freqTo:110*T,q:1}),he(v,{att:.002,dur:.45,vol:.26,dest:b,type:"bandpass",freq:650*T,freqTo:180*T,q:.7}),q(v,{type:"sine",f0:115*T,f1:30*T,glide:.16,dur:.62,vol:.8,att:.004,dest:b}),q(v,{type:"sawtooth",f0:72*T,f1:36*T,glide:.3,dur:.5,vol:.25,att:.006,dest:b,filter:{type:"lowpass",freq:320,q:1.2}}),v+.85},player_hurt(v,b,T){return q(v,{type:"sine",f0:155*T,f1:54*T,glide:.1,dur:.22,vol:.55,att:.003,dest:b}),q(v,{type:"sawtooth",f0:115*T,f1:70*T,glide:.15,dur:.16,vol:.2,att:.002,dest:b,drive:!0,filter:{type:"lowpass",freq:650,q:1.2}}),he(v,{att:.002,dur:.12,vol:.2,dest:b,type:"lowpass",freq:500,q:.8}),q(v,{type:"square",f0:260*T,f1:170*T,glide:.06,dur:.05,vol:.08,att:.001,dest:b,drive:!0,filter:{type:"lowpass",freq:900,q:2}}),v+.4},shield_break(v,b,T){let z=[2637,3136,2093,2794,1568,3520];for(let Q=0;Q<z.length;Q++)q(v+Q*.018,{type:Q%2?"triangle":"sine",f0:z[Q]*T,f1:z[Q]*.55*T,glide:.3,dur:Math.max(.12,.34-Q*.02),vol:.085,att:.002,dest:b});return he(v,{att:.002,dur:.28,vol:.2,dest:b,type:"highpass",freq:4200*T,freqTo:2500*T,q:.7}),q(v,{type:"sine",f0:130*T,f1:48*T,glide:.15,dur:.24,vol:.3,att:.003,dest:b}),v+.6},shield_recharge(v,b,T){return q(v,{type:"sine",f0:392*T,f1:784*T,glide:.5,dur:.2,vol:.1,att:.12,hold:.35,dest:b}),q(v+.15,{type:"sine",f0:587*T,f1:1175*T,glide:.45,dur:.2,vol:.08,att:.1,hold:.3,dest:b}),q(v+.28,{type:"triangle",f0:880*T,f1:1760*T,glide:.35,dur:.18,vol:.06,att:.08,hold:.2,dest:b}),he(v,{att:.34,dur:.14,vol:.05,dest:b,type:"bandpass",freq:2500*T,freqTo:6500*T,q:2,attackExp:!0}),v+.95},dash(v,b,T){return he(v,{att:.05,dur:.12,vol:.26,dest:b,type:"bandpass",freq:350*T,freqTo:1900*T,q:1.4}),he(v+.06,{att:.02,dur:.24,vol:.24,dest:b,type:"bandpass",freq:1900*T,freqTo:320*T,q:1.6}),he(v,{att:.03,dur:.2,vol:.08,dest:b,type:"highpass",freq:3500*T,q:.7}),q(v,{type:"sine",f0:280*T,f1:420*T,glide:.1,dur:.1,vol:.06,att:.03,dest:b}),v+.4},jump(v,b,T){return he(v,{att:.025,dur:.12,vol:.14,dest:b,type:"bandpass",freq:480*T,freqTo:1500*T,q:1.2}),q(v,{type:"sine",f0:250*T,f1:430*T,glide:.12,dur:.1,vol:.1,att:.015,dest:b}),v+.22},land(v,b,T){return q(v,{type:"sine",f0:140*T,f1:44*T,glide:.09,dur:.17,vol:.42,att:.003,dest:b}),he(v,{att:.002,dur:.11,vol:.2,dest:b,type:"lowpass",freq:320,q:.9}),q(v,{type:"triangle",f0:90*T,dur:.08,vol:.12,att:.002,dest:b}),v+.26},dry_fire(v,b,T){return he(v,{att:.001,dur:.025,vol:.16,dest:b,type:"highpass",freq:2200*T,q:1}),q(v,{type:"triangle",f0:340*T,f1:220*T,glide:.02,dur:.035,vol:.12,att:.001,dest:b}),v+.07},swap(v,b,T){return he(v,{att:.02,dur:.11,vol:.15,dest:b,type:"bandpass",freq:2600*T,freqTo:1100*T,q:1}),q(v+.03,{type:"triangle",f0:1500*T,f1:1100*T,glide:.03,dur:.05,vol:.06,att:.002,dest:b}),he(v+.05,{att:.001,dur:.02,vol:.09,dest:b,type:"highpass",freq:4200*T,q:.9}),v+.2},reload_start(v,b,T){return he(v,{att:.001,dur:.05,vol:.22,dest:b,type:"bandpass",freq:1900*T,q:3}),q(v,{type:"square",f0:190*T,f1:130*T,glide:.03,dur:.04,vol:.12,att:.001,dest:b,filter:{type:"lowpass",freq:800,q:1}}),he(v+.1,{att:.07,dur:.14,vol:.08,dest:b,type:"bandpass",freq:1100*T,freqTo:2400*T,q:4}),q(v+.1,{type:"sawtooth",f0:230*T,f1:420*T,glide:.3,dur:.12,vol:.06,att:.06,hold:.16,dest:b,filter:{type:"lowpass",freq:1500,q:2},trem:{rate:34,depth:.03}}),he(v+.3,{att:.001,dur:.03,vol:.14,dest:b,type:"bandpass",freq:1500*T,q:3}),v+.6},reload_done(v,b,T){return q(v,{type:"sine",f0:150*T,f1:66*T,glide:.05,dur:.09,vol:.3,att:.002,dest:b}),he(v,{att:.001,dur:.04,vol:.12,dest:b,type:"bandpass",freq:800*T,q:2}),q(v+.05,{type:"triangle",f0:880*T,dur:.22,vol:.1,att:.003,dest:b}),q(v+.11,{type:"triangle",f0:1320*T,dur:.22,vol:.1,att:.003,dest:b}),v+.45},enemy_shoot_bulwark(v,b,T){return q(v,{type:"sine",f0:270*T,f1:68*T,glide:.2,dur:.32,vol:.5,att:.004,dest:b}),q(v,{type:"sawtooth",f0:180*T,f1:58*T,glide:.22,dur:.26,vol:.15,att:.003,dest:b,filter:{type:"lowpass",freq:700,to:300,q:2}}),he(v,{att:.003,dur:.16,vol:.2,dest:b,type:"lowpass",freq:900*T,freqTo:300,q:1}),v+.42},enemy_shoot_boss(v,b,T){return q(v,{type:"sawtooth",f0:330*T,f1:88*T,glide:.26,dur:.3,vol:.24,att:.004,dest:b,drive:!0,filter:{type:"lowpass",freq:1100,to:400,q:4}}),q(v,{type:"square",f0:333*T,f1:90*T,glide:.26,dur:.28,vol:.1,att:.004,dest:b,filter:{type:"lowpass",freq:900,to:300,q:3}}),q(v,{type:"sine",f0:72*T,f1:40*T,glide:.2,dur:.34,vol:.45,att:.004,dest:b}),he(v,{att:.01,dur:.2,vol:.12,dest:b,type:"bandpass",freq:1600*T,freqTo:320*T,q:1.5}),v+.45},enemy_spawn(v,b,T){return q(v,{type:"sine",f0:185*T,f1:540*T,glide:.55,dur:.2,vol:.12,att:.14,hold:.3,dest:b}),q(v,{type:"triangle",f0:192*T,f1:562*T,glide:.55,dur:.2,vol:.1,att:.16,hold:.28,dest:b}),q(v+.1,{type:"sawtooth",f0:370*T,f1:1080*T,glide:.5,dur:.2,vol:.05,att:.2,hold:.2,dest:b,filter:{type:"lowpass",freq:1500,q:2}}),he(v,{att:.3,dur:.2,vol:.12,dest:b,type:"bandpass",freq:420*T,freqTo:2600*T,q:1.8,attackExp:!0}),v+.8},boss_roar(v,b,T){return Lt(v,b,T)},boss_laser_warn(v,b,T){q(v,{type:"triangle",f0:520*T,f1:1320*T,glide:.75,dur:.18,vol:.17,att:.06,hold:.42,dest:b,trem:{rate:18,depth:.025}}),q(v,{type:"square",f0:1040*T,f1:2640*T,glide:.75,dur:.18,vol:.05,att:.08,hold:.38,dest:b,filter:{type:"lowpass",freq:3e3,q:1}});for(let z=0;z<4;z++)q(v+z*.18,{type:"sine",f0:880*Math.pow(1.12,z)*T,dur:.07,vol:.1,att:.005,dest:b});return v+1},boss_laser(v,b,T){return Zt(v,b,T)},chrono_on(v,b,T){q(v,{type:"sine",f0:190*T,f1:42*T,glide:.7,dur:.5,vol:.34,att:.06,hold:.15,dest:b}),q(v,{type:"triangle",f0:380*T,f1:84*T,glide:.7,dur:.45,vol:.12,att:.1,hold:.1,dest:b}),he(v,{att:.25,hold:.15,dur:.4,vol:.16,dest:b,type:"bandpass",freq:180*T,freqTo:3200*T,q:2,attackExp:!0});let z=[[.3,1175],[.42,1480],[.54,1760],[.66,2349],[.8,2960]];for(let Q=0;Q<z.length;Q++)q(v+z[Q][0],{type:"sine",f0:z[Q][1]*T,dur:.5,vol:.045,att:.05,dest:b});return v+1.35},chrono_off(v,b,T){return he(v,{att:.22,dur:.02,vol:.2,dest:b,type:"bandpass",freq:2500*T,freqTo:5200*T,q:2,attackExp:!0}),q(v+.22,{type:"sine",f0:140*T,f1:46*T,glide:.08,dur:.22,vol:.45,att:.003,dest:b}),q(v+.22,{type:"square",f0:1300*T,f1:200*T,glide:.05,dur:.06,vol:.14,att:.001,dest:b,filter:{type:"lowpass",freq:3e3,q:2}}),he(v+.22,{att:.001,dur:.035,vol:.16,dest:b,type:"highpass",freq:3200*T,q:.8}),v+.55},pickup(v,b,T){let z=[[0,1175],[.055,1480],[.11,1760]];for(let Q=0;Q<z.length;Q++)q(v+z[Q][0],{type:"triangle",f0:z[Q][1]*T,dur:.3,vol:.12,att:.003,dest:b}),q(v+z[Q][0],{type:"sine",f0:z[Q][1]*2*T,dur:.2,vol:.04,att:.003,dest:b});return he(v,{att:.02,dur:.25,vol:.05,dest:b,type:"highpass",freq:6e3*T,q:.7}),v+.5},ui_hover(v,b,T){return q(v,{type:"sine",f0:1250*T,f1:1500*T,glide:.03,dur:.035,vol:.055,att:.002,dest:b}),he(v,{att:.001,dur:.015,vol:.025,dest:b,type:"highpass",freq:5200*T,q:.8}),v+.07},ui_click(v,b,T){return q(v,{type:"triangle",f0:950*T,f1:680*T,glide:.03,dur:.055,vol:.15,att:.001,dest:b}),q(v,{type:"square",f0:1900*T,dur:.02,vol:.035,att:.001,dest:b,filter:{type:"lowpass",freq:4e3,q:1}}),he(v,{att:.001,dur:.02,vol:.06,dest:b,type:"highpass",freq:3200*T,q:.8}),v+.09},wave_clear(v,b,T){return Ge("waveClear",v,b,T,!1)},upgrade_pick(v,b,T){let z=[74,78,81,86];for(let Q=0;Q<z.length;Q++)q(v+Q*.06,{type:"triangle",f0:An(z[Q])*T,dur:.3,vol:.11,att:.003,dest:b}),q(v+Q*.06,{type:"sine",f0:An(z[Q]+12)*T,dur:.22,vol:.035,att:.003,dest:b});return he(v+.1,{att:.15,dur:.22,vol:.05,dest:b,type:"highpass",freq:6e3*T,q:.7}),v+.65},defeat(v,b,T){return Ge("defeat",v,b,T,!1)},victory(v,b,T){return Ge("victory",v,b,T,!1)},combo_up(v,b,T){return q(v,{type:"triangle",f0:1400*T,dur:.045,vol:.075,att:.002,dest:b}),q(v+.05,{type:"triangle",f0:1865*T,dur:.055,vol:.075,att:.002,dest:b}),v+.14},headshot(v,b,T){return q(v,{type:"triangle",f0:2100*T,f1:1800*T,glide:.05,dur:.09,vol:.2,att:.001,dest:b}),q(v,{type:"sine",f0:3136*T,dur:.16,vol:.1,att:.002,dest:b}),q(v,{type:"sine",f0:180*T,f1:70*T,glide:.05,dur:.1,vol:.3,att:.002,dest:b}),he(v,{att:.001,dur:.03,vol:.14,dest:b,type:"highpass",freq:4500*T,q:.8}),he(v,{att:.001,dur:.06,vol:.1,dest:b,type:"bandpass",freq:2300*T,freqTo:1500*T,q:2}),v+.22},shield_hit(v,b,T){return q(v,{type:"triangle",f0:1900*T,f1:1500*T,glide:.08,dur:.14,vol:.14,att:.001,dest:b}),q(v,{type:"square",f0:760*T,dur:.06,vol:.06,att:.001,dest:b,filter:{type:"bandpass",freq:1400*T,q:4}}),he(v,{att:.001,dur:.08,vol:.14,dest:b,type:"bandpass",freq:3e3*T,freqTo:1200*T,q:2.5}),q(v,{type:"sine",f0:120*T,f1:70*T,glide:.05,dur:.08,vol:.16,att:.002,dest:b}),v+.2},enemy_shoot(v,b,T){return q(v,{type:"sawtooth",f0:420*T,f1:110*T,glide:.16,dur:.2,vol:.16,att:.003,dest:b,filter:{type:"lowpass",freq:1400,to:500,q:3}}),q(v,{type:"square",f0:210*T,f1:80*T,glide:.14,dur:.16,vol:.1,att:.003,dest:b,filter:{type:"lowpass",freq:900,q:2}}),q(v,{type:"sine",f0:110*T,f1:48*T,glide:.12,dur:.2,vol:.3,att:.003,dest:b}),he(v,{att:.003,dur:.12,vol:.12,dest:b,type:"bandpass",freq:1200*T,freqTo:380*T,q:1.6}),v+.3},boss_phase(v,b,T){q(v,{type:"sawtooth",f0:260*T,f1:1300*T,glide:.5,dur:.15,vol:.1,att:.15,hold:.1,dest:b,filter:{type:"lowpass",freq:2600,q:2},trem:{rate:22,depth:.03}});let z=v+.5;q(z,{type:"sine",f0:120*T,f1:28*T,glide:.25,dur:.95,vol:.7,att:.004,dest:b}),he(z,{att:.003,dur:.9,vol:.3,dest:b,type:"lowpass",freq:2400*T,freqTo:140,q:1.2});let Q=[38,45,51];for(let xe=0;xe<Q.length;xe++)q(z,{type:"sawtooth",f0:An(Q[xe])*T,detune:xe%2?9:-9,dur:.9,vol:.13,att:.02,hold:.5,dest:b,filter:{type:"lowpass",freq:700,to:260,q:1.8},drive:!0});return he(z,{att:.003,dur:.5,vol:.16,dest:b,type:"bandpass",freq:900*T,freqTo:2400*T,q:4}),q(z,{type:"square",f0:320*T,f1:280*T,glide:.8,dur:.9,vol:.08,att:.02,dest:b,filter:{type:"bandpass",freq:1e3*T,q:8}}),v+1.9},boss_death(v,b,T){he(v,{att:.004,dur:1.6,vol:.6,dest:b,type:"lowpass",freq:3e3*T,freqTo:90,q:1.1}),he(v+.05,{att:.003,dur:.9,vol:.3,dest:b,type:"bandpass",freq:900*T,freqTo:150,q:.8}),q(v,{type:"sine",f0:130*T,f1:26*T,glide:.3,dur:1.5,vol:.8,att:.005,dest:b}),q(v,{type:"sawtooth",f0:180*T,f1:34*T,glide:1,dur:1.2,vol:.2,att:.01,dest:b,drive:!0,filter:{type:"lowpass",freq:800,to:200,q:2}});let z=[[.7,1175],[.85,1480],[1,1760],[1.15,2349],[1.3,2960],[1.45,3520]];for(let Q=0;Q<z.length;Q++)q(v+z[Q][0],{type:"sine",f0:z[Q][1]*T,dur:.7,vol:.055,att:.04,dest:b});return he(v+.6,{att:.5,dur:1,vol:.08,dest:b,type:"highpass",freq:6e3,q:.7}),v+2.3},nova(v,b,T){he(v,{att:.3,dur:.08,vol:.22,dest:b,type:"bandpass",freq:400*T,freqTo:4200*T,q:1.6,attackExp:!0});let z=v+.3;he(z,{att:.004,dur:1.2,vol:.55,dest:b,type:"lowpass",freq:3600*T,freqTo:120,q:1}),he(z,{att:.003,dur:.7,vol:.25,dest:b,type:"bandpass",freq:2200*T,freqTo:300,q:1}),q(z,{type:"sine",f0:150*T,f1:28*T,glide:.35,dur:1.2,vol:.85,att:.005,dest:b}),q(z,{type:"triangle",f0:300*T,f1:70*T,glide:.4,dur:.8,vol:.25,att:.004,dest:b,filter:{type:"lowpass",freq:1200,to:300,q:1.5}});let Q=[[.45,1175],[.55,1480],[.65,1760],[.78,2349],[.9,2960],[1.05,3520]];for(let xe=0;xe<Q.length;xe++)q(v+Q[xe][0],{type:"sine",f0:Q[xe][1]*T,dur:.6,vol:.05,att:.03,dest:b});return v+2},wave_start(v,b,T){return Ge("waveStart",v,b,T,!1)}};Xt.reload=function(v,b,T){return Xt.reload_start(v,b,T)},Xt.weapon_switch=function(v,b,T){return Xt.swap(v,b,T)},Xt.hurt=function(v,b,T){return Xt.player_hurt(v,b,T)};function dt(){n&&e&&fe(e.gain,O?0:A,.02)}function mt(v){n&&c&&fe(c.gain,H_*B*(K?V_:1),v??.03)}function U(v){!n||!h||(fe(h.gain,Q_[ie],v),fe(u.gain,j_[ie],v),fe(d.gain,eM[ie],v),fe(p.gain,tM[ie],v))}function R(v){if(!(!n||!l))try{let b=n.currentTime,T=v??.08;l.frequency.cancelScheduledValues(b),l.frequency.setTargetAtTime(K?dp:18e3,b,T),l.Q.setTargetAtTime(K?1.8:.6,b,.12),f&&(f.delayTime.cancelScheduledValues(b),f.delayTime.setTargetAtTime(up*(K?W_:1),b,Math.max(.12,T)))}catch{}}function ne(){if(n)try{fe(e.gain,O?0:A,.02),fe(t.gain,H?1e-4:1,.02),mt(.03),U(.02),R(.05);try{w.gain.setTargetAtTime(md,n.currentTime,.05)}catch{}try{o.gain.setTargetAtTime(1,n.currentTime,.05)}catch{}}catch{}}function Ae(v){try{let b=Math.round(Number(v));isFinite(b)||(b=0),ie=da(b,0,4),U(.3)}catch{}}function ge(v){K=!!v;try{if(!n)return;R(K?.07:.22),mt(.05)}catch{}}let He=2;function Be(v){try{v?(ie!==3&&(He=ie),Ae(3)):ie===3&&Ae(He)}catch{}}function pe(v){O=!!v,dt()}function me(v){let b=Number(v);A=da(isFinite(b)?b:0,0,1),dt()}function Xe(v){let b=Number(v);B=da(isFinite(b)?b:0,0,1),mt(.03)}function F(v){N=!0;try{if(v==="menu"?Ae(0):v==="combat"&&ie<2&&Ae(2),!n||(j&&(clearTimeout(j),j=null,ln()),W||n.state==="closed"))return;W=!0,te=0,le=n.currentTime+.08,Y&&clearInterval(Y),Y=setInterval(Z,z_),Z()}catch{}}function ue(){N=!1;try{if(Y&&(clearInterval(Y),Y=null),W=!1,!n||!o)return;let v=n.currentTime;try{let b=o.gain;b.cancelScheduledValues(v),b.setValueAtTime(Math.max(1e-4,b.value),v),b.linearRampToValueAtTime(1e-4,v+.05)}catch{}try{let b=w.gain;b.cancelScheduledValues(v),b.setValueAtTime(Math.max(1e-4,b.value),v),b.linearRampToValueAtTime(1e-4,v+.05)}catch{}j&&clearTimeout(j),j=setTimeout(function(){j=null,ln()},110)}catch{}}function de(){try{if(H||(H=!0,!n||!t))return;let v=n.currentTime;try{let b=t.gain;b.cancelScheduledValues(v),b.setValueAtTime(Math.max(1e-4,b.value),v),b.linearRampToValueAtTime(1e-4,v+.07)}catch{}J&&clearTimeout(J),J=setTimeout(function(){J=null;try{if(H&&n&&n.state==="running"&&n.suspend){let b=n.suspend();b&&b.catch&&b.catch(function(){})}}catch{}},130)}catch{}}function Oe(){try{if(!H||(H=!1,J&&(clearTimeout(J),J=null),!n))return;try{let v=n.resume();v&&v.catch&&v.catch(function(){})}catch{}if(t){let v=n.currentTime;try{let b=t.gain;b.cancelScheduledValues(v),b.setValueAtTime(Math.max(1e-4,b.value),v),b.linearRampToValueAtTime(1,v+.06)}catch{}}}catch{}}function Pe(){try{if(n&&n.state==="closed"&&(n=null),n){let Q=n,xe=function(){try{return ze(),Q.state==="running"}catch{return!1}};if(Q.state==="suspended"&&!H){let _e=null;try{_e=Q.resume()}catch{_e=null}return Promise.resolve(_e).then(xe,xe)}try{Q.state==="running"&&ze()}catch{}return Promise.resolve(Q.state==="running")}let v=typeof globalThis<"u"&&(globalThis.AudioContext||globalThis.webkitAudioContext)||null;if(!v)return Promise.resolve(!1);let b=null;try{b=new v({latencyHint:"interactive"})}catch{try{b=new v}catch{return Promise.resolve(!1)}}n=b;try{Ot(),ne()}catch{try{b.close&&b.close()}catch{}return n=null,Promise.resolve(!1)}let T=null;try{T=b.resume()}catch{T=null}let z=function(){try{return ze(),n===b&&b.state==="running"}catch{return!1}};return Promise.resolve(T).then(z,z)}catch{return Promise.resolve(!1)}}function ze(){N&&!W&&F()}function ct(v,b){try{if(!n||!r||!n.state||n.state==="closed"||H)return;let T=Xt[v];if(typeof T!="function")return;let z=b||{},Q=n.currentTime+.008,xe=n.createGain(),_e=Number(z.volume);xe.gain.value=da(isFinite(_e)?_e:1,0,3);let at=null,Ke=Number(z.pan),G=isFinite(Ke)?da(Ke,-1,1):0;G!==0&&n.createStereoPanner?(at=n.createStereoPanner(),at.pan.value=G,xe.connect(at),at.connect(r)):xe.connect(r);let L=Number(z.pitch),Ee=da(isFinite(L)?L:1,.3,3),Te=T(Q,xe,Ee),Re=typeof Te=="number"&&Te>Q?Te:Q+.5;setTimeout(function(){try{xe.disconnect()}catch{}try{at&&at.disconnect()}catch{}},Math.max(150,(Re-n.currentTime+.4)*1e3))}catch{}}function Et(v){try{if(!n||!a||H||!n.state||n.state==="closed")return;let T={waveStart:"waveStart",waveClear:"waveClear",boss:"boss",victory:"victory",defeat:"defeat",upgrade:"upgrade",wave_start:"waveStart",wave_clear:"waveClear",boss_phase:"boss",upgrade_pick:"upgrade"}[v];if(!T)return;let z=n.currentTime+.02,Q=n.createGain();Q.gain.value=.9,Q.connect(a);let xe=n.createGain();xe.gain.value=.4,Q.connect(xe),xe.connect(x);let _e=Ge(T,z,Q,1,!0);setTimeout(function(){try{Q.disconnect()}catch{}try{xe.disconnect()}catch{}},Math.max(200,(_e-n.currentTime+.6)*1e3))}catch{}}return{unlock:Pe,startMusic:F,stopMusic:ue,pause:de,resume:Oe,setIntensity:Ae,setSlowmo:ge,bossMode:Be,setMuted:pe,setMasterVolume:me,setMusicVolume:Xe,sfx:ct,sting:Et}}var si=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),Dn=Math.PI*2,ys=Ki.clamp,Ti=Ki.lerp,Th=document.createElement("canvas");Th.width=Th.height=128;{let n=Th.getContext("2d"),e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.55)"),e.addColorStop(.6,"rgba(255,255,255,0.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}var xp=new Mi(Th);xp.colorSpace=Tn;function rn(n,e,t,i=1){return new gn({color:new Se(n,e,t),transparent:i<1,opacity:i,blending:$t,depthWrite:!1,fog:!1,toneMapped:!1})}function Jo(n,e,t,i=1,s=.8){let r=new di({map:xp,color:new Se(n,e,t),transparent:!0,opacity:s,blending:$t,depthWrite:!1,fog:!1,toneMapped:!1}),a=new _i(r);return a.scale.setScalar(i),a}function qs(n,e,t,i=.75,s=.35,r=!0){return new xn({color:n,emissive:e,emissiveIntensity:t,metalness:i,roughness:s,flatShading:r})}function ae(n,e,t=0,i=0,s=0,r=1,a=1,o=1,l=0,c=0,h=0){let u=new Qe(n,e);return u.position.set(t,i,s),u.scale.set(r,a,o),u.rotation.set(l,c,h),u}function Xs(n,e){let t=Math.sin(n*13.7+e*7.1)*Math.sin(n*5.3+e*2.3),i=Math.pow(Math.max(0,Math.sin(n*2.3+e*3.7)),30);return t*.55+Math.sign(Math.sin(n*29.3+e*11.7))*i*.9}function mp(n,e,t,i,s){let a=[],o=[];for(let c=0;c<3;c++){let h=c/2,u=n+(e-n)*h*h,d=-t*h;for(let p=0;p<=i;p++){let x=p/i*Dn,S=p===i?0:p,m=h===1?(.42+.52*Math.abs(Math.sin(S*2.7+.6)))*s*t*(S%2?1:.5):0,f=u*(h===1?.9+.12*Math.sin(S*1.9+.4):1);a.push(Math.cos(x)*f,d-m,Math.sin(x)*f)}}for(let c=0;c<2;c++)for(let h=0;h<i;h++){let u=c*(i+1)+h,d=u+1,p=u+i+1,x=p+1;o.push(u,p,d,d,p,x)}let l=new nn;return l.setAttribute("position",new Ft(a,3)),l.setIndex(o),l.computeVertexNormals(),l}function gd(n,e,t=5,i=14){let s=new us(n.map(r=>new D(r[0],r[1],r[2])));return new Us(s,i,e,t,!1)}var se={ico:new Ns(.5,0),icoHi:new Ns(.5,1),octa:new Di(.5,0),sphere:new Ni(.5,10,8),spike:new Li(.5,1,4),limb:new Li(.5,1,5),bone:new un(.3,.5,1,5),cyl:new un(.5,.5,1,6),box:new Cn(1,1,1),torus:new dn(1,.04,6,48),ring:new dn(1,.018,4,48),planeDisc:new bi(1,6),disc:new bi(1,20),shieldRing:new ds(.94,1,6),arc:new dn(.5,.055,4,12,Math.PI*1.08),blade:new dn(.5,.032,4,14,Math.PI*1.3),tatter:mp(.32,1,1,16,.42),tatterWide:mp(.22,1,1,18,.55),tentacle:gd([[0,0,0],[.22,-.3,.06],[-.16,-.62,.12],[.14,-.92,.02],[.02,-1.18,-.08]],.09,5,14),tentacleCurl:gd([[0,0,0],[.2,-.18,.22],[.42,-.36,.38],[.36,-.62,.58],[.12,-.78,.7]],.11,5,16),tentacleUp:gd([[0,0,0],[.12,.28,-.05],[-.08,.58,.04],[.1,.86,.02],[.02,1.06,-.04]],.09,5,14)},vp=["\u7834\u6653\u5C16\u5854","\u8840\u6708\u5893\u56ED","\u6DF1\u6E0A\u8089\u5DE2"],Ys=[{wraith:{skin:723488,skinEm:3812e3,skinEi:.55,bone:12174054,boneEm:4868762,boneEi:.35,cloth:920868,clothEm:2761318,clothEi:.45,iron:1711152,ironEm:3816074,ironEi:.35,core:[.72,.55,2.4],eye:[2,2.2,3.2],eye2:[1.2,.8,2.6],fx:[.8,.5,2.2]},stalker:{skin:723482,skinEm:5909146,skinEi:.5,bone:11186400,boneEm:3816074,boneEi:.3,cloth:1183786,clothEm:3811978,clothEi:.4,iron:1579564,ironEm:3816074,ironEi:.35,core:[2.4,.5,1.7],eye:[2,2.3,3.2],eye2:[2.8,.7,2.3],fx:[2,.45,1.5]},bulwark:{skin:921372,skinEm:4864666,skinEi:.5,bone:11120854,boneEm:3816074,boneEi:.3,cloth:1249838,clothEm:2763386,clothEi:.4,iron:1711152,ironEm:3816074,ironEi:.35,core:[1.9,1.6,3],eye:[2.4,2.3,3.4],eye2:[1.4,1,2.8],fx:[1.8,1.5,2.9],shieldFace:[1.6,1.3,2.6],shieldEdge:[2.4,2.1,3.4]},boss:{skin:656918,skinEm:4852810,skinEi:.5,bone:11581144,boneEm:4868762,boneEi:.3,cloth:1051686,clothEm:3807850,clothEi:.45,iron:1315370,ironEm:3811978,ironEi:.35,core:[2.8,.35,1.7],eye:[2.6,2.2,3.4],eye2:[1.2,.8,2.6],fx:[2.6,.35,1.8]}},{wraith:{skin:1705996,skinEm:7999512,skinEi:.55,bone:13812900,boneEm:5913130,boneEi:.3,cloth:2755088,clothEm:5903384,clothEi:.45,iron:1708560,ironEm:4857872,ironEi:.35,core:[2.6,.35,.3],eye:[3.2,2.2,1.2],eye2:[2.6,.9,.4],fx:[2.4,.35,.3]},stalker:{skin:1313290,skinEm:9051154,skinEi:.5,bone:13352348,boneEm:4860440,boneEi:.3,cloth:2363408,clothEm:6953490,clothEi:.4,iron:1576974,ironEm:4857360,ironEi:.35,core:[2.7,.8,.25],eye:[3.2,1.8,.7],eye2:[2.8,.5,.3],fx:[2.4,.6,.2]},bulwark:{skin:1445900,skinEm:8006164,skinEi:.5,bone:14076068,boneEm:5913114,boneEi:.3,cloth:2755084,clothEm:5903376,clothEi:.45,iron:1708560,ironEm:5907474,ironEi:.35,core:[2.7,.6,.25],eye:[3.2,1.9,.6],eye2:[2.8,.8,.3],fx:[2.6,.6,.25],shieldFace:[2.2,.6,.25],shieldEdge:[3,1,.4]},boss:{skin:1837068,skinEm:5901328,skinEi:.45,bone:14207140,boneEm:5913114,boneEi:.3,cloth:3803662,clothEm:6951444,clothEi:.5,iron:1708560,ironEm:5907474,ironEi:.35,core:[2.9,.3,.25],eye:[3.2,1.9,.9],eye2:[2.8,.7,.3],fx:[2.8,.3,.25]}},{wraith:{skin:2754578,skinEm:9050160,skinEi:.55,bone:14731432,boneEm:6957594,boneEi:.35,cloth:3543064,clothEm:8002090,clothEi:.45,iron:1839120,ironEm:4856340,ironEi:.35,core:[1.4,2.6,.7],eye:[2.8,3,1],eye2:[2.2,.8,1.4],fx:[1.2,2.2,.6]},stalker:{skin:2755088,skinEm:10103338,skinEi:.55,bone:14467232,boneEm:6957594,boneEi:.35,cloth:3805204,clothEm:9050656,clothEi:.45,iron:1839120,ironEm:4856340,ironEi:.35,core:[3,.5,.7],eye:[2.6,2.8,.8],eye2:[3,1.2,.5],fx:[2.8,.35,.55]},bulwark:{skin:2756624,skinEm:8006170,skinEi:.5,bone:14205088,boneEm:6957594,boneEi:.35,cloth:3806228,clothEm:8002074,clothEi:.45,iron:1839120,ironEm:5904914,ironEi:.35,core:[2.8,1.2,.5],eye:[3,2.6,.8],eye2:[2.8,.6,.5],fx:[2.8,.9,.5],shieldFace:[2.6,1,.5],shieldEdge:[3,1.8,.7]},boss:{skin:2755598,skinEm:5903376,skinEi:.5,bone:14467232,boneEm:6957594,boneEi:.35,cloth:3805200,clothEm:6953492,clothEi:.45,iron:1839120,ironEm:5904914,ironEi:.35,core:[2.8,1,.35],eye:[2.8,2.6,.8],eye2:[2.8,.6,.6],fx:[2.8,.9,.3]}}],nM=new xn({color:197128,emissive:656656,emissiveIntensity:.2,metalness:.1,roughness:.95}),xd={};function fa(n,e){let t=n+":"+e;if(xd[t])return xd[t];let i=Ys[n][e],s=qs(i.cloth,i.clothEm,i.clothEi,.08,.95,!1);s.side=vn;let r={skin:qs(i.skin,i.skinEm,i.skinEi,.35,.75),bone:qs(i.bone,i.boneEm,i.boneEi,.25,.55),cloth:s,iron:qs(i.iron,i.ironEm,i.ironEi,.85,.4),void:nM};return xd[t]=r,r}function iM(n){let e=Ys[n].wraith,t=fa(n,"wraith"),i=new et,s=new et;i.add(s),s.add(ae(se.ico,t.skin,0,1.36,0,.9,1.08,.68,.12,.25,.06)),s.add(ae(se.sphere,t.void,0,1.16,.14,.52,.8,.42));for(let _=0;_<2;_++)s.add(ae(se.arc,t.bone,0,1.56-_*.24,.02,1.08,.78+_*.04,1,Math.PI/2,0,0));for(let _=0;_<1;_++)s.add(ae(se.spike,t.bone,0,1.52-_*.3,-.34-_*.03,.12,.26,.12,-1-_*.1,0,0));let r=ae(se.tatter,t.cloth,0,1.72,-.02,.58,1.05,.58,0,.3,.04);s.add(r),s.add(ae(se.tatter,t.cloth,0,1.66,.02,.48,.86,.48,0,2.1,-.03));let a=ae(se.ico,t.cloth,0,1.88,-.12,.66,.7,.62,.1,0,0);s.add(a);let o=new et;o.position.set(0,1.82,.05),s.add(o),o.add(ae(se.icoHi,t.bone,0,.02,.1,.5,.54,.46,.08,.15,.04)),o.add(ae(se.sphere,t.void,-.11,.07,.3,.15,.17,.1)),o.add(ae(se.sphere,t.void,.11,.07,.3,.15,.17,.1));let l=rn(e.eye[0],e.eye[1],e.eye[2],1);o.add(ae(se.sphere,l,-.11,.07,.345,.045,.05,.03)),o.add(ae(se.sphere,l,.11,.07,.345,.045,.05,.03));let c=new et;c.position.set(-.06,-.06,.3),o.add(c);let h=new et;h.position.set(.06,-.06,.3),o.add(h),c.add(ae(se.bone,t.bone,-.03,-.2,0,.12,.46,.1,.12,0,.04)),h.add(ae(se.bone,t.bone,.03,-.2,0,.12,.46,.1,.12,0,-.04)),c.add(ae(se.spike,t.bone,.025,-.13,.02,.055,.13,.055,0,0,-Math.PI/2+.1)),c.add(ae(se.spike,t.bone,.02,-.28,.02,.05,.12,.05,0,0,-Math.PI/2+.16)),h.add(ae(se.spike,t.bone,-.025,-.13,.02,.055,.13,.055,0,0,Math.PI/2-.1)),h.add(ae(se.spike,t.bone,-.02,-.28,.02,.05,.12,.05,0,0,Math.PI/2-.16));let u=[],d=null;if(n===0)for(let _=0;_<2;_++){let C=ae(se.octa,rn(e.eye[0],e.eye[1],e.eye[2],1),0,2.06,.04,.12,.2,.12);s.add(C),u.push(C)}else n===1?(u.push(ae(se.torus,t.iron,0,2.08,0,.36,.36,.36,.18,0,.12)),s.add(u[0]),u.push(ae(se.spike,t.bone,.17,2.3,.02,.07,.36,.07,-.1,0,-.32)),s.add(u[1])):(u.push(ae(se.ico,t.skin,0,2.1,0,.38,.32,.38,.3,.5,0)),s.add(u[0]),d=rn(e.eye2[0],e.eye2[1],e.eye2[2],1),u.push(ae(se.sphere,d,-.13,2.07,.26,.1,.08,.06)),s.add(u[1]));let p=[];for(let _ of[-1,1]){let C=new et;C.position.set(_*.42,1.58,.06),s.add(C),C.add(ae(se.bone,t.skin,_*.09,-.28,.06,.15,.72,.15,.2,0,_*.32)),C.add(ae(se.bone,t.skin,_*.24,-.7,.24,.1,.72,.1,.42,0,_*.14));for(let P=0;P<3;P++){let g=(P-1)*.085;C.add(ae(se.spike,t.bone,_*(.33+g*.6),-1.14,.5+g,.07,.52,.07,Math.PI-.38,0,_*.06+g*.6))}p.push(C)}let x=[];for(let _=0;_<2;_++){let C=_/2*Dn+.5,P=ae(se.tentacle,t.cloth,Math.cos(C)*.22,.72,Math.sin(C)*.2,.34,.5,.34,Math.cos(C)*.2,C,Math.sin(C)*.2);s.add(P),x.push(P)}let S=rn(e.core[0],e.core[1],e.core[2],1),m=ae(se.octa,S,0,1.32,.26,.34,.46,.24,0,0,.5);s.add(m);let f=Jo(e.core[0],e.core[1],e.core[2],1.05,.72);f.position.set(0,1.32,.3),s.add(f);let E=rn(e.core[0]*.45,e.core[1]*.45,e.core[2]*.45,.75),w=ae(se.ring,E,0,.09,0,.8,.8,.8,Math.PI/2,0,0);return s.add(w),{group:i,root:s,stage:n,arms:p,tendrils:x,ring:w,coreMat:S,core:m,coreBase:e.core.slice(),sprite:f,eyeMat:l,eyeMat2:d,eyeBase:e.eye.slice(),eye2Base:e.eye2.slice(),ringMat:E,headG:o,mawL:c,mawR:h,shroud:r,hood:a,decor:u}}var vd={wraith:[.72,.45,2.2],wraithFx:[.8,.5,2.2],stalker:[2.4,.4,.75],stalkerFx:[2.2,.35,.6],bulwark:[2.4,1.2,.35],bulwarkFx:[2.4,1.15,.35],boss:[2.8,.35,1.7],bossFx:[2.6,.35,1.8]};function sM(n){let e=Ys[n].stalker,t=fa(n,"stalker"),i=new et,s=new et;i.add(s),s.add(ae(se.ico,t.skin,0,1.2,-.12,.94,.68,1.72,.06,0,0)),s.add(ae(se.arc,t.bone,0,1.22,-.16,1.5,.9,1.5,Math.PI/2,0,0));for(let _=0;_<2;_++)s.add(ae(se.spike,t.bone,0,1.56-_*.03,-.28-_*.42,.14,.42,.14,-.5-_*.1,0,0));let r=new et;r.position.set(0,1.58,.6),s.add(r),r.add(ae(se.ico,t.skin,0,.04,.1,.8,.58,.86,.18,0,0)),r.add(ae(se.ico,t.void,0,.1,.22,.62,.4,.46,.1,0,0));let a=rn(e.eye[0],e.eye[1],e.eye[2],1),o=rn(e.eye2[0],e.eye2[1],e.eye2[2],1);r.add(ae(se.sphere,a,-.16,.12,.4,.2,.17,.12)),r.add(ae(se.sphere,a,.16,.12,.4,.2,.17,.12)),r.add(ae(se.sphere,o,-.3,.04,.36,.13,.11,.09)),r.add(ae(se.sphere,o,.3,.04,.36,.13,.11,.09)),r.add(ae(se.sphere,a,-.1,.27,.33,.08,.07,.06)),r.add(ae(se.sphere,o,.13,.29,.3,.07,.06,.05));let l=new et;l.position.set(-.17,-.1,.32),r.add(l);let c=new et;c.position.set(.17,-.1,.32),r.add(c),l.add(ae(se.spike,t.bone,.03,-.03,.18,.13,.5,.13,Math.PI/2-.15,0,.1)),c.add(ae(se.spike,t.bone,-.03,-.03,.18,.13,.5,.13,Math.PI/2-.15,0,-.1));let h=[];for(let _ of[-1,1]){let C=new et;C.position.set(_*.38,1.38,.22),s.add(C),C.add(ae(se.bone,t.skin,_*.14,.26,.26,.17,.78,.17,.7,0,-_*.45)),C.add(ae(se.blade,t.bone,_*.52,.3,.72,1.45,1.75,1.1,.55,_*.55,_*.55));let P=rn(e.core[0]*.9,e.core[1]*.9,e.core[2]*.9,1);C.add(ae(se.blade,P,_*.52,.3,.8,1.34,1.66,1.05,.55,_*.55,_*.55)),h.push(C)}let u=[],d=[{z:.34,side:-1,ph:0,front:1},{z:.34,side:1,ph:Math.PI,front:1},{z:-.62,side:-1,ph:Math.PI,front:-1},{z:-.62,side:1,ph:0,front:-1}];for(let _ of d){let C=new et;C.position.set(_.side*.34,.98,_.z),s.add(C),C.add(ae(se.bone,t.skin,_.side*.26,.14,0,.15,.72,.15,0,0,-_.side*1.02)),C.add(ae(se.bone,t.bone,_.side*.76,-.325,0,.085,1.36,.085,0,0,-_.side*(Math.PI-.28))),u.push({pivot:C,side:_.side,ph:_.ph,front:_.front})}let p=new et;p.position.set(0,1.25,-.9),s.add(p),p.add(ae(se.bone,t.skin,0,.12,-.45,.16,1.2,.16,-1.05,0,0)),p.add(ae(se.spike,t.bone,0,.46,-.98,.12,.5,.12,-2.35,0,0));let x=[];if(n===0)for(let _=0;_<2;_++){let C=ae(se.octa,rn(e.eye[0],e.eye[1],e.eye[2],1),0,0,0,.12,.22,.12);s.add(C),x.push(C)}else if(n===1)for(let _=0;_<2;_++){let C=_===0?-1:1,P=ae(se.spike,t.bone,C*.24,1.66,-.42-_*.26,.13,.56,.13,-.42,0,C*.2);s.add(P),x.push(P)}else for(let _=0;_<2;_++){let C=_===0?-1:1,P=ae(se.ico,t.skin,C*.24,1.5,-.5-_*.28,.34,.32,.4,.2,C*.4,0);s.add(P),x.push(P)}let S=rn(e.core[0],e.core[1],e.core[2],1),m=ae(se.octa,S,0,1.3,.74,.26,.3,.18);s.add(m);let f=Jo(e.core[0],e.core[1],e.core[2],.9,.6);f.position.set(0,1.3,.8),s.add(f);let E=rn(e.core[0]*.4,e.core[1]*.4,e.core[2]*.4,.6),w=ae(se.ring,E,0,.09,0,.72,.72,.72,Math.PI/2,0,0);return s.add(w),{group:i,root:s,stage:n,arms:h,legs:u,tailG:p,ring:w,coreMat:S,core:m,coreBase:e.core.slice(),sprite:f,eyeMat:a,eyeMat2:o,eyeBase:e.eye.slice(),eye2Base:e.eye2.slice(),ringMat:E,headG:r,jawL:l,jawR:c,decor:x}}function rM(n){let e=Ys[n].bulwark,t=fa(n,"bulwark"),i=new et,s=new et;i.add(s);for(let _ of[-1,1])s.add(ae(se.box,t.iron,_*.5,.46,.02,.64,.96,.82,0,0,_*.05));let r=ae(se.ico,t.skin,0,1.72,0,1.78,1.5,1.36,.08,.22,.04);s.add(r);for(let _=0;_<2;_++)s.add(ae(se.arc,t.bone,0,1.5-_*.26,.2,1.72,1.1+_*.04,1.5,Math.PI/2,0,0));for(let _ of[-1,1])s.add(ae(se.box,t.iron,_*1.12,2.22,0,.88,.62,.96,.12,.1,_*.22));s.add(ae(se.spike,t.bone,1.3,2.82,0,.3,.95,.3,0,0,-.35));let a=new et;a.position.set(0,2.66,.14),s.add(a),a.add(ae(se.ico,t.bone,0,0,0,.44,.54,.44,.05,.2,.03));let o=rn(e.eye[0],e.eye[1],e.eye[2],1);a.add(ae(se.sphere,o,-.11,.03,.2,.09,.07,.06)),a.add(ae(se.sphere,o,.11,.03,.2,.09,.07,.06));for(let _=-1;_<=1;_++)a.add(ae(se.box,t.iron,_*.22,0,.29,.055,.82,.06,.04,0,0));a.add(ae(se.box,t.iron,0,.42,.2,.86,.1,.4,.2,0,0));let l=rn(e.core[0],e.core[1],e.core[2],1),c=ae(se.octa,l,0,1.78,-.88,.72,.86,.5,0,.5,.4);s.add(c);let h=Jo(e.core[0],e.core[1],e.core[2],1.35,.65);h.position.set(0,1.78,-.98),s.add(h);for(let _=0;_<2;_++)s.add(ae(se.arc,t.bone,0,1.78,-.84,.8,1.8-_*.35,1.6-_*.3,0,Math.PI/2,0));s.add(ae(se.spike,t.bone,0,2.5,-.45,.22,.6,.22,-.5,0,0));let u=new et;u.position.set(1.05,2.02,.12),s.add(u),u.add(ae(se.bone,t.skin,.18,-.34,.1,.36,1.15,.36,.16,0,.18)),u.add(ae(se.box,t.iron,.28,-.98,.24,.55,.45,.6,.1,0,0));let d=new et;d.position.set(.3,-1.2,.42),u.add(d),d.add(ae(se.cyl,t.iron,0,.1,.3,.09,1.2,.09,Math.PI/2-.2,0,0)),d.add(ae(se.box,t.bone,0,.06,1.08,.12,.88,.95,.1,0,0));let p=new et;p.position.set(-1.05,2,.12),s.add(p),p.add(ae(se.bone,t.skin,-.15,-.38,.16,.36,1.15,.36,.28,0,-.16)),p.add(ae(se.box,t.iron,-.22,-1,.35,.56,.5,.62,.1,0,0));let x=new et;x.position.set(-.12,1.58,1.12),s.add(x);let S=rn(e.shieldFace[0],e.shieldFace[1],e.shieldFace[2],.2);S.side=vn;let m=rn(e.shieldEdge[0],e.shieldEdge[1],e.shieldEdge[2],.9);m.side=vn,x.add(ae(se.box,t.iron,0,0,0,1.9,2.5,.16)),x.add(ae(se.box,t.bone,0,.72,.085,1.96,.14,.06)),x.add(ae(se.box,t.bone,0,-.72,.085,1.96,.14,.06)),x.add(ae(se.box,m,0,.05,.1,.1,1.5,.04)),x.add(ae(se.box,m,0,.42,.1,.9,.1,.04)),x.add(ae(se.octa,m,0,.05,.13,.35,.42,.1));let f=ae(se.planeDisc,S,0,0,.115,1.3,1.62,1);x.add(f);let E=ae(se.shieldRing,m,0,0,.125,1.32,1.64,1);x.add(E);let w=[];if(n===0)for(let _=0;_<2;_++){let C=ae(se.octa,rn(e.eye[0],e.eye[1],e.eye[2],1),0,0,0,.2,.34,.2);s.add(C),w.push(C)}else if(n===1){let _=ae(se.tatter,t.cloth,-.68,.95,.7,.4,1.15,.4,0,0,.06);s.add(_),w.push(_);let C=ae(se.cyl,t.bone,.92,.9,.6,.06,.9,.06,.1,0,.08);s.add(C),w.push(C)}else for(let _=0;_<2;_++){let C=_===0?-1:1,P=ae(se.ico,t.skin,C*.68,2.42,-.5,.42,.38,.44,.2,C*.5,.1);s.add(P),w.push(P)}return{group:i,root:s,stage:n,torso:r,headG:a,coreMat:l,core:c,coreBase:e.core.slice(),shieldGroup:x,shieldMat:S,shieldEdgeMat:m,shieldEdge:E,shieldFace:f,shieldFlash:0,sprite:h,eyeMat:o,eyeMat2:null,eyeBase:e.eye.slice(),eye2Base:e.eye2.slice(),ringMat:null,execArm:u,shieldArm:p,cleave:d,decor:w,whip:0,lastRaise:0}}var yp={wraith:{hp:44,speed:4.5,radius:.62,score:100,melee:9,meleeRange:1.9,meleeCd:.95,color:vd.wraithFx,name:"\u8680\u5F71"},stalker:{hp:64,speed:6.7,radius:.58,score:170,melee:12,meleeRange:1.9,meleeCd:.8,color:vd.stalkerFx,name:"\u88C2\u722A"},bulwark:{hp:230,speed:2.25,radius:1.08,score:350,melee:24,meleeRange:3,meleeCd:1.9,color:vd.bulwarkFx,name:"\u58C1\u5792"}};function _p(n,e,t={}){let i=yp[n],s=(t.stage|0)===1?1:(t.stage|0)===2?2:0,r=s,a=n==="wraith"?iM(r):n==="stalker"?sM(r):rM(r);a.group.position.copy(e);let o={type:n,...i,stage:s,stageName:vp[r],hpMax:i.hp*(t.hpScale??1),hp:i.hp*(t.hpScale??1),group:a.group,root:a.root,parts:a,pos:new D(e.x,0,e.z),vel:new D,yaw:t.yaw??Math.atan2(-e.x,-e.z),desiredYaw:0,state:"normal",stateT:0,attackCd:si(.2,.8),pounceCd:si(1.2,2.6),shootCd:si(1.2,2.6),slamCd:0,spawnT:.45,spawnDur:.45,age:si(0,10),phase:si(0,Dn),flash:0,flashDur:.09,dead:!1,dying:!1,removeT:0,remove:!1,shield:n==="bulwark",critMult:1.5,scoreValue:i.score,color:Ys[r][n].fx,isAdd:!!t.isAdd,avoidT:0,avoidSign:1,spheres:n==="wraith"?[{oy:1.3,r:.68},{oy:1.74,r:.27,crit:!0}]:n==="stalker"?[{oy:1.26,r:.6,oz:0},{oy:1.66,r:.3,crit:!0,oz:.35}]:[{oy:1.6,r:1.02},{oy:1.78,r:.44,oz:-.9,crit:!0}]};return o.group.rotation.y=o.yaw,o.group.scale.setScalar(.01),o.group.userData.enemy=o,o}var Sh=new D;function aM(n,e,t){let i=e.ox??0,s=e.oz??0,r=e.oy??0;if(i===0&&s===0)return t.set(n.group.position.x,n.group.position.y+r,n.group.position.z),t;let a=Math.cos(n.yaw),o=Math.sin(n.yaw);return t.set(n.group.position.x+i*a+s*o,n.group.position.y+r,n.group.position.z-i*o+s*a),t}function Mp(n,e,t,i){if(n.dead||n.spawnT>0)return null;let s=null;for(let r of n.spheres){aM(n,r,Sh);let a=e.x-Sh.x,o=e.y-Sh.y,l=e.z-Sh.z,c=a*t.x+o*t.y+l*t.z,h=a*a+o*o+l*l-r.r*r.r,u=c*c-h;if(u<0)continue;let d=Math.sqrt(u),p=-c-d;p<0&&(p=-c+d),!(p<0||p>i)&&(!s||p<s.t)&&(s={t:p,crit:!!r.crit,sphere:r,point:null})}return s&&(s.point=new D().copy(e).addScaledVector(t,s.t)),s}function bp(n,e,t){if(!n.shield||n.type!=="bulwark")return!1;let i=Math.sin(n.yaw),s=Math.cos(n.yaw),r=t.x-n.pos.x,a=t.z-n.pos.z,o=Math.hypot(r,a)||1,l=(r*i+a*s)/o,c=e.x-n.pos.x,h=e.z-n.pos.z,u=Math.hypot(c,h)||1,d=(c*i+h*s)/u;return l>.1&&d>-.15}function Sp(n,e=1){n.flash=Math.max(n.flash,n.flashDur*Math.min(1.4,.7+e*.15))}function _d(n,e,t=!1){if(n.dying||n.dead)return;if(n.dying=!0,n.dead=!0,n.type==="boss"){n.removeT=4.2,n.invuln=999,t||e.onBossDeath?.(n);return}n.removeT=.34;let i=new D(n.group.position.x,n.type==="wraith"?1.25:1.2,n.group.position.z);e.fx&&(e.fx.explosion(i,n.color,{scale:n.type==="bulwark"?1.35:n.type==="stalker"?.9:.72}),e.fx.burst(new D(i.x,.8,i.z),{count:16,color:n.color,speedMin:1,speedMax:6,life:.9,size:.075,gravity:-1.4,drag:1.2,radius:.5,up:1.2}),e.fx.ring(new D(i.x,.05,i.z),n.color,{floor:!0,from:.3,to:3.2,life:.45,intensity:1.1}))}var zT=new D,kT=new D,HT=new D;function Zo(n,e,t,i,s=8){let a=Math.atan2(e-n.pos.x,t-n.pos.z)-n.yaw;for(;a>Math.PI;)a-=Dn;for(;a<-Math.PI;)a+=Dn;n.yaw+=a*Math.min(1,i*s)}function oM(n,e,t){let i=yp[n.type],s=t.playerPos,r=s.x-n.pos.x,a=s.z-n.pos.z,o=Math.hypot(r,a)||.001,l=r/o,c=a/o,h=0;if(n.spawnT>0){n.spawnT-=e;let m=ys(1-n.spawnT/n.spawnDur,0,1),f=1-Math.pow(1-m,3);n.group.scale.setScalar(.05+f*.95),n.group.position.y=0,Zo(n,s.x,s.z,e,4),n.group.rotation.y=n.yaw,n.yaw,n.parts.root.position.y=(1-m)*-.8,gp(n,e,m);return}n.spawnT<0&&(n.spawnT=0,n.parts.root.position.y=0),n.attackCd-=e,n.age+=e,n.avoidT>0&&(n.avoidT-=e);let u=0,d=0,p=s.x,x=s.z;if(n.type==="wraith"){let m=l,f=c;if(n.avoidT>0){let _=Math.atan2(m,f)+n.avoidSign*1.05;m=Math.sin(_),f=Math.cos(_)}let E=n.speed+(t.wave??1)*.12,w=o>n.radius+1.1?E:0;u=m*w,d=f*w,h=w,o<n.radius+1.25&&n.attackCd<=0&&(n.attackCd=n.meleeCd+si(0,.24),n.stateT=.25,t.damagePlayer(i.melee,n.pos,"wraith"),t.sfx?.("enemy_melee",{type:"wraith"}))}else if(n.type==="stalker")if(p=s.x,x=s.z,n.state==="windup")n.stateT-=e,Zo(n,s.x,s.z,e,14),n.stateT<=0&&(n.state="pounce",n.stateT=.42,n.pounceHit=!1,n.vel.set(Math.sin(n.yaw)*19.5,0,Math.cos(n.yaw)*19.5),t.sfx?.("stalker_pounce"));else if(n.state==="pounce")n.stateT-=e,u=n.vel.x,d=n.vel.z,n.vel.multiplyScalar(Math.max(0,1-e*1.4)),!n.pounceHit&&o<1.85&&(n.pounceHit=!0,t.damagePlayer(17,n.pos,"stalker")),n.stateT<=0&&(n.state="recover",n.stateT=.5);else if(n.state==="recover")n.stateT-=e,Zo(n,s.x,s.z,e,6),n.stateT<=0&&(n.state="normal");else if(Zo(n,s.x,s.z,e,10),n.pounceCd-=e,n.pounceCd<=0&&o>4.6&&o<12.5)n.pounceCd=3+si(0,1.2),n.state="windup",n.stateT=.42,t.sfx?.("stalker_windup");else{let m=(n.phase>Math.PI?1:-1)*.8,f=l*.75-c*m,E=c*.75+l*m;if(o<3&&(f=l*.25,E=c*.25),n.avoidT>0&&o>3.5){let C=Math.atan2(f,E)+n.avoidSign*1.1;f=Math.sin(C),E=Math.cos(C)}let w=Math.hypot(f,E)||1,_=o>n.radius+1.05?n.speed:0;u=f/w*_,d=E/w*_,h=_,o<n.radius+1.3&&n.attackCd<=0&&(n.attackCd=n.meleeCd+si(0,.2),t.damagePlayer(i.melee,n.pos,"stalker"),t.sfx?.("enemy_melee",{type:"stalker"}))}else if(n.type==="bulwark")if(Zo(n,s.x,s.z,e,2.2),n.shootCd-=e,n.slamCd-=e,n.state==="slamWind")n.stateT-=e,n.stateT<=0&&(n.state="normal",o<3.5&&(t.damagePlayer(i.melee,n.pos,"bulwark"),t.sfx?.("enemy_slam")),t.fx?.ring(new D(n.pos.x,.06,n.pos.z),n.color,{floor:!0,from:.6,to:4,life:.45,intensity:1.4}),t.fx?.burst(new D(n.pos.x,.4,n.pos.z),{count:22,color:n.color,speedMin:2,speedMax:8,life:.5,size:.1,gravity:4,drag:2,radius:.6}),t.shake?.(.35));else{if(o<n.radius+1.75&&n.slamCd<=0)n.state="slamWind",n.stateT=.55,n.slamCd=i.meleeCd+.5,t.sfx?.("bulwark_windup");else{let m=o>n.radius+1.3?n.speed:0,f=l,E=c;if(n.avoidT>0){let w=Math.atan2(f,E)+n.avoidSign*.9;f=Math.sin(w),E=Math.cos(w)}u=f*m,d=E*m,h=m,n.shootCd<=0&&o<24&&o>4&&(n.shootCd=3.1+si(0,.8),n.state="shoot",n.stateT=.35,n.shootFired=!1)}if(n.state==="shoot"){if(n.stateT-=e,u*=.2,d*=.2,!n.shootFired&&n.stateT<=.12){n.shootFired=!0;let m=new D(n.group.position.x,1.75,n.group.position.z),E=new D(s.x,1.25,s.z).sub(m).normalize();t.fireBolt(m.clone().addScaledVector(E,1.2),E,{speed:9.5,damage:11,color:[2.4,1.1,.35],radius:.3,kind:"bulwark"}),t.sfx?.("enemy_shoot",{type:"bulwark"})}n.stateT<=0&&(n.state="normal")}}if(h>.01&&n.state!=="pounce"||n.state==="pounce"){let m=(n.state==="pounce",u),f=n.type==="bulwark"?6:11;n.vel.x+=(u-n.vel.x)*Math.min(1,e*f),n.vel.z+=(d-n.vel.z)*Math.min(1,e*f),n.state==="pounce"&&(n.vel.x=u,n.vel.z=d);let E=n.pos.x,w=n.pos.z;n.pos.x+=n.vel.x*e,n.pos.z+=n.vel.z*e,Ko(n.pos,n.radius,t.colliders,$i+2.4)&&(n.avoidT<=0&&n.state!=="pounce"&&Math.hypot(n.pos.x-E,n.pos.z-w)<Math.hypot(n.vel.x,n.vel.z)*e*.45&&(n.avoidT=.7,n.avoidSign=Math.random()<.5?1:-1),n.state==="pounce"&&(n.state="recover",n.stateT=.45,n.vel.multiplyScalar(.1))),n.state!=="pounce"&&Math.hypot(n.pos.x-E,n.pos.z-w)<.002&&(h=0),n.state==="pounce"&&n.vel.set(u,0,d)}else n.vel.x*=Math.max(0,1-e*8),n.vel.z*=Math.max(0,1-e*8);let S=n.radius+.62;if(o<S){let m=(S-o)/o;n.pos.x-=r*m,n.pos.z-=a*m}if(n.type!=="bulwark")if(n.state==="pounce"||n.state==="windup"||n.state==="recover")n.yaw=(n.state==="windup"||n.state==="pounce",n.yaw);else{let f=Math.atan2(h>.3?n.vel.x:l,h>.3?n.vel.z:c)-n.yaw;for(;f>Math.PI;)f-=Dn;for(;f<-Math.PI;)f+=Dn;n.yaw+=f*Math.min(1,e*9)}n.group.position.x=n.pos.x,n.group.position.z=n.pos.z,n.group.position.y=0,n.group.rotation.y=n.yaw,lM(n,e,t,h),gp(n,e,1)}function lM(n,e,t,i){let s=n.parts,r=n.age,a=s.stage,o=n.flash>0?ys(n.flash/n.flashDur,0,1):0;if(n.type==="wraith"){let l=n.stateT>0?ys(n.stateT/.25,0,1):0;s.root.position.y=Math.sin(r*3.2+n.phase)*.1+.07,s.root.rotation.x=Math.sin(r*2.2)*.06-l*.28,s.root.rotation.z=Math.sin(r*1.7+n.phase)*.03,s.shroud.rotation.x=-.06-l*.18+Math.sin(r*2.6)*.03;let c=Xs(r,n.phase+1.7);s.headG.rotation.z=Math.sin(r*.9+n.phase)*.08+c*.1,s.headG.rotation.x=Math.sin(r*1.4)*.05-l*.2,s.headG.rotation.y=Math.sin(r*.7+n.phase)*.16+c*.08;let h=.1+Math.sin(r*2.4)*.05+l*.62+o*.35;s.mawL.rotation.z=-h,s.mawR.rotation.z=h;for(let u=0;u<2;u++){let d=u===0?-1:1,p=s.arms[u];p.rotation.x=Math.sin(r*2.4-.9+u*1.9)*.18-l*1.1-.12,p.rotation.z=d*(.16+Math.sin(r*1.9+u*2.2)*.08+l*.3)}for(let u=0;u<s.tendrils.length;u++){let d=s.tendrils[u];d.rotation.z=Math.sin(r*2.6+u*1.9)*.22+l*.2,d.rotation.x=Math.cos(r*2+u*1.3)*.16-l*.3}if(a===0)for(let u=0;u<s.decor.length;u++){let d=s.decor[u],p=r*1.5+u*Math.PI+n.phase;d.position.set(Math.cos(p)*.42,2.06+Math.sin(r*2.3+u*1.6)*.09,Math.sin(p)*.34+.04),d.rotation.y=p*1.6,d.rotation.x=Math.sin(r*3+u)*.5}else a===1?(s.decor[0].rotation.z=Math.sin(r*1.5)*.06,s.decor[0].rotation.y=Math.sin(r*.8)*.12,s.decor[1].rotation.z=-.32+Math.sin(r*2.1)*.04):(s.decor[0].rotation.z=Math.sin(r*3.1)*.08,s.decor[0].scale.setScalar(.36+Math.sin(r*4.2)*.025));s.ring.rotation.z=r*.8,s.ring.scale.setScalar(.86+Math.sin(r*2.6)*.05),s.eyeBoost=.25+l*.8+o*.6,n.stateT>0&&(n.stateT-=e)}else if(n.type==="stalker"){let l=n.state==="windup"?1:0,c=n.state==="pounce"?1:0,h=n.state==="recover"?1:0;s.root.position.y=Math.sin(r*8+n.phase)*.045*(i>.5?1:.35)+c*.12;let u=l?-.32:c?.42:h?.25:.06;s.root.rotation.x+=(u-s.root.rotation.x)*Math.min(1,e*8),s.root.rotation.z=Math.sin(r*3.2+n.phase)*.02+Xs(r,n.phase+3.1)*.012;let d=i>.5?1:.18;for(let S=0;S<s.legs.length;S++){let m=s.legs[S],f=r*11+m.ph+(m.front>0?0:.6);m.pivot.rotation.x=Math.sin(f)*.42*d+l*(m.front>0?-.25:.15)-c*.5,m.pivot.rotation.z=m.side*(Math.max(0,Math.sin(f+1.2))*.16*d+c*.22)}for(let S=0;S<2;S++){let m=S===0?-1:1,f=s.arms[S];f.rotation.x=-.25+Math.sin(r*5+S*1.5)*.16-l*.55+c*.85+h*.25,f.rotation.z=m*(.1+l*.35-c*.15)}let p=Xs(r,n.phase+5.2);s.headG.rotation.z=Math.sin(r*1.1+n.phase)*.06+p*.07,s.headG.rotation.x=Math.sin(r*1.7)*.05+l*.12-c*.2,s.headG.rotation.y=Math.sin(r*2.3+n.phase)*.08+p*.05;let x=.12+Math.sin(r*4.5)*.05+l*.35+c*.45;if(s.jawL.rotation.y=-(.05+x),s.jawR.rotation.y=.05+x,s.tailG.rotation.y=Math.sin(r*3.6+n.phase)*.22,s.tailG.rotation.x=Math.sin(r*2.8)*.1-l*.2+c*.3,a===0)for(let S=0;S<s.decor.length;S++){let m=s.decor[S],f=r*1.3+S*Math.PI+n.phase;m.position.set(Math.cos(f)*.55,1.9+Math.sin(r*2.2+S)*.1,-.3+Math.sin(f)*.45),m.rotation.y=f*2}else if(a===1)for(let S=0;S<s.decor.length;S++)s.decor[S].rotation.z=(S===0?1:-1)*.2+Math.sin(r*2.2+S*1.6)*.05;else for(let S=0;S<s.decor.length;S++)s.decor[S].rotation.z=Math.sin(r*3.6+S*1.7)*.12,s.decor[S].rotation.x=Math.cos(r*3.1+S)*.1;s.ring.rotation.z=-r,s.eyeBoost=l?1.2:c?.8:h?.2:0}else if(n.type==="bulwark"){let l=n.state==="slamWind",c=n.state==="shoot"?1:0,h=l?ys(1-n.stateT/.55,0,1):0;l?s.lastRaise=h:s.lastRaise>.3&&(s.whip=1,s.lastRaise=0);let u=s.whip||0;s.root.position.y=Math.abs(Math.sin(r*4.2))*.07*(i>.2?1:.2),s.root.rotation.z=Math.sin(r*2.1)*.035,s.torso.rotation.x=.08+h*.22+u*.16,s.execArm.rotation.x=-.1-h*2+u*.9+Math.sin(r*1.6)*.05,s.execArm.rotation.z=-.18-h*.25,s.cleave.rotation.x=-h*.5+u*.45+Math.sin(r*1.9)*.06;let d=Xs(r,n.phase+7.3);s.headG.rotation.z=Math.sin(r*1.1)*.04+d*.05,s.headG.rotation.x=Math.sin(r*1.4)*.04-h*.15+u*.25,s.headG.rotation.y=Math.sin(r*.8+n.phase)*.1+d*.06;let p=.2+Math.sin(r*2.8)*.04+(s.shieldFlash??0)*.5+h*.2;if(s.shieldMat.opacity=Math.min(.85,p),s.shieldEdgeMat.opacity=Math.min(1,.75+(s.shieldFlash??0)*.4+h*.2),s.shieldGroup.rotation.y=Math.sin(r*1.3)*.12-h*.1,s.shieldGroup.position.y=1.58+Math.sin(r*3.1)*.04+h*.12-u*.15,s.shieldGroup.rotation.z=Math.sin(r*1.7+.5)*.05,s.shieldGroup.rotation.x=-h*.1+u*.18,s.shieldFlash&&(s.shieldFlash=Math.max(0,s.shieldFlash-e*3.2)),s.shieldEdge.rotation.z+=e*.4,s.core.rotation.y+=e*1.6,s.core.position.y=1.78+Math.sin(r*2.7)*.04,s.sprite.material.opacity=.55+Math.sin(r*3.4)*.15,s.whip=Math.max(0,u-e*3.5),a===0)for(let x=0;x<s.decor.length;x++){let S=s.decor[x],m=r*1.1+x*Math.PI+n.phase;S.position.set(Math.cos(m)*.95,2.78+Math.sin(r*2.4+x)*.14,Math.sin(m)*.75),S.rotation.y=m*1.8,S.rotation.x=Math.sin(r*2.9+x)*.4}else if(a===1)s.decor[0].rotation.z=.06+Math.sin(r*1.4+n.phase)*.08+h*.12,s.decor[1].rotation.z=.08+Math.sin(r*1.7)*.12;else for(let x=0;x<s.decor.length;x++)s.decor[x].rotation.z=Math.sin(r*3.2+x*1.5)*.1,s.decor[x].rotation.x=Math.cos(r*2.7+x)*.08;s.eyeBoost=.15+(l?.7:0)+c*.9+o*.3}}function gp(n,e,t){let i=n.parts,s=n.age;i.ringMat&&(i.ringMat.opacity=(.5+Math.sin(s*2.4+n.phase)*.16)*t),i.sprite&&n.type!=="bulwark"&&(i.sprite.material.opacity=(.55+Math.sin(s*3.1+n.phase)*.14)*t);let r=n.flash>0?ys(n.flash/n.flashDur,0,1):0;if(n.type==="bulwark"&&r>0&&(i.shieldFlash=Math.max(i.shieldFlash||0,r)),i.eyeMat){let a=.85+Math.sin(s*11.3+n.phase)*.12+(Math.sin(s*2.1+n.phase)>.93?.35:0)+(i.eyeBoost||0),o=i.eyeBase;i.eyeMat.color.setRGB(Ti(o[0]*a,3.2,r),Ti(o[1]*a,3.2,r),Ti(o[2]*a,3.2,r))}if(i.eyeMat2){let a=.7+Math.sin(s*7.9+n.phase+2)*.14+(i.eyeBoost||0)*.5,o=i.eye2Base;i.eyeMat2.color.setRGB(Ti(o[0]*a,3.2,r),Ti(o[1]*a,3.2,r),Ti(o[2]*a,3.2,r))}if(n.flash>0&&i.coreMat){n.flash=Math.max(0,n.flash-e);let a=n.flash/n.flashDur,o=i.coreBase;i.coreMat.color.setRGB(Ti(o[0],3.2,a),Ti(o[1],3.2,a),Ti(o[2],3.2,a))}else if(n.flash<=0){if(i.coreMat){let a=i.coreBase;i.coreMat.color.setRGB(a[0],a[1],a[2])}n.flash=0}}var yd=[[null,{core:[2.8,.35,1.7],light:16727976,body:4852810,fx:[2.6,.35,1.8]},{core:[1.9,.75,3.1],light:9063935,body:2757734,fx:[1.7,.6,2.9]},{core:[3.4,2.9,3.4],light:14674175,body:4860554,fx:[2.9,2.4,3.2]}],[null,{core:[2.9,.3,.25],light:16722474,body:5901328,fx:[2.8,.3,.25]},{core:[3.2,1.1,.3],light:16742948,body:6955528,fx:[3,.9,.25]},{core:[3.5,2.7,2.2],light:16769216,body:8002068,fx:[3.2,1.9,2]}],[null,{core:[2.8,1,.35],light:16742954,body:5903376,fx:[2.8,.9,.3]},{core:[1,2.8,.65],light:7012202,body:1985048,fx:[1,2.6,.6]},{core:[3.3,2.7,.9],light:16770666,body:6961680,fx:[3,2.2,.8]}]];function Ep(n){return yd[n.stage]||yd[0]}var cM=["\u591C\u5195 NOCTURNE","\u7EEF\u6708 CRIMSON MOON","\u4E07\u76EE MYRIAD"];function Md(n,e,t,i,s,r){let a=[];for(let o=0;o<8;o++){let l=e[o%e.length],c=ae(t,rn(l[0],l[1],l[2],1),0,0,0,i,s,r,.3,.4,.2);n.add(c),a.push({mesh:c,angle:o/8*Dn,radius:3.4+o%3*.35,speed:.55+o%2*.35,y:(o%3-1)*1.1,spin:.7+o*.11})}return a}function bd(n,e){let t=rn(e.core[0]*.65,e.core[1]*.65,e.core[2]*.65,.55),i=ae(se.ring,t,0,-5.35,0,3.3,3.3,3.3,Math.PI/2,0,0);return n.add(i),{floorRing:i,ringMat:t}}function Sd(n,e,t,i,s){let r=rn(e[0],e[1],e[2],1),a=ae(se.icoHi,r,0,.15,1.55,1.25,1.35,.95,0,0,.4);n.add(a);let o=rn(t[0],t[1],t[2],1),l=ae(se.octa,o,0,.15,1.95,.55,.7,.45,0,0,.2);n.add(l);let c=Jo(e[0],e[1],e[2],s,.78);c.position.set(0,.15,1.8),n.add(c);let h=new Si(i,210,46,2);return h.position.set(0,.4,2.6),n.add(h),{core:a,coreMat:r,coreInner:l,coreInnerMat:o,sprite:c,light:h}}function hM(){let n=Ys[0].boss,e=fa(0,"boss"),t=new et,i=new et;t.add(i);let s=qs(n.skin,n.skinEm,n.skinEi,.5,.42),r=ae(se.icoHi,s,0,-.35,-.15,3.3,3.6,2.9,.22,.35,.1);i.add(r);let a=ae(se.icoHi,e.void,0,.2,1.15,1.9,2.1,1,.4,.2,.2);i.add(a);for(let N of[-1,1])i.add(ae(se.arc,e.bone,N*1.1,.25,.95,2.2,2.6,1.6,.1,N*.55,N*1.9));let o=Sd(i,n.core,[3.2,2.2,3],16727976,4.6),l=o.core,c=o.coreMat,h=o.coreInner,u=o.coreInnerMat,d=o.sprite,p=o.light;i.add(ae(se.tatterWide,e.cloth,0,1.95,-.05,1.15,1.35,1.15,0,.8,0));let x=[];for(let N of[-1,1]){let W=new et;W.position.set(N*1.25,1,-1),i.add(W),W.add(ae(se.tatterWide,e.cloth,N*.2,.1,-.05,1.55,4.3,.18,0,0,N*1.05));for(let Y=0;Y<3;Y++)W.add(ae(se.bone,e.bone,N*(.95+Y*.55),-.1-Y*.55,.12,.14,2.6+Y*.4,.14,.05,0,-N*(1.75+Y*.12)));x.push({pivot:W,side:N})}let S=new et;i.add(S);let m=rn(2.6,.5,1.7,.95),f=rn(1.6,.8,2.8,.7);S.add(ae(se.torus,m,0,2.55,0,2.5,2.5,2.5,Math.PI/2,0,0)),S.add(ae(se.torus,f,0,2.85,0,1.95,1.95,1.95,Math.PI/2+.28,.4,0));let E=[];for(let N=0;N<7;N++){let W=N/7*Dn,Y=2.05,te=ae(se.spike,e.bone,Math.cos(W)*Y,3.15+N%2*.15,Math.sin(W)*Y,.46,1.9+N%3*.2,.46,Math.sin(W)*.52,0,-Math.cos(W)*.52);S.add(te),E.push(te)}let w=rn(1.4,.55,2.4,.55),_=ae(se.torus,w,0,.1,-1.6,4.2,4.2,4.2,.12,.15,.3);i.add(_);let C=new et;C.position.set(0,1.42,1.72),i.add(C),C.add(ae(se.icoHi,e.bone,0,0,0,1.25,1.65,.72,.06,.1,0)),C.add(ae(se.sphere,e.void,-.32,.2,.3,.42,.48,.28)),C.add(ae(se.sphere,e.void,.32,.2,.3,.42,.48,.28));let P=rn(n.eye[0],n.eye[1],n.eye[2],1);C.add(ae(se.sphere,P,-.32,.19,.4,.14,.16,.08)),C.add(ae(se.sphere,P,.32,.19,.4,.14,.16,.08)),C.add(ae(se.box,e.void,-.34,-.3,.32,.06,.95,.04,0,0,.05)),C.add(ae(se.box,e.void,.34,-.3,.32,.06,.95,.04,0,0,-.05));let g=new et;g.position.set(-.08,-.22,.34),C.add(g);let A=new et;A.position.set(.08,-.22,.34),C.add(A),g.add(ae(se.bone,e.bone,-.04,-.36,0,.16,.82,.12,.1,0,.05)),A.add(ae(se.bone,e.bone,.04,-.36,0,.16,.82,.12,.1,0,-.05));for(let N=0;N<2;N++){let W=-.26-N*.26;g.add(ae(se.spike,e.bone,.07,W,.02,.075,.22,.075,0,0,-Math.PI/2+.12)),A.add(ae(se.spike,e.bone,-.07,W,.02,.075,.22,.075,0,0,Math.PI/2-.12))}let B=[];for(let N of[-1,1]){let W=new et;W.position.set(N*1.7,.45,.5),i.add(W),W.add(ae(se.bone,e.skin,N*.38,-.8,.3,.55,2.1,.55,0,0,Math.PI+N*.36)),W.add(ae(se.limb,e.bone,N*1.1,-2,.75,.55,2.3,.4,Math.PI-.35,0,N*.15)),W.add(ae(se.spike,e.bone,N*.82,-1.95,.85,.2,1.3,.2,Math.PI-.25,0,N*.25)),W.add(ae(se.spike,e.bone,N*1.38,-2,.8,.2,1.3,.2,Math.PI-.25,0,N*.05)),B.push(W)}let O=[];for(let N=0;N<6;N++){let W=N/6*Dn+.3,Y=ae(se.tentacle,e.cloth,Math.cos(W)*1.1,-1.7,Math.sin(W)*1,1.5,1.7,1.5,Math.cos(W)*.3,W,Math.sin(W)*.3);i.add(Y),O.push(Y)}let H=ae(se.tatterWide,e.cloth,0,.9,0,1.8,3.2,1.8,0,.4,0);i.add(H);let K=Md(i,[[2.6,.5,1.9],[.5,1.8,2.8],[2.8,1.7,.5],[2.2,.4,2.8]],se.octa,.42,1.25,.42),ie=bd(i,n);return{group:t,root:i,stage:0,body:r,bodyMat:s,inner:a,core:l,coreMat:c,coreInner:h,coreInnerMat:u,sprite:d,light:p,crownG:S,crownMat:m,crownMat2:f,halo:_,haloMat:w,spikes:E,wings:x,faceG:C,jawL:g,jawR:A,arms:B,tendrils:O,robe:H,shards:K,floorRing:ie.floorRing,ringMat:ie.ringMat,accentMats:[P],accentDimMats:[f,w]}}function uM(){let n=Ys[1].boss,e=fa(1,"boss"),t=new et,i=new et;t.add(i);let s=qs(n.cloth,n.clothEm,n.clothEi,.12,.9),r=ae(se.icoHi,s,0,-.55,-.1,2.9,3.3,2.5,.15,.3,.05);i.add(r);let a=ae(se.ico,e.void,0,.15,1.25,1.7,1.9,.8,.2,.1,.2);i.add(a);for(let le=0;le<6;le++){let j=le/6*Dn+.26;i.add(ae(se.spike,e.bone,Math.cos(j)*1.35,.15+Math.sin(j)*1.35,1.4,.17,.62,.17,0,0,j-Math.PI/2))}let o=Sd(i,n.core,[3.4,1.6,1],16722474,4.2),l=o.core,c=o.coreMat,h=o.coreInner,u=o.coreInnerMat,d=o.sprite,p=o.light,x=ae(se.tatterWide,e.cloth,0,1.35,0,2.05,3.2,2.05,0,.3,0);i.add(x);let S=ae(se.tatterWide,e.cloth,0,1.65,-.35,2.5,3,1.25,-.12,1.1,0);i.add(S);let m=ae(se.tatterWide,e.cloth,0,1.05,.86,.5,2.4,.28,.06,0,.03);i.add(m),i.add(ae(se.torus,e.bone,0,-.7,0,1.1,.9,1.1,Math.PI/2,0,0)),i.add(ae(se.spike,e.cloth,0,2.35,.15,1.15,1.9,1.15,-.1,0,0));let f=new et;f.position.set(0,1.62,1.15),i.add(f),f.add(ae(se.icoHi,e.bone,0,0,0,1.15,1.45,.78,.04,.1,0)),f.add(ae(se.sphere,e.void,-.3,.2,.3,.38,.44,.26)),f.add(ae(se.sphere,e.void,.3,.2,.3,.38,.44,.26));let E=rn(n.eye[0],n.eye[1],n.eye[2],1);f.add(ae(se.sphere,E,-.3,.19,.4,.13,.15,.08)),f.add(ae(se.sphere,E,.3,.19,.4,.13,.15,.08));let w=new et;w.position.set(-.07,-.22,.36),f.add(w);let _=new et;_.position.set(.07,-.22,.36),f.add(_),w.add(ae(se.bone,e.bone,-.035,-.3,0,.14,.68,.11,.1,0,.05)),_.add(ae(se.bone,e.bone,.035,-.3,0,.14,.68,.11,.1,0,-.05));for(let le=0;le<2;le++){let j=-.22-le*.22;w.add(ae(se.spike,e.bone,.06,j,.02,.065,.2,.065,0,0,-Math.PI/2+.12)),_.add(ae(se.spike,e.bone,-.06,j,.02,.065,.2,.065,0,0,Math.PI/2-.12))}let C=[];for(let le of[-1,1]){let j=new et;j.position.set(le*.55,2.02,.3),i.add(j),j.add(ae(se.bone,e.bone,le*.55,.7,-.05,.2,1.9,.2,.1,0,-le*.55)),j.add(ae(se.bone,e.bone,le*.95,1.3,0,.14,1.1,.14,.1,0,-le*.95)),j.add(ae(se.bone,e.bone,le*.2,1.1,.08,.13,1,.13,.1,0,le*.25)),j.add(ae(se.bone,e.bone,le*1.35,1.95,.05,.11,.85,.11,.1,0,-le*.3)),C.push({pivot:j,side:le})}let P=new et;P.position.set(0,.5,-1.9),i.add(P);let g=rn(n.core[0]*.7,n.core[1]*.7,n.core[2]*.7,.75);P.add(ae(se.torus,g,0,0,0,3.7,3.7,3.7,0,0,0));let A=qs(1311750,8000528,.55,.1,.9,!1);P.add(ae(se.disc,A,0,0,-.06,3.25,3.25,1)),P.rotation.z=.2;let B=[];for(let le of[-1,1]){let j=new et;j.position.set(le*1.35,.45,.55),i.add(j),j.add(ae(se.limb,e.cloth,le*.45,-.35,.25,.65,1.5,.65,.3,0,le*.35)),j.add(ae(se.bone,e.bone,le*1.1,-1.15,.55,.14,1.3,.14,.5,0,le*.75)),j.add(ae(se.spike,e.bone,le*1.35,-1.85,.72,.09,.85,.09,Math.PI-.3,0,le*.35)),j.add(ae(se.spike,e.bone,le*1.12,-1.85,.9,.08,.75,.08,Math.PI-.15,0,le*.6)),B.push(j)}let O=rn(n.core[0]*.9,n.core[1]*.9,n.core[2]*.9,1),H=new et;H.position.set(-1.95,-.75,.9),i.add(H),H.add(ae(se.cyl,e.iron,0,-.55,0,.035,1.1,.035)),H.add(ae(se.octa,e.iron,0,-1.25,0,.42,.55,.42)),H.add(ae(se.octa,O,0,-1.25,0,.24,.3,.24));let K=Jo(n.core[0],n.core[1],n.core[2],1.1,.6);K.position.set(0,-1.25,0),H.add(K);let ie=[{pivot:H,ph:.4}],N=[];for(let le=0;le<2;le++){let j=le===0?-1:1,J=new et;J.position.set(j*.9,-.55,.95-le*.1),i.add(J),J.add(ae(se.cyl,e.bone,0,-.7,0,.05,1.4,.05)),J.add(ae(se.octa,e.iron,0,-1.5,0,.2,.28,.2)),N.push(J)}let W=[];for(let le=0;le<4;le++){let j=le/4*Dn+.4,J=ae(se.tentacle,e.cloth,Math.cos(j)*.7,-2.4,Math.sin(j)*.65,1.3,1.5,1.3,Math.cos(j)*.25,j,Math.sin(j)*.25);i.add(J),W.push(J)}let Y=Md(i,[[2.8,.35,.25],[3,1.8,.5],[2.4,.2,.15],[3,2.6,1.6]],se.octa,.4,1.1,.4),te=bd(i,n);return{group:t,root:i,stage:1,body:r,bodyMat:s,inner:a,core:l,coreMat:c,coreInner:h,coreInnerMat:u,sprite:d,light:p,robe:x,cape:S,stole:m,faceG:f,jawL:w,jawR:_,antlers:C,moonG:P,moonMat:g,arms:B,censers:ie,chains:N,tendrils:W,shards:Y,floorRing:te.floorRing,ringMat:te.ringMat,accentMats:[E,O],accentDimMats:[g],crownMat:null,crownMat2:null}}function dM(){let n=Ys[2].boss,e=fa(2,"boss"),t=new et,i=new et;t.add(i);let s=qs(n.skin,n.skinEm,n.skinEi,.3,.55),r=ae(se.icoHi,s,0,-.25,-.1,3.9,4,3.3,.2,.3,.1);i.add(r);let a=[],o=ae(se.ico,s,-1.5,1.35,-.1,1.6,1.5,1.5,.4,.2,.3);i.add(o),a.push({mesh:o,base:1.6});let l=ae(se.ico,s,1.45,1.2,.1,1.5,1.6,1.4,.2,.7,.2);i.add(l),a.push({mesh:l,base:1.5});let c=ae(se.ico,e.void,0,.15,1.2,2.1,2.3,1,0,0,.1);i.add(c);let h=new et;h.position.set(0,.15,1.78),i.add(h);let u=new et;u.position.set(0,.15,1.78),i.add(u),h.add(ae(se.arc,e.skin,0,0,0,2.9,2.6,2.4,0,0,0)),u.add(ae(se.arc,e.skin,0,0,0,2.9,2.6,2.4,0,0,Math.PI));for(let N=0;N<8;N++){let W=N/8*Dn+.2;i.add(ae(se.spike,e.bone,Math.cos(W)*1.3,.15+Math.sin(W)*1.3,1.95,.2,.62,.2,0,0,W+Math.PI/2))}let d=Sd(i,n.core,[3.4,2.6,.8],16742954,4.8),p=d.core,x=d.coreMat,S=d.coreInner,m=d.coreInnerMat,f=d.sprite,E=d.light,w=rn(n.eye[0],n.eye[1],n.eye[2],1),_=rn(n.eye2[0],n.eye2[1],n.eye2[2],1),C=[],P=[{x:-1.22,y:.86,z:.62,s:.62,m:w},{x:1.22,y:.86,z:.62,s:.62,m:w},{x:-.58,y:1.32,z:.6,s:.46,m:_},{x:.58,y:1.32,z:.6,s:.46,m:_}];for(let N of P){let W=ae(se.sphere,N.m,N.x,N.y,N.z,N.s,N.s*.82,N.s*.55);i.add(W);let Y=ae(se.box,e.void,N.x,N.y,N.z+N.s*.27,N.s*.15,N.s*.6,.05);i.add(Y),C.push({eye:W,pupil:Y,base:N.s})}for(let N=0;N<8;N++){let W=N/8*Dn+.39,Y=Math.cos(W)*1.24,te=.15+Math.sin(W)*1.12,le=ae(se.sphere,N%2?w:_,Y,te,1.5,.32,.27,.18);i.add(le);let j=ae(se.box,e.void,Y,te,1.585,.075,.2,.04);i.add(j),C.push({eye:le,pupil:j,base:.32})}let g=ae(se.sphere,w,0,1.55,1.72,.9,.72,.5);i.add(g);let A=ae(se.box,e.void,0,1.55,1.99,.14,.56,.06);i.add(A);let B=[];for(let N=0;N<5;N++){let W=N/5*Dn+.4,Y=new et;Y.position.set(Math.cos(W)*.9,1.5,Math.sin(W)*.8-.15),i.add(Y);let te=Math.sin(W)*.55,le=-Math.cos(W)*.55;Y.rotation.set(te,0,le),Y.add(ae(se.tentacleUp,e.skin,0,0,0,1.5,1.5,1.5));let j=ae(se.sphere,N%2?_:w,0,1.66,0,.62,.56,.56);Y.add(j),B.push({pivot:Y,eye:j,eyeBase:.62,ph:N*1.3,rx:te,rz:le})}let O=[];for(let N of[-1,1]){let W=new et;W.position.set(N*1.7,.55,.4),i.add(W),W.add(ae(se.tentacleCurl,e.skin,N*.15,.1,0,2.2,2.4,2.2,.15,N*.9,N*.35)),W.add(ae(se.tentacleCurl,e.skin,N*1.15,-.95,.55,1.7,2,1.7,-.3,N*1.3,N*.8)),W.add(ae(se.spike,e.bone,N*1.35,-1.25,1.2,.16,.62,.16,-.4,0,N*.2)),W.add(ae(se.spike,e.bone,N*1.67,-1.45,1.38,.16,.62,.16,-.2,0,N*.5)),O.push(W)}let H=[];for(let N=0;N<6;N++){let W=N/6*Dn+.35,Y=ae(se.tentacle,e.skin,Math.cos(W)*1,-1.4,Math.sin(W)*.9,2.4,2.2,2.4,Math.cos(W)*.35,W,Math.sin(W)*.35);i.add(Y),H.push(Y)}for(let N=0;N<3;N++)i.add(ae(se.spike,e.bone,0,1.5-N*.45,-1.55-N*.08,.28,.9-N*.15,.28,-.9-N*.15,0,0));let K=Md(i,[[2.6,2.8,.7],[1,2.6,.6],[3,.6,.7],[2.8,1.8,.4]],se.sphere,.55,.42,.42),ie=bd(i,n);return{group:t,root:i,stage:2,body:r,bodyMat:s,inner:c,core:p,coreMat:x,coreInner:S,coreInnerMat:m,sprite:f,light:E,mawUpper:h,mawLower:u,bodyEyes:C,crownEye:g,crownPupil:A,eyeStalks:B,arms:O,tentacles:H,tumors:a,shards:K,floorRing:ie.floorRing,ringMat:ie.ringMat,accentMats:[w,_],accentDimMats:[],crownMat:null,crownMat2:null}}function fM(n){return n===1?uM():n===2?dM():hM()}function Tp(n,e={}){let t=(e.stage|0)===1?1:(e.stage|0)===2?2:0,i=t,s=fM(i);s.group.position.copy(n);let r=e.hp??4200,a={type:"boss",name:cM[i],stage:t,stageName:vp[i],hpMax:r,hp:r,group:s.group,root:s.root,parts:s,pos:n.clone(),yaw:0,spawnT:1.4,spawnDur:1.4,age:0,phase:1,flash:0,flashDur:.1,dead:!1,dying:!1,removeT:0,remove:!1,invuln:2.2,shield:!1,critMult:1.35,radius:2.1,color:yd[i][1].fx,scoreValue:5e3,orbitAngle:Math.atan2(n.z,n.x),orbitDir:Math.random()<.5?-1:1,orbitR:15.5,orbitSpeed:.15,volleyT:1.6,radialT:4.5,summonT:7,hazardT:5,beamT:6.5,teleportT:si(8,11),anim:0,isBoss:!0,spheres:[{oy:0,r:2.15},{oy:.15,r:.88,oz:1.55,crit:!0}]};return a.group.scale.setScalar(.01),a}function pM(n,e,t){let i=t.playerPos,s=n.parts;if(n.age+=e,n.anim+=e,n.spawnT>0){n.spawnT-=e;let m=ys(1-n.spawnT/n.spawnDur,0,1),f=1-Math.pow(1-m,3);n.group.scale.setScalar(.12+f*.88),n.group.rotation.y=Math.atan2(i.x-n.pos.x,i.z-n.pos.z),n.yaw=n.group.rotation.y,Eh(n,e,1);return}n.invuln=Math.max(0,n.invuln-e);let r=Ep(n),a=n.hp/n.hpMax,o=a<=.33?3:a<=.66?2:1;if(o>n.phase){n.phase=o,n.invuln=1.9,n.volleyT=1.5,n.radialT=2.2,n.summonT=1.2,n.hazardT=1.8,n.beamT=2.4,n.teleportT=3.5;let m=r[n.phase];t.fx?.explosion(n.group.position.clone(),m.fx,{scale:2.4}),t.fx?.ring(n.group.position.clone(),m.fx,{billboard:!0,from:1,to:16,life:.9,intensity:1.6}),t.shake?.(1.1),t.sfx?.("boss_phase",{phase:n.phase}),t.onBossPhase?.(n.phase,n),t.summon?.("wraith",n.phase>=3?3:2)}if(n.orbitSpeed=n.phase===3?.3:n.phase===2?.22:.14,n.orbitR=n.phase===3?12.4:n.phase===2?13.8:15.5,n.orbitAngle+=n.orbitDir*n.orbitSpeed*e,n.teleportT-=e,n.teleportT<=0){n.teleportT=n.phase===3?4.5:6.5,n.orbitDir*=-1,n.orbitAngle+=si(.9,1.7)*n.orbitDir;let m=n.group.position.clone();t.fx?.explosion(m,r[n.phase].fx,{scale:1.5}),t.sfx?.("boss_blink")}let l=5.3+Math.sin(n.age*1.1)*.45,c=Math.cos(n.orbitAngle)*n.orbitR,h=Math.sin(n.orbitAngle)*n.orbitR,u=1-Math.exp(-e*1.8);n.pos.x+=(c-n.pos.x)*u,n.pos.z+=(h-n.pos.z)*u,n.pos.y+=(l-n.pos.y)*u,n.group.position.copy(n.pos);let p=Math.atan2(i.x-n.pos.x,i.z-n.pos.z)-n.yaw;for(;p>Math.PI;)p-=Dn;for(;p<-Math.PI;)p+=Dn;if(n.yaw+=p*Math.min(1,e*3.2),n.group.rotation.y=n.yaw,n.dead){Eh(n,e,0);return}let x=new D(n.pos.x,n.pos.y+.15,n.pos.z).addScaledVector(new D(Math.sin(n.yaw),0,Math.cos(n.yaw)),2),S=new D(i.x,1.35,i.z);if(n.volleyT-=e,n.volleyT<=0){n.volleyT=n.phase===3?.95:n.phase===2?1.3:1.65;let m=n.phase===3?5:n.phase===2?4:3,f=S.clone().sub(x).normalize();for(let E=0;E<m;E++){let w=(E-(m-1)/2)*.13,_=f.clone().applyAxisAngle(new D(0,1,0),w);t.fireBolt(x.clone(),_,{speed:n.phase===3?15:n.phase===2?13.5:12,damage:n.phase===3?14:n.phase===2?12:10,color:r[n.phase].fx,radius:.34,kind:"boss"})}t.sfx?.("boss_volley",{phase:n.phase}),n.armKick=1}if(n.armKick=Math.max(0,(n.armKick??0)-e*2.5),n.phase>=2&&(n.radialT-=e,n.radialT<=0)){n.radialT=n.phase===3?3.8:5.2;let m=n.phase===3?20:14,f=si(0,Dn),E=r[n.phase].fx;for(let w=0;w<m;w++){let _=f+w/m*Dn,C=new D(n.pos.x+Math.cos(_)*2.2,1.35+si(-.1,.25),n.pos.z+Math.sin(_)*2.2),P=new D(Math.cos(_),0,Math.sin(_));t.fireBolt(C,P,{speed:n.phase===3?7.5:6.2,damage:n.phase===3?11:9,color:E,radius:.3,kind:"boss"})}t.fx?.ring(new D(n.pos.x,1.3,n.pos.z),E,{billboard:!0,from:1,to:9,life:.45,intensity:1.3}),t.sfx?.("boss_ring")}if(n.summonT-=e,n.summonT<=0&&(n.summonT=n.phase===3?8.5:n.phase===2?10.5:13,n.phase===1?t.summon?.("wraith",2):n.phase===2?(t.summon?.("wraith",2),t.summon?.("stalker",1)):(t.summon?.("wraith",2),t.summon?.("stalker",2),t.summon?.("bulwark",1)),t.sfx?.("boss_summon")),n.phase>=2&&(n.hazardT-=e,n.hazardT<=0)){n.hazardT=n.phase===3?3.6:5;let m=n.phase===3?5:3,f=r[n.phase].fx;for(let E=0;E<m;E++){let w=i.x,_=i.z;if(E>0){let C=si(0,Dn),P=si(2.5,7.5);w=ys(i.x+Math.cos(C)*P,-$i+2,$i-2),_=ys(i.z+Math.sin(C)*P,-$i+2,$i-2)}t.hazard?.(w,_,{radius:2.5,delay:1.05-E*.07,damage:n.phase===3?24:20,color:f})}t.sfx?.("boss_fissure")}if(n.phase>=2&&(n.beamT-=e,n.beamT<=0)){n.beamT=n.phase===3?4.8:7;let m=S.clone().sub(x).normalize(),f=n.phase===3?3:2;for(let E=0;E<f;E++){let w=(E-(f-1)/2)*.24,_=m.clone().applyAxisAngle(new D(0,1,0),w);t.bossBeam?.(x.clone(),_,{damage:n.phase===3?26:22,charge:.72,life:.34,radius:.5,color:r[n.phase].fx,phase:n.phase})}t.sfx?.("boss_beam_charge")}Eh(n,e,1)}function Eh(n,e,t){let i=n.parts,s=n.age,r=n.phase,a=n.armKick??0;i.root.position.y=Math.sin(s*1.25)*.18,i.root.rotation.y=Math.sin(s*.5)*.07,i.core.rotation.y+=e*1.2,i.core.rotation.z+=e*.5,i.coreInner.rotation.y-=e*2,i.coreInner.scale.setScalar(.5+Math.sin(s*5.2)*.07);let o=.86+Math.sin(s*3.2)*.14;if(i.stage===0){i.crownG.rotation.y+=e*(.35+(r-1)*.22),i.crownG.rotation.z=Math.sin(s*.8)*.05,i.halo.rotation.z+=e*.16;for(let c=0;c<i.wings.length;c++){let h=i.wings[c],u=.25+Math.sin(s*.9+c*.8)*.07-a*.14;h.pivot.rotation.z=h.side*(u+.15),h.pivot.rotation.y=h.side*(.18+Math.sin(s*.7+c)*.05),h.pivot.rotation.x=Math.sin(s*1.1+c*.5)*.06}i.faceG.rotation.z=Math.sin(s*17)*.018+Math.sin(s*2.1)*.02,i.faceG.rotation.y=Math.sin(s*.9)*.08+Xs(s*.5)*.09,i.faceG.position.y=1.42+Math.sin(s*1.6)*.03;let l=.06+Math.max(0,Math.sin(s*1.3+.6))*.18+a*.3;i.jawL.rotation.z=l,i.jawR.rotation.z=-l,i.jawL.rotation.x=Math.sin(s*3.1)*.03,i.jawR.rotation.x=-Math.sin(s*2.7)*.03;for(let c=0;c<i.tendrils.length;c++){let h=i.tendrils[c];h.rotation.x=Math.sin(s*1.2+c*1.1)*.14,h.rotation.z=Math.cos(s*.9+c*.7)*.14}i.robe.rotation.z=Math.sin(s*.8+.5)*.04,i.robe.rotation.x=Math.sin(s*.6)*.03,i.body.rotation.y=Math.sin(s*.45)*.04,i.body.scale.set(3.3,3.6+Math.sin(s*1.25)*.06,2.9)}else if(i.stage===1){i.moonG.rotation.z+=e*.05,i.moonG.scale.setScalar(1+Math.sin(s*1.7)*.03),i.faceG.rotation.z=Math.sin(s*15)*.02+Math.sin(s*2.3)*.02,i.faceG.rotation.y=Math.sin(s*.75)*.1+Xs(s*.45)*.1;let l=.08+Math.max(0,Math.sin(s*1.25+.5))*.22+a*.34;i.jawL.rotation.z=l,i.jawR.rotation.z=-l,i.jawL.rotation.x=Math.sin(s*2.9)*.03,i.jawR.rotation.x=-Math.sin(s*2.5)*.03;for(let c=0;c<i.antlers.length;c++){let h=i.antlers[c];h.pivot.rotation.z=Math.sin(s*.7+c*1.6)*.04,h.pivot.rotation.x=Math.sin(s*.9+c)*.03}for(let c=0;c<i.chains.length;c++)i.chains[c].rotation.z=Math.sin(s*1.5+c*1.4)*.22,i.chains[c].rotation.x=Math.sin(s*1.1+c*.6)*.12;for(let c=0;c<i.censers.length;c++){let h=i.censers[c];h.pivot.rotation.z=Math.sin(s*1.3+h.ph)*.3,h.pivot.rotation.x=Math.cos(s*1+h.ph)*.14}for(let c=0;c<i.tendrils.length;c++){let h=i.tendrils[c];h.rotation.x=Math.sin(s*1+c*1.2)*.12,h.rotation.z=Math.cos(s*.85+c*.8)*.12}i.robe.rotation.z=Math.sin(s*.7+.6)*.035,i.robe.rotation.x=Math.sin(s*.55)*.025,i.cape.rotation.z=Math.sin(s*.65+1.2)*.06,i.cape.rotation.x=Math.sin(s*.5+.4)*.04,i.stole.rotation.z=Math.sin(s*.9)*.05,i.body.rotation.y=Math.sin(s*.4)*.04,i.body.scale.set(2.9,3.3+Math.sin(s*1.15)*.06,2.5)}else if(i.stage===2){for(let c=0;c<i.eyeStalks.length;c++){let h=i.eyeStalks[c],u=Xs(s*.9+h.ph);h.pivot.rotation.x=h.rx+Math.sin(s*1.2+h.ph)*.12+u*.16,h.pivot.rotation.z=h.rz+Math.cos(s*.9+h.ph)*.1,h.eye.scale.setScalar(h.eyeBase*(1+Math.sin(s*2.6+h.ph)*.06))}for(let c=0;c<i.bodyEyes.length;c++){let h=i.bodyEyes[c],u=Xs(s*1.1+c*1.7);h.eye.scale.set(h.base*(1+u*.12),h.base*.82*(1-u*.1),h.base*.55),h.pupil.position.x=h.eye.position.x+Math.sin(s*.9+c)*.05}i.crownEye.scale.set(.9+Math.sin(s*2.2)*.06,.72+Math.cos(s*1.8)*.05,.5),i.crownPupil.position.x=Math.sin(s*1.3)*.08;let l=.16+Math.max(0,Math.sin(s*1.5))*.12+a*.3;i.mawUpper.rotation.x=-l,i.mawLower.rotation.x=l;for(let c=0;c<i.tumors.length;c++){let h=i.tumors[c];h.mesh.scale.setScalar(h.base*(1+Math.sin(s*1.7+c*2.1)*.06))}for(let c=0;c<i.tentacles.length;c++){let h=i.tentacles[c];h.rotation.x=Math.sin(s*.9+c*.9)*.16,h.rotation.z=Math.cos(s*.8+c*.7)*.16}i.body.rotation.y=Math.sin(s*.4)*.04,i.body.scale.set(3.9,4+Math.sin(s*1.1)*.07,3.3)}if(t){let l=Ep(n)[r],c=n.flash>0?n.flash/n.flashDur:0;i.coreMat.color.setRGB(Ti(l.core[0],3.4,c),Ti(l.core[1],3.4,c),Ti(l.core[2],3.4,c)),i.sprite.material.color.setRGB(l.core[0],l.core[1],l.core[2]),i.sprite.material.opacity=.66+Math.sin(s*3.2)*.12,i.light.color.setHex(l.light),i.light.intensity=190*o+a*160,i.bodyMat.emissive.setHex(l.body),i.bodyMat.emissiveIntensity=.45+r*.22+c*1.2,i.crownMat&&i.crownMat.color.setRGB(l.core[0],l.core[1],l.core[2]),i.crownMat2&&i.crownMat2.color.setRGB(l.core[0]*.6,l.core[1]*.6,l.core[2]*.6),i.haloMat&&i.haloMat.color.setRGB(l.core[0]*.5,l.core[1]*.5+.15,l.core[2]*.85),i.moonMat&&i.moonMat.color.setRGB(l.core[0]*.7,l.core[1]*.7,l.core[2]*.7),i.ringMat.color.setRGB(l.core[0]*.65,l.core[1]*.65,l.core[2]*.65),i.ringMat.opacity=.45+Math.sin(s*2.5)*.12;for(let h=0;h<i.accentMats.length;h++){let u=i.accentMats[h];u.userData.baseRGB||(u.userData.baseRGB=[u.color.r,u.color.g,u.color.b]);let d=u.userData.baseRGB,p=(.8+Math.sin(s*3.4+h*1.7)*.2)*(1+c*.5);u.color.setRGB(d[0]*p,d[1]*p,d[2]*p)}for(let h=0;h<i.accentDimMats.length;h++){let u=i.accentDimMats[h];u.userData.baseRGB||(u.userData.baseRGB=[u.color.r,u.color.g,u.color.b]);let d=u.userData.baseRGB,p=(.85+Math.sin(s*1.9+h)*.15)*(1+c*.4);u.color.setRGB(d[0]*p,d[1]*p,d[2]*p)}n.flash>0&&(n.flash=Math.max(0,n.flash-e))}else i.coreMat.color.setRGB(3.4,2.4,2.8),i.coreMat.color.multiplyScalar(.65+Math.random()*.6),i.sprite.material.opacity=.5+Math.random()*.4,i.light.intensity=Math.random()*520,i.root.rotation.z+=e*.25,i.arms[0].rotation.z-=e*.6,i.arms[1].rotation.z+=e*.6,n.group.position.y-=e*.35,n.group.scale.setScalar(Math.max(.25,n.group.scale.x-e*.035));i.arms[0].rotation.z=-.35-Math.sin(s*1.5)*.15-a*.5,i.arms[1].rotation.z=.35+Math.sin(s*1.5)*.15+a*.5,i.arms[0].rotation.x=Math.sin(s*1.1)*.1,i.arms[1].rotation.x=-Math.sin(s*1.1)*.1,i.arms[0].rotation.y=Math.sin(s*.8+.6)*.12,i.arms[1].rotation.y=-Math.sin(s*.8+.6)*.12;for(let l of i.shards)l.angle+=e*l.speed,l.mesh.position.set(Math.cos(l.angle)*l.radius,l.y+Math.sin(s*1.4+l.angle)*.45,Math.sin(l.angle)*l.radius),l.mesh.rotation.x+=e*l.spin,l.mesh.rotation.y+=e*l.spin*.7}var GT=new D;function wp(n,e,t){for(let i of n){if(i.type==="boss"){i.dead?(i.age+=e,i.removeT-=e,Eh(i,e,0),i.removeT<=0&&!i.keepDying&&(i.remove=!0)):pM(i,e,t),i.flash>0&&(i.flash=Math.max(0,i.flash-e));continue}if(i.dead){i.removeT-=e;let s=ys(i.removeT/.34,0,1);i.group.scale.setScalar(Math.max(.001,s)),i.root.rotation.y+=e*9,i.root.rotation.z+=e*(i.type==="bulwark"?.7:2.4),i.root.rotation.x-=e*.9,i.group.position.y-=e*.6,i.removeT<=0&&(i.remove=!0);continue}oM(i,e,t)}for(let i=0;i<n.length;i++){let s=n[i];if(!(s.dead||s.spawnT>0||s.type==="boss"))for(let r=i+1;r<n.length;r++){let a=n[r];if(a.dead||a.spawnT>0||a.type==="boss")continue;let o=a.pos.x-s.pos.x,l=a.pos.z-s.pos.z,c=s.radius+a.radius,h=o*o+l*l;if(h<c*c&&h>1e-6){let u=Math.sqrt(h),d=(c-u)*.5,p=o/u*d,x=l/u*d,S=a.type==="bulwark"?.2:1,m=s.type==="bulwark"?.2:1;s.pos.x-=p*S,s.pos.z-=x*S,a.pos.x+=p*m,a.pos.z+=x*m,s.group.position.x=s.pos.x,s.group.position.z=s.pos.z,a.group.position.x=a.pos.x,a.group.position.z=a.pos.z}}}}var Ne=n=>document.getElementById(n),St=(n,e,t)=>Math.min(t,Math.max(e,n)),yr=(n,e,t)=>n+(e-n)*t,Sn=(n,e,t,i)=>yr(n,e,1-Math.exp(-t*i)),Hn=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),Hp=n=>n[Math.random()*n.length|0],Rn=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Id=n=>(n=Math.max(0,Math.floor(n)),String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0")),mM=n=>String(Math.max(0,Math.floor(n))).padStart(6,"0"),br=n=>String(Math.max(0,Math.floor(n))).padStart(2,"0"),Ap=`
`,Gp="dawnbreak.settings.v1",Ut={sens:1.2,master:.8,music:.7,quality:"2k",muted:!1,adsMode:"hold"};try{let n=JSON.parse(localStorage.getItem(Gp)||"null");n&&typeof n=="object"&&(Number.isFinite(+n.sens)&&(Ut.sens=St(+n.sens,.3,2.5)),Number.isFinite(+n.master)&&(Ut.master=St(+n.master,0,1)),Number.isFinite(+n.music)&&(Ut.music=St(+n.music,0,1)),(n.quality==="2k"||n.quality==="1080"||n.quality==="auto")&&(Ut.quality=n.quality),(n.adsMode==="toggle"||n.adsMode==="hold")&&(Ut.adsMode=n.adsMode),Ut.muted=!!n.muted)}catch{}function ma(){try{localStorage.setItem(Gp,JSON.stringify(Ut))}catch{}}var jo=["2k","1080","auto"],Vp={"2k":be.pause.qualityOptions[0],1080:be.pause.qualityOptions[1],auto:be.pause.qualityOptions[2]},gM=["hold","toggle"],xM={hold:be.pause.adsOptions[0],toggle:be.pause.adsOptions[1]},k={loading:Ne("screenLoading"),menu:Ne("screenMenu"),pause:Ne("screenPause"),upgrade:Ne("screenUpgrade"),victory:Ne("screenVictory"),defeat:Ne("screenDefeat"),hud:Ne("hud"),bossCine:Ne("bossCine"),waveEn:Ne("hudWaveEn"),waveTotal:Ne("hudWaveTotal"),waveName:Ne("hudWaveName"),waveSub:Ne("hudWaveSub"),coreLabel:Ne("hudCoreLabel"),corePct:Ne("hudCorePct"),coreFill:Ne("coreFill"),bossBar:Ne("bossBar"),bossCn:Ne("bossCn"),bossEn:Ne("bossEn"),bossPhaseLabel:Ne("bossPhaseLabel"),bossFill:Ne("bossFill"),objective:Ne("hudObjective"),remain:Ne("hudRemain"),score:Ne("hudScore"),time:Ne("hudTime"),chainWrap:Ne("hudChainWrap"),chain:Ne("hudChain"),crosshair:Ne("crosshair"),hitmarker:Ne("hitmarker"),reloadWrap:Ne("reloadWrap"),reloadText:Ne("reloadText"),reloadFill:Ne("reloadFill"),indicators:Ne("indicators"),floaters:Ne("floaters"),banner:Ne("banner"),radar:Ne("radar"),shield:Ne("hudShield"),shieldFill:Ne("shieldFill"),health:Ne("hudHealth"),healthFill:Ne("healthFill"),abilityChrono:Ne("abilityChrono"),chronoTxt:Ne("chronoTxt"),abilityDash:Ne("abilityDash"),dashTxt:Ne("dashTxt"),weaponEn:Ne("weaponEn"),weaponName:Ne("weaponName"),weaponLevel:Ne("weaponLevel"),ammoMag:Ne("ammoMag"),ammoHint:Ne("ammoHint"),wslots:Array.from(document.querySelectorAll(".wslot")),vignette:Ne("vignette"),chronoFx:Ne("chronoFx"),flash:Ne("flash"),speedlines:Ne("speedlines"),toast:Ne("toast"),upgradeCards:Ne("upgradeCards"),qualitySeg:Ne("qualitySeg"),adsModeSeg:Ne("adsModeSeg"),renderInfo:Ne("renderInfo"),rngSens:Ne("rngSens"),rngMaster:Ne("rngMaster"),rngMusic:Ne("rngMusic"),rngSensVal:Ne("rngSensVal"),rngMasterVal:Ne("rngMasterVal"),rngMusicVal:Ne("rngMusicVal"),btnSoundMenu:Ne("btnSoundMenu"),btnSoundPause:Ne("btnSoundPause"),btnQualityMenu:Ne("btnQualityMenu"),soundMenuLabel:Ne("soundMenuLabel"),soundPauseLabel:Ne("soundPauseLabel"),qualityMenuLabel:Ne("qualityMenuLabel"),cineWarning:Ne("cineWarning"),cineCn:Ne("cineCn"),cineEn:Ne("cineEn"),cineTitle:Ne("cineTitle"),cineDesc:Ne("cineDesc"),vicKicker:Ne("vicKicker"),vicTitle:Ne("vicTitle"),vicEn:Ne("vicEn"),vicSubtitle:Ne("vicSubtitle"),vicQuote:Ne("vicQuote"),vicCta:Ne("vicCta"),vicCtaSub:Ne("vicCtaSub"),vicStats:Ne("vicStats"),vicRank:Ne("vicRank"),vicRankLabel:Ne("vicRankLabel"),vicRankDesc:Ne("vicRankDesc"),defStats:Ne("defStats")};k.coreBlock=k.coreFill?k.coreFill.closest(".hud-core"):null;k.healthBlock=k.healthFill?k.healthFill.closest(".health-block"):null;k.chronoRing=k.abilityChrono?k.abilityChrono.querySelector(".ab-ring"):null;k.dashRing=k.abilityDash?k.abilityDash.querySelector(".ab-ring"):null;k.radarCtx=k.radar?k.radar.getContext("2d"):null;var Ms=Ne("game"),xi=new dh({canvas:Ms,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"});xi.outputColorSpace=Tn;xi.toneMapping=dr;xi.toneMappingExposure=1.05;xi.setClearColor(329743,1);var Gn=new nr,ut=new qn(84,Math.max(.01,window.innerWidth/Math.max(1,window.innerHeight)),.05,640);ut.rotation.order="YXZ";Gn.add(ut);var Ct=op(Gn,xi),Yt=lp(Gn,ut),Ss=hp(xi),va=pp();function vM(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.28,"rgba(255,255,255,0.62)"),t.addColorStop(.62,"rgba(255,255,255,0.16)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=new Mi(n);return i.colorSpace=Tn,i}var Wp=vM(),yM=new In(2,2,{type:On,samples:4}),_r=new gh(xi,yM);_r.addPass(new xh(Gn,ut));var _M=new ha(new we(2,2),.5,.55,.8);_r.addPass(_M);_r.addPass(new vh);var ga=new ca({uniforms:{tDiffuse:{value:null},uTime:{value:0},uHurt:{value:0},uChrono:{value:0},uSpeed:{value:0},uRes:{value:new we(1,1)}},vertexShader:["varying vec2 vUv;","void main() {","  vUv = uv;","  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);","}"].join(Ap),fragmentShader:["uniform sampler2D tDiffuse;","uniform float uTime;","uniform float uHurt;","uniform float uChrono;","uniform float uSpeed;","uniform vec2 uRes;","varying vec2 vUv;","void main() {","  vec2 uv = vUv;","  vec2 c = uv - 0.5;","  float r2 = dot(c, c);","  float aberr = (0.0016 + uSpeed * 0.0045 + uChrono * 0.0015) * (1.0 + r2 * 3.0);","  vec3 col;","  col.r = texture2D(tDiffuse, uv + c * aberr).r;","  col.g = texture2D(tDiffuse, uv).g;","  col.b = texture2D(tDiffuse, uv - c * aberr).b;","  float n = fract(sin(dot(uv * uRes + vec2(uTime * 61.7, uTime * 37.3), vec2(12.9898, 78.233))) * 43758.5453);","  col += (n - 0.5) * 0.022;","  float vig = smoothstep(0.34, 0.95, length(c) * 1.28);","  col *= 1.0 - vig * 0.32;","  float hurtMask = uHurt * smoothstep(0.16, 0.74, length(c) * 1.2);","  col.r = mix(col.r, col.r + 0.45, hurtMask);","  col.gb *= 1.0 - hurtMask * 0.42;","  col = mix(col, col * vec3(0.82, 1.0, 1.16) + vec3(0.0, 0.012, 0.035), uChrono * 0.55);","  gl_FragColor = vec4(col, 1.0);","}"].join(Ap)});_r.addPass(ga);var Uh=1.68,qp=.42,MM=26,bM=8.2,Fh=84,Rp=1e3,on={cyan:[.42,1.8,2.8],amber:[2.8,1.7,.55],orange:[2.8,1.15,.38],violet:[1.7,.6,3.1],wraith:[.75,.45,2.3],stalker:[2.6,.4,.75],bulwark:[2.6,1.25,.4],boss:[2.8,.4,1.9],white:[2.4,2.4,2.6],red:[2.8,.5,.45]};var ei={pulse:{auto:!0,magSize:36,fireRate:.092,damage:16,pellets:1,spread:.0032,adsSpread:.001,moveSpread:.011,bloomPerShot:.0024,bloomMax:.028,bloomRecover:.075,reload:1.45,range:120,pierceBase:0,recoil:.0058,recoilYaw:.0024,kick:.9,fovAds:64,falloffStart:999,falloffEnd:1e3,minFalloff:1,sfx:"shoot_pulse",color:on.cyan,swap:.26},corona:{auto:!1,magSize:6,fireRate:.68,damage:11,pellets:9,spread:.055,adsSpread:.04,moveSpread:.02,bloomPerShot:.012,bloomMax:.06,bloomRecover:.13,reload:1.9,range:38,pierceBase:0,recoil:.042,recoilYaw:.013,kick:1.4,fovAds:72,falloffStart:8,falloffEnd:22,minFalloff:.28,sfx:"shoot_corona",color:on.orange,swap:.38},rail:{auto:!1,magSize:5,fireRate:.82,damage:150,pellets:1,spread:0,adsSpread:0,moveSpread:.006,bloomPerShot:.006,bloomMax:.02,bloomRecover:.1,reload:2.15,range:200,pierceBase:3,recoil:.058,recoilYaw:.014,kick:1.5,fovAds:36,falloffStart:999,falloffEnd:1e3,minFalloff:1,sfx:"shoot_rail",color:on.violet,swap:.42}},Rd=["overcharge","overspeed","aegis","siphon","chrono","dash","pierce","nova","renewal"],SM={overcharge:34,overspeed:26,aegis:34,siphon:22,chrono:14,dash:14,pierce:12,nova:22,renewal:12},Yn=60,Sr=3,Pd=Yn*Sr,EM=[5200,11e3,26e3],Ea=["I","II","III"];function Bh(n){return SM[n]||0}function Cp(n,e){let t=[1,5,11][n]||1,i=[.06,.09,.12][n]||.06;return t+i*(e-1)}function TM(n,e){if(e>=Yn)return{boss:!0,bossHp:EM[n]||5200,interval:2,maxAlive:0,hpScale:Cp(n,Yn-1),types:{},stage:n,round:e};let t=St((e-1)/(Yn-2),0,1),i=1+n*.4,s=Math.max(6,Math.round((11+29*t)*i)),r=s*(.2+.06*t),a=s*(.08+.09*t);n===0?(e<4&&(r=0),e<8&&(a=0)):n===1&&e<3&&(a=0),r=Math.round(r),a=Math.round(a);let o=Math.max(3,s-r-a),l={wraith:o};r>0&&(l.stalker=r),a>0&&(l.bulwark=a);let c=yr(1.05-n*.05,.52-n*.03,t),h=Math.min(26,Math.round(yr(8+n*2,16+n*4,t)));return{types:l,interval:c,maxAlive:Math.max(4,h),hpScale:Cp(n,e),stage:n,round:e,total:o+r+a}}var Ld=[];for(let n=0;n<Sr;n++)for(let e=1;e<=Yn;e++)Ld.push(TM(n,e));var wM={wraith:on.wraith,stalker:on.stalker,bulwark:on.bulwark,boss:on.boss},AM={wraith:4,stalker:5.5,bulwark:8};function Xp(){let n={};for(let e of Rd)n[e]=0;return n}function Oh(n){return{dmgMul:1+.2*n.overcharge,rateMul:1+.08*n.overspeed,reloadMul:1/(1+.06*n.overspeed),maxShield:75+15*n.aegis,shieldRegenMul:1+.15*n.aegis,siphon:2*n.siphon,chronoCd:12*Math.pow(.92,n.chrono),chronoDur:3+.5*n.chrono,dashCd:Math.max(.9,2.6*Math.pow(.9,n.dash)),dashInvuln:Math.min(.6,.28+.03*n.dash),pierce:n.pierce,nova:n.nova,novaRadius:4+.1*n.nova,novaDamage:30*n.nova,renewal:8*n.renewal}}var y={mode:"loading",ready:!1,time:0,worldTime:0,menuT:0,menuFloorPos:new D(0,0,20),waveIndex:-1,waveActive:!1,waveCfg:null,queue:[],spawnT:0,nextWaveT:0,clearPending:!1,clearDelay:0,stageIndex:0,stageClearPending:!1,stageStartScore:0,stageStartKills:0,stageStartElapsed:0,boss:null,bossPhase:1,bossSpawned:!1,bossSpawnT:0,bossCineT:0,enemies:[],upgrades:Xp(),stats:null,offered:[],coreHp:Rp,coreMax:Rp,coreFxT:0,score:0,kills:0,shots:0,hits:0,combo:0,comboT:0,maxCombo:0,stageMaxCombo:0,elapsed:0,victoryT:0,deathT:0,deathCause:"",god:!1,shake:0,hurtK:0,chronoK:0,speedK:0,hitSfxT:0,vmVisible:!1,radarAcc:0,_hoverAt:0};y.stats=Oh(y.upgrades);var M={pos:new D(0,0,Yo),yaw:0,pitch:-.02,y:0,vy:0,onGround:!0,vel:new D,hp:100,maxHp:100,shield:75,maxShield:75,regenDelay:0,wasRecharging:!1,adsK:0,speed:0,bobPhase:0,bobAmp:0,landKick:0,strafeK:0,fovKick:0,swayX:0,swayY:0,current:"pulse",ammo:{pulse:36,corona:6,rail:5},fireCd:0,swapLock:0,reloading:!1,reloadT:0,reloadDur:1,reloadSnd2:!1,recoilPitch:0,recoilYaw:0,bloom:0,spread:.004,dashCd:0,dashCdMax:2.6,dashT:0,dashInvuln:0,dashDir:new D(0,0,-1),chronoCd:0,chronoCdMax:12,chronoT:0,chronoDur:4,hurt:0,dead:!1,wantAds:!1},Je={keys:new Set,fireHeld:!1,firePressed:!1,adsHeld:!1,adsToggle:!1,jumpQueued:!1},Ks=[],gr=[],xr=[],Es=[],RM=new ds(.82,1,48),CM=new bi(1,36),IM=new un(1,1,1,8,1,!0),PM=new Ns(.16,0),LM=new gn({color:new Se(2.6,1.5,.5),toneMapped:!1}),tw=new D,DM=new D,nw=new D,iw=new D,NM=new D(0,1,0),sw=new D,Ip=1,_s=1,_a=0,Ch=0,Ih=0,vr=0,Ed=0,Td=0,wd=0,Bi=0,Oi=0,es=4,Pp="",el=!1,pa=!1,ji=!1,Ad=!1;function UM(n){n=St(n|0,1,3999);let e=[[1e3,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],t="";for(let i of e)for(;n>=i[0];)t+=i[1],n-=i[0];return t}function zt(n,e){try{va.sfx(n,e||{})}catch{}}function Ma(n){try{va.sting(n)}catch{}}function Tt(n){try{typeof va[n]=="function"&&va[n].apply(va,Array.prototype.slice.call(arguments,1))}catch{}}function Ph(){Tt("setMuted",Ut.muted),Tt("setMasterVolume",Ut.master),Tt("setMusicVolume",Ut.music)}function zh(n){return St(Math.floor(n/Yn),0,Sr-1)}function Ta(n){return n%Yn+1}function kh(n){return be.stages[St(n,0,Sr-1)]}function Dd(n,e){let t=kh(n).chapters;return t[Math.max(0,Math.min(t.length-1,Math.floor((e-1)/10)))]}function Zs(n){return kh(n).boss}function Nd(){if(y.waveIndex<0)return 1;let n=Ta(y.waveIndex);return y.waveCfg&&y.waveCfg.boss?3:n>=45||y.stageIndex>=2||y.stageIndex>=1&&n>=20?2:1}function Lp(){y.mode==="menu"?(Tt("startMusic","menu"),Tt("setIntensity",0)):y.mode==="playing"||y.mode==="victoryPending"?(Tt("startMusic","combat"),Tt("setIntensity",Nd())):y.mode==="victory"&&Tt("setIntensity",4)}function bs(){if(!(el||pa)){pa=!0;try{let n=va.unlock();n&&typeof n.then=="function"?n.then(e=>{pa=!1,el=!!e,e&&(Ph(),Lp())}).catch(()=>{pa=!1}):(pa=!1,el=!0,Ph(),Lp())}catch{pa=!1}}}var FM={stalker_windup:["enemy_shoot",.55,.3],stalker_pounce:["dash",1.35,.45],enemy_slam:["explosion",.6,.3],bulwark_windup:["enemy_shoot_bulwark",.8,.35],boss_blink:["enemy_spawn",.6,.4],boss_volley:["enemy_shoot_boss",1,.6],boss_ring:["enemy_shoot_boss",.7,.5],boss_summon:["enemy_spawn",.8,.55],boss_fissure:["explosion",.55,.45],boss_beam_charge:["boss_laser_warn",1,.85]};function BM(n,e){if(e=e||{},n==="enemy_melee")return;if(n==="enemy_shoot"){zt(e.type==="bulwark"?"enemy_shoot_bulwark":"enemy_shoot",{volume:.5,pitch:Hn(.9,1.1)});return}let t=FM[n];if(t){zt(t[0],{volume:t[2],pitch:t[1]});return}zt(n,{volume:.55,pitch:e.pitch!=null?e.pitch:1})}function xt(n,e){n&&n.textContent!==e&&(n.textContent=e)}function $o(n,e){let t=St(e,0,100).toFixed(1)+"%";n&&n._w!==t&&(n._w=t,n.style.width=t)}function Dp(n,e,t){if(!n)return;let i=e+t;n._v!==i&&(n._v=i,n.style.setProperty(e,t))}function Np(n,e,t,i,s){if(!n)return;let r=(e?1:0)+":"+(t?1:0);n._st!==r&&(n._st=r,n.classList.toggle("active",!!e),n.classList.toggle("cooling",!!t)),xt(s,i)}function OM(){return be.controls.map(n=>'<div class="ctrl"><span class="ctrl-keys">'+Rn(n.keys)+'</span><span class="ctrl-label">'+Rn(n.label)+"</span></div>").join("")}function zM(){let n=(l,c)=>{let h=Ne(l);h&&(h.textContent=c)};document.title=be.brand.title+" \xB7 "+be.brand.cn+" \u2014 "+be.brand.edition,n("brandTitleInline",be.brand.title),n("menuKicker",be.menu.kicker),n("menuTitle",be.brand.title),n("menuEdition",be.brand.edition),n("menuCn",be.brand.cn),n("menuLatin",be.brand.latin),n("menuTaglineZh",be.menu.taglineZh),n("menuTaglineEn",be.menu.taglineEn),n("menuIntro",be.menu.intro),n("menuCta",be.menu.cta),n("menuCtaSub",be.menu.ctaSub),n("menuHint",be.menu.hint),n("menuBriefTitle",be.menu.briefTitle),n("menuQuote",be.menu.taglineZh),n("menuCredit",be.brand.credit),n("controlsTitle",be.pause.controlsTitle);let e=Ne("menuMeta");e&&(e.innerHTML=be.menu.meta.map(l=>"<span>"+Rn(l)+"</span>").join(""));let t=Ne("menuBrief");t&&(t.innerHTML=be.menu.brief.map(l=>'<div class="brief-item"><span class="b-label">'+Rn(l.label)+'</span><span class="b-text">'+Rn(l.text)+"</span></div>").join(""));let i=OM(),s=Ne("menuControls");s&&(s.innerHTML=i);let r=Ne("pauseControls");r&&(r.innerHTML=i),n("pauseKicker",be.pause.kicker),n("pauseTitle",be.pause.title),n("pauseSubtitle",be.pause.subtitle),n("pauseSettingsTitle",be.pause.settingsTitle),n("sensLabel",be.pause.sensitivity),n("masterLabel",be.pause.masterVolume),n("musicLabel",be.pause.musicVolume),n("qualityLabel",be.pause.quality),n("pauseResume",be.pause.resume),n("pauseControlsTitle",be.pause.controlsTitle),n("adsModeLabel",be.pause.adsMode);let a=Ne("btnRestartPause");a&&(a.textContent=be.pause.restart),n("btnQuit",be.pause.quit),n("upgKicker",be.upgradeScreen.kicker),n("upgTitle",be.upgradeScreen.title),n("upgSubtitle",be.upgradeScreen.subtitle),n("upgHint",be.upgradeScreen.hint),n("upgPickHint",be.upgradeScreen.pickHint),n("cineWarning",be.boss?be.boss.warning:""),n("cineCn",be.enemies.boss.name),n("cineEn",be.enemies.boss.en),n("cineTitle",be.enemies.boss.title),n("cineDesc",""),n("vicKicker",be.victory.kicker),n("vicTitle",be.victory.title),n("vicEn",be.victory.en),n("vicSubtitle",be.victory.subtitle),n("vicQuote",be.victory.quote),n("vicCta",be.victory.cta),n("vicCtaSub",be.victory.ctaSub),n("vicRankLabel",be.victory.stats.rank),n("defKicker",be.defeat.kicker),n("defTitle",be.defeat.title),n("defEn",be.defeat.en),n("defSubtitle",be.defeat.subtitle),n("defQuote",be.defeat.quote),n("defCta",be.defeat.cta),n("defCtaSub",be.defeat.ctaSub),n("bossCn",be.enemies.boss.name),n("bossEn",be.enemies.boss.en),n("hudWaveTotal","/ "+br(Yn)),n("reloadText",be.hud.reloading);let o=Ne("pauseTip");o&&(o.textContent=Hp(be.tips));for(let l of k.wslots){let c=l.dataset.weapon,h=l.querySelector("span"),u=be.weapons[c];h&&u&&(h.textContent=u.name)}}function Ud(){if(xt(k.qualityMenuLabel,Vp[Ut.quality]),!k.qualitySeg)return;let n=k.qualitySeg.querySelectorAll("button");for(let e=0;e<n.length;e++)n[e].classList.toggle("active",n[e].dataset.quality===Ut.quality)}function Up(){if(!k.adsModeSeg)return;let n=k.adsModeSeg.querySelectorAll("button");for(let e=0;e<n.length;e++)n[e].classList.toggle("active",n[e].dataset.ads===Ut.adsMode)}function Fd(){let n=Ut.muted?be.menu.soundOff:be.menu.soundOn;xt(k.soundMenuLabel,n),xt(k.soundPauseLabel,n);for(let e of[k.btnSoundMenu,k.btnSoundPause]){if(!e)continue;let t=e.querySelector(".dot");t&&t.classList.toggle("muted",Ut.muted)}}function Lh(){let n=Math.round(Ch*_a)+" \xD7 "+Math.round(Ih*_a)+" \xB7 "+(vr>0?Math.round(vr):"--")+" FPS";n!==Pp&&(Pp=n,xt(k.renderInfo,n))}function kM(){Ut.muted=!Ut.muted,Tt("setMuted",Ut.muted),Fd(),ma()}function HM(){k.rngSens&&(k.rngSens.value=Ut.sens.toFixed(2),k.rngSensVal.textContent=Ut.sens.toFixed(2),k.rngSens.addEventListener("input",()=>{Ut.sens=St(+k.rngSens.value,.3,2.5),k.rngSensVal.textContent=Ut.sens.toFixed(2),ma()})),k.rngMaster&&(k.rngMaster.value=String(Ut.master),k.rngMasterVal.textContent=String(Math.round(Ut.master*100)),k.rngMaster.addEventListener("input",()=>{Ut.master=St(+k.rngMaster.value,0,1),k.rngMasterVal.textContent=String(Math.round(Ut.master*100)),Tt("setMasterVolume",Ut.master),ma()})),k.rngMusic&&(k.rngMusic.value=String(Ut.music),k.rngMusicVal.textContent=String(Math.round(Ut.music*100)),k.rngMusic.addEventListener("input",()=>{Ut.music=St(+k.rngMusic.value,0,1),k.rngMusicVal.textContent=String(Math.round(Ut.music*100)),Tt("setMusicVolume",Ut.music),ma()})),k.qualitySeg&&(k.qualitySeg.innerHTML=jo.map(n=>'<button type="button" data-quality="'+n+'">'+Rn(Vp[n])+"</button>").join(""),k.qualitySeg.addEventListener("click",n=>{let e=n.target.closest?n.target.closest("button[data-quality]"):null;e&&Fp(e.dataset.quality)})),k.btnQualityMenu&&k.btnQualityMenu.addEventListener("click",()=>{let n=jo[(jo.indexOf(Ut.quality)+1)%jo.length];Fp(n)}),k.adsModeSeg&&(k.adsModeSeg.innerHTML=gM.map(n=>'<button type="button" data-ads="'+n+'">'+Rn(xM[n])+"</button>").join(""),k.adsModeSeg.addEventListener("click",n=>{let e=n.target.closest?n.target.closest("button[data-ads]"):null;e&&(Ut.adsMode=e.dataset.ads==="toggle"?"toggle":"hold",Ut.adsMode!=="toggle"&&(Je.adsToggle=!1),ma(),Up())}));for(let n of[k.btnSoundMenu,k.btnSoundPause])n&&n.addEventListener("click",kM);Fd(),Ud(),Up()}function GM(){let n=Math.max(1,window.innerWidth);return Ut.quality==="1080"?1920/n:Ut.quality==="auto"?Math.min(window.devicePixelRatio||1,1.6):2560/n}function ya(n){let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);Ip=GM();let i=St(Ip*_s,.45,3);if(!n&&Math.abs(i-_a)<.004&&e===Ch&&t===Ih){Lh();return}_a=i,Ch=e,Ih=t,xi.setPixelRatio(i),xi.setSize(e,t,!1),_r.setPixelRatio(i),_r.setSize(e,t),ut.aspect=e/t,ut.updateProjectionMatrix(),Ss.resize(e/t),Yt.setViewport(t,i),ga.uniforms.uRes.value.set(e*i,t*i),Lh()}function Fp(n){jo.indexOf(n)<0||(Ut.quality=n,_s=1,es=4,ya(!0),Ud(),ma())}function VM(){if(document.hidden)return;Lh();let n=y.mode;if(n==="paused"||n==="upgrade"||n==="loading"||n==="victory"||n==="defeat"||!y.ready){Bi=0,Oi=0;return}if(es>0){es--;return}vr>0&&vr<40?(Bi++,Oi=0):vr>55?(Oi++,Bi=0):(Bi=0,Oi=0),Bi>=2&&_s>.5?(_s=Math.max(.5,_s*.88),ya(),es=3,Bi=0):Oi>=8&&_s<1&&(_s=Math.min(1,_s*1.05),ya(),es=4,Oi=0)}function Js(n){k.hud.classList.toggle("hidden",!n),k.hud.setAttribute("aria-hidden",n?"false":"true")}function ts(n){y.vmVisible=!!n,Ss.setVisible(!!n)}function wa(){for(let n of[k.menu,k.pause,k.upgrade,k.victory,k.defeat])n&&n.classList.add("hidden")}function ba(n,e,t,i,s,r){let a='<div class="b-kicker">'+Rn(n)+'</div><div class="b-title">'+Rn(e)+'</div><div class="b-en">'+Rn(t)+"</div>";i&&(a+='<div class="b-sub">'+Rn(i)+"</div>"),k.banner.className="banner"+(s?" "+s:""),k.banner.innerHTML=a,k.banner.style.animationDuration=(r||2.8)+"s",k.banner.offsetWidth,k.banner.classList.add("show")}function ci(n,e,t,i){if(y.mode!=="playing"&&y.mode!=="victoryPending")return;let s=document.createElement("div");s.className="floater"+(e?" "+e:""),s.textContent=n;let r=t===void 0?Hn(-48,48):t,a=i===void 0?Hn(-12,12):i;s.style.marginLeft=r.toFixed(0)+"px",s.style.marginTop=a.toFixed(0)+"px",k.floaters.appendChild(s),setTimeout(()=>{s.parentNode&&s.parentNode.removeChild(s)},1150)}function Yp(n,e){let t=k.hitmarker;t.className="hitmarker"+(n?" crit":"")+(e?" kill":""),t.offsetWidth,t.classList.add("show")}function wi(n){y.shake=Math.min(1.8,y.shake+n)}function Mr(n){k.flash.style.transition="none",k.flash.style.opacity=String(n===void 0?.35:n),requestAnimationFrame(()=>{k.flash.style.transition="opacity 0.38s ease-out",k.flash.style.opacity="0"})}function WM(n){if(!n)return;let e=n.x-M.pos.x,t=n.z-M.pos.z,s=Math.atan2(e,t)-(M.yaw+Math.PI);for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;let r=document.createElement("div");r.className="dmg-ind",r.style.transform="rotate("+s.toFixed(3)+"rad)",r.innerHTML="<i></i>",k.indicators.appendChild(r),setTimeout(()=>{r.parentNode&&r.parentNode.removeChild(r)},900)}var Bp=0;function Rh(n,e){xt(k.toast,n),k.toast.classList.add("show"),clearTimeout(Bp),Bp=setTimeout(()=>{k.toast.classList.remove("show")},e||2200)}function qM(){let n=Rd.filter(t=>y.upgrades[t]<Bh(t));for(let t=n.length-1;t>0;t--){let i=Math.random()*(t+1)|0,s=n[t];n[t]=n[i],n[i]=s}let e=n.slice(0,3);if(e.length<3){let t=Rd.filter(i=>e.indexOf(i)<0);for(;e.length<3&&t.length;)e.push(t.shift())}y.offered=e,XM()}function XM(){let n="";for(let e=0;e<y.offered.length;e++){let t=y.offered[e],i=be.upgrades[t],s=y.upgrades[t],r=Bh(t),a=Math.min(r,10),o=Math.min(a,Math.ceil((s+1)/r*a)),l="";for(let c=0;c<a;c++)l+='<span class="pip'+(c<o?" on":"")+'"></span>';n+='<button type="button" class="upg-card" data-key="'+t+'" style="--i:'+e+'">',n+='<span class="upg-index">'+br(e+1)+"</span>",n+='<span class="upg-glyph">'+Rn(i.glyph)+"</span>",n+='<span class="upg-en">'+Rn(i.en)+"</span>",n+='<span class="upg-name">'+Rn(i.name)+"</span>",n+='<span class="upg-desc">'+Rn(i.desc)+"</span>",n+='<span class="upg-level"><span>'+Rn(be.upgradeScreen.level)+'</span><span class="pips">'+l+"</span><span>LV "+(s+1)+" / "+r+"</span></span>",n+='<span class="upg-flavor">\u201C'+Rn(i.flavor)+"\u201D</span>",n+="</button>"}k.upgradeCards.innerHTML=n}var Op={stage:{S:17e4,A:1e5,B:45e3},final:{S:75e4,A:45e4,B:18e4}};function Kp(n,e){let t=Op[e]||Op.final;return n>=t.S?"S":n>=t.A?"A":n>=t.B?"B":"C"}function YM(){let n=y.shots>0?Math.round(y.hits/y.shots*100):0,e=Kp(y.score,"final"),t={score:Math.round(y.score).toLocaleString("en-US"),kills:String(y.kills),accuracy:n+"%",time:Id(y.elapsed),combo:"\xD7"+y.maxCombo},i=["score","kills","accuracy","time","combo"],s="";for(let r of i)s+='<div class="stat"><b>'+Rn(t[r])+"</b><span>"+Rn(be.victory.stats[r])+"</span></div>";k.vicStats.innerHTML=s,xt(k.vicKicker,be.victory.kicker),xt(k.vicTitle,be.victory.title),xt(k.vicEn,be.victory.en),xt(k.vicSubtitle,be.victory.subtitle),xt(k.vicQuote,be.victory.quote),xt(k.vicCta,be.victory.cta),xt(k.vicCtaSub,be.victory.ctaSub),xt(k.vicRank,e),xt(k.vicRankLabel,be.victory.stats.rank),xt(k.vicRankDesc,be.rank[e])}function KM(){let n=y.shots>0?Math.round(y.hits/y.shots*100):0,e=y.stageIndex,t=kh(e),i=y.score-y.stageStartScore,s=y.kills-y.stageStartKills,r=y.elapsed-y.stageStartElapsed,a=Kp(i,"stage"),o=be.stageClear.stats||be.victory.stats,l={score:Math.round(i).toLocaleString("en-US"),kills:String(s),accuracy:n+"%",time:Id(r),combo:"\xD7"+y.stageMaxCombo},c=["score","kills","accuracy","time","combo"],h="";for(let u of c)h+='<div class="stat"><b>'+Rn(l[u])+"</b><span>"+Rn(o[u])+"</span></div>";k.vicStats.innerHTML=h,xt(k.vicKicker,"STAGE "+t.roman+" \xB7 "+be.stageClear.kicker),xt(k.vicTitle,be.stageClear.title),xt(k.vicEn,be.stageClear.en),xt(k.vicSubtitle,be.stageClear.subtitle+" "+(t.clearQuote||"")),xt(k.vicQuote,be.rank[a]),xt(k.vicCta,be.stageClear.cta),xt(k.vicCtaSub,be.stageClear.ctaSub),xt(k.vicRank,a),xt(k.vicRankLabel,be.victory.stats.rank),xt(k.vicRankDesc,be.rank[a])}function ZM(){let n=y.shots>0?Math.round(y.hits/y.shots*100):0,e=y.stageIndex,t=Math.max(1,Ta(y.waveIndex>=0?y.waveIndex:0)),i={wave:Ea[e]+" \xB7 "+br(t)+" / "+Yn,kills:String(y.kills),accuracy:n+"%",score:Math.round(y.score).toLocaleString("en-US")},s="";for(let r of["wave","kills","accuracy","score"])s+='<div class="stat"><b>'+Rn(i[r])+"</b><span>"+Rn(be.defeat.stats[r])+"</span></div>";k.defStats.innerHTML=s}function JM(n){if(Es.length>=16)return;let e=new et;e.add(new Qe(PM,LM));let t=new di({map:Wp,color:new Se(2.6,1.5,.5),transparent:!0,opacity:.8,blending:$t,depthWrite:!1,toneMapped:!1}),i=new _i(t);i.scale.setScalar(1.25),e.add(i),e.position.set(n.x,1,n.z),Gn.add(e),Es.push({group:e,mat:t,x:n.x,z:n.z,age:0,phase:Hn(6.28),life:18})}function Cd(n){let e=Es[n];Gn.remove(e.group),e.mat.dispose(),Es.splice(n,1)}function $M(n){for(let e=Es.length-1;e>=0;e--){let t=Es[e];if(t.age+=n,t.age>t.life){Cd(e);continue}let i=M.pos.x-t.x,s=M.pos.z-t.z,r=Math.hypot(i,s)||.001;if(r<3.4){let a=1-r/3.4;t.x+=i/r*(3.2+8*a)*n,t.z+=s/r*(3.2+8*a)*n}if(Math.hypot(M.pos.x-t.x,M.pos.z-t.z)<1.05){kd(12,16),Yt.pickupBurst(new D(t.x,1,t.z),on.amber),zt("pickup",{volume:.75,pitch:1.05}),ci("\u4F59\u6E29 \xB7 \u751F\u547D +12 \xB7 \u62A4\u76FE +16","info"),Cd(e);continue}t.group.position.set(t.x,.95+Math.sin(t.age*4+t.phase)*.12,t.z),t.group.rotation.y+=n*2.2,t.mat.opacity=.65+.25*Math.sin(t.age*6+t.phase)}}function QM(n,e,t){if(t=t||{},Ks.length>140)return;let i=t.color||[2.4,1.1,.4],s=new di({map:Wp,color:new Se().setRGB(i[0],i[1],i[2]),transparent:!0,opacity:1,blending:$t,depthWrite:!1,toneMapped:!1}),r=new _i(s),a=t.radius||.3;r.scale.setScalar(a*4.6),r.position.copy(n),Gn.add(r),Ks.push({group:r,mat:s,pos:n.clone(),dir:e.clone().normalize(),speed:t.speed||10,damage:t.damage||10,radius:a,kind:t.kind||"bolt",origin:n.clone(),life:7,age:0})}function jM(){for(let n of Ks)Gn.remove(n.group),n.mat.dispose();Ks.length=0}function eb(){for(let n of gr)Gn.remove(n.group),n.ringMat.dispose(),n.discMat.dispose();gr.length=0}function tb(){for(let n of xr)Gn.remove(n.mesh),n.mat.dispose();xr.length=0}function il(){jM(),eb(),tb()}function nb(n){if(n.y<=.05||n.x*n.x+n.z*n.z>(fn+2)*(fn+2))return!0;let e=Ct.colliders;for(let t=0;t<e.length;t++){let i=e[t];if(!(n.y>i.h))if(i.kind==="circle"){let s=n.x-i.x,r=n.z-i.z;if(s*s+r*r<i.r*i.r)return!0}else{let s=n.x-i.x,r=n.z-i.z,a=Math.cos(i.rot),o=Math.sin(i.rot),l=s*a-r*o,c=s*o+r*a;if(Math.abs(l)<i.hx&&Math.abs(c)<i.hz)return!0}}return!1}function ib(n,e){for(let t=Ks.length-1;t>=0;t--){let i=Ks[t];i.life-=n,i.age+=n,i.pos.addScaledVector(i.dir,i.speed*n);let s=i.pos.x-M.pos.x,r=i.pos.z-M.pos.z,a=e&&s*s+r*r<Math.pow(.56+i.radius*.6,2)&&i.pos.y>M.y+.05&&i.pos.y<M.y+1.95,o=i.life<=0,l=i.kind==="boss"?on.boss:on.orange;if(a?(Aa(i.damage,i.origin,"bolt"),Yt.hitSpark(i.pos.clone(),i.dir.clone().multiplyScalar(-1),l,1.1),o=!0):nb(i.pos)&&(Yt.hitSpark(i.pos.clone(),DM.set(-i.dir.x,.3,-i.dir.z).normalize(),l,.7),o=!0),o){Gn.remove(i.group),i.mat.dispose(),Ks.splice(t,1);continue}i.group.position.copy(i.pos),i.group.scale.setScalar(i.radius*(4.4+Math.sin(i.age*24)*.5))}}function sb(n,e,t){t=t||{};let i=t.radius||2.5,s=t.delay||1,r=t.color||on.violet,a=new et,o=new Se().setRGB(r[0],r[1],r[2]),l=new gn({color:o,transparent:!0,opacity:.6,side:vn,blending:$t,depthWrite:!1,toneMapped:!1}),c=new gn({color:o,transparent:!0,opacity:.12,side:vn,blending:$t,depthWrite:!1,toneMapped:!1}),h=new Qe(RM,l);h.rotation.x=-Math.PI/2,h.scale.setScalar(i);let u=new Qe(CM,c);u.rotation.x=-Math.PI/2,u.scale.setScalar(i),a.add(u),a.add(h),a.position.set(n,.06,e),Gn.add(a),gr.push({group:a,ringMat:l,discMat:c,x:n,z:e,radius:i,delay:s,damage:t.damage||20,color:r,t:0})}function rb(n,e){for(let t=gr.length-1;t>=0;t--){let i=gr[t];i.t+=n;let s=St(i.t/i.delay,0,1),r=.5+.5*Math.sin(i.t*26);if(i.ringMat.opacity=.32+s*.5+r*.14,i.discMat.opacity=.05+s*.2,i.group.scale.setScalar(1+(1-s)*.12),i.t>=i.delay){if(Yt.explosion(new D(i.x,.9,i.z),i.color,{scale:1.3}),Yt.ring(new D(i.x,.06,i.z),i.color,{floor:!0,from:.4,to:i.radius*2.1,life:.5,intensity:1.5}),wi(.32),zt("explosion",{volume:.5,pitch:.75,pan:St((i.x-M.pos.x)/20,-1,1)}),e){let a=M.pos.x-i.x,o=M.pos.z-i.z;a*a+o*o<(i.radius+.25)*(i.radius+.25)&&Aa(i.damage,new D(i.x,0,i.z),"hazard")}Gn.remove(i.group),i.ringMat.dispose(),i.discMat.dispose(),gr.splice(t,1)}}}function ab(n,e,t){t=t||{};let i=t.radius||.5,s=t.charge||.7,r=t.life||.34,a=t.color||on.boss,o=48,l=new gn({color:new Se().setRGB(a[0],a[1],a[2]),transparent:!0,opacity:0,blending:$t,depthWrite:!1,side:vn,toneMapped:!1}),c=new Qe(IM,l),h=e.clone().normalize();c.quaternion.setFromUnitVectors(NM,h),c.position.copy(n).addScaledVector(h,o*.5),c.scale.set(i*.2,o,i*.2),Gn.add(c),xr.push({mesh:c,mat:l,origin:n.clone(),dir:h,radius:i,charge:s,life:r,damage:t.damage||22,color:a,t:0,fired:!1,len:o})}function ob(n,e){for(let t=xr.length-1;t>=0;t--){let i=xr[t];i.t+=n;let s=!1;if(i.fired){let r=St(1-i.t/i.life,0,1),a=i.radius*(.55+.45*r)*(1+Math.sin(i.t*60+i.origin.x)*.08);i.mesh.scale.set(a,i.len,a),i.mat.opacity=Math.pow(r,.6),i.t>=i.life&&(s=!0)}else{let r=St(i.t/i.charge,0,1),a=i.radius*(.16+.12*r)*(1+.22*Math.sin(i.t*42));if(i.mesh.scale.set(a,i.len,a),i.mat.opacity=.12+r*.4,i.t>=i.charge&&(i.fired=!0,i.t=0,i.mesh.scale.set(i.radius,i.len,i.radius),i.mat.opacity=1,Yt.beam(i.origin.clone(),i.origin.clone().addScaledVector(i.dir,i.len),i.color,{radius:i.radius*.42,life:i.life,intensity:2.2}),Yt.explosion(i.origin.clone(),i.color,{scale:1.6}),wi(.7),zt("boss_laser",{volume:.85}),zt("explosion",{volume:.4,pitch:1.2}),e)){let o=new D(M.pos.x,M.y+1.15,M.pos.z),l=new D().subVectors(o,i.origin),c=l.dot(i.dir);c>0&&c<i.len&&l.clone().addScaledVector(i.dir,-c).length()<i.radius+.58&&Aa(i.damage,i.origin,"beam")}}s&&(Gn.remove(i.mesh),i.mat.dispose(),xr.splice(t,1))}}function Bd(n,e){ib(n,e),rb(n,e),ob(n,e)}var Sa=null;function Zp(){for(let n of y.enemies)Gn.remove(n.group);y.enemies.length=0,y.boss=null,y.bossSpawned=!1,k.bossBar.classList.add("hidden")}function lb(){let n=Ct.spawnPoints,e=0,t=-1;for(let i=0;i<4;i++){let s=Math.random()*n.length|0,r=n[s],a=Math.hypot(r.x-M.pos.x,r.z-M.pos.z);if(a>9)return{p:r,idx:s};a>t&&(t=a,e=s)}return{p:n[e],idx:e}}function Od(n,e,t){t=t||{};let i=Ct.spawnPoints,s,r;if(t.near)r=Math.random()*i.length|0,s=i[r];else{let c=lb();s=c.p,r=c.idx}let a=new D(s.x,0,s.z),o=Math.atan2(-a.x,-a.z),l=_p(n,a,{hpScale:e,yaw:o,isAdd:!!t.isAdd,stage:y.stageIndex});return Gn.add(l.group),y.enemies.push(l),Yt.spawnBurst(new D(a.x,0,a.z),wM[n]||on.wraith,n==="bulwark"?1.3:1),typeof Ct.flashPortal=="function"&&Ct.flashPortal(r),zt("enemy_spawn",{volume:.38,pitch:n==="bulwark"?.7:Hn(.9,1.15)}),l}function cb(n,e){let t=y.waveCfg?y.waveCfg.hpScale:1;for(let i=0;i<(e|0);i++){let s=0;for(let r of y.enemies)r.dead||s++;if(s>=22)break;Od(n,t,{near:!0,isAdd:!0})}}function zd(){if(y.boss&&!y.boss.dead)return;let n=y.waveCfg&&y.waveCfg.boss?y.waveCfg:Ld[y.stageIndex*Yn+(Yn-1)],e=Tp(new D(0,5.3,18),{hp:n.bossHp,stage:y.stageIndex});e.keepDying=!1,Gn.add(e.group),y.enemies.push(e),y.boss=e,y.bossPhase=1,y.bossSpawned=!0,k.bossBar.classList.remove("hidden");let t=Zs(y.stageIndex);xt(k.bossCn,t.name),xt(k.bossEn,t.en),zt("boss_roar",{volume:.9}),wi(.9),Yt.explosion(new D(0,5.3,18),on.boss,{scale:2.2}),Yt.ring(new D(0,.06,18),on.boss,{floor:!0,from:1,to:12,life:.9,intensity:1.5}),Mr(.2)}function kd(n,e){n>0&&(M.hp=Math.min(M.maxHp,M.hp+n)),e>0&&(M.shield=Math.min(M.maxShield,M.shield+e))}function Aa(n,e,t){if(y.mode!=="playing"||M.dead||y.god)return;if(M.dashInvuln>0){ci("\u76F8\u4F4D\u95EA\u907F","info");return}let i=Math.max(0,n),s=M.shield>0;if(M.shield>0){let r=Math.min(M.shield,i);M.shield-=r,i-=r}i>0&&(M.hp=Math.max(0,M.hp-i)),M.regenDelay=3.2,M.wasRecharging=!1,M.hurt=Math.min(1.25,M.hurt+(i>0?.62+Math.min(.35,i*.012):.36)),wi(.28+Math.min(.55,i*.018)),e&&WM(e),i>0&&zt("player_hurt",{volume:.85,pitch:Hn(.94,1.06)}),s&&M.shield<=0?(zt("shield_break",{volume:.85}),ci(be.floaters.shieldBreak,"danger")):s&&i<=0&&zt("shield_hit",{volume:.5,pitch:Hn(.92,1.08)}),M.hp<=0&&em("player")}function hb(n,e){if(e>4||y.mode!=="playing")return;let t=y.stats.novaRadius,i=y.stats.novaDamage;Yt.explosion(new D(n.x,.9,n.z),on.amber,{scale:1.35}),Yt.ring(new D(n.x,.06,n.z),on.amber,{floor:!0,from:.4,to:t+1.2,life:.45,intensity:1.3}),zt("nova",{volume:.42,pitch:Hn(.94,1.08)});let s=y.enemies.slice();for(let r of s){if(y.mode!=="playing")break;if(r.dead||r.dying)continue;let a=t+(r.radius||0),o=r.pos.x-n.x,l=r.pos.z-n.z;o*o+l*l<=a*a&&Hh(r,i,!1,null,{fromNova:!0,depth:e+1,ignoreInvuln:!0})}}function ub(n,e,t){t=t||0,y.kills+=1,y.combo+=1,y.comboT=4,y.combo>y.maxCombo&&(y.maxCombo=y.combo),y.combo>y.stageMaxCombo&&(y.stageMaxCombo=y.combo);let i=1+Math.min(y.combo,40)*.05,s=Math.max(1,Math.round((n.scoreValue||100)*i*(e?1.25:1)));y.score+=s,ci("+"+s,e?"crit":"kill"),Yp(e,!0),zt("kill",{volume:.7,pitch:e?1.12:Hn(.95,1.05)}),e&&zt("headshot",{volume:.55}),y.combo>0&&y.combo%5===0&&zt("combo_up",{volume:.6}),y.stats.siphon>0&&kd(y.stats.siphon,y.stats.siphon),(M.hp<M.maxHp-5||M.shield<M.maxShield-5)&&Math.random()<.12&&JM(n.pos),y.stats.nova>0&&hb(n.pos,t)}function Hh(n,e,t,i,s){if(s=s||{},!n||n.dead||n.dying)return{hit:!1,killed:!1,crit:!1};if(!s.ignoreInvuln&&n.type==="boss"&&n.invuln>0)return i&&!s.quiet&&(Yt.hitSpark(i.point,i.normal,on.boss,.8),ci("\u514D\u75AB","info")),{hit:!0,killed:!1,crit:!1,immune:!0};let r=e,a=!1;return s.fromNova||(t&&(r*=n.critMult||1.5),bp(n,i?i.point:n.pos,M.pos)&&(a=!0,t=!1,r*=.16)),n.hp-=r,Sp(n,r),i&&!s.quiet&&!s.fromNova&&(Yt.hitSpark(i.point,i.normal,a?on.orange:t?on.amber:n.color||on.cyan,t?1.35:1),y.hitSfxT<=0&&(zt("hit",{volume:a?.28:.45,pitch:a?.7:t?1.25:Hn(.95,1.05)}),y.hitSfxT=.045),a?ci("\u62A4\u76FE\u683C\u6321","info"):t&&ci("\u66B4\u51FB "+Math.round(r),"crit")),n.hp<=0?(_d(n,Sa,!1),n.type!=="boss"&&ub(n,!!t&&!a,s.depth||0),{hit:!0,killed:!0,crit:!!t&&!a,blocked:a}):(i&&!s.quiet&&!s.fromNova&&Yp(t&&!a,!1),{hit:!0,killed:!1,crit:!!t,blocked:a})}function Jp(n){let e=M.adsK,t=yr(n.spread,n.adsSpread,e),i=St(M.speed/6.2,0,1.7),s=n.moveSpread*i*(1-e*.55)+(M.onGround?0:.012);return t+s+M.bloom}function Dh(){let n=M.current,e=ei[n];M.reloading||M.ammo[n]>=e.magSize||y.mode!=="playing"||(M.reloading=!0,M.reloadT=0,M.reloadSnd2=!1,M.reloadDur=e.reload*y.stats.reloadMul,zt("reload_start",{volume:.65}))}function Hd(){M.reloading=!1,M.reloadT=0}function db(){let n=M.current;M.reloading=!1,M.reloadT=0,M.ammo[n]=ei[n].magSize,zt("reload_done",{volume:.7})}function tl(n){y.mode!=="playing"||!ei[n]||n===M.current||M.dead||M.swapLock>.12||(Hd(),M.current=n,M.swapLock=ei[n].swap,M.bloom=0,Ss.switchTo(n),zt("swap",{volume:.55,pitch:Hn(.95,1.05)}),Je.firePressed=!1,li(0))}function $p(){if(y.mode!=="playing"||M.dead)return;let n=M.current,e=ei[n];if(M.reloading||M.swapLock>0||M.fireCd>0)return;if(M.ammo[n]<=0){zt("dry_fire",{volume:.5}),M.fireCd=.22,Dh();return}M.ammo[n]-=1,y.shots+=e.pellets,M.fireCd=e.fireRate/y.stats.rateMul;let t=Jp(e),i=ut.getWorldDirection(new D),s=new D().crossVectors(i,ut.up).normalize(),r=new D().crossVectors(s,i).normalize(),a=ut.position.clone(),o=a.clone().addScaledVector(s,.19).addScaledVector(r,-.16).addScaledVector(i,.62);Yt.muzzle(o,i,e.color,e.pellets>1?1.25:1),Ss.fire(e.kick,1),zt(e.sfx,{volume:.8,pitch:Hn(.97,1.03)}),wi(n==="pulse"?.025:n==="corona"?.28:.34);for(let c=0;c<e.pellets&&y.mode==="playing";c++){let h=i.clone();if(t>1e-4){let f=Math.random()*Math.PI*2,E=Math.sqrt(Math.random())*t;h.addScaledVector(s,Math.cos(f)*E).addScaledVector(r,Math.sin(f)*E).normalize()}let u=ap(a,h,e.range,Ct.colliders,!0),d=u?u.t:e.range,p=[];for(let f=0;f<y.enemies.length;f++){let E=y.enemies[f];if(E.dead||E.dying||E.spawnT>0)continue;let w=Mp(E,a,h,d);w&&w.t>.01&&p.push({e:E,h:w})}p.sort((f,E)=>f.h.t-E.h.t);let x=1+e.pierceBase+(n==="corona"?0:y.stats.pierce),S=u?u.point.clone():a.clone().addScaledVector(h,e.range),m=!1;for(let f=0;f<p.length&&x>0;f++){let E=p[f],w=E.e,_=E.h;if(_.t>d)break;let C=1;_.t>e.falloffStart&&(C=yr(1,e.minFalloff,St((_.t-e.falloffStart)/Math.max(.01,e.falloffEnd-e.falloffStart),0,1)));let P={point:_.point.clone(),normal:h.clone().multiplyScalar(-1)},g=Hh(w,e.damage*y.stats.dmgMul*C,!!_.crit,P,{});if(m=!0,x--,S=P.point.clone(),y.mode!=="playing")break}m?y.hits+=1:u&&(Yt.hitSpark(u.point,u.normal,e.color,n==="rail"?2:.85),n==="rail"&&Yt.explosion(u.point,e.color,{scale:.8})),Yt.tracer(o,S,e.color,{life:n==="rail"?.18:.06,intensity:n==="rail"?2.6:1.7}),n==="rail"&&(Yt.beam(o,S,e.color,{radius:.07,life:.3,intensity:2.3,fade:1}),m&&Yt.ring(S,e.color,{billboard:!0,from:.2,to:2.4,life:.3,intensity:1.6}))}let l=1-M.adsK*.28;M.recoilPitch=St(M.recoilPitch+e.recoil*l,-.02,.2),M.recoilYaw+=Hn(-e.recoilYaw,e.recoilYaw)*l,M.bloom=Math.min(e.bloomMax,M.bloom+e.bloomPerShot),M.ammo[n]<=0&&Dh(),n==="rail"&&(M.fovKick=5,Mr(.1))}Sa={playerPos:M.pos,colliders:Ct.colliders,fx:Yt,sfx:BM,damagePlayer:Aa,fireBolt:QM,summon:cb,hazard:sb,bossBeam:ab,shake:wi,onBossPhase:mb,onBossDeath:gb,wave:1};function fb(n){let e=[];for(let i in n)for(let s=0;s<n[i];s++)e.push(i);for(let i=e.length-1;i>0;i--){let s=Math.random()*(i+1)|0,r=e[i];e[i]=e[s],e[s]=r}let t=Math.floor(e.length*.38);for(let i=0;i<t;i++)if(e[i]==="bulwark"){for(let s=e.length-1;s>t;s--)if(e[s]!=="bulwark"){let r=e[i];e[i]=e[s],e[s]=r;break}}return e}function Gd(){let n=Math.max(0,Math.min(Pd-1,y.waveIndex)),e=zh(n),t=Ta(n),i=Dd(e,t);xt(k.waveEn,"STAGE "+Ea[e]+" \xB7 WAVE "+br(t)),xt(k.waveTotal,"/ "+Yn),xt(k.waveName,i.name),xt(k.waveSub,i.en)}function Qo(n,e){let t=Ne(n);t&&(t.textContent=e)}function pb(){let n=Zs(y.stageIndex);Qo("cineWarning",n.warning),Qo("cineCn",n.name),Qo("cineEn",n.en),Qo("cineTitle",n.title),Qo("cineDesc",n.intro),k.bossCine.classList.remove("hidden"),k.bossCine.classList.remove("show"),k.bossCine.offsetWidth,k.bossCine.classList.add("show"),y.bossCineT=2.9}function Ra(){k.bossCine.classList.remove("show"),k.bossCine.classList.add("hidden"),y.bossCineT=0}function Qp(n){n=St(n|0,0,Pd-1);let e=zh(n),t=Ta(n),i=Ld[n];y.stageIndex!==e&&(y.stageIndex=e,typeof Ct.setStage=="function"&&Ct.setStage(e)),y.waveIndex=n,y.waveCfg=i,y.waveActive=!0,y.clearPending=!1,y.clearDelay=0,y.nextWaveT=0,y.queue=i.boss?[]:fb(i.types),y.spawnT=.3,y.bossSpawned=!1,y.bossSpawnT=1.75,y.bossPhase=1,Sa.wave=n+1,Ct.setVictory(!1),k.bossBar.classList.add("hidden"),xt(k.bossPhaseLabel,Zs(e).phases[0].split("\uFF1A")[0]),Gd();let s=kh(e);if(i.boss)y.boss=null,Ct.setBossMode(!0),Tt("bossMode",!0),Tt("setIntensity",3),Ma("boss"),zt("boss_roar",{volume:.45,pitch:.8}),pb();else if(Ct.setBossMode(!1),Ma("waveStart"),zt("wave_start",{volume:.65}),Tt("setIntensity",Nd()),t===1)ba("STAGE "+s.roman+" \xB7 WAVE 01 / "+Yn,s.name,s.en,s.intro,"",3.6);else{let r=Dd(e,t),a=t%10===1?r.subtitle:"";ba("STAGE "+Ea[e]+" \xB7 WAVE "+br(t)+" / "+Yn,r.name,r.en,a,"",2.6)}}function mb(n,e){y.bossPhase=n;let t=Zs(y.stageIndex),s=(t.phases[Math.max(0,Math.min(2,n-1))]||"").split("\uFF1A");xt(k.bossPhaseLabel,s[0]),ba("PHASE "+n+" \xB7 "+t.name,s[0],t.en,s[1]||"","boss",2.6),ci(be.floaters.bossPhase,"info"),Mr(.28),wi(.9),il()}function gb(n){if(y.mode!=="playing")return;n.keepDying=!0,y.mode="victoryPending",y.victoryT=3.7,y.clearPending=!1,y.kills+=1,y.combo+=1,y.comboT=4,y.combo>y.maxCombo&&(y.maxCombo=y.combo),y.combo>y.stageMaxCombo&&(y.stageMaxCombo=y.combo);let e=1+Math.min(y.combo,40)*.05,t=Math.round((n.scoreValue||5e3)*e);if(y.score+=t,Je.keys.clear(),Je.fireHeld=!1,Je.adsHeld=!1,Je.adsToggle=!1,Je.firePressed=!1,Je.jumpQueued=!1,ji)try{document.exitPointerLock()}catch{}k.bossBar.classList.add("hidden"),k.crosshair.style.display="none",k.reloadWrap.classList.add("hidden"),y.queue.length=0;let i=y.enemies.slice();for(let r of i)r!==n&&!r.dead&&_d(r,Sa,!0);il(),Ct.setBossMode(!1),Ct.setVictory(!0),Tt("bossMode",!1),Tt("setSlowmo",!0),Tt("setIntensity",4),Ma("victory"),zt("boss_death",{volume:1}),zt("victory",{volume:.5});let s=Zs(y.stageIndex);ba("BOSS DOWN \xB7 STAGE "+Ea[y.stageIndex],s.bannerCn,s.bannerEn,s.death,"boss",3.8),Mr(.5),wi(1.6),ci("+"+t,"crit",0,-30),ts(!1)}function xb(){if(y.mode!=="playing"||!y.waveActive)return;y.waveActive=!1,y.waveCfg=null;let n=y.coreHp;y.god||(y.coreHp=Math.min(y.coreMax,y.coreHp+60));let e="\u6838\u5FC3\u5171\u9E23 +"+Math.round(y.coreHp-n);y.stats.renewal>0&&(kd(y.stats.renewal,0),e+=" \xB7 \u65B0\u751F +"+y.stats.renewal),y.clearPending=!0,y.clearDelay=2,il(),Ma("waveClear"),zt("wave_clear",{volume:.75}),Yt.ring(new D(0,.07,0),on.cyan,{floor:!0,from:1.2,to:12,life:.9,intensity:1.3}),Yt.pickupBurst(new D(0,3.2,0),on.amber),ba("STAGE "+Ea[zh(y.waveIndex)]+" \xB7 WAVE "+br(Ta(y.waveIndex))+" / "+Yn+" CLEAR",be.floaters.waveClear,"THE NIGHT RETREATS",e,"",2.7),ci(be.floaters.coreResonance,"info"),typeof Ct.flashPortal=="function"&&Ct.flashPortal(0)}function vb(){if(!(!y.waveActive||!y.waveCfg||y.waveCfg.boss)&&!(y.queue.length>0)){for(let n of y.enemies)if(!n.dead)return;xb()}}function jp(){if(y.mode==="playing"){if(y.mode="upgrade",y.clearPending=!1,Je.keys.clear(),Je.fireHeld=!1,Je.adsHeld=!1,Je.adsToggle=!1,Je.firePressed=!1,Je.jumpQueued=!1,ji)try{document.exitPointerLock()}catch{}qM(),Js(!1),ts(!1),k.pause.classList.add("hidden"),k.victory.classList.add("hidden"),k.defeat.classList.add("hidden"),k.upgrade.classList.remove("hidden")}}function Vd(n){if(y.mode!=="upgrade"||y.offered.indexOf(n)<0)return;let e=be.upgrades[n];y.upgrades[n]=Math.min(Bh(n),y.upgrades[n]+1),y.stats=Oh(y.upgrades),M.maxShield=y.stats.maxShield,n==="aegis"?M.shield=Math.min(M.maxShield,M.shield+15):M.shield=Math.min(M.maxShield,M.shield),M.chronoCdMax=y.stats.chronoCd,M.chronoDur=y.stats.chronoDur,M.chronoCd=Math.min(M.chronoCd,M.chronoCdMax),M.dashCdMax=y.stats.dashCd,M.dashCd=Math.min(M.dashCd,M.dashCdMax),zt("upgrade_pick",{volume:.8}),Ma("upgrade"),k.upgrade.classList.add("hidden"),y.mode="playing",y.offered=[],Js(!0),ts(!0),k.crosshair.style.display="",li(0),ci(e.name+" \xB7 LV "+y.upgrades[n],"info",0,-30),y.nextWaveT=1.25,y.waveActive=!1,es=2,sl()}function Wd(){if(ji)try{document.exitPointerLock()}catch{}}function em(n){y.mode==="playing"&&(y.mode="dying",y.deathCause=n||"player",y.deathT=1.7,M.dead=!0,Je.keys.clear(),Je.fireHeld=!1,Je.adsHeld=!1,Je.adsToggle=!1,Je.firePressed=!1,Je.jumpQueued=!1,Wd(),Tt("setSlowmo",!0),wi(1.1),k.crosshair.style.display="none",k.reloadWrap.classList.add("hidden"),k.vignette.classList.remove("low"),ts(!1),n==="core"?(k.coreBlock.classList.remove("danger"),ba("CORE OFFLINE","\u6838\u5FC3\u7184\u706D","THE LIGHT GOES OUT","\u957F\u591C\u541E\u6CA1\u4E86\u6700\u540E\u4E00\u628A\u706B\u3002","boss",2.8),zt("explosion",{volume:.8,pitch:.6}),Mr(.25)):Mr(.32))}function yb(){y.mode="defeat",ZM(),wa(),k.defeat.classList.remove("hidden"),Js(!1),ts(!1),k.crosshair.style.display="",Ra(),Ca(),Ct.setBossMode(!1),Tt("setSlowmo",!1),Tt("bossMode",!1),Tt("setIntensity",0),Tt("stopMusic"),Ma("defeat"),k.bossBar.classList.add("hidden"),y.hurtK=.8}function _b(){y.mode="victory",y.stageClearPending=!1,YM(),wa(),k.victory.classList.remove("hidden"),Js(!1),ts(!1),Ra(),Ca(),Tt("setSlowmo",!1),Tt("bossMode",!1),Tt("setIntensity",4),y.hurtK=0}function Mb(){y.mode="victory",y.stageClearPending=!0,KM(),wa(),k.victory.classList.remove("hidden"),Js(!1),ts(!1),Ra(),Ca(),Tt("setSlowmo",!1),Tt("bossMode",!1),Tt("setIntensity",4),y.hurtK=0}function qd(){if(y.mode!=="victory"||!y.stageClearPending)return;let n=Math.min(Sr-1,y.stageIndex+1);wa(),Tt("resume"),y.stageIndex=n,y.stageClearPending=!1,typeof Ct.setStage=="function"&&Ct.setStage(n),Ca(),y.waveIndex=n*Yn-1,y.waveActive=!1,y.waveCfg=null,y.queue=[],y.spawnT=0,y.nextWaveT=2.2,y.boss=null,y.bossPhase=1,y.bossSpawned=!1,y.bossSpawnT=0,y.clearPending=!1,y.clearDelay=0,y.offered=[],y.victoryT=0,y.deathT=0,y.hurtK=0,y.stageStartScore=y.score,y.stageStartKills=y.kills,y.stageStartElapsed=y.elapsed,y.stageMaxCombo=0,y.coreHp=y.coreMax,y.coreFxT=0,M.hp=M.maxHp,M.shield=M.maxShield,M.regenDelay=0,M.wasRecharging=!1,M.ammo={pulse:ei.pulse.magSize,corona:ei.corona.magSize,rail:ei.rail.magSize},M.pos.set(0,0,Yo),M.yaw=0,M.pitch=-.02,M.y=0,M.vy=0,M.onGround=!0,M.vel.set(0,0,0),M.dashCd=0,M.dashCdMax=y.stats.dashCd,M.dashT=0,M.dashInvuln=0,M.dashDir.set(0,0,-1),M.chronoCd=0,M.chronoCdMax=y.stats.chronoCd,M.chronoDur=y.stats.chronoDur,M.chronoT=0,M.reloading=!1,M.reloadT=0,M.reloadDur=1,M.reloadSnd2=!1,M.fireCd=0,M.swapLock=0,M.recoilPitch=0,M.recoilYaw=0,M.bloom=0,M.spread=.004,M.hurt=0,M.dead=!1,M.wantAds=!1,M.adsK=0,M.fovKick=0,M.speed=0,Je.keys.clear(),Je.fireHeld=!1,Je.adsHeld=!1,Je.adsToggle=!1,Je.firePressed=!1,Je.jumpQueued=!1,ut.fov=Fh,ut.rotation.order="YXZ",ut.rotation.set(0,0,0,"YXZ"),ut.updateProjectionMatrix(),Ct.setBossMode(!1),Ct.setVictory(!1),k.bossBar.classList.add("hidden"),Ra(),k.crosshair.style.display="",k.crosshair.className="crosshair",k.banner.className="banner",k.hitmarker.className="hitmarker",k.reloadWrap.classList.add("hidden"),k.vignette.classList.remove("low"),k.vignette.style.setProperty("--hurt","0"),k.flash.style.opacity="0",k.healthBlock.classList.remove("low"),k.coreBlock.classList.remove("danger"),k.chronoFx.classList.remove("on"),k.speedlines.classList.remove("on"),y.mode="playing",Js(!0),ts(!0),Tt("setSlowmo",!1),Tt("bossMode",!1),Tt("startMusic","combat"),Tt("setIntensity",Nd()),el&&Ph(),bs(),sl(),Gd(),li(0),es=4,Bi=0,Oi=0}function tm(){for(let n=Es.length-1;n>=0;n--)Cd(n)}function Ca(){Zp(),il(),tm(),k.indicators&&(k.indicators.innerHTML=""),k.floaters&&(k.floaters.innerHTML="")}function bb(){Ca(),Ct.state.victory=0,Ct.state.victoryTarget=0,Ct.state.boss=0,Ct.state.bossTarget=0,Ct.state.power=1,Ct.state.powerTarget=1,Ct.setBossMode(!1),Ct.setVictory(!1),y.stageIndex=0,y.stageClearPending=!1,y.stageStartScore=0,y.stageStartKills=0,y.stageStartElapsed=0,typeof Ct.setStage=="function"&&Ct.setStage(0),y.waveIndex=-1,y.waveActive=!1,y.waveCfg=null,y.queue=[],y.spawnT=0,y.nextWaveT=1.7,y.boss=null,y.bossPhase=1,y.bossSpawned=!1,y.bossSpawnT=0,y.clearPending=!1,y.clearDelay=0,y.offered=[],y.coreHp=y.coreMax,y.coreFxT=0,y.score=0,y.kills=0,y.shots=0,y.hits=0,y.combo=0,y.comboT=0,y.maxCombo=0,y.stageMaxCombo=0,y.elapsed=0,y.victoryT=0,y.deathT=0,y.deathCause="",y.god=!1,y.shake=0,y.hurtK=0,y.chronoK=0,y.speedK=0,y.hitSfxT=0,y.radarAcc=0,y.upgrades=Xp(),y.stats=Oh(y.upgrades),M.maxHp=100,M.maxShield=y.stats.maxShield,M.pos.set(0,0,Yo),M.yaw=0,M.pitch=-.02,M.y=0,M.vy=0,M.onGround=!0,M.vel.set(0,0,0),M.hp=100,M.shield=M.maxShield,M.regenDelay=0,M.wasRecharging=!1,M.adsK=0,M.speed=0,M.bobPhase=0,M.bobAmp=0,M.landKick=0,M.strafeK=0,M.fovKick=0,M.swayX=0,M.swayY=0,M.current="pulse",M.ammo={pulse:ei.pulse.magSize,corona:ei.corona.magSize,rail:ei.rail.magSize},M.fireCd=0,M.swapLock=0,M.reloading=!1,M.reloadT=0,M.reloadDur=1,M.reloadSnd2=!1,M.recoilPitch=0,M.recoilYaw=0,M.bloom=0,M.spread=.004,M.dashCd=0,M.dashCdMax=y.stats.dashCd,M.dashT=0,M.dashInvuln=0,M.dashDir.set(0,0,-1),M.chronoCd=0,M.chronoCdMax=y.stats.chronoCd,M.chronoDur=y.stats.chronoDur,M.chronoT=0,M.hurt=0,M.dead=!1,M.wantAds=!1,Je.keys.clear(),Je.fireHeld=!1,Je.adsHeld=!1,Je.adsToggle=!1,Je.firePressed=!1,Je.jumpQueued=!1,ut.fov=Fh,ut.rotation.order="YXZ",ut.rotation.set(0,0,0,"YXZ"),ut.updateProjectionMatrix(),Ss.switchTo("pulse"),k.bossBar.classList.add("hidden"),Ra(),k.crosshair.style.display="",k.crosshair.className="crosshair",k.banner.className="banner",k.hitmarker.className="hitmarker",k.reloadWrap.classList.add("hidden"),k.vignette.classList.remove("low"),k.vignette.style.setProperty("--hurt","0"),k.flash.style.opacity="0",k.chronoFx.classList.remove("on"),k.speedlines.classList.remove("on"),k.healthBlock.classList.remove("low"),k.coreBlock.classList.remove("danger"),k._weaponKey=null,k._hurt=0,k._gap=void 0,xt(k.reloadText,be.hud.reloading),xt(k.bossPhaseLabel,Zs(0).phases[0].split("\uFF1A")[0]),Gd(),li(0)}function sl(){if(typeof Ms.requestPointerLock!="function"){Rh("\u70B9\u51FB\u753B\u9762\u5373\u53EF\u5F00\u59CB");return}try{let n=Ms.requestPointerLock();n&&typeof n.catch=="function"&&n.catch(()=>{Rh("\u70B9\u51FB\u753B\u9762\u9501\u5B9A\u9F20\u6807",1800)})}catch{Rh("\u70B9\u51FB\u753B\u9762\u9501\u5B9A\u9F20\u6807",1800)}}function xa(n){n=n!==!1,wa(),Tt("resume"),bb(),y.mode="playing",Js(!0),ts(!0),Ss.resize(window.innerWidth/Math.max(1,window.innerHeight)),Tt("setSlowmo",!1),Tt("bossMode",!1),Tt("startMusic","combat"),Tt("setIntensity",1),el&&Ph(),bs(),n&&sl(),es=4,Bi=0,Oi=0,li(0)}function Nh(){if(y.mode!=="playing")return;y.mode="paused",Je.keys.clear(),Je.fireHeld=!1,Je.adsHeld=!1,Je.adsToggle=!1,Je.firePressed=!1,Je.jumpQueued=!1,Tt("pause"),Wd();let n=Ne("pauseTip");n&&(n.textContent=Hp(be.tips)),k.pause.classList.remove("hidden"),Bi=0,Oi=0,Lh()}function Xd(n){y.mode==="paused"&&(n=n!==!1,k.pause.classList.add("hidden"),y.mode="playing",Tt("resume"),Je.keys.clear(),Je.fireHeld=!1,Je.adsHeld=!1,Je.adsToggle=!1,Je.firePressed=!1,Je.jumpQueued=!1,es=2,Bi=0,Oi=0,n&&sl())}function nm(){Ca(),y.queue=[],y.waveActive=!1,y.waveCfg=null,y.clearPending=!1,y.nextWaveT=0,y.mode="menu",Ct.state.victory=0,Ct.state.victoryTarget=0,Ct.state.boss=0,Ct.state.bossTarget=0,Ct.state.power=1,Ct.state.powerTarget=1,Ct.setBossMode(!1),Ct.setVictory(!1),wa(),k.menu.classList.remove("hidden"),Js(!1),ts(!1),k.bossBar.classList.add("hidden"),Ra(),k.crosshair.style.display="",k.banner.className="banner",k.indicators.innerHTML="",k.floaters.innerHTML="",k.flash.style.opacity="0",k.chronoFx.classList.remove("on"),k.speedlines.classList.remove("on"),Je.keys.clear(),Je.fireHeld=!1,Je.adsHeld=!1,Je.adsToggle=!1,Je.firePressed=!1,Je.jumpQueued=!1,M.hurt=0,M.dead=!1,y.hurtK=0,y.chronoK=0,y.speedK=0,ut.fov=58,ut.updateProjectionMatrix(),Fd(),Ud(),y.menuT=0,es=3,Bi=0,Oi=0}function nl(){Wd(),Tt("resume"),Tt("setSlowmo",!1),Tt("bossMode",!1),Tt("setIntensity",0),Tt("startMusic","menu"),nm()}function Sb(n){if(M.fireCd=Math.max(0,M.fireCd-n),M.swapLock=Math.max(0,M.swapLock-n),M.dashInvuln=Math.max(0,M.dashInvuln-n),M.reloading&&(M.reloadT+=n,!M.reloadSnd2&&M.reloadT>=M.reloadDur*.55&&(M.reloadSnd2=!0,zt("reload",{volume:.6})),M.reloadT>=M.reloadDur&&db()),M.regenDelay>0&&(M.regenDelay=Math.max(0,M.regenDelay-n)),M.regenDelay<=0&&M.shield<M.maxShield&&(M.wasRecharging||(M.wasRecharging=!0,zt("shield_recharge",{volume:.32})),M.shield=Math.min(M.maxShield,M.shield+16*y.stats.shieldRegenMul*n),M.shield>=M.maxShield&&(M.shield=M.maxShield,M.wasRecharging=!1)),M.dashCd>0){let A=M.dashCd;M.dashCd=Math.max(0,M.dashCd-n),A>0&&M.dashCd===0&&ci(be.floaters.dashReady,"info")}M.chronoCd>0&&(M.chronoCd=Math.max(0,M.chronoCd-n)),M.chronoT>0&&(M.chronoT-=n,M.chronoT<=0&&(M.chronoT=0,Tt("setSlowmo",!1),zt("chrono_off",{volume:.6}))),M.recoilPitch=Sn(M.recoilPitch,0,6.5,n),M.recoilYaw=Sn(M.recoilYaw,0,8,n),M.bloom=Math.max(0,M.bloom-ei[M.current].bloomRecover*n);let e=Je.keys,t=0,i=0;(e.has("KeyW")||e.has("ArrowUp"))&&(t+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(t-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(i+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(i-=1);let s=Math.hypot(t,i);s>0&&(t/=s,i/=s);let a=(Ut.adsMode==="toggle"?Je.adsToggle:Je.adsHeld)&&!M.reloading&&M.dashT<=.02,l=(e.has("ShiftLeft")||e.has("ShiftRight"))&&t>.1&&!a&&M.onGround&&M.dashT<=0;M.adsK=Sn(M.adsK,a?1:0,15,n),M.wantAds=a;let c=Math.sin(M.yaw),h=Math.cos(M.yaw),u=-c*t+h*i,d=-h*t-c*i,p=Math.hypot(u,d);if(p>1e-4&&(u/=p,d/=p),M.dashT>0)M.dashT=Math.max(0,M.dashT-n),M.vel.x=M.dashDir.x*30,M.vel.z=M.dashDir.z*30,M.dashT===0&&(M.vel.x=M.dashDir.x*7.5,M.vel.z=M.dashDir.z*7.5);else{let A=6.3;l?A=9.2:a&&(A=4.3);let B=M.onGround?12:p>.001?3.2:.6;M.vel.x=Sn(M.vel.x,u*A,B,n),M.vel.z=Sn(M.vel.z,d*A,B,n)}if(M.pos.x+=M.vel.x*n,M.pos.z+=M.vel.z*n,Ko(M.pos,qp,Ct.colliders,$i),M.pos.y=0,M.speed=Math.hypot(M.vel.x,M.vel.z),M.strafeK=Sn(M.strafeK,i,8,n),Je.jumpQueued&&M.onGround&&M.dashT<=0&&(M.vy=bM,M.onGround=!1,zt("jump",{volume:.45,pitch:Hn(.95,1.05)})),Je.jumpQueued=!1,(!M.onGround||M.y>0)&&(M.vy-=MM*n,M.y+=M.vy*n,M.y<=0)){let A=Math.abs(M.vy);M.y=0,M.vy=0,M.onGround=!0,M.landKick=Math.min(.13,A*.011),zt("land",{volume:St(A/18,.25,.7),pitch:Hn(.9,1.05)})}M.landKick=Math.max(0,M.landKick-n*.55);let x=M.onGround?St(M.speed/6.2,0,1.5):0;M.bobAmp=Sn(M.bobAmp,x*(1-M.adsK*.72),8,n),M.bobPhase+=n*(6.5+M.speed*.85);let S=Math.abs(Math.sin(M.bobPhase))*.028*M.bobAmp,m=Math.cos(M.bobPhase)*.022*M.bobAmp;y.shake=Math.max(0,y.shake-n*(1.6+y.shake*3.5));let f=y.shake,E=(Math.random()*2-1)*f*.028,w=(Math.random()*2-1)*f*.028,_=(Math.random()*2-1)*f*.04;ut.position.set(M.pos.x+m*.35,M.y+Uh+S-M.landKick,M.pos.z),ut.rotation.order="YXZ";let C=-M.strafeK*.016*St(M.speed/6,0,1.2)*(1-M.adsK*.6);ut.rotation.set(St(M.pitch+M.recoilPitch+E,-1.5,1.5),M.yaw+M.recoilYaw+w,C+_,"YXZ"),M.fovKick=Sn(M.fovKick,0,8,n);let P=ei[M.current],g=Fh+(l?4.5:0);g=yr(g,P.fovAds,M.adsK)+M.fovKick,Math.abs(g-ut.fov)>.02&&(ut.fov=Sn(ut.fov,g,11,n),ut.updateProjectionMatrix()),ut.updateMatrixWorld(),M.spread=Jp(P),(Je.firePressed||Je.fireHeld)&&(P.auto?Je.fireHeld:Je.firePressed)&&M.swapLock<=0&&!M.reloading&&M.fireCd<=0&&(M.ammo[M.current]>0?$p():(zt("dry_fire",{volume:.4}),M.fireCd=.22,Dh())),Je.firePressed=!1,M.swayX=Sn(M.swayX,0,11,n),M.swayY=Sn(M.swayY,0,11,n),y.speedK=Sn(y.speedK,M.dashT>0?1:0,12,n),y.chronoK=Sn(y.chronoK,M.chronoT>0?1:0,8,n)}function Eb(n,e){let t=St(ei[M.current].fovAds/Fh*.92,.3,1),i=.0019*Ut.sens*yr(1,t,M.adsK);n=St(n,-160,160),e=St(e,-160,160),M.yaw-=n*i,M.pitch-=e*i,M.pitch=St(M.pitch,-1.45,1.45),M.swayX=St(M.swayX+n*.012,-1.5,1.5),M.swayY=St(M.swayY+e*.012,-1.5,1.5)}function Tb(){if(y.mode!=="playing"||M.dead||M.dashCd>0||M.dashT>0)return;let n=Je.keys,e=0,t=0;(n.has("KeyW")||n.has("ArrowUp"))&&(e+=1),(n.has("KeyS")||n.has("ArrowDown"))&&(e-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(t+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(t-=1);let i=Math.sin(M.yaw),s=Math.cos(M.yaw),r=-i*e+s*t,a=-s*e-i*t,o=Math.hypot(r,a);o<.01?(r=-i,a=-s):(r/=o,a/=o),M.dashDir.set(r,0,a).normalize(),M.dashT=.17,M.dashCd=M.dashCdMax,M.dashInvuln=y.stats.dashInvuln,M.adsK=0,Hd(),zt("dash",{volume:.75,pitch:Hn(.95,1.05)}),Yt.ring(new D(M.pos.x,M.y+1.05,M.pos.z),on.amber,{billboard:!0,from:.3,to:2.4,life:.3,intensity:1.2}),Yt.burst(new D(M.pos.x,M.y+.9,M.pos.z),{count:14,color:on.amber,speedMin:1,speedMax:5,life:.4,size:.08,gravity:.2,drag:2.5,radius:.35}),wi(.15),ci(be.hud.dash,"info",20,20)}function wb(){y.mode!=="playing"||M.dead||M.chronoCd>0||M.chronoT>0||(M.chronoT=M.chronoDur,M.chronoCd=M.chronoCdMax,zt("chrono_on",{volume:.75}),Tt("setSlowmo",!0),Yt.ring(new D(M.pos.x,M.y+1,M.pos.z),on.cyan,{billboard:!0,from:.4,to:4.5,life:.5,intensity:1.5}),Yt.ring(new D(0,.07,0),on.cyan,{floor:!0,from:1.2,to:15,life:.8,intensity:1}),ci(be.floaters.chrono,"info",0,-36),Mr(.1))}function Ab(n){Ss.update(n,{ads:M.wantAds,swayX:St(M.swayX,-1.6,1.6),swayY:St(M.swayY,-1.6,1.6),moveSpeed:M.speed,grounded:M.onGround,strafe:M.strafeK,landing:M.landKick*3.2,reloading:M.reloading,reloadK:M.reloading?St(M.reloadT/Math.max(.01,M.reloadDur),0,1):0})}function Rb(n){if(!y.waveActive||!y.waveCfg||y.waveCfg.boss)return;let e=y.waveCfg;if(y.queue.length===0)return;let t=0;for(let i of y.enemies)i.dead||t++;if(y.spawnT-=n,y.spawnT<=0&&t<e.maxAlive){let i=y.queue.shift();Od(i,e.hpScale),y.spawnT=e.interval*Hn(.82,1.15)}y.spawnT<0&&(y.spawnT=0)}function Yd(n,e){Sa.wave=y.waveIndex+1,wp(y.enemies,n,Sa);for(let t=y.enemies.length-1;t>=0;t--){let i=y.enemies[t];i.remove&&(Gn.remove(i.group),y.enemies.splice(t,1),i===y.boss&&(y.boss=null))}}function Cb(n){let e=0;for(let t of y.enemies)t.dead||t.spawnT>0||(t.type==="boss"?e+=5+(t.phase||1)*3:Math.hypot(t.pos.x,t.pos.z)<5.5&&(e+=AM[t.type]||4));if(!(e<=0)){if(y.god||(y.coreHp=Math.max(0,y.coreHp-e*n)),y.coreFxT-=n,y.coreFxT<=0){y.coreFxT=.3;let t=Hn(Math.PI*2),i=3;Yt.hitSpark(new D(Math.cos(t)*i,Hn(1.2,3.8),Math.sin(t)*i),new D(-Math.cos(t),.2,-Math.sin(t)),on.red,.75)}y.coreHp<=0&&y.mode==="playing"&&em("core")}}function Ib(n){if(y.elapsed+=n,y.hitSfxT=Math.max(0,y.hitSfxT-n),y.comboT>0&&(y.comboT-=n,y.comboT<=0&&(y.combo=0,y.comboT=0)),y.bossCineT>0&&(y.bossCineT-=n,y.bossCineT<=0&&k.bossCine.classList.remove("show")),Sb(n),y.mode!=="playing"){li(n),wh(n);return}y.waveActive&&y.waveCfg&&y.waveCfg.boss&&!y.bossSpawned&&(y.bossSpawnT-=n,y.bossSpawnT<=0&&zd()),Rb(n),$M(n);let e=M.chronoT>0?.3:1;if(Yd(n*e,e),y.mode!=="playing"){li(n),wh(n);return}if(Bd(n*e,!0),y.mode==="playing"&&Cb(n*e),y.mode==="playing"&&vb(),y.mode!=="playing"){li(n),wh(n);return}if(!y.waveActive&&y.nextWaveT>0&&(y.nextWaveT-=n,y.nextWaveT<=0&&Qp(y.waveIndex+1)),y.clearPending&&(y.clearDelay-=n,y.clearDelay<=0)){y.clearPending=!1,jp(),li(0);return}let t=St(y.coreHp/y.coreMax,0,1);y.worldTime+=n,Ct.update(n,y.worldTime,ut,M.pos,{power:.55+.45*t,timeScale:1}),Yt.update(n),Ab(n),li(n),wh(n)}function Pb(n){y.deathT-=n;let e=.5;y.worldTime+=n*e,y.shake=Math.max(0,y.shake-n*2.2),ut.position.y=Sn(ut.position.y,.55,2.6,n),ut.rotation.z=Sn(ut.rotation.z,.42,2.4,n),ut.rotation.x=Sn(ut.rotation.x,-.22,2.2,n),Ct.update(n*e,y.worldTime,ut,M.pos,{power:.2,timeScale:e}),Yt.update(n*e),Yd(n*e,e),Bd(n*e,!1),li(n),y.deathT<=0&&yb()}function Lb(n){y.victoryT-=n;let e=.45;y.worldTime+=n*e,ut.position.y=Sn(ut.position.y,M.y+Uh+.85,1.3,n),ut.rotation.z=Sn(ut.rotation.z,0,1.5,n),ut.rotation.x=Sn(ut.rotation.x,-.08,1.2,n),ut.fov=Sn(ut.fov,74,1.2,n),ut.updateProjectionMatrix(),Ct.update(n*e,y.worldTime,ut,M.pos,{power:1,timeScale:e}),Yt.update(n*e),Yd(n*e,e),Bd(n*e,!1),li(n),y.victoryT<=0&&(y.stageIndex<Sr-1?Mb():_b())}function Db(n){let e=y.mode==="victory",t=.55;y.worldTime+=n*t,M.hurt=Math.max(0,M.hurt-n*1.5),y.chronoK=Sn(y.chronoK,0,4,n),y.speedK=Sn(y.speedK,0,4,n),y.hurtK=Sn(y.hurtK,St(M.hurt,0,1)*.9,6,n),Ct.update(n*t,y.worldTime,ut,M.pos,{power:e?1:.25,timeScale:t}),Yt.update(n*t)}function Nb(n){y.menuT+=n,y.worldTime+=n;let e=y.menuT,t=fn*.74+Math.sin(e*.08)*2.4,i=e*.032+.6;ut.position.set(Math.sin(i)*t,6.2+Math.sin(e*.1)*1.4,Math.cos(i)*t),ut.rotation.order="YXZ",ut.lookAt(.4,4.2,0),ut.rotateY(.3),ut.rotateZ(Math.sin(e*.05)*.02),Math.abs(ut.fov-58)>.01&&(ut.fov=58,ut.updateProjectionMatrix()),y.menuFloorPos.set(ut.position.x,0,ut.position.z),Ct.update(n,y.worldTime,ut,y.menuFloorPos,{power:1,timeScale:1}),Yt.update(n)}function li(n){if(y.waveIndex>=0){let H=zh(y.waveIndex),K=Ta(y.waveIndex),ie=Dd(H,K);xt(k.waveEn,"STAGE "+Ea[H]+" \xB7 WAVE "+br(K)),xt(k.waveTotal,"/ "+Yn),xt(k.waveName,ie.name),xt(k.waveSub,ie.en)}let e=St(y.coreHp/y.coreMax*100,0,100);$o(k.coreFill,e),xt(k.corePct,String(Math.round(e)));let t=e<30;k.coreBlock&&k.coreBlock._danger!==t&&(k.coreBlock._danger=t,k.coreBlock.classList.toggle("danger",t),xt(k.coreLabel,t?"\u9ECE\u660E\u6838\u5FC3 \xB7 \u544A\u6025":be.hud.coreOnline));let i=!!(y.waveCfg&&y.waveCfg.boss),s=k.objective?k.objective.firstChild:null;for(;s&&s.nodeType!==3;)s=s.nextSibling;if(s){let H=i?"\u51FB\u843D"+Zs(y.stageIndex).name:"\u5269\u4F59\u654C\u4EBA ";s.nodeValue!==H&&(s.nodeValue=H)}if(k.remain){let H=y.queue.length;for(let ie of y.enemies)ie.dead||H++;xt(k.remain,String(H));let K=i?"none":"inline";k.remain._disp!==K&&(k.remain._disp=K,k.remain.style.display=K)}xt(k.score,mM(y.score)),xt(k.time,Id(y.elapsed));let r=1+Math.min(y.combo,40)*.05;xt(k.chain,"\xD7"+r.toFixed(1));let a=r>=1.5;if(k.chainWrap._hot!==a&&(k.chainWrap._hot=a,k.chainWrap.classList.toggle("hot",a)),y.boss){let H=St(y.boss.hp/Math.max(1,y.boss.hpMax)*100,0,100);$o(k.bossFill,H);let ie=(Zs(y.stageIndex).phases[Math.max(0,Math.min(2,(y.boss.phase||1)-1))]||"").split("\uFF1A")[0];xt(k.bossPhaseLabel,ie)}let o=St(M.shield/Math.max(1,M.maxShield)*100,0,100),l=St(M.hp/Math.max(1,M.maxHp)*100,0,100);$o(k.shieldFill,o),xt(k.shield,String(Math.ceil(M.shield))),$o(k.healthFill,l),xt(k.health,String(Math.ceil(M.hp)));let c=M.hp<=32;k.healthBlock&&k.healthBlock._low!==c&&(k.healthBlock._low=c,k.healthBlock.classList.toggle("low",c),k.vignette.classList.toggle("low",c&&!M.dead));let h=M.current,u=ei[h],d=be.weapons[h];if(k._weaponKey!==h){k._weaponKey=h,xt(k.weaponEn,d.en),xt(k.weaponName,d.name);for(let H of k.wslots)H.classList.toggle("active",H.dataset.weapon===h)}xt(k.weaponLevel,"MK "+UM(1+y.upgrades.overcharge));let p=M.ammo[h];xt(k.ammoMag,String(p));let x=p<=Math.max(1,Math.floor(u.magSize*.25));xt(k.ammoHint,M.reloading?"":x?be.hud.lowAmmo:"");let S="ammo-mag"+(x&&!M.reloading?" low":"");k.ammoMag._cls!==S&&(k.ammoMag._cls=S,k.ammoMag.className=S);let m=1-St(M.chronoCd/Math.max(.01,M.chronoCdMax),0,1),f=1-St(M.dashCd/Math.max(.01,M.dashCdMax),0,1);Dp(k.chronoRing,"--p",m.toFixed(3)),Dp(k.dashRing,"--p",f.toFixed(3));let E=M.chronoT>0;Np(k.abilityChrono,E,!E&&M.chronoCd>0,E?"\u51DD\u6EDE "+M.chronoT.toFixed(1)+"s":M.chronoCd>0?M.chronoCd.toFixed(1)+"s":be.hud.ready,k.chronoTxt);let w=M.dashT>0;Np(k.abilityDash,w,!w&&M.dashCd>0,w?"\u51B2\u523A":M.dashCd>0?M.dashCd.toFixed(1)+"s":be.hud.ready,k.dashTxt);let _=M.reloading&&y.mode==="playing";k.reloadWrap._show!==_&&(k.reloadWrap._show=_,k.reloadWrap.classList.toggle("hidden",!_)),_&&$o(k.reloadFill,M.reloadT/Math.max(.01,M.reloadDur)*100);let C="crosshair"+(M.reloading?" ads":"")+(M.adsK>.45?" aim":"")+(h==="rail"?" rail":"");k.crosshair._cls!==C&&(k.crosshair._cls=C,k.crosshair.className=C);let P=window.innerHeight*.5/Math.tan(ut.fov*Math.PI/360),g=St(3.5+M.spread*P,3.5,52);M.reloading&&(g+=6),(k._gap===void 0||Math.abs(k._gap-g)>.3)&&(k._gap=g,k.crosshair.style.setProperty("--gap",g.toFixed(1)+"px"));let A=St(M.hurt,0,1.25)*.72;(k._hurt===void 0||Math.abs(k._hurt-A)>.01)&&(k._hurt=A,k.vignette.style.setProperty("--hurt",A.toFixed(2)));let B=M.chronoT>0;k.chronoFx._on!==B&&(k.chronoFx._on=B,k.chronoFx.classList.toggle("on",B));let O=M.dashT>0;k.speedlines._on!==O&&(k.speedlines._on=O,k.speedlines.classList.toggle("on",O)),M.hurt=Math.max(0,M.hurt-n*1.9),y.hurtK=Sn(y.hurtK,St(M.hurt,0,1)*.9,9,n)}function wh(n){let e=k.radarCtx;if(!e||(y.radarAcc+=n,y.radarAcc<.033))return;y.radarAcc=0;let t=k.radar.width,i=t/2,s=t/2,r=92;e.clearRect(0,0,t,t),e.save(),e.beginPath(),e.arc(i,s,r,0,Math.PI*2),e.clip(),e.fillStyle="rgba(5,10,20,0.55)",e.fillRect(0,0,t,t),e.strokeStyle="rgba(111,227,255,0.16)",e.lineWidth=1;for(let p of[.33,.66,1])e.beginPath(),e.arc(i,s,r*p,0,Math.PI*2),e.stroke();e.beginPath(),e.moveTo(i-r,s),e.lineTo(i+r,s),e.moveTo(i,s-r),e.lineTo(i,s+r),e.stroke();let a=M.yaw,o=Math.sin(a),l=Math.cos(a),c=r/(fn+2),h=(p,x)=>{let S=p-M.pos.x,m=x-M.pos.z,f=S*l-m*o,E=-(S*o+m*l);return[i+f*c,s-E*c]},u=h(0,0);e.fillStyle=y.coreHp/y.coreMax<.3?"rgba(255,90,80,0.9)":"rgba(111,227,255,0.9)",e.beginPath(),e.arc(u[0],u[1],4.2,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(111,227,255,0.5)",e.lineWidth=1.2,e.beginPath(),e.arc(u[0],u[1],7,0,Math.PI*2),e.stroke();let d=y.time*1.8%(Math.PI*2);e.strokeStyle="rgba(111,227,255,0.35)",e.lineWidth=1.4,e.beginPath(),e.moveTo(i,s),e.lineTo(i+Math.sin(d)*r,s-Math.cos(d)*r),e.stroke();for(let p of y.enemies){if(p.dead)continue;let x=h(p.pos.x,p.pos.z);if(p.type==="boss")e.fillStyle="rgba(255,90,180,0.95)",e.beginPath(),e.arc(x[0],x[1],6,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255,120,200,0.7)",e.lineWidth=1.5,e.beginPath(),e.arc(x[0],x[1],10,0,Math.PI*2),e.stroke();else{let S=p.type==="wraith"?"rgba(190,140,255,0.95)":p.type==="stalker"?"rgba(255,95,125,0.95)":"rgba(255,160,70,0.95)";e.fillStyle=S,e.beginPath(),e.arc(x[0],x[1],p.type==="bulwark"?3.6:2.6,0,Math.PI*2),e.fill(),p.spawnT>0&&(e.strokeStyle=S,e.lineWidth=1,e.beginPath(),e.arc(x[0],x[1],5.5,0,Math.PI*2),e.stroke())}}for(let p of Es){let x=h(p.x,p.z);e.fillStyle="rgba(255,200,90,0.9)",e.fillRect(x[0]-1.5,x[1]-1.5,3,3)}e.restore(),e.save(),e.translate(i,s),e.fillStyle="#ffd166",e.beginPath(),e.moveTo(0,-8),e.lineTo(5.5,6),e.lineTo(0,3),e.lineTo(-5.5,6),e.closePath(),e.fill(),e.restore(),e.strokeStyle="rgba(111,227,255,0.35)",e.lineWidth=2,e.beginPath(),e.arc(i,s,r,0,Math.PI*2),e.stroke()}function zp(){Je.keys.clear(),Je.fireHeld=!1,Je.firePressed=!1,Je.adsHeld=!1,Je.adsToggle=!1,Je.jumpQueued=!1}function kp(){let n=document.activeElement;n&&n!==Ms&&typeof n.blur=="function"&&n.blur()}function Ub(n){let e=n.code;if(y.mode==="playing"){if((e==="Space"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Tab"||e==="Enter"||e==="NumpadEnter")&&n.preventDefault(),e==="Escape"){Nh();return}if(n.repeat)return;if(e==="Space"){Je.jumpQueued=!0;return}if(e==="KeyR"){Dh();return}if(e==="KeyQ"){wb();return}if(e==="KeyC"){Tb();return}if(e==="Digit1"||e==="Numpad1"){tl("pulse");return}if(e==="Digit2"||e==="Numpad2"){tl("corona");return}if(e==="Digit3"||e==="Numpad3"){tl("rail");return}e&&Je.keys.add(e);return}if(y.mode==="upgrade"){if(n.repeat)return;let t={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2};if(t[e]!==void 0){n.preventDefault();let i=y.offered[t[e]];i&&Vd(i)}return}if(y.mode==="paused"){e==="Escape"&&(n.preventDefault(),Xd(!0));return}if(y.mode==="victory"||y.mode==="defeat"){if(n.repeat)return;e==="Enter"||e==="NumpadEnter"?(n.preventDefault(),bs(),y.mode==="victory"&&y.stageClearPending?qd():xa(!0)):e==="Escape"&&(n.preventDefault(),nl());return}}function Fb(n){n.code&&Je.keys.delete(n.code)}function Bb(n){let e=n.target;if(!e||typeof e.closest!="function"||!e.closest("button"))return;let t=performance.now();t-(y._hoverAt||0)<45||(y._hoverAt=t,zt("ui_hover",{volume:.22}))}function Ob(n){let e=n.target;!e||typeof e.closest!="function"||e.closest("button")&&zt("ui_click",{volume:.4})}function zb(){window.addEventListener("pointerdown",()=>bs(),!0),window.addEventListener("blur",()=>zp()),document.addEventListener("visibilitychange",()=>{document.hidden&&y.mode==="playing"&&Nh()}),document.addEventListener("mousemove",n=>{ji&&y.mode==="playing"&&Eb(n.movementX||0,n.movementY||0)}),Ms.addEventListener("mousedown",n=>{if(y.mode==="playing"){if((n.button===0||n.button===1||n.button===2)&&n.preventDefault(),!ji){sl();return}n.button===0?(Je.fireHeld=!0,Je.firePressed=!0):n.button===2&&(Ut.adsMode==="toggle"?Je.adsToggle=!Je.adsToggle:Je.adsHeld=!0)}}),document.addEventListener("mouseup",n=>{n.button===0?Je.fireHeld=!1:n.button===2&&(Je.adsHeld=!1)}),document.addEventListener("contextmenu",n=>{(n.target===Ms||ji)&&n.preventDefault()}),document.addEventListener("auxclick",n=>{(n.target===Ms||ji)&&n.preventDefault()}),document.addEventListener("pointerlockchange",()=>{let n=document.pointerLockElement===Ms;if(ji=n,n){Ad=!0;return}let e=Ad;Ad=!1,zp(),e&&y.mode==="playing"&&y.waveActive&&Nh()}),document.addEventListener("pointerlockerror",()=>{Rh("\u70B9\u51FB\u753B\u9762\u9501\u5B9A\u9F20\u6807",1800)}),Ms.addEventListener("wheel",n=>{if(y.mode!=="playing"||!ji||(n.preventDefault(),Math.abs(n.deltaY)<1))return;let e=["pulse","corona","rail"],t=e.indexOf(M.current),i=n.deltaY>0?1:e.length-1;tl(e[(t+i)%e.length])},{passive:!1}),document.addEventListener("keydown",Ub),document.addEventListener("keyup",Fb),document.addEventListener("pointerover",Bb),document.addEventListener("click",Ob)}function kb(){let n=(e,t)=>{let i=Ne(e);i&&i.addEventListener("click",()=>{t(),kp()})};n("btnStart",()=>{bs(),xa(!0)}),n("btnResume",()=>{bs(),Xd(!0)}),n("btnRestartPause",()=>{bs(),xa(!0)}),n("btnQuit",()=>{nl()}),n("btnVictoryAgain",()=>{bs(),y.mode==="victory"&&y.stageClearPending?qd():xa(!0)}),n("btnVictoryMenu",()=>{nl()}),n("btnDefeatAgain",()=>{bs(),xa(!0)}),n("btnDefeatMenu",()=>{nl()}),k.upgradeCards&&k.upgradeCards.addEventListener("click",e=>{let t=e.target&&typeof e.target.closest=="function"?e.target.closest(".upg-card"):null;t&&t.dataset&&t.dataset.key&&(Vd(t.dataset.key),kp())});for(let e of k.wslots)e.addEventListener("click",()=>{y.mode==="playing"&&e.dataset.weapon&&tl(e.dataset.weapon)})}function Hb(){return xa(!1),y.mode}function Gb(){return nl(),y.mode}function Vb(){return Nh(),y.mode}function Wb(){return Xd(!1),y.mode}function qb(n){return y.god=n!==!1,y.god}function Xb(){let n=0;for(let e of y.enemies)e.dead||n++;return{mode:y.mode,wave:y.waveIndex+1,stage:y.stageIndex,stageClearPending:y.stageClearPending,waveActive:y.waveActive,hp:+M.hp.toFixed(2),shield:+M.shield.toFixed(2),maxShield:M.maxShield,core:+y.coreHp.toFixed(2),score:Math.round(y.score),kills:y.kills,shots:y.shots,hits:y.hits,combo:y.combo,maxCombo:y.maxCombo,elapsed:+y.elapsed.toFixed(2),enemies:y.enemies.length,alive:n,bossHp:y.boss?Math.max(0,+y.boss.hp.toFixed(2)):0,bossAlive:!!(y.boss&&!y.boss.dead),bossPhase:y.bossPhase,upgrades:Object.assign({},y.upgrades),offered:y.offered.slice(),nextWaveT:+y.nextWaveT.toFixed(2),clearPending:y.clearPending,queue:y.queue.length,quality:Ut.quality,renderW:Math.round(Ch*_a),renderH:Math.round(Ih*_a),fps:Math.round(vr),resMul:+_s.toFixed(2),pointerLocked:ji,player:[M.pos.x,+M.pos.y.toFixed(2),M.pos.z],yaw:M.yaw,pitch:M.pitch,cameraFov:+ut.fov.toFixed(2),vmVisible:y.vmVisible,weapon:M.current,ammo:Object.assign({},M.ammo),adsK:+M.adsK.toFixed(2),adsMode:Ut.adsMode,adsToggle:Je.adsToggle,chronoT:+M.chronoT.toFixed(2),chronoCd:+M.chronoCd.toFixed(2),dashCd:+M.dashCd.toFixed(2),dashT:+M.dashT.toFixed(2),reloading:M.reloading,god:y.god,bossCine:y.bossCineT,victoryT:+y.victoryT.toFixed(2),deathT:+y.deathT.toFixed(2)}}function im(n){return y.mode!=="playing"?!1:(n=St(n|0,1,Pd),Zp(),il(),tm(),y.queue.length=0,y.waveActive=!1,y.clearPending=!1,y.nextWaveT=0,y.waveIndex=n-1,Qp(n-1),!0)}function Yb(n,e){if(y.mode!=="playing"||n!=="wraith"&&n!=="stalker"&&n!=="bulwark"&&n!=="boss")return 0;e=St(e===void 0?1:e|0,1,24);let t=0;for(let i=0;i<e;i++)if(n==="boss"){if(y.boss&&!y.boss.dead)break;zd(),t++}else Od(n,y.waveCfg?y.waveCfg.hpScale:1),t++;return t}function sm(){let n=0,e=y.enemies.slice();for(let t of e)t.dead||t.dying||(Hh(t,1e9,!1,null,{ignoreInvuln:!0,quiet:!0}),n++);return n}function Kb(){return y.mode!=="playing"?0:(y.queue.length=0,sm())}function Zb(n){return Aa(Math.max(0,+n||0),null,"debug"),+M.hp.toFixed(2)}function Jb(){return y.god=!1,M.dashInvuln=0,Aa(9999,null,"debug"),y.mode}function $b(){return y.mode!=="playing"||((!y.boss||y.boss.dead)&&zd(),!y.boss)?!1:(y.boss.invuln=0,Hh(y.boss,1e9,!1,null,{ignoreInvuln:!0,quiet:!0}),!0)}function Qb(n,e){if(!(n in y.upgrades))return!1;let t=Bh(n);return e=Math.max(0,Math.min(t,e===void 0?1:e|0)),y.upgrades[n]=Math.min(t,y.upgrades[n]+e),y.stats=Oh(y.upgrades),M.maxShield=y.stats.maxShield,M.shield=Math.min(M.shield,M.maxShield),M.chronoCdMax=y.stats.chronoCd,M.chronoDur=y.stats.chronoDur,M.chronoCd=Math.min(M.chronoCd,M.chronoCdMax),M.dashCdMax=y.stats.dashCd,M.dashCd=Math.min(M.dashCd,M.dashCdMax),li(0),y.upgrades[n]}function rm(n,e,t){let i=M.pos.x,s=M.y+Uh,r=M.pos.z,a=n-i,o=e-s,l=t-r,c=Math.hypot(a,l);return M.yaw=Math.atan2(-a,-l),M.pitch=St(Math.atan2(o,Math.max(1e-4,c)),-1.45,1.45),M.recoilPitch=0,M.recoilYaw=0,ut.position.set(i,s,r),ut.rotation.set(M.pitch,M.yaw,0,"YXZ"),ut.updateMatrixWorld(),{yaw:M.yaw,pitch:M.pitch,dist:Math.hypot(c,o)}}function jb(){let n=null,e=1e9;for(let s of y.enemies){if(s.dead||s.dying)continue;let r=Math.hypot(s.pos.x-M.pos.x,s.pos.z-M.pos.z);r<e&&(e=r,n=s)}if(!n)return null;let t=n.type==="boss"?n.pos.y:n.pos.y+(n.type==="bulwark"?1.6:1.3),i=rm(n.pos.x,t,n.pos.z);return{type:n.type,x:n.pos.x,y:t,z:n.pos.z,yaw:i.yaw,pitch:i.pitch,dist:i.dist}}function eS(n,e,t){return rm(+n||0,+e||0,+t||0)}function tS(){if(y.mode!=="playing")return!1;M.fireCd=0,M.swapLock=0,M.reloading&&Hd();let n=M.current;return M.ammo[n]<=0&&(M.ammo[n]=ei[n].magSize),$p(),{ammo:M.ammo[n],current:n,bloom:+M.bloom.toFixed(4),spread:+M.spread.toFixed(4)}}function nS(n){return y.coreHp=St(+n||0,0,y.coreMax),li(0),y.coreHp}function iS(n,e){return M.pos.x=+n||0,M.pos.z=+e||0,Ko(M.pos,qp,Ct.colliders,$i),ut.position.set(M.pos.x,M.y+Uh,M.pos.z),[M.pos.x,M.pos.z]}function sS(){return y.mode!=="playing"?!1:(y.clearPending=!1,jp(),y.mode==="upgrade")}function rS(n){let e=n||y.offered[0];return e?(Vd(e),y.mode==="playing"):!1}function aS(){return{bolts:Ks.length,hazards:gr.length,beams:xr.length,pickups:Es.length}}function oS(n){return y.mode!=="playing"?!1:(n=St(n|0,0,Sr-1),im(n*Yn+1)?n:!1)}function lS(){return y.mode!=="victory"||!y.stageClearPending?!1:(qd(),y.stageIndex)}var am={ready:!1,startRun:Hb,menu:Gb,pause:Vb,resume:Wb,god:qb,state:Xb,setWave:im,spawn:Yb,skipWave:Kb,killAll:sm,damagePlayer:Zb,lose:Jb,win:$b,grant:Qb,aim:jb,fire:tS,face:eS,setCore:nS,teleport:iS,openUpgrade:sS,pick:rS,threatCounts:aS,setStage:oS,nextStage:lS},Ah=0;function cS(){ga.uniforms.uTime.value=y.time,ga.uniforms.uHurt.value=y.hurtK,ga.uniforms.uChrono.value=y.chronoK,ga.uniforms.uSpeed.value=y.speedK,_r.render(0),y.vmVisible&&(xi.autoClear=!1,xi.clearDepth(),xi.render(Ss.scene,Ss.camera),xi.autoClear=!0)}function om(n){requestAnimationFrame(om),Ah||(Ah=n);let e=(n-Ah)/1e3;Ah=n;let t=e>0&&e<5?e:.016,i=Math.min(.05,t);switch(y.time+=t,Ed+=t,Td++,wd+=t,wd>=.5&&(vr=Td/Math.max(.001,Ed),Ed=0,Td=0,wd=0,VM()),y.mode){case"playing":Ib(i);break;case"dying":Pb(i);break;case"victoryPending":Lb(i);break;case"paused":case"upgrade":break;case"victory":case"defeat":Db(i);break;default:Nb(i);break}cS()}function hS(){zM(),HM(),zb(),kb(),ya(!0),nm(),window.addEventListener("resize",()=>ya(!0)),window.addEventListener("orientationchange",()=>ya(!0)),y.ready=!0,am.ready=!0,requestAnimationFrame(om),requestAnimationFrame(()=>{requestAnimationFrame(()=>{setTimeout(()=>{k.loading&&k.loading.classList.add("out"),setTimeout(()=>{k.loading&&k.loading.classList.add("hidden")},800)},380)})})}window.__DAWNBREAK__={ready:!1,version:"deepseek-v4.1-flash-1214",debug:am};hS();})();
