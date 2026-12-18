(()=>{var Zf=0,S0=1,Jf=2;var dl=1,$f=2,ko=3,yr=0,ci=1,Rn=2,Xs=0,Ho=1,fn=2,w0=3,E0=4,Qf=5;var Zr=100,jf=101,ep=102,tp=103,np=104,ip=200,sp=201,rp=202,op=203,T0=204,A0=205,ap=206,lp=207,cp=208,up=209,hp=210,dp=211,fp=212,pp=213,mp=214,Rc=0,Cc=1,Ic=2,Ro=3,Pc=4,Lc=5,Dc=6,Nc=7,R0=0,gp=1,xp=2,Ms=0,fl=1,pl=2,ml=3,Jr=4,gl=5,xl=6,yl=7;var C0=300,$r=301,Go=302,vr=303,du=304,Uc=1e3,ps=1001,Fc=1002,oi=1003,yp=1004;var vl=1005;var yi=1006,fu=1007;var Ys=1008;var Ai=1009,I0=1010,P0=1011,Vo=1012,pu=1013,cs=1014,Zi=1015,jn=1016,mu=1017,gu=1018,Qr=1020,L0=35902,D0=35899,N0=1021,U0=1022,us=1023,ks=1026,Ks=1027,xu=1028,yu=1029,_r=1030,vu=1031;var _u=1033,_l=33776,Ml=33777,bl=33778,Sl=33779,Mu=35840,bu=35841,Su=35842,wu=35843,Eu=36196,Tu=37492,Au=37496,Ru=37488,Cu=37489,wl=37490,Iu=37491,Pu=37808,Lu=37809,Du=37810,Nu=37811,Uu=37812,Fu=37813,Bu=37814,Ou=37815,zu=37816,ku=37817,Hu=37818,Gu=37819,Vu=37820,Wu=37821,qu=36492,Xu=36494,Yu=36495,Ku=36283,Zu=36284,El=36285,Ju=36286;var Pa=2300,Bc=2301,Tc=2302,h0=2303,d0=2400,f0=2401,p0=2402;var vp=3200;var $u=0,_p=1,Zs="",zn="srgb",La="srgb-linear",Da="linear",gn="srgb";var Ac=7680;var Mp=519,bp=512,Sp=513,wp=514,F0=515,Ep=516,Tp=517,B0=518,O0=519,z0=35044,hs=35048;var k0="300 es",Wi=2e3,Co=2001;function kg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Hg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ap(){let n=Na("canvas");return n.style.display="block",n}var lf={},Io=null;function Ua(...n){let e="THREE."+n.shift();Io?Io("log",e,...n):console.log(e,...n)}function Rp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ct(...n){n=Rp(n);let e="THREE."+n.shift();if(Io)Io("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ut(...n){n=Rp(n);let e="THREE."+n.shift();if(Io)Io("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ta(...n){let e=n.join(" ");e in lf||(lf[e]=!0,Ct(...n))}function Cp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ip={[Rc]:Rc,[Ic]:Dc,[Pc]:Pc,[Ro]:Lc,[Cc]:Cc,[Dc]:Ic,[Nc]:Nc,[Lc]:Ro},gs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cf=1234567,Aa=Math.PI/180,Po=180/Math.PI;function Js(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hi[n&255]+hi[n>>8&255]+hi[n>>16&255]+hi[n>>24&255]+"-"+hi[e&255]+hi[e>>8&255]+"-"+hi[e>>16&15|64]+hi[e>>24&255]+"-"+hi[t&63|128]+hi[t>>8&255]+"-"+hi[t>>16&255]+hi[t>>24&255]+hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]).toLowerCase()}function jt(n,e,t){return Math.max(e,Math.min(t,n))}function H0(n,e){return(n%e+e)%e}function Gg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Vg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ra(n,e,t){return(1-t)*n+t*e}function Wg(n,e,t,i){return Ra(n,e,1-Math.exp(-t*i))}function qg(n,e=1){return e-Math.abs(H0(n,e*2)-e)}function Xg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Yg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Kg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zg(n,e){return n+Math.random()*(e-n)}function Jg(n){return n*(.5-Math.random())}function $g(n){n!==void 0&&(cf=n);let e=cf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qg(n){return n*Aa}function jg(n){return n*Po}function e1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function t1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function G0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function n1(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),v=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*v,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*v,a*l);break;case"ZYZ":n.set(c*v,c*p,a*u,a*l);break;default:Ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function V0(n,e){if(e.constructor===Float32Array)return n;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function W0(n,e){if(e.constructor===Float32Array)return n;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var bs={DEG2RAD:Aa,RAD2DEG:Po,generateUUID:Js,clamp:jt,euclideanModulo:H0,mapLinear:Gg,inverseLerp:Vg,lerp:Ra,damp:Wg,pingpong:qg,smoothstep:Xg,smootherstep:Yg,randInt:Kg,randFloat:Zg,randFloatSpread:Jg,seededRandom:$g,degToRad:Qg,radToDeg:jg,isPowerOfTwo:e1,ceilPowerOfTwo:t1,floorPowerOfTwo:G0,setQuaternionFromProperEuler:n1,normalize:W0,denormalize:V0},J0=class J0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};J0.prototype.isVector2=!0;var Ie=J0,xs=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],p=r[o+1],v=r[o+2],E=r[o+3];if(h!==E||c!==d||l!==p||u!==v){let m=c*d+l*p+u*v+h*E;m<0&&(d=-d,p=-p,v=-v,E=-E,m=-m);let f=1-a;if(m<.9995){let b=Math.acos(m),T=Math.sin(b);f=Math.sin(f*b)/T,a=Math.sin(a*b)/T,c=c*f+d*a,l=l*f+p*a,u=u*f+v*a,h=h*f+E*a}else{c=c*f+d*a,l=l*f+p*a,u=u*f+v*a,h=h*f+E*a;let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],d=r[o+1],p=r[o+2],v=r[o+3];return e[t]=a*v+u*h+c*p-l*d,e[t+1]=c*v+u*d+l*h-a*p,e[t+2]=l*v+u*p+a*d-c*h,e[t+3]=u*v-a*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),d=c(i/2),p=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*p*v,this._y=l*p*h-d*u*v,this._z=l*u*v+d*p*h,this._w=l*u*h-d*p*v;break;case"YXZ":this._x=d*u*h+l*p*v,this._y=l*p*h-d*u*v,this._z=l*u*v-d*p*h,this._w=l*u*h+d*p*v;break;case"ZXY":this._x=d*u*h-l*p*v,this._y=l*p*h+d*u*v,this._z=l*u*v+d*p*h,this._w=l*u*h-d*p*v;break;case"ZYX":this._x=d*u*h-l*p*v,this._y=l*p*h+d*u*v,this._z=l*u*v-d*p*h,this._w=l*u*h+d*p*v;break;case"YZX":this._x=d*u*h+l*p*v,this._y=l*p*h+d*u*v,this._z=l*u*v-d*p*h,this._w=l*u*h-d*p*v;break;case"XZY":this._x=d*u*h-l*p*v,this._y=l*p*h-d*u*v,this._z=l*u*v+d*p*h,this._w=l*u*h+d*p*v;break;default:Ct("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$0=class $0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this.z=jt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this.z=jt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return kh.copy(this).projectOnVector(e),this.sub(kh)}reflect(e){return this.sub(kh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$0.prototype.isVector3=!0;var D=$0,kh=new D,uf=new xs,Q0=class Q0{constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],v=i[8],E=s[0],m=s[3],f=s[6],b=s[1],T=s[4],M=s[7],R=s[2],I=s[5],x=s[8];return r[0]=o*E+a*b+c*R,r[3]=o*m+a*T+c*I,r[6]=o*f+a*M+c*x,r[1]=l*E+u*b+h*R,r[4]=l*m+u*T+h*I,r[7]=l*f+u*M+h*x,r[2]=d*E+p*b+v*R,r[5]=d*m+p*T+v*I,r[8]=d*f+p*M+v*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,p=l*r-o*c,v=t*h+i*d+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/v;return e[0]=h*E,e[1]=(s*l-u*i)*E,e[2]=(a*i-s*o)*E,e[3]=d*E,e[4]=(u*t-s*c)*E,e[5]=(s*r-a*t)*E,e[6]=p*E,e[7]=(i*c-l*t)*E,e[8]=(o*t-i*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Ta("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hh.makeScale(e,t)),this}rotate(e){return Ta("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hh.makeRotation(-e)),this}translate(e,t){return Ta("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Q0.prototype.isMatrix3=!0;var Ht=Q0,Hh=new Ht,hf=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i1(){let n={enabled:!0,workingColorSpace:La,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gn&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gn&&(s.r=Ao(s.r),s.g=Ao(s.g),s.b=Ao(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zs?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[La]:{primaries:e,whitePoint:i,transfer:Da,toXYZ:hf,fromXYZ:df,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:e,whitePoint:i,transfer:gn,toXYZ:hf,fromXYZ:df,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),n}var nn=i1();function zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lo,Oc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{lo===void 0&&(lo=Na("canvas")),lo.width=e.width,lo.height=e.height;let s=lo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=lo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zs(t[i]/255)*255):t[i]=zs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s1=0,Lo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gh(s[o].image)):r.push(Gh(s[o]))}else r=Gh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ct("Texture: Unable to serialize Texture."),{})}var r1=0,Vh=new D,vi=class n extends gs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ps,s=ps,r=yi,o=Ys,a=us,c=Ai,l=n.DEFAULT_ANISOTROPY,u=Zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=Js(),this.name="",this.source=new Lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ct(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==C0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uc:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case Fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uc:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case Fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=C0;vi.DEFAULT_ANISOTROPY=1;var j0=class j0{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],v=c[9],E=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-E)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+E)<.1&&Math.abs(v+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,M=(p+1)/2,R=(f+1)/2,I=(u+d)/4,x=(h+E)/4,C=(v+m)/4;return T>M&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=I/i,r=x/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=I/s,r=C/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=x/r,s=C/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-v)*(m-v)+(h-E)*(h-E)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-v)/b,this.y=(h-E)/b,this.z=(d-u)/b,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=jt(this.x,e.x,t.x),this.y=jt(this.y,e.y,t.y),this.z=jt(this.z,e.z,t.z),this.w=jt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=jt(this.x,e,t),this.y=jt(this.y,e,t),this.z=jt(this.z,e,t),this.w=jt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};j0.prototype.isVector4=!0;var Bn=j0,zc=class extends gs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Bn(0,0,e,t),this.scissorTest=!1,this.viewport=new Bn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends zc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fa=class extends vi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var kc=class extends vi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var hu=class hu{constructor(e,t,i,s,r,o,a,c,l,u,h,d,p,v,E,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,d,p,v,E,m)}set(e,t,i,s,r,o,a,c,l,u,h,d,p,v,E,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=v,f[11]=E,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/co.setFromMatrixColumn(e,0).length(),r=1/co.setFromMatrixColumn(e,1).length(),o=1/co.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*h,v=a*u,E=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+v*l,t[5]=d-E*l,t[9]=-a*c,t[2]=E-d*l,t[6]=v+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,v=l*u,E=l*h;t[0]=d+E*a,t[4]=v*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-v,t[6]=E+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,v=l*u,E=l*h;t[0]=d-E*a,t[4]=-o*h,t[8]=v+p*a,t[1]=p+v*a,t[5]=o*u,t[9]=E-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,p=o*h,v=a*u,E=a*h;t[0]=c*u,t[4]=v*l-p,t[8]=d*l+E,t[1]=c*h,t[5]=E*l+d,t[9]=p*l-v,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,v=a*c,E=a*l;t[0]=c*u,t[4]=E-d*h,t[8]=v*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+v,t[10]=d-E*h}else if(e.order==="XZY"){let d=o*c,p=o*l,v=a*c,E=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+E,t[5]=o*u,t[9]=p*h-v,t[2]=v*h-p,t[6]=a*u,t[10]=E*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o1,e,a1)}lookAt(e,t,i){let s=this.elements;return Ii.subVectors(e,t),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),ar.crossVectors(i,Ii),ar.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),ar.crossVectors(i,Ii)),ar.normalize(),Jl.crossVectors(Ii,ar),s[0]=ar.x,s[4]=Jl.x,s[8]=Ii.x,s[1]=ar.y,s[5]=Jl.y,s[9]=Ii.y,s[2]=ar.z,s[6]=Jl.z,s[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],v=i[2],E=i[6],m=i[10],f=i[14],b=i[3],T=i[7],M=i[11],R=i[15],I=s[0],x=s[4],C=s[8],F=s[12],B=s[1],X=s[5],ie=s[9],he=s[13],N=s[2],q=s[6],Y=s[10],J=s[14],oe=s[3],ae=s[7],ne=s[11],Z=s[15];return r[0]=o*I+a*B+c*N+l*oe,r[4]=o*x+a*X+c*q+l*ae,r[8]=o*C+a*ie+c*Y+l*ne,r[12]=o*F+a*he+c*J+l*Z,r[1]=u*I+h*B+d*N+p*oe,r[5]=u*x+h*X+d*q+p*ae,r[9]=u*C+h*ie+d*Y+p*ne,r[13]=u*F+h*he+d*J+p*Z,r[2]=v*I+E*B+m*N+f*oe,r[6]=v*x+E*X+m*q+f*ae,r[10]=v*C+E*ie+m*Y+f*ne,r[14]=v*F+E*he+m*J+f*Z,r[3]=b*I+T*B+M*N+R*oe,r[7]=b*x+T*X+M*q+R*ae,r[11]=b*C+T*ie+M*Y+R*ne,r[15]=b*F+T*he+M*J+R*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],v=e[3],E=e[7],m=e[11],f=e[15],b=c*p-l*d,T=a*p-l*h,M=a*d-c*h,R=o*p-l*u,I=o*d-c*u,x=o*h-a*u;return t*(E*b-m*T+f*M)-i*(v*b-m*R+f*I)+s*(v*T-E*R+f*x)-r*(v*M-E*I+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],v=e[12],E=e[13],m=e[14],f=e[15],b=t*a-i*o,T=t*c-s*o,M=t*l-r*o,R=i*c-s*a,I=i*l-r*a,x=s*l-r*c,C=u*E-h*v,F=u*m-d*v,B=u*f-p*v,X=h*m-d*E,ie=h*f-p*E,he=d*f-p*m,N=b*he-T*ie+M*X+R*B-I*F+x*C;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/N;return e[0]=(a*he-c*ie+l*X)*q,e[1]=(s*ie-i*he-r*X)*q,e[2]=(E*x-m*I+f*R)*q,e[3]=(d*I-h*x-p*R)*q,e[4]=(c*B-o*he-l*F)*q,e[5]=(t*he-s*B+r*F)*q,e[6]=(m*M-v*x-f*T)*q,e[7]=(u*x-d*M+p*T)*q,e[8]=(o*ie-a*B+l*C)*q,e[9]=(i*B-t*ie-r*C)*q,e[10]=(v*I-E*M+f*b)*q,e[11]=(h*M-u*I-p*b)*q,e[12]=(a*F-o*X-c*C)*q,e[13]=(t*X-i*F+s*C)*q,e[14]=(E*T-v*R-m*b)*q,e[15]=(u*R-h*T+d*b)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,p=r*u,v=r*h,E=o*u,m=o*h,f=a*h,b=c*l,T=c*u,M=c*h,R=i.x,I=i.y,x=i.z;return s[0]=(1-(E+f))*R,s[1]=(p+M)*R,s[2]=(v-T)*R,s[3]=0,s[4]=(p-M)*I,s[5]=(1-(d+f))*I,s[6]=(m+b)*I,s[7]=0,s[8]=(v+T)*x,s[9]=(m-b)*x,s[10]=(1-(d+E))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=co.set(s[0],s[1],s[2]).length(),a=co.set(s[4],s[5],s[6]).length(),c=co.set(s[8],s[9],s[10]).length();r<0&&(o=-o),is.copy(this);let l=1/o,u=1/a,h=1/c;return is.elements[0]*=l,is.elements[1]*=l,is.elements[2]*=l,is.elements[4]*=u,is.elements[5]*=u,is.elements[6]*=u,is.elements[8]*=h,is.elements[9]*=h,is.elements[10]*=h,t.setFromRotationMatrix(is),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Wi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),v,E;if(c)v=r/(o-r),E=o*r/(o-r);else if(a===Wi)v=-(o+r)/(o-r),E=-2*o*r/(o-r);else if(a===Co)v=-o/(o-r),E=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=E,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Wi,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),v,E;if(c)v=1/(o-r),E=o/(o-r);else if(a===Wi)v=-2/(o-r),E=-(o+r)/(o-r);else if(a===Co)v=-1/(o-r),E=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=E,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};hu.prototype.isMatrix4=!0;var _n=hu,co=new D,is=new _n,o1=new D(0,0,0),a1=new D(1,1,1),ar=new D,Jl=new D,Ii=new D,ff=new _n,pf=new xs,fi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ff,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pf.setFromEuler(this),this.setFromQuaternion(pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},l1=0,mf=new D,uo=new xs,Ds=new _n,$l=new D,ma=new D,c1=new D,u1=new xs,gf=new D(1,0,0),xf=new D(0,1,0),yf=new D(0,0,1),vf={type:"added"},h1={type:"removed"},ho={type:"childadded",child:null},Wh={type:"childremoved",child:null},qn=class n extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new fi,i=new xs,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _n},normalMatrix:{value:new Ht}}),this.matrix=new _n,this.matrixWorld=new _n,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.multiply(uo),this}rotateOnWorldAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.premultiply(uo),this}rotateX(e){return this.rotateOnAxis(gf,e)}rotateY(e){return this.rotateOnAxis(xf,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return mf.copy(e).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gf,e)}translateY(e){return this.translateOnAxis(xf,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ds.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$l.copy(e):$l.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ds.lookAt(ma,$l,this.up):Ds.lookAt($l,ma,this.up),this.quaternion.setFromRotationMatrix(Ds),s&&(Ds.extractRotation(s.matrixWorld),uo.setFromRotationMatrix(Ds),this.quaternion.premultiply(uo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vf),ho.child=e,this.dispatchEvent(ho),ho.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h1),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ds.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ds.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ds),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vf),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,c1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,u1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qn.DEFAULT_UP=new D(0,1,0);qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Be=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},d1={type:"move"},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let E of e.hand.values()){let m=t.getJointPose(E,i),f=this._getHandJoint(l,E);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,v=.005;l.inputState.pinching&&d>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(d1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Be;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},Ql={h:0,s:0,l:0};function qh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=nn.workingColorSpace){return this.r=e,this.g=t,this.b=i,nn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=nn.workingColorSpace){if(e=H0(e,1),t=jt(t,0,1),i=jt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=qh(o,r,e+1/3),this.g=qh(o,r,e),this.b=qh(o,r,e-1/3)}return nn.colorSpaceToWorking(this,s),this}setStyle(e,t=zn){function i(r){r!==void 0&&parseFloat(r)<1&&Ct("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ct("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zn){let i=Pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return nn.workingToColorSpace(di.copy(this),e),Math.round(jt(di.r*255,0,255))*65536+Math.round(jt(di.g*255,0,255))*256+Math.round(jt(di.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nn.workingColorSpace){nn.workingToColorSpace(di.copy(this),t);let i=di.r,s=di.g,r=di.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=nn.workingColorSpace){return nn.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=zn){nn.workingToColorSpace(di.copy(this),e);let t=di.r,i=di.g,s=di.b;return e!==zn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+t,lr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(lr),e.getHSL(Ql);let i=Ra(lr.h,Ql.h,t),s=Ra(lr.s,Ql.s,t),r=Ra(lr.l,Ql.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new Ue;Ue.NAMES=Pp;var Oa=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hr=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ss=new D,Ns=new D,Xh=new D,Us=new D,fo=new D,po=new D,_f=new D,Yh=new D,Kh=new D,Zh=new D,Jh=new Bn,$h=new Bn,Qh=new Bn,Os=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ss.subVectors(e,t),s.cross(ss);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ss.subVectors(s,t),Ns.subVectors(i,t),Xh.subVectors(e,t);let o=ss.dot(ss),a=ss.dot(Ns),c=ss.dot(Xh),l=Ns.dot(Ns),u=Ns.dot(Xh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-a*u)*d,v=(o*u-a*c)*d;return r.set(1-p-v,v,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Us)===null?!1:Us.x>=0&&Us.y>=0&&Us.x+Us.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Us)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Us.x),c.addScaledVector(o,Us.y),c.addScaledVector(a,Us.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Jh.setScalar(0),$h.setScalar(0),Qh.setScalar(0),Jh.fromBufferAttribute(e,t),$h.fromBufferAttribute(e,i),Qh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jh,r.x),o.addScaledVector($h,r.y),o.addScaledVector(Qh,r.z),o}static isFrontFacing(e,t,i,s){return ss.subVectors(i,t),Ns.subVectors(e,t),ss.cross(Ns).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ss.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),ss.cross(Ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;fo.subVectors(s,i),po.subVectors(r,i),Yh.subVectors(e,i);let c=fo.dot(Yh),l=po.dot(Yh);if(c<=0&&l<=0)return t.copy(i);Kh.subVectors(e,s);let u=fo.dot(Kh),h=po.dot(Kh);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(fo,o);Zh.subVectors(e,r);let p=fo.dot(Zh),v=po.dot(Zh);if(v>=0&&p<=v)return t.copy(r);let E=p*l-c*v;if(E<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(i).addScaledVector(po,a);let m=u*v-p*h;if(m<=0&&h-u>=0&&p-v>=0)return _f.subVectors(r,s),a=(h-u)/(h-u+(p-v)),t.copy(s).addScaledVector(_f,a);let f=1/(m+E+d);return o=E*f,a=d*f,t.copy(i).addScaledVector(fo,o).addScaledVector(po,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ys=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(rs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(rs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=rs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,rs):rs.fromBufferAttribute(r,o),rs.applyMatrix4(e.matrixWorld),this.expandByPoint(rs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jl.copy(i.boundingBox)),jl.applyMatrix4(e.matrixWorld),this.union(jl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rs),rs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),ec.subVectors(this.max,ga),mo.subVectors(e.a,ga),go.subVectors(e.b,ga),xo.subVectors(e.c,ga),cr.subVectors(go,mo),ur.subVectors(xo,go),Br.subVectors(mo,xo);let t=[0,-cr.z,cr.y,0,-ur.z,ur.y,0,-Br.z,Br.y,cr.z,0,-cr.x,ur.z,0,-ur.x,Br.z,0,-Br.x,-cr.y,cr.x,0,-ur.y,ur.x,0,-Br.y,Br.x,0];return!jh(t,mo,go,xo,ec)||(t=[1,0,0,0,1,0,0,0,1],!jh(t,mo,go,xo,ec))?!1:(tc.crossVectors(cr,ur),t=[tc.x,tc.y,tc.z],jh(t,mo,go,xo,ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fs=[new D,new D,new D,new D,new D,new D,new D,new D],rs=new D,jl=new ys,mo=new D,go=new D,xo=new D,cr=new D,ur=new D,Br=new D,ga=new D,ec=new D,tc=new D,Or=new D;function jh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Or.fromArray(n,r);let a=s.x*Math.abs(Or.x)+s.y*Math.abs(Or.y)+s.z*Math.abs(Or.z),c=e.dot(Or),l=t.dot(Or),u=i.dot(Or);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Kn=new D,nc=new Ie,f1=0,Fn=class extends gs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=z0,this.updateRanges=[],this.gpuType=Zi,this.version=0,this._normalizationScale=e!==void 0?Qu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix3(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):V0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):W0(e,this.array)}};var za=class extends Fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ka=class extends Fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pt=class extends Fn{constructor(e,t,i){super(new Float32Array(e),t,i)}},p1=new ys,xa=new D,e0=new D,vs=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):p1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(e0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(e0)),this.expandByPoint(xa.copy(e.center).sub(e0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},m1=0,Vi=new _n,t0=new qn,yo=new D,Pi=new ys,ya=new ys,si=new D,xn=class n extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kg(e)?ka:za)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,i){return Vi.makeTranslation(e,t,i),this.applyMatrix4(Vi),this}scale(e,t,i){return Vi.makeScale(e,t,i),this.applyMatrix4(Vi),this}lookAt(e){return t0.lookAt(e),t0.updateMatrix(),this.applyMatrix4(t0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(si.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(si),si.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(si)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ya.setFromBufferAttribute(a),this.morphTargetsRelative?(si.addVectors(Pi.min,ya.min),Pi.expandByPoint(si),si.addVectors(Pi.max,ya.max),Pi.expandByPoint(si)):(Pi.expandByPoint(ya.min),Pi.expandByPoint(ya.max))}Pi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)si.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(si));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)si.fromBufferAttribute(a,l),c&&(yo.fromBufferAttribute(e,l),si.add(yo)),s=Math.max(s,i.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let F=0;F<i.count;F++)a[F]=new D,c[F]=new D;let u=new D,h=new D,d=new D,p=new Ie,v=new Ie,E=new Ie,m=new D,f=new D;function b(F,B,X){l[F]=l[B]=l[X]=1,u.fromBufferAttribute(i,F),h.fromBufferAttribute(i,B),d.fromBufferAttribute(i,X),p.fromBufferAttribute(r,F),v.fromBufferAttribute(r,B),E.fromBufferAttribute(r,X),h.sub(u),d.sub(u),v.sub(p),E.sub(p);let ie=1/(v.x*E.y-E.x*v.y);isFinite(ie)&&(m.copy(h).multiplyScalar(E.y).addScaledVector(d,-v.y).multiplyScalar(ie),f.copy(d).multiplyScalar(v.x).addScaledVector(h,-E.x).multiplyScalar(ie),a[F].add(m),a[B].add(m),a[X].add(m),c[F].add(f),c[B].add(f),c[X].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let F=0,B=T.length;F<B;++F){let X=T[F],ie=X.start,he=X.count;for(let N=ie,q=ie+he;N<q;N+=3)b(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new D,R=new D,I=new D,x=new D;function C(F){I.fromBufferAttribute(s,F),x.copy(I);let B=a[F];M.copy(B),M.sub(I.multiplyScalar(I.dot(B))).normalize(),R.crossVectors(x,B);let ie=R.dot(c[F])<0?-1:1;o.setXYZW(F,M.x,M.y,M.z,ie)}for(let F=0,B=i.count;F<B;++F)l[F]&&C(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let v=e.getX(d+0),E=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,E),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,E),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(E,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)si.fromBufferAttribute(e,t),si.normalize(),e.setXYZ(t,si.x,si.y,si.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),p=0,v=0;for(let E=0,m=c.length;E<m;E++){a.isInterleavedBufferAttribute?p=c[E]*a.data.stride+a.offset:p=c[E]*u;for(let f=0;f<u;f++)d[v++]=l[p++]}return new Fn(d,u,h)}if(this.index===null)return Ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=z0,this.updateRanges=[],this.version=0,this.uuid=Js()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Mf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Mf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Js()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var xi=new D,Ha=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Qu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):V0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):W0(e,this.data.array)}},n0=new D,g1=new D,x1=new Ht,os=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=n0.subVectors(i,t).cross(g1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(n0),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||x1.getNormalMatrix(e),s=this.coplanarPoint(n0).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},y1=0,as=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Ho,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=T0,this.blendDst=A0,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ac,this.stencilZFail=Ac,this.stencilZPass=Ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ct(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new os().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wi=class extends as{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vo,va=new D,_o=new D,Mo=new D,bo=new Ie,_a=new Ie,Lp=new _n,ic=new D,Ma=new D,sc=new D,bf=new Ie,i0=new Ie,Sf=new Ie,Ei=class extends qn{constructor(e=new wi){if(super(),this.isSprite=!0,this.type="Sprite",vo===void 0){vo=new xn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Hc(t,5);vo.setIndex([0,1,2,0,2,3]),vo.setAttribute("position",new Ha(i,3,0,!1)),vo.setAttribute("uv",new Ha(i,2,3,!1))}this.geometry=vo,this.material=e,this.center=new Ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_o.setFromMatrixScale(this.matrixWorld),Lp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_o.multiplyScalar(-Mo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;rc(ic.set(-.5,-.5,0),Mo,o,_o,s,r),rc(Ma.set(.5,-.5,0),Mo,o,_o,s,r),rc(sc.set(.5,.5,0),Mo,o,_o,s,r),bf.set(0,0),i0.set(1,0),Sf.set(1,1);let a=e.ray.intersectTriangle(ic,Ma,sc,!1,va);if(a===null&&(rc(Ma.set(-.5,.5,0),Mo,o,_o,s,r),i0.set(0,1),a=e.ray.intersectTriangle(ic,sc,Ma,!1,va),a===null))return;let c=e.ray.origin.distanceTo(va);c<e.near||c>e.far||t.push({distance:c,point:va.clone(),uv:Os.getInterpolation(va,ic,Ma,sc,bf,i0,Sf,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function rc(n,e,t,i,s,r){bo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(_a.x=r*bo.x-s*bo.y,_a.y=s*bo.x+r*bo.y):_a.copy(bo),n.copy(e),n.x+=_a.x,n.y+=_a.y,n.applyMatrix4(Lp)}var Bs=new D,s0=new D,oc=new D,ac=new D,No=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bs.copy(this.origin).addScaledVector(this.direction,t),Bs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){s0.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),ac.copy(this.origin).sub(s0);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oc),a=ac.dot(this.direction),c=-ac.dot(oc),l=ac.lengthSq(),u=Math.abs(1-o*o),h,d,p,v;if(u>0)if(h=o*c-a,d=o*a-c,v=r*u,h>=0)if(d>=-v)if(d<=v){let E=1/u;h*=E,d*=E,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-v?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=v?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(s0).addScaledVector(oc,d),p}intersectSphere(e,t){if(e.radius<0)return null;Bs.subVectors(e.center,this.origin);let i=Bs.dot(this.direction),s=Bs.dot(Bs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Bs)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,v=t.x-o.x,E=t.y-o.y,m=t.z-o.z,f=i.x-o.x,b=i.y-o.y,T=i.z-o.z,M=Math.abs(c),R=Math.abs(l),I=Math.abs(u),x,C,F,B,X,ie,he,N,q,Y,J,oe;if(M>=R&&M>=I?(F=c,ie=h,q=v,oe=f,c>=0?(x=l,C=u,B=d,X=p,he=E,N=m,Y=b,J=T):(x=u,C=l,B=p,X=d,he=m,N=E,Y=T,J=b)):R>=I?(F=l,ie=d,q=E,oe=b,l>=0?(x=u,C=c,B=p,X=h,he=m,N=v,Y=T,J=f):(x=c,C=u,B=h,X=p,he=v,N=m,Y=f,J=T)):(F=u,ie=p,q=m,oe=T,u>=0?(x=c,C=l,B=h,X=d,he=v,N=E,Y=f,J=b):(x=l,C=c,B=d,X=h,he=E,N=v,Y=b,J=f)),F===0)return null;let ae=x/F,ne=C/F,Z=1/F,le=B-ae*ie,$=X-ne*ie,W=he-ae*q,pe=N-ne*q,te=Y-ae*oe,ye=J-ne*oe,ke=te*pe-ye*W,nt=le*ye-$*te,Gt=W*$-pe*le;if(s){if(ke<0||nt<0||Gt<0)return null}else if((ke<0||nt<0||Gt<0)&&(ke>0||nt>0||Gt>0))return null;let ot=ke+nt+Gt;if(ot===0)return null;let Mt=Z*(ke*ie+nt*q+Gt*oe);return(ot>0?Mt<0:Mt>0)?null:this.at(Mt/ot,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=R0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wf=new _n,zr=new No,lc=new vs,Ef=new D,cc=new D,uc=new D,hc=new D,r0=new D,dc=new D,Tf=new D,fc=new D,je=class extends qn{constructor(e=new xn,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){dc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(r0.fromBufferAttribute(h,e),o?dc.addScaledVector(r0,u):dc.addScaledVector(r0.sub(t),u))}t.add(dc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lc.copy(i.boundingSphere),lc.applyMatrix4(r),zr.copy(e.ray).recast(e.near),!(lc.containsPoint(zr.origin)===!1&&(zr.intersectSphere(lc,Ef)===null||zr.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(wf.copy(r).invert(),zr.copy(e.ray).applyMatrix4(wf),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,E=d.length;v<E;v++){let m=d[v],f=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=b,R=T;M<R;M+=3){let I=a.getX(M),x=a.getX(M+1),C=a.getX(M+2);s=pc(this,f,e,i,l,u,h,I,x,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),E=Math.min(a.count,p.start+p.count);for(let m=v,f=E;m<f;m+=3){let b=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);s=pc(this,o,e,i,l,u,h,b,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,E=d.length;v<E;v++){let m=d[v],f=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=b,R=T;M<R;M+=3){let I=M,x=M+1,C=M+2;s=pc(this,f,e,i,l,u,h,I,x,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),E=Math.min(c.count,p.start+p.count);for(let m=v,f=E;m<f;m+=3){let b=m,T=m+1,M=m+2;s=pc(this,o,e,i,l,u,h,b,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function v1(n,e,t,i,s,r,o,a){let c;if(e.side===ci?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===yr,a),c===null)return null;fc.copy(a),fc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(fc);return l<t.near||l>t.far?null:{distance:l,point:fc.clone(),object:n}}function pc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,cc),n.getVertexPosition(c,uc),n.getVertexPosition(l,hc);let u=v1(n,e,t,i,cc,uc,hc,Tf);if(u){let h=new D;Os.getBarycoord(Tf,cc,uc,hc,h),s&&(u.uv=Os.getInterpolatedAttribute(s,a,c,l,h,new Ie)),r&&(u.uv1=Os.getInterpolatedAttribute(r,a,c,l,h,new Ie)),o&&(u.normal=Os.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};Os.getNormal(cc,uc,hc,d.normal),u.face=d,u.barycoord=h}return u}var Ga=class extends vi{constructor(e=null,t=1,i=1,s,r,o,a,c,l=oi,u=oi,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Va=class extends Fn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},So=new _n,Af=new _n,mc=[],Rf=new ys,_1=new _n,ba=new je,Sa=new vs,Hs=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Va(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ys),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,So),Rf.copy(e.boundingBox).applyMatrix4(So),this.boundingBox.union(Rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,So),Sa.copy(e.boundingSphere).applyMatrix4(So),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(i),e.ray.intersectsSphere(Sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,So),Af.multiplyMatrices(i,So),ba.matrixWorld=Af,ba.raycast(e,mc);for(let o=0,a=mc.length;o<a;o++){let c=mc[o];c.instanceId=r,c.object=this,t.push(c)}mc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ga(new Float32Array(s*this.count),s,this.count,xu,Zi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kr=new vs,M1=new Ie(.5,.5),gc=new D,dr=class{constructor(e=new os,t=new os,i=new os,s=new os,r=new os,o=new os){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],v=r[8],E=r[9],m=r[10],f=r[11],b=r[12],T=r[13],M=r[14],R=r[15];if(s[0].setComponents(l-o,p-u,f-v,R-b).normalize(),s[1].setComponents(l+o,p+u,f+v,R+b).normalize(),s[2].setComponents(l+a,p+h,f+E,R+T).normalize(),s[3].setComponents(l-a,p-h,f-E,R-T).normalize(),i)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,p-d,f-m,R-M).normalize();else if(s[4].setComponents(l-c,p-d,f-m,R-M).normalize(),t===Wi)s[5].setComponents(l+c,p+d,f+m,R+M).normalize();else if(t===Co)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);let t=M1.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(gc.x=s.normal.x>0?e.max.x:e.min.x,gc.y=s.normal.y>0?e.max.y:e.min.y,gc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cf=new _n,Gc=class n{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new dr),i[s].setFromProjectionMatrix(Cf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new dr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Uo=class extends as{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vc=new D,Wc=new D,If=new _n,wa=new No,xc=new vs,o0=new D,Pf=new D,qc=class extends qn{constructor(e=new xn,t=new Uo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Vc.fromBufferAttribute(t,s-1),Wc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Vc.distanceTo(Wc);e.setAttribute("lineDistance",new Pt(i,1))}else Ct("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,e.ray.intersectsSphere(xc)===!1)return;If.copy(s).invert(),wa.copy(e.ray).applyMatrix4(If);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let E=p,m=v-1;E<m;E+=l){let f=u.getX(E),b=u.getX(E+1),T=yc(this,e,wa,c,f,b,E);T&&t.push(T)}if(this.isLineLoop){let E=u.getX(v-1),m=u.getX(p),f=yc(this,e,wa,c,E,m,v-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let E=p,m=v-1;E<m;E+=l){let f=yc(this,e,wa,c,E,E+1,E);f&&t.push(f)}if(this.isLineLoop){let E=yc(this,e,wa,c,v-1,p,v-1);E&&t.push(E)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Vc.fromBufferAttribute(a,s),Wc.fromBufferAttribute(a,r),t.distanceSqToSegment(Vc,Wc,o0,Pf)>i)return;o0.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(o0);if(!(l<e.near||l>e.far))return{distance:l,point:Pf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Lf=new D,Df=new D,Wa=class extends qc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Lf.fromBufferAttribute(t,s),Df.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Lf.distanceTo(Df);e.setAttribute("lineDistance",new Pt(i,1))}else Ct("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xc=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nf=new _n,m0=new No,vc=new vs,_c=new D,fr=class extends qn{constructor(e=new xn,t=new Xc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;Nf.copy(s).invert(),m0.copy(e.ray).applyMatrix4(Nf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let v=d,E=p;v<E;v++){let m=l.getX(v);_c.fromBufferAttribute(h,m),Uf(_c,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,E=p;v<E;v++)_c.fromBufferAttribute(h,v),Uf(_c,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uf(n,e,t,i,s,r,o){let a=m0.distanceSqToPoint(n);if(a<t){let c=new D;m0.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qa=class extends vi{constructor(e=[],t=$r,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qi=class extends vi{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gs=class extends vi{constructor(e,t,i=cs,s,r,o,a=oi,c=oi,l,u=ks,h=1){if(u!==ks&&u!==Ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xa=class extends Gs{constructor(e,t=cs,i=$r,s,r,o=oi,a=oi,c,l=ks){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ya=class extends vi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tn=class n extends xn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,p=0;v("z","y","x",-1,-1,i,t,e,o,r,0),v("z","y","x",1,-1,i,t,-e,o,r,1),v("x","z","y",1,1,e,i,t,s,o,2),v("x","z","y",1,-1,e,i,-t,s,o,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(h,2));function v(E,m,f,b,T,M,R,I,x,C,F){let B=M/x,X=R/C,ie=M/2,he=R/2,N=I/2,q=x+1,Y=C+1,J=0,oe=0,ae=new D;for(let ne=0;ne<Y;ne++){let Z=ne*X-he;for(let le=0;le<q;le++){let $=le*B-ie;ae[E]=$*b,ae[m]=Z*T,ae[f]=N,l.push(ae.x,ae.y,ae.z),ae[E]=0,ae[m]=0,ae[f]=I>0?1:-1,u.push(ae.x,ae.y,ae.z),h.push(le/x),h.push(1-ne/C),J+=1}}for(let ne=0;ne<C;ne++)for(let Z=0;Z<x;Z++){let le=d+Z+q*ne,$=d+Z+q*(ne+1),W=d+(Z+1)+q*(ne+1),pe=d+(Z+1)+q*ne;c.push(le,$,pe),c.push($,W,pe),oe+=6}a.addGroup(p,oe,F),p+=oe,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ka=class n extends xn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,d=t,p=2*h+d,v=i*2+r,E=s+1,m=new D,f=new D;for(let b=0;b<=v;b++){let T=0,M=0,R=0,I=0;if(b<=i){let F=b/i,B=F*Math.PI/2;M=-u-e*Math.cos(B),R=e*Math.sin(B),I=-e*Math.cos(B),T=F*h}else if(b<=i+r){let F=(b-i)/r;M=-u+F*t,R=e,I=0,T=h+F*d}else{let F=(b-i-r)/i,B=F*Math.PI/2;M=u+e*Math.sin(B),R=e*Math.cos(B),I=e*Math.sin(B),T=h+d+F*h}let x=Math.max(0,Math.min(1,T/p)),C=0;b===0?C=.5/s:b===v&&(C=-.5/s);for(let F=0;F<=s;F++){let B=F/s,X=B*Math.PI*2,ie=Math.sin(X),he=Math.cos(X);f.x=-R*he,f.y=M,f.z=R*ie,a.push(f.x,f.y,f.z),m.set(-R*he,I,R*ie),m.normalize(),c.push(m.x,m.y,m.z),l.push(B+C,x)}if(b>0){let F=(b-1)*E;for(let B=0;B<s;B++){let X=F+B,ie=F+B+1,he=b*E+B,N=b*E+B+1;o.push(X,ie,he),o.push(ie,N,he)}}}this.setIndex(o),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Xi=class n extends xn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new D,u=new Ie;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=i+h/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(a,3)),this.setAttribute("uv",new Pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mn=class n extends xn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],v=0,E=[],m=i/2,f=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(p,2));function b(){let M=new D,R=new D,I=0,x=(t-e)/i;for(let C=0;C<=r;C++){let F=[],B=C/r,X=B*(t-e)+e;for(let ie=0;ie<=s;ie++){let he=ie/s,N=he*c+a,q=Math.sin(N),Y=Math.cos(N);R.x=X*q,R.y=-B*i+m,R.z=X*Y,h.push(R.x,R.y,R.z),M.set(q,x,Y).normalize(),d.push(M.x,M.y,M.z),p.push(he,1-B),F.push(v++)}E.push(F)}for(let C=0;C<s;C++)for(let F=0;F<r;F++){let B=E[F][C],X=E[F+1][C],ie=E[F+1][C+1],he=E[F][C+1];(e>0||F!==0)&&(u.push(B,X,he),I+=3),(t>0||F!==r-1)&&(u.push(X,ie,he),I+=3)}l.addGroup(f,I,0),f+=I}function T(M){let R=v,I=new Ie,x=new D,C=0,F=M===!0?e:t,B=M===!0?1:-1;for(let ie=1;ie<=s;ie++)h.push(0,m*B,0),d.push(0,B,0),p.push(.5,.5),v++;let X=v;for(let ie=0;ie<=s;ie++){let N=ie/s*c+a,q=Math.cos(N),Y=Math.sin(N);x.x=F*Y,x.y=m*B,x.z=F*q,h.push(x.x,x.y,x.z),d.push(0,B,0),I.x=q*.5+.5,I.y=Y*.5*B+.5,p.push(I.x,I.y),v++}for(let ie=0;ie<s;ie++){let he=R+ie,N=X+ie;M===!0?u.push(N,N+1,he):u.push(N+1,N,he),C+=3}l.addGroup(f,C,M===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ti=class n extends Mn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gr=class n extends xn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(r.slice(),3)),this.setAttribute("uv",new Pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let T=new D,M=new D,R=new D;for(let I=0;I<t.length;I+=3)p(t[I+0],T),p(t[I+1],M),p(t[I+2],R),c(T,M,R,b)}function c(b,T,M,R){let I=R+1,x=[];for(let C=0;C<=I;C++){x[C]=[];let F=b.clone().lerp(M,C/I),B=T.clone().lerp(M,C/I),X=I-C;for(let ie=0;ie<=X;ie++)ie===0&&C===I?x[C][ie]=F:x[C][ie]=F.clone().lerp(B,ie/X)}for(let C=0;C<I;C++)for(let F=0;F<2*(I-C)-1;F++){let B=Math.floor(F/2);F%2===0?(d(x[C][B+1]),d(x[C+1][B]),d(x[C][B])):(d(x[C][B+1]),d(x[C+1][B+1]),d(x[C+1][B]))}}function l(b){let T=new D;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(b),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function u(){let b=new D;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];let M=m(b)/2/Math.PI+.5,R=f(b)/Math.PI+.5;o.push(M,1-R)}v(),h()}function h(){for(let b=0;b<o.length;b+=6){let T=o[b+0],M=o[b+2],R=o[b+4],I=Math.max(T,M,R),x=Math.min(T,M,R);I>.9&&x<.1&&(T<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),R<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function p(b,T){let M=b*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function v(){let b=new D,T=new D,M=new D,R=new D,I=new Ie,x=new Ie,C=new Ie;for(let F=0,B=0;F<r.length;F+=9,B+=6){b.set(r[F+0],r[F+1],r[F+2]),T.set(r[F+3],r[F+4],r[F+5]),M.set(r[F+6],r[F+7],r[F+8]),I.set(o[B+0],o[B+1]),x.set(o[B+2],o[B+3]),C.set(o[B+4],o[B+5]),R.copy(b).add(T).add(M).divideScalar(3);let X=m(R);E(I,B+0,b,X),E(x,B+2,T,X),E(C,B+4,M,X)}}function E(b,T,M,R){R<0&&b.x===1&&(o[T]=b.x-1),M.x===0&&M.z===0&&(o[T]=R/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Za=class n extends Gr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ie:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],o=[],a=new D,c=new _n;for(let p=0;p<=e;p++){let v=p/e;s[p]=this.getTangentAt(v,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(jt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,v))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(jt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],p*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fo=class extends Li{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ie){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*u-p*h+this.aX,l=d*h+p*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yc=class extends Fo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function q0(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ff=new D,Bf=new D,a0=new q0,l0=new q0,c0=new q0,Vs=class extends Li{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Bf.subVectors(s[0],s[1]).add(s[0]),l=Bf);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ff.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ff),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(h),p),E=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);E<1e-4&&(E=1),v<1e-4&&(v=E),m<1e-4&&(m=E),a0.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,v,E,m),l0.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,v,E,m),c0.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,v,E,m)}else this.curveType==="catmullrom"&&(a0.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),l0.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),c0.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(a0.calc(c),l0.calc(c),c0.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Of(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function b1(n,e){let t=1-n;return t*t*e}function S1(n,e){return 2*(1-n)*n*e}function w1(n,e){return n*n*e}function Ca(n,e,t,i){return b1(n,e)+S1(n,t)+w1(n,i)}function E1(n,e){let t=1-n;return t*t*t*e}function T1(n,e){let t=1-n;return 3*t*t*n*e}function A1(n,e){return 3*(1-n)*n*n*e}function R1(n,e){return n*n*n*e}function Ia(n,e,t,i,s){return E1(n,e)+T1(n,t)+A1(n,i)+R1(n,s)}var Ja=class extends Li{constructor(e=new Ie,t=new Ie,i=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ie){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ia(e,s.x,r.x,o.x,a.x),Ia(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends Li{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ia(e,s.x,r.x,o.x,a.x),Ia(e,s.y,r.y,o.y,a.y),Ia(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends Li{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zc=class extends Li{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends Li{constructor(e=new Ie,t=new Ie,i=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ie){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ca(e,s.x,r.x,o.x),Ca(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Li{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ca(e,s.x,r.x,o.x),Ca(e,s.y,r.y,o.y),Ca(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Of(a,c.x,l.x,u.x,h.x),Of(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},Jc=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:Vs,CubicBezierCurve:Ja,CubicBezierCurve3:Kc,EllipseCurve:Fo,LineCurve:$a,LineCurve3:Zc,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:ja,SplineCurve:el}),$c=class extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Jc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vr=class extends $c{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $a(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Qa(this.currentPoint.clone(),new Ie(e,t),new Ie(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Ja(this.currentPoint.clone(),new Ie(e,t),new Ie(i,s),new Ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new el(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Fo(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Di=class extends Vr{constructor(e){super(e),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Vr().fromJSON(s))}return this}};function C1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Dp(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=N1(n,e,r,t)),n.length>80*t){a=n[0],c=n[1];let u=a,h=c;for(let d=t;d<s;d+=t){let p=n[d],v=n[d+1];p<a&&(a=p),v<c&&(c=v),p>u&&(u=p),v>h&&(h=v)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return tl(r,o,t,a,c,l,0),o}function Dp(n,e,t,i,s){let r;if(s===q1(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=zf(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=zf(o/i|0,n[o],n[o+1],r);return r&&Bo(r,r.next)&&(il(r),r=r.next),r}function Wr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Bo(t,t.next)||kn(t.prev,t,t.next)===0)){if(il(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function tl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&z1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?P1(n,i,s,r):I1(n)){e.push(c.i,n.i,l.i),il(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=L1(Wr(n),e),tl(n,e,t,i,s,r,2)):o===2&&D1(n,e,t,i,s,r):tl(Wr(n),e,t,i,s,r,1);break}}}function I1(n){let e=n.prev,t=n,i=n.next;if(kn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=d&&v.y>=h&&v.y<=p&&Ea(s,a,r,c,o,l,v.x,v.y)&&kn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function P1(n,e,t,i){let s=n.prev,r=n,o=n.next;if(kn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,c,l),v=Math.min(u,h,d),E=Math.max(a,c,l),m=Math.max(u,h,d),f=g0(p,v,e,t,i),b=g0(E,m,e,t,i),T=n.prevZ,M=n.nextZ;for(;T&&T.z>=f&&M&&M.z<=b;){if(T.x>=p&&T.x<=E&&T.y>=v&&T.y<=m&&T!==s&&T!==o&&Ea(a,u,c,h,l,d,T.x,T.y)&&kn(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=p&&M.x<=E&&M.y>=v&&M.y<=m&&M!==s&&M!==o&&Ea(a,u,c,h,l,d,M.x,M.y)&&kn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=f;){if(T.x>=p&&T.x<=E&&T.y>=v&&T.y<=m&&T!==s&&T!==o&&Ea(a,u,c,h,l,d,T.x,T.y)&&kn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=b;){if(M.x>=p&&M.x<=E&&M.y>=v&&M.y<=m&&M!==s&&M!==o&&Ea(a,u,c,h,l,d,M.x,M.y)&&kn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function L1(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Bo(i,s)&&Up(i,t,t.next,s)&&nl(i,s)&&nl(s,i)&&(e.push(i.i,t.i,s.i),il(t),il(t.next),t=n=s),t=t.next}while(t!==n);return Wr(t)}function D1(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&G1(o,a)){let c=Fp(o,a);o=Wr(o,o.next),c=Wr(c,c.next),tl(o,e,t,i,s,r,0),tl(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function N1(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Dp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(H1(l))}s.sort(U1);for(let r=0;r<s.length;r++)t=F1(s[r],t);return t}function U1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function F1(n,e){let t=B1(n,e);if(!t)return e;let i=Fp(t,n);return Wr(i,i.next),Wr(t,t.next)}function B1(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Bo(n,t))return t;do{if(Bo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Np(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);nl(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&O1(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function O1(n,e){return kn(n.prev,n,e.prev)<0&&kn(e.next,n,n.next)<0}function z1(n,e,t,i){let s=n;do s.z===0&&(s.z=g0(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,k1(s)}function k1(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function g0(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function H1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Np(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ea(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Np(n,e,t,i,s,r,o,a)}function G1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!V1(n,e)&&(nl(n,e)&&nl(e,n)&&W1(n,e)&&(kn(n.prev,n,e.prev)||kn(n,e.prev,e))||Bo(n,e)&&kn(n.prev,n,n.next)>0&&kn(e.prev,e,e.next)>0)}function kn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Bo(n,e){return n.x===e.x&&n.y===e.y}function Up(n,e,t,i){let s=bc(kn(n,e,t)),r=bc(kn(n,e,i)),o=bc(kn(t,i,n)),a=bc(kn(t,i,e));return!!(s!==r&&o!==a||s===0&&Mc(n,t,e)||r===0&&Mc(n,i,e)||o===0&&Mc(t,n,i)||a===0&&Mc(t,e,i))}function Mc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function bc(n){return n>0?1:n<0?-1:0}function V1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Up(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function nl(n,e){return kn(n.prev,n,n.next)<0?kn(n,e,n.next)>=0&&kn(n,n.prev,e)>=0:kn(n,e,n.prev)<0||kn(n,n.next,e)<0}function W1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Fp(n,e){let t=x0(n.i,n.x,n.y),i=x0(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function zf(n,e,t,i){let s=x0(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function il(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function x0(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function q1(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var y0=class{static triangulate(e,t,i=2){return C1(e,t,i)}},ms=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];kf(e),Hf(i,e);let o=e.length;t.forEach(kf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Hf(i,t[c]);let a=y0.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function kf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Hf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ws=class n extends xn{constructor(e=new Di([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Pt(s,3)),this.setAttribute("uv",new Pt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,E=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:X1,T,M=!1,R,I,x,C;if(f){T=f.getSpacedPoints(u),M=!0,d=!1;let Ae=f.isCatmullRomCurve3?f.closed:!1;R=f.computeFrenetFrames(u,Ae),I=new D,x=new D,C=new D}d||(m=0,p=0,v=0,E=0);let F=a.extractPoints(l),B=F.shape,X=F.holes;if(!ms.isClockWise(B)){B=B.reverse();for(let Ae=0,Ze=X.length;Ae<Ze;Ae++){let He=X[Ae];ms.isClockWise(He)&&(X[Ae]=He.reverse())}}function he(Ae){let He=10000000000000001e-36,et=Ae[0];for(let ze=1;ze<=Ae.length;ze++){let St=ze%Ae.length,ct=Ae[St],Bt=ct.x-et.x,Vt=ct.y-et.y,$t=Bt*Bt+Vt*Vt,re=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(et.x),Math.abs(et.y)),En=He*re*re;if($t<=En){Ae.splice(St,1),ze--;continue}et=ct}}he(B),X.forEach(he);let N=X.length,q=B;for(let Ae=0;Ae<N;Ae++){let Ze=X[Ae];B=B.concat(Ze)}function Y(Ae,Ze,He){return Ze||Ut("ExtrudeGeometry: vec does not exist"),Ae.clone().addScaledVector(Ze,He)}let J=B.length;function oe(Ae,Ze,He){let et,ze,St,ct=Ae.x-Ze.x,Bt=Ae.y-Ze.y,Vt=He.x-Ae.x,$t=He.y-Ae.y,re=ct*ct+Bt*Bt,En=ct*$t-Bt*Vt;if(Math.abs(En)>Number.EPSILON){let Rt=Math.sqrt(re),un=Math.sqrt(Vt*Vt+$t*$t),Qe=Ze.x-Bt/Rt,hn=Ze.y+ct/Rt,vt=He.x-$t/un,Tt=He.y+Vt/un,G=((vt-Qe)*$t-(Tt-hn)*Vt)/(ct*$t-Bt*Vt);et=Qe+ct*G-Ae.x,ze=hn+Bt*G-Ae.y;let P=et*et+ze*ze;if(P<=2)return new Ie(et,ze);St=Math.sqrt(P/2)}else{let Rt=!1;ct>Number.EPSILON?Vt>Number.EPSILON&&(Rt=!0):ct<-Number.EPSILON?Vt<-Number.EPSILON&&(Rt=!0):Math.sign(Bt)===Math.sign($t)&&(Rt=!0),Rt?(et=-Bt,ze=ct,St=Math.sqrt(re)):(et=ct,ze=Bt,St=Math.sqrt(re/2))}return new Ie(et/St,ze/St)}let ae=[];for(let Ae=0,Ze=q.length,He=Ze-1,et=Ae+1;Ae<Ze;Ae++,He++,et++)He===Ze&&(He=0),et===Ze&&(et=0),ae[Ae]=oe(q[Ae],q[He],q[et]);let ne=[],Z,le=ae.concat();for(let Ae=0,Ze=N;Ae<Ze;Ae++){let He=X[Ae];Z=[];for(let et=0,ze=He.length,St=ze-1,ct=et+1;et<ze;et++,St++,ct++)St===ze&&(St=0),ct===ze&&(ct=0),Z[et]=oe(He[et],He[St],He[ct]);ne.push(Z),le=le.concat(Z)}let $;if(m===0)$=ms.triangulateShape(q,X);else{let Ae=[],Ze=[];for(let He=0;He<m;He++){let et=He/m,ze=p*Math.cos(et*Math.PI/2),St=v*Math.sin(et*Math.PI/2)+E;for(let ct=0,Bt=q.length;ct<Bt;ct++){let Vt=Y(q[ct],ae[ct],St);nt(Vt.x,Vt.y,-ze),et===0&&Ae.push(Vt)}for(let ct=0,Bt=N;ct<Bt;ct++){let Vt=X[ct];Z=ne[ct];let $t=[];for(let re=0,En=Vt.length;re<En;re++){let Rt=Y(Vt[re],Z[re],St);nt(Rt.x,Rt.y,-ze),et===0&&$t.push(Rt)}et===0&&Ze.push($t)}}$=ms.triangulateShape(Ae,Ze)}let W=$.length,pe=v+E;for(let Ae=0;Ae<J;Ae++){let Ze=d?Y(B[Ae],le[Ae],pe):B[Ae];M?(x.copy(R.normals[0]).multiplyScalar(Ze.x),I.copy(R.binormals[0]).multiplyScalar(Ze.y),C.copy(T[0]).add(x).add(I),nt(C.x,C.y,C.z)):nt(Ze.x,Ze.y,0)}for(let Ae=1;Ae<=u;Ae++)for(let Ze=0;Ze<J;Ze++){let He=d?Y(B[Ze],le[Ze],pe):B[Ze];M?(x.copy(R.normals[Ae]).multiplyScalar(He.x),I.copy(R.binormals[Ae]).multiplyScalar(He.y),C.copy(T[Ae]).add(x).add(I),nt(C.x,C.y,C.z)):nt(He.x,He.y,h/u*Ae)}for(let Ae=m-1;Ae>=0;Ae--){let Ze=Ae/m,He=p*Math.cos(Ze*Math.PI/2),et=v*Math.sin(Ze*Math.PI/2)+E;for(let ze=0,St=q.length;ze<St;ze++){let ct=Y(q[ze],ae[ze],et);nt(ct.x,ct.y,h+He)}for(let ze=0,St=X.length;ze<St;ze++){let ct=X[ze];Z=ne[ze];for(let Bt=0,Vt=ct.length;Bt<Vt;Bt++){let $t=Y(ct[Bt],Z[Bt],et);M?nt($t.x,$t.y+T[u-1].y,T[u-1].x+He):nt($t.x,$t.y,h+He)}}}te(),ye();function te(){let Ae=s.length/3;if(d){let Ze=0,He=J*Ze;for(let et=0;et<W;et++){let ze=$[et];Gt(ze[2]+He,ze[1]+He,ze[0]+He)}Ze=u+m*2,He=J*Ze;for(let et=0;et<W;et++){let ze=$[et];Gt(ze[0]+He,ze[1]+He,ze[2]+He)}}else{for(let Ze=0;Ze<W;Ze++){let He=$[Ze];Gt(He[2],He[1],He[0])}for(let Ze=0;Ze<W;Ze++){let He=$[Ze];Gt(He[0]+J*u,He[1]+J*u,He[2]+J*u)}}i.addGroup(Ae,s.length/3-Ae,0)}function ye(){let Ae=s.length/3,Ze=0;ke(q,Ze),Ze+=q.length;for(let He=0,et=X.length;He<et;He++){let ze=X[He];ke(ze,Ze),Ze+=ze.length}i.addGroup(Ae,s.length/3-Ae,1)}function ke(Ae,Ze){let He=Ae.length;for(;--He>=0;){let et=He,ze=He-1;ze<0&&(ze=Ae.length-1);for(let St=0,ct=u+m*2;St<ct;St++){let Bt=J*St,Vt=J*(St+1),$t=Ze+et+Bt,re=Ze+ze+Bt,En=Ze+ze+Vt,Rt=Ze+et+Vt;ot($t,re,En,Rt)}}}function nt(Ae,Ze,He){c.push(Ae),c.push(Ze),c.push(He)}function Gt(Ae,Ze,He){Mt(Ae),Mt(Ze),Mt(He);let et=s.length/3,ze=b.generateTopUV(i,s,et-3,et-2,et-1);Et(ze[0]),Et(ze[1]),Et(ze[2])}function ot(Ae,Ze,He,et){Mt(Ae),Mt(Ze),Mt(et),Mt(Ze),Mt(He),Mt(et);let ze=s.length/3,St=b.generateSideWallUV(i,s,ze-6,ze-3,ze-2,ze-1);Et(St[0]),Et(St[1]),Et(St[3]),Et(St[1]),Et(St[2]),Et(St[3])}function Mt(Ae){s.push(c[Ae*3+0]),s.push(c[Ae*3+1]),s.push(c[Ae*3+2])}function Et(Ae){r.push(Ae.x),r.push(Ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Y1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jc[s.type]().fromJSON(s)),new n(i,e.options)}},X1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new Ie(r,o),new Ie(a,c),new Ie(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],p=e[s*3+1],v=e[s*3+2],E=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ie(o,1-c),new Ie(l,1-h),new Ie(d,1-v),new Ie(E,1-f)]:[new Ie(a,1-c),new Ie(u,1-h),new Ie(p,1-v),new Ie(m,1-f)]}};function Y1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Yi=class n extends Gr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},sl=class n extends xn{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=jt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new D,d=new Ie,p=new D,v=new D,E=new D,m=0,f=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,p.x=f*1,p.y=-m,p.z=f*0,E.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:E.normalize(),c.push(E.x,E.y,E.z);break;default:m=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.x+=E.x,p.y+=E.y,p.z+=E.z,p.normalize(),c.push(p.x,p.y,p.z),E.copy(v)}for(let b=0;b<=t;b++){let T=i+b*u*s,M=Math.sin(T),R=Math.cos(T);for(let I=0;I<=e.length-1;I++){h.x=e[I].x*M,h.y=e[I].y,h.z=e[I].x*R,o.push(h.x,h.y,h.z),d.x=b/t,d.y=I/(e.length-1),a.push(d.x,d.y);let x=c[3*I+0]*M,C=c[3*I+1],F=c[3*I+0]*R;l.push(x,C,F)}}for(let b=0;b<t;b++)for(let T=0;T<e.length-1;T++){let M=T+b*e.length,R=M,I=M+e.length,x=M+e.length+1,C=M+1;r.push(R,I,C),r.push(x,C,I)}this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("uv",new Pt(a,2)),this.setAttribute("normal",new Pt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ls=class n extends Gr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},qr=class n extends xn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,p=[],v=[],E=[],m=[];for(let f=0;f<u;f++){let b=f*d-o;for(let T=0;T<l;T++){let M=T*h-r;v.push(M,-b,0),E.push(0,0,1),m.push(T/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let b=0;b<a;b++){let T=b+l*f,M=b+l*(f+1),R=b+1+l*(f+1),I=b+1+l*f;p.push(T,M,I),p.push(M,R,I)}this.setIndex(p),this.setAttribute("position",new Pt(v,3)),this.setAttribute("normal",new Pt(E,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},qs=class n extends xn{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,d=(t-e)/s,p=new D,v=new Ie;for(let E=0;E<=s;E++){for(let m=0;m<=i;m++){let f=r+m/i*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,u.push(v.x,v.y)}h+=d}for(let E=0;E<s;E++){let m=E*(i+1);for(let f=0;f<i;f++){let b=f+m,T=b,M=b+i+1,R=b+i+2,I=b+1;a.push(T,M,I),a.push(M,R,I)}}this.setIndex(a),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},rl=class n extends xn{constructor(e=new Di([new Ie(0,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Pt(s,3)),this.setAttribute("normal",new Pt(r,3)),this.setAttribute("uv",new Pt(o,2));function l(u){let h=s.length/3,d=u.extractPoints(t),p=d.shape,v=d.holes;ms.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=v.length;m<f;m++){let b=v[m];ms.isClockWise(b)===!0&&(v[m]=b.reverse())}let E=ms.triangulateShape(p,v);for(let m=0,f=v.length;m<f;m++){let b=v[m];p=p.concat(b)}for(let m=0,f=p.length;m<f;m++){let b=p[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,f=E.length;m<f;m++){let b=E[m],T=b[0]+h,M=b[1]+h,R=b[2]+h;i.push(T,M,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return K1(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function K1(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var _i=class n extends xn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new D,d=new D,p=[],v=[],E=[],m=[];for(let f=0;f<=i;f++){let b=[],T=f/i,M=o+T*a,R=e*Math.cos(M),I=Math.sqrt(e*e-R*R),x=0;f===0&&o===0?x=.5/t:f===i&&c===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){let F=C/t,B=s+F*r;h.x=-I*Math.cos(B),h.y=R,h.z=I*Math.sin(B),v.push(h.x,h.y,h.z),d.copy(h).normalize(),E.push(d.x,d.y,d.z),m.push(F+x,1-T),b.push(l++)}u.push(b)}for(let f=0;f<i;f++)for(let b=0;b<t;b++){let T=u[f][b+1],M=u[f][b],R=u[f+1][b],I=u[f+1][b+1];(f!==0||o>0)&&p.push(T,M,I),(f!==i-1||c<Math.PI)&&p.push(M,R,I)}this.setIndex(p),this.setAttribute("position",new Pt(v,3)),this.setAttribute("normal",new Pt(E,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ol=class n extends Gr{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},An=class n extends xn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new D,p=new D,v=new D;for(let E=0;E<=i;E++){let m=o+E/i*a;for(let f=0;f<=s;f++){let b=f/s*r;p.x=(e+t*Math.cos(m))*Math.cos(b),p.y=(e+t*Math.cos(m))*Math.sin(b),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),v.subVectors(p,d).normalize(),u.push(v.x,v.y,v.z),h.push(f/s),h.push(E/i)}}for(let E=1;E<=i;E++)for(let m=1;m<=s;m++){let f=(s+1)*E+m-1,b=(s+1)*(E-1)+m-1,T=(s+1)*(E-1)+m,M=(s+1)*E+m;c.push(f,b,M),c.push(b,T,M)}this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var pr=class n extends xn{constructor(e=new ja(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new Ie,u=new D,h=[],d=[],p=[],v=[];E(),this.setIndex(v),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(p,2));function E(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),b(),f()}function m(T){u=e.getPointAt(T/t,u);let M=o.normals[T],R=o.binormals[T];for(let I=0;I<=s;I++){let x=I/s*Math.PI*2,C=Math.sin(x),F=-Math.cos(x);c.x=F*M.x+C*R.x,c.y=F*M.y+C*R.y,c.z=F*M.z+C*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,h.push(a.x,a.y,a.z)}}function f(){for(let T=1;T<=t;T++)for(let M=1;M<=s;M++){let R=(s+1)*(T-1)+(M-1),I=(s+1)*T+(M-1),x=(s+1)*T+M,C=(s+1)*(T-1)+M;v.push(R,I,C),v.push(I,x,C)}}function b(){for(let T=0;T<=t;T++)for(let M=0;M<=s;M++)l.x=T/t,l.y=M/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Jc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function jr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Gf(s))s.isRenderTargetTexture?(Ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Gf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function pi(n){let e={};for(let t=0;t<n.length;t++){let i=jr(n[t]);for(let s in i)e[s]=i[s]}return e}function Gf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Z1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function X0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nn.workingColorSpace}var $s={clone:jr,merge:pi},J1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J1,this.fragmentShader=$1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=Z1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Bn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _n().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oo=class extends Sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rn=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$u,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Qc=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jc=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Sc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var mr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eu=class extends mr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:d0,endingEnd:d0}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case f0:r=e,a=2*t-i;break;case p0:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case f0:o=e,c=2*i-t;break;case p0:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(i-t)/(s-t),E=v*v,m=E*v,f=-d*m+2*d*E-d*v,b=(1+d)*m+(-1.5-2*d)*E+(-.5+d)*v+1,T=(-1-p)*m+(1.5+p)*E+.5*v,M=p*m-p*E;for(let R=0;R!==a;++R)r[R]=f*o[u+R]+b*o[l+R]+T*o[c+R]+M*o[h+R];return r}},tu=class extends mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},nu=class extends mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},iu=class extends mr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let v=(i-t)/(s-t),E=1-v;for(let m=0;m!==a;++m)r[m]=o[l+m]*E+o[c+m]*v;return r}let d=a*2,p=e-1;for(let v=0;v!==a;++v){let E=o[l+v],m=o[c+v],f=p*d+v*2,b=h[f],T=h[f+1],M=e*d+v*2,R=u[M],I=u[M+1],x=j1(i,t,b,R,s);r[v]=Bp(x,E,T,I,m)}return r}};function Bp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Q1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function j1(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Bp(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=Q1(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ni=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wo(t,this.TimeBufferType),this.values=wo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wo(e.times,Array),values:wo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Sc(e.settings)&&(i.settings={inTangents:wo(e.settings.inTangents,Array),outTangents:wo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new iu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case Bc:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break;case h0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ct("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Bc;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return h0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Sc(this.settings)&&(Vf(this.settings.inTangents,e),Vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Sc(this.settings)&&(Wf(this.settings.inTangents,e),Wf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Ut("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ut("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Hg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ut("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Tc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,d=h-i,p=h+i;for(let v=0;v!==i;++v){let E=t[h+v];if(E!==t[d+v]||E!==t[p+v]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Wf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Bc;var gr=class extends Ni{constructor(e,t,i){super(e,t,i)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Pa;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var su=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}};su.prototype.ValueTypeName="color";var ru=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}};ru.prototype.ValueTypeName="number";var ou=class extends mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)xs.slerpFlat(r,0,o,l-a,o,l,c);return r}},al=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}};al.prototype.ValueTypeName="quaternion";al.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends Ni{constructor(e,t,i){super(e,t,i)}};xr.prototype.ValueTypeName="string";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=Pa;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends Ni{constructor(e,t,i,s){super(e,t,i,s)}};au.prototype.ValueTypeName="vector";var lu=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],v=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Op=new lu,cu=class{constructor(e){this.manager=e!==void 0?e:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=class extends qn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ll=class extends Xr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},u0=new _n,qf=new D,Xf=new D,cl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new _n,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new Bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qf.setFromMatrixPosition(e.matrixWorld),t.position.copy(qf),Xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){u0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(u0,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Co||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(u0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wc=new D,Ec=new xs,fs=new D,ul=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _n,this.projectionMatrix=new _n,this.projectionMatrixInverse=new _n,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wc,Ec,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Ec,fs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(wc,Ec,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Ec,fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hr=new D,Yf=new Ie,Kf=new Ie,ri=class extends ul{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,t){return this.getViewBounds(e,Yf,Kf),t.subVectors(Kf,Yf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Aa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var v0=class extends cl{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0}},Ki=class extends Xr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new v0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yr=class extends ul{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_0=class extends cl{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends Xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.target=new qn,this.shadow=new _0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Kr=class extends Xr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Eo=-90,To=1,zo=class extends qn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ri(Eo,To,e,t);s.layers=this.layers,this.add(s);let r=new ri(Eo,To,e,t);r.layers=this.layers,this.add(r);let o=new ri(Eo,To,e,t);o.layers=this.layers,this.add(o);let a=new ri(Eo,To,e,t);a.layers=this.layers,this.add(a);let c=new ri(Eo,To,e,t);c.layers=this.layers,this.add(c);let l=new ri(Eo,To,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let E=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=E,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},uu=class extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ex.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ex(){this._document.hidden===!1&&this.reset()}var Y0="\\[\\]\\.:\\/",tx=new RegExp("["+Y0+"]","g"),K0="[^"+Y0+"]",nx="[^"+Y0.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",K0),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",K0),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",K0),ax=new RegExp("^"+ix+sx+rx+ox+"$"),lx=["material","materials","bones","map"],M0=class{constructor(e,t,i){let s=i||Un.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Un=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ut("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Un.Composite=M0;Un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Un.prototype.GetterByBindingType=[Un.prototype._getValue_direct,Un.prototype._getValue_array,Un.prototype._getValue_arrayElement,Un.prototype._getValue_toArray];Un.prototype.SetterByBindingTypeAndVersioning=[[Un.prototype._setValue_direct,Un.prototype._setValue_direct_setNeedsUpdate,Un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Un.prototype._setValue_array,Un.prototype._setValue_array_setNeedsUpdate,Un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Un.prototype._setValue_arrayElement,Un.prototype._setValue_arrayElement_setNeedsUpdate,Un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Un.prototype._setValue_fromArray,Un.prototype._setValue_fromArray_setNeedsUpdate,Un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vw=new Float32Array(1);var ed=class ed{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};ed.prototype.isMatrix2=!0;var b0=ed;function Z0(n,e,t,i){let s=cx(i);switch(t){case N0:return n*e;case xu:return n*e/s.components*s.byteLength;case yu:return n*e/s.components*s.byteLength;case _r:return n*e*2/s.components*s.byteLength;case vu:return n*e*2/s.components*s.byteLength;case U0:return n*e*3/s.components*s.byteLength;case us:return n*e*4/s.components*s.byteLength;case _u:return n*e*4/s.components*s.byteLength;case _l:case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bl:case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bu:case wu:return Math.max(n,16)*Math.max(e,8)/4;case Mu:case Su:return Math.max(n,8)*Math.max(e,8)/2;case Eu:case Tu:case Ru:case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Au:case wl:case Iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Du:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case zu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ku:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qu:case Xu:case Yu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ku:case Zu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case El:case Ju:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cx(n){switch(n){case Ai:case I0:return{byteLength:1,components:1};case Vo:case P0:case jn:return{byteLength:2,components:1};case mu:case gu:return{byteLength:2,components:4};case cs:case pu:case Zi:return{byteLength:4,components:1};case L0:case D0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function om(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function hx(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<h.length;p++){let v=h[d],E=h[p];E.start<=v.start+v.count+1?v.count=Math.max(v.count,E.start+E.count-v.start):(++d,h[d]=E)}h.length=d+1;for(let p=0,v=h.length;p<v;p++){let E=h[p];n.bufferSubData(l,E.start*u.BYTES_PER_ELEMENT,u,E.start,E.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fx=`#ifdef USE_ALPHAHASH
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
#endif`,px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_x=`#ifdef USE_BATCHING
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
#endif`,Mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ex=`#ifdef USE_IRIDESCENCE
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
#endif`,Tx=`#ifdef USE_BUMPMAP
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ux=`#define PI 3.141592653589793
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
} // validated`,Fx=`vec3 transformedNormal = objectNormal;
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
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qx=`#ifdef USE_GRADIENTMAP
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
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ey=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ny=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,iy=`#ifdef USE_ENVMAP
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
#endif`,sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ly=`PhysicalMaterial material;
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
#endif`,cy=`uniform sampler2D dfgLUT;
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
}`,uy=`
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
#endif`,hy=`#if defined( RE_IndirectDiffuse )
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
#endif`,dy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,my=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,My=`#if defined( USE_POINTS_UV )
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
#endif`,by=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ey=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ty=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`#ifdef USE_MORPHTARGETS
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
#endif`,Ry=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ny=`#ifdef USE_NORMALMAP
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
#endif`,Uy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,By=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ky=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jy=`float getShadowMask() {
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
}`,$y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,tv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rv=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dv=`uniform sampler2D t2D;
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`uniform float backgroundBlurriness;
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`#include <common>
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
}`,yv=`#if DEPTH_PACKING == 3200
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
}`,vv=`#define DISTANCE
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
}`,_v=`#define DISTANCE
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`uniform float scale;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#define LAMBERT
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define MATCAP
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
}`,Iv=`#define MATCAP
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
}`,Pv=`#define NORMAL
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
}`,Lv=`#define NORMAL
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
}`,Dv=`#define PHONG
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
}`,Nv=`#define PHONG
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
}`,Uv=`#define STANDARD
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
}`,Fv=`#define STANDARD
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
}`,Bv=`#define TOON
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
}`,Ov=`#define TOON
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
}`,zv=`uniform float size;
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
}`,kv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Gv=`uniform vec3 color;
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
}`,Vv=`uniform float rotation;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:dx,alphahash_pars_fragment:fx,alphamap_fragment:px,alphamap_pars_fragment:mx,alphatest_fragment:gx,alphatest_pars_fragment:xx,aomap_fragment:yx,aomap_pars_fragment:vx,batching_pars_vertex:_x,batching_vertex:Mx,begin_vertex:bx,beginnormal_vertex:Sx,bsdfs:wx,iridescence_fragment:Ex,bumpmap_pars_fragment:Tx,clipping_planes_fragment:Ax,clipping_planes_pars_fragment:Rx,clipping_planes_pars_vertex:Cx,clipping_planes_vertex:Ix,color_fragment:Px,color_pars_fragment:Lx,color_pars_vertex:Dx,color_vertex:Nx,common:Ux,defaultnormal_vertex:Fx,displacementmap_pars_vertex:Bx,displacementmap_vertex:Ox,emissivemap_fragment:zx,emissivemap_pars_fragment:kx,colorspace_fragment:Hx,colorspace_pars_fragment:Gx,envmap_fragment:Vx,envmap_common_pars_fragment:Wx,envmap_pars_fragment:qx,envmap_pars_vertex:Xx,envmap_physical_pars_fragment:iy,envmap_vertex:Yx,fog_vertex:Kx,fog_pars_vertex:Zx,fog_fragment:Jx,fog_pars_fragment:$x,gradientmap_pars_fragment:Qx,lightmap_pars_fragment:jx,lights_lambert_fragment:ey,lights_lambert_pars_fragment:ty,lights_pars_begin:ny,lights_toon_fragment:sy,lights_toon_pars_fragment:ry,lights_phong_fragment:oy,lights_phong_pars_fragment:ay,lights_physical_fragment:ly,lights_physical_pars_fragment:cy,lights_fragment_begin:uy,lights_fragment_maps:hy,lights_fragment_end:dy,lightprobes_pars_fragment:fy,logdepthbuf_fragment:py,logdepthbuf_pars_fragment:my,logdepthbuf_pars_vertex:gy,logdepthbuf_vertex:xy,map_fragment:yy,map_pars_fragment:vy,map_particle_fragment:_y,map_particle_pars_fragment:My,metalnessmap_fragment:by,metalnessmap_pars_fragment:Sy,morphinstance_vertex:wy,morphcolor_vertex:Ey,morphnormal_vertex:Ty,morphtarget_pars_vertex:Ay,morphtarget_vertex:Ry,normal_fragment_begin:Cy,normal_fragment_maps:Iy,normal_pars_fragment:Py,normal_pars_vertex:Ly,normal_vertex:Dy,normalmap_pars_fragment:Ny,clearcoat_normal_fragment_begin:Uy,clearcoat_normal_fragment_maps:Fy,clearcoat_pars_fragment:By,iridescence_pars_fragment:Oy,opaque_fragment:zy,packing:ky,premultiplied_alpha_fragment:Hy,project_vertex:Gy,dithering_fragment:Vy,dithering_pars_fragment:Wy,roughnessmap_fragment:qy,roughnessmap_pars_fragment:Xy,shadowmap_pars_fragment:Yy,shadowmap_pars_vertex:Ky,shadowmap_vertex:Zy,shadowmask_pars_fragment:Jy,skinbase_vertex:$y,skinning_pars_vertex:Qy,skinning_vertex:jy,skinnormal_vertex:ev,specularmap_fragment:tv,specularmap_pars_fragment:nv,tonemapping_fragment:iv,tonemapping_pars_fragment:sv,transmission_fragment:rv,transmission_pars_fragment:ov,uv_pars_fragment:av,uv_pars_vertex:lv,uv_vertex:cv,worldpos_vertex:uv,background_vert:hv,background_frag:dv,backgroundCube_vert:fv,backgroundCube_frag:pv,cube_vert:mv,cube_frag:gv,depth_vert:xv,depth_frag:yv,distance_vert:vv,distance_frag:_v,equirect_vert:Mv,equirect_frag:bv,linedashed_vert:Sv,linedashed_frag:wv,meshbasic_vert:Ev,meshbasic_frag:Tv,meshlambert_vert:Av,meshlambert_frag:Rv,meshmatcap_vert:Cv,meshmatcap_frag:Iv,meshnormal_vert:Pv,meshnormal_frag:Lv,meshphong_vert:Dv,meshphong_frag:Nv,meshphysical_vert:Uv,meshphysical_frag:Fv,meshtoon_vert:Bv,meshtoon_frag:Ov,points_vert:zv,points_frag:kv,shadow_vert:Hv,shadow_frag:Gv,sprite_vert:Vv,sprite_frag:Wv},at={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},ws={basic:{uniforms:pi([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:pi([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:pi([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:pi([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:pi([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:pi([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:pi([at.points,at.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:pi([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:pi([at.common,at.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:pi([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:pi([at.sprite,at.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:pi([at.common,at.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:pi([at.lights,at.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};ws.physical={uniforms:pi([ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var ju={r:0,b:0,g:0},qv=new _n,am=new Ht;am.set(-1,0,0,0,1,0,0,0,1);function Xv(n,e,t,i,s,r){let o=new Ue(0),a=s===!0?0:1,c,l,u=null,h=0,d=null;function p(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let M=b.backgroundBlurriness>0;T=e.get(T,M)}return T}function v(b){let T=!1,M=p(b);M===null?m(o,a):M&&M.isColor&&(m(M,1),T=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(b,T){let M=p(T);M&&M.isCubeTexture?(l===void 0&&(l=new je(new Tn(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:jr(ws.backgroundCube.uniforms),vertexShader:ws.backgroundCube.vertexShader,fragmentShader:ws.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,I,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qv.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(am),l.material.toneMapped=nn.getTransfer(M.colorSpace)!==gn,(u!==M||h!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new je(new qr(2,2),new Sn({name:"BackgroundMaterial",uniforms:jr(ws.background.uniforms),vertexShader:ws.background.vertexShader,fragmentShader:ws.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=nn.getTransfer(M.colorSpace)!==gn,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,T){b.getRGB(ju,X0(n)),t.buffers.color.setClear(ju.r,ju.g,ju.b,T,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,T=1){o.set(b),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:v,addToRenderList:E,dispose:f}}function Yv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(X,ie,he,N,q){let Y=!1,J=h(X,N,he,ie);r!==J&&(r=J,l(r.object)),Y=p(X,N,he,q),Y&&v(X,N,he,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(X,ie,he,N),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(X){return n.bindVertexArray(X)}function u(X){return n.deleteVertexArray(X)}function h(X,ie,he,N){let q=N.wireframe===!0,Y=i[ie.id];Y===void 0&&(Y={},i[ie.id]=Y);let J=X.isInstancedMesh===!0?X.id:0,oe=Y[J];oe===void 0&&(oe={},Y[J]=oe);let ae=oe[he.id];ae===void 0&&(ae={},oe[he.id]=ae);let ne=ae[q];return ne===void 0&&(ne=d(c()),ae[q]=ne),ne}function d(X){let ie=[],he=[],N=[];for(let q=0;q<t;q++)ie[q]=0,he[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ie,enabledAttributes:he,attributeDivisors:N,object:X,attributes:{},index:null}}function p(X,ie,he,N){let q=r.attributes,Y=ie.attributes,J=0,oe=he.getAttributes();for(let ae in oe)if(oe[ae].location>=0){let Z=q[ae],le=Y[ae];if(le===void 0&&(ae==="instanceMatrix"&&X.instanceMatrix&&(le=X.instanceMatrix),ae==="instanceColor"&&X.instanceColor&&(le=X.instanceColor)),Z===void 0||Z.attribute!==le||le&&Z.data!==le.data)return!0;J++}return r.attributesNum!==J||r.index!==N}function v(X,ie,he,N){let q={},Y=ie.attributes,J=0,oe=he.getAttributes();for(let ae in oe)if(oe[ae].location>=0){let Z=Y[ae];Z===void 0&&(ae==="instanceMatrix"&&X.instanceMatrix&&(Z=X.instanceMatrix),ae==="instanceColor"&&X.instanceColor&&(Z=X.instanceColor));let le={};le.attribute=Z,Z&&Z.data&&(le.data=Z.data),q[ae]=le,J++}r.attributes=q,r.attributesNum=J,r.index=N}function E(){let X=r.newAttributes;for(let ie=0,he=X.length;ie<he;ie++)X[ie]=0}function m(X){f(X,0)}function f(X,ie){let he=r.newAttributes,N=r.enabledAttributes,q=r.attributeDivisors;he[X]=1,N[X]===0&&(n.enableVertexAttribArray(X),N[X]=1),q[X]!==ie&&(n.vertexAttribDivisor(X,ie),q[X]=ie)}function b(){let X=r.newAttributes,ie=r.enabledAttributes;for(let he=0,N=ie.length;he<N;he++)ie[he]!==X[he]&&(n.disableVertexAttribArray(he),ie[he]=0)}function T(X,ie,he,N,q,Y,J){J===!0?n.vertexAttribIPointer(X,ie,he,q,Y):n.vertexAttribPointer(X,ie,he,N,q,Y)}function M(X,ie,he,N){E();let q=N.attributes,Y=he.getAttributes(),J=ie.defaultAttributeValues;for(let oe in Y){let ae=Y[oe];if(ae.location>=0){let ne=q[oe];if(ne===void 0&&(oe==="instanceMatrix"&&X.instanceMatrix&&(ne=X.instanceMatrix),oe==="instanceColor"&&X.instanceColor&&(ne=X.instanceColor)),ne!==void 0){let Z=ne.normalized,le=ne.itemSize,$=e.get(ne);if($===void 0)continue;let W=$.buffer,pe=$.type,te=$.bytesPerElement,ye=pe===n.INT||pe===n.UNSIGNED_INT||ne.gpuType===pu;if(ne.isInterleavedBufferAttribute){let ke=ne.data,nt=ke.isInterleavedBuffer===!0?ke.stride:ke.itemSize,Gt=ne.offset;if(ke.isInstancedInterleavedBuffer||ke.isInstancedBufferAttribute){for(let ot=0;ot<ae.locationSize;ot++)f(ae.location+ot,ke.meshPerAttribute);X.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ke.meshPerAttribute*ke.count)}else for(let ot=0;ot<ae.locationSize;ot++)m(ae.location+ot);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ot=0;ot<ae.locationSize;ot++)T(ae.location+ot,le/ae.locationSize,pe,Z,nt*te,(Gt+le/ae.locationSize*ot)*te,ye)}else{if(ne.isInstancedBufferAttribute){for(let ke=0;ke<ae.locationSize;ke++)f(ae.location+ke,ne.meshPerAttribute);X.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ke=0;ke<ae.locationSize;ke++)m(ae.location+ke);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ke=0;ke<ae.locationSize;ke++)T(ae.location+ke,le/ae.locationSize,pe,Z,le*te,le/ae.locationSize*ke*te,ye)}}else if(J!==void 0){let Z=J[oe];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(ae.location,Z);break;case 3:n.vertexAttrib3fv(ae.location,Z);break;case 4:n.vertexAttrib4fv(ae.location,Z);break;default:n.vertexAttrib1fv(ae.location,Z)}}}}b()}function R(){F();for(let X in i){let ie=i[X];for(let he in ie){let N=ie[he];for(let q in N){let Y=N[q];for(let J in Y)u(Y[J].object),delete Y[J];delete N[q]}}delete i[X]}}function I(X){if(i[X.id]===void 0)return;let ie=i[X.id];for(let he in ie){let N=ie[he];for(let q in N){let Y=N[q];for(let J in Y)u(Y[J].object),delete Y[J];delete N[q]}}delete i[X.id]}function x(X){for(let ie in i){let he=i[ie];for(let N in he){let q=he[N];if(q[X.id]===void 0)continue;let Y=q[X.id];for(let J in Y)u(Y[J].object),delete Y[J];delete q[X.id]}}}function C(X){for(let ie in i){let he=i[ie],N=X.isInstancedMesh===!0?X.id:0,q=he[N];if(q!==void 0){for(let Y in q){let J=q[Y];for(let oe in J)u(J[oe].object),delete J[oe];delete q[Y]}delete he[N],Object.keys(he).length===0&&delete i[ie]}}}function F(){B(),o=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:B,dispose:R,releaseStatesOfGeometry:I,releaseStatesOfObject:C,releaseStatesOfProgram:x,initAttributes:E,enableAttribute:m,disableUnusedAttributes:b}}function Kv(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Zv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==us&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let C=x===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ai&&x!==Zi&&!C&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ct("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),I=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:E,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:M,maxSamples:R,samples:I}}function Jv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new os,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let v=h.clippingPlanes,E=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||v===null||v.length===0||r&&!m)r?u(null):l();else{let b=r?0:i,T=b*4,M=f.clippingState||null;c.value=M,M=u(v,d,T,p);for(let R=0;R!==T;++R)M[R]=t[R];f.clippingState=M,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,v){let E=h!==null?h.length:0,m=null;if(E!==0){if(m=c.value,v!==!0||m===null){let f=p+E*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,M=p;T!==E;++T,M+=4)o.copy(h[T]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,m}}var Rl=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ci,blending:Xs});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===Ys&&(t.minFilter=yi),new zo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},zp=256,$v=3,Qv=20,lm=256,cm=16,jv=3,e_=new D,t_=new Ue,Mr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zo(1,10,null),this._boxMesh=new je(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=e_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,v=c.autoClearStencil,E=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,E===null&&(e.background=c.getClearColor(t_));let m=new zo(i,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=v,e.background=E,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zp,G0(e))}_fromTexture(e,t){e.mapping===$r||e.mapping===Go?this._setSize(e.image.length===0?zp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=kp(e,!1,!1),i=Math.log2(e)-$v;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$r||e.mapping===Go?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=n_(),this._integrationMaterial=i_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-jv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(lm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=s_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function kp(n,e,t){return new Rl(n,{minFilter:Ys,generateMipmaps:e,type:jn,colorSpace:La,depthBuffer:t})}function Cl(n,e,t){return new Sn({name:n,uniforms:e,vertexShader:Zt.cube_vert,fragmentShader:t,side:ci,blending:Xs,depthTest:!1,depthWrite:!1})}function n_(){return Cl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lm}u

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
	`)}function i_(){return Cl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cm}},`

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
	`)}function s_(){return Cl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qv}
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
	`)}function Hp(){return Cl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gp(){return Cl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function r_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===vr||p===du)if(e.has(d)){let v=e.get(d).texture;return a(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let E=new Rl(v.height);return E.fromEquirectangularTexture(n,d),e.set(d,E),d.addEventListener("dispose",l),a(E.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,v=p===vr||p===du,E=p===$r||p===Go;if(v||E){let m=t.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Mr(n)),m=v?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return v&&b&&b.height>0||E&&b&&c(b)?(i===null&&(i=new Mr(n)),m=v?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,p){return p===vr?d.mapping=$r:p===du&&(d.mapping=Go),d}function c(d){let p=0,v=6;for(let E=0;E<v;E++)d[E]!==void 0&&p++;return p===v}function l(d){let p=d.target;p.removeEventListener("dispose",l);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function o_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ta("WebGLRenderer: "+i+" extension not supported."),s}}}function a_(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function a(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",a),delete s[v.id],o.unregister(v);let E=r.get(v);E&&(e.remove(E),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,E){return s[E.id]!==void 0||(E.addEventListener("dispose",a),s[E.id]=new WeakRef(E),o.register(E,E.id,E),t.memory.geometries++),E}function u(v){let E=v.attributes;for(let m in E)e.update(E[m],n.ARRAY_BUFFER)}function h(v){let E=v.index,m=v.attributes.position,f=0;if(m===void 0)return;let b=E!==null?E.array.length:m.array.length/3-1,T=m.count>=65535?ka:za,M=new T(Math.ceil(b/3)*6,1),R=M.array;if(E!==null){let x=E.array;f=E.version;for(let C=0,F=0;C<b;C+=3){let B=x[C+0],X=x[C+1],ie=x[C+2];R[F++]=B,R[F++]=X,R[F++]=X,R[F++]=ie,R[F++]=ie,R[F++]=B}}else{f=m.version;for(let x=0,C=0;x<b;x+=3){let F=x+0,B=x+1,X=x+2;R[C++]=F,R[C++]=B,R[C++]=B,R[C++]=X,R[C++]=X,R[C++]=F}}M.version=f;let I=r.get(v);I&&e.remove(I),r.set(v,M)}function d(v){let E=r.get(v);if(E){let m=v.index;m!==null&&E.version<m.version&&h(v)}else h(v);return r.get(v)}function p(){for(let v in s){let E=s[v].deref();E!==void 0&&c(E)}}return{get:l,update:u,getWireframeAttribute:d,dispose:p}}function l_(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function l(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*o,p),t.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let E=0;for(let m=0;m<p;m++)E+=d[m];t.update(E,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function c_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function u_(n,e,t){let i=new WeakMap,s=new Bn;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let F=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;p===!0&&(T=1),v===!0&&(T=2),E===!0&&(T=3);let M=a.attributes.position.count*T,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let I=new Float32Array(M*R*4*h),x=new Fa(I,M,R,h);x.type=Zi,x.needsUpdate=!0;let C=T*4;for(let B=0;B<h;B++){let X=m[B],ie=f[B],he=b[B],N=M*R*4*B;for(let q=0;q<X.count;q++){let Y=q*C;p===!0&&(s.fromBufferAttribute(X,q),I[N+Y+0]=s.x,I[N+Y+1]=s.y,I[N+Y+2]=s.z,I[N+Y+3]=0),v===!0&&(s.fromBufferAttribute(ie,q),I[N+Y+4]=s.x,I[N+Y+5]=s.y,I[N+Y+6]=s.z,I[N+Y+7]=0),E===!0&&(s.fromBufferAttribute(he,q),I[N+Y+8]=s.x,I[N+Y+9]=s.y,I[N+Y+10]=s.z,I[N+Y+11]=he.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new Ie(M,R)},i.set(a,d),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let E=0;E<l.length;E++)p+=l[E];let v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function h_(n,e,t,i,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var d_={[fl]:"LINEAR_TONE_MAPPING",[pl]:"REINHARD_TONE_MAPPING",[ml]:"CINEON_TONE_MAPPING",[Jr]:"ACES_FILMIC_TONE_MAPPING",[xl]:"AGX_TONE_MAPPING",[yl]:"NEUTRAL_TONE_MAPPING",[gl]:"CUSTOM_TONE_MAPPING"};function f_(n,e,t,i,s,r){let o=new Wn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new xn;u.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let h=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(u,h),p=new Yr(-1,1,1,-1,0,1),v=null,E=null,m=!1,f,b=null,T=[],M=!1;this.setSize=function(R,I){o.setSize(R,I),a!==null&&a.setSize(R,I),c!==null&&c.setSize(R,I);for(let x=0;x<T.length;x++){let C=T[x];C.setSize&&C.setSize(R,I)}},this.setEffects=function(R){T=R,M=T.length>0&&T[0].isRenderPass===!0;let I=o.width,x=o.height;T.length>0&&a===null&&(a=new Wn(I,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}),c=new Wn(I,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(F=>F.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&l===null&&(l=new Gs(I,x),r===!0&&(l.format=Ks,l.type=Qr)),o.dispose(),o.depthTexture=C?l:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let F=0;F<T.length;F++){let B=T[F];B.setSize&&B.setSize(I,x),C&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(R,I){if(m||R.toneMapping===Ms&&T.length===0)return!1;if(b=I,I!==null){let x=I.width,C=I.height;(o.width!==x||o.height!==C)&&this.setSize(x,C)}return M===!1&&R.setRenderTarget(o),f=R.toneMapping,R.toneMapping=Ms,!0},this.hasRenderPass=function(){return M},this.end=function(R,I){R.toneMapping=f,m=!0;let x=o,C=a;for(let F=0;F<T.length;F++){let B=T[F];B.enabled!==!1&&(B.render(R,C,x,I),B.needsSwap!==!1&&(x=C,C=C===a?c:a))}if(v!==R.outputColorSpace||E!==R.toneMapping){v=R.outputColorSpace,E=R.toneMapping,h.defines={},nn.getTransfer(v)===gn&&(h.defines.SRGB_TRANSFER="");let F=d_[E];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(b),R.render(d,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var um=new vi,hm=new Gs(1,1),dm=new Xa(1),fm=new Fa,pm=new kc,mm=new qa,Vp=[],Wp=[],qp=new Float32Array(16),Xp=new Float32Array(9),Yp=new Float32Array(4);function qo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function ei(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ti(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nh(n,e){let t=Wp[e];t===void 0&&(t=new Int32Array(e),Wp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function p_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;n.uniform2fv(this.addr,e),ti(t,e)}}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ei(t,e))return;n.uniform3fv(this.addr,e),ti(t,e)}}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;n.uniform4fv(this.addr,e),ti(t,e)}}function y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ei(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,i))return;Yp.set(i),n.uniformMatrix2fv(this.addr,!1,Yp),ti(t,i)}}function v_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ei(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,i))return;Xp.set(i),n.uniformMatrix3fv(this.addr,!1,Xp),ti(t,i)}}function __(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ei(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ti(t,e)}else{if(ei(t,i))return;qp.set(i),n.uniformMatrix4fv(this.addr,!1,qp),ti(t,i)}}function M_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;n.uniform2iv(this.addr,e),ti(t,e)}}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ei(t,e))return;n.uniform3iv(this.addr,e),ti(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;n.uniform4iv(this.addr,e),ti(t,e)}}function E_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ei(t,e))return;n.uniform2uiv(this.addr,e),ti(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ei(t,e))return;n.uniform3uiv(this.addr,e),ti(t,e)}}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ei(t,e))return;n.uniform4uiv(this.addr,e),ti(t,e)}}function ih(n){return n.version===0&&(n.compareFunction=O0,n.needsUpdate=!0),n}function C_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ih(hm):r=um,t.setTexture2D(e||r,s)}function I_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||pm,s)}function P_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ih(dm):r=mm,t.setTextureCube(e||r,s)}function L_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||fm,s)}function D_(n){switch(n){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return x_;case 35674:return y_;case 35675:return v_;case 35676:return __;case 5124:case 35670:return M_;case 35667:case 35671:return b_;case 35668:case 35672:return S_;case 35669:case 35673:return w_;case 5125:return E_;case 36294:return T_;case 36295:return A_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return L_}}function N_(n,e){n.uniform1fv(this.addr,e)}function U_(n,e){let t=qo(e,this.size,2);n.uniform2fv(this.addr,t)}function F_(n,e){let t=qo(e,this.size,3);n.uniform3fv(this.addr,t)}function B_(n,e){let t=qo(e,this.size,4);n.uniform4fv(this.addr,t)}function O_(n,e){let t=qo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function z_(n,e){let t=qo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function k_(n,e){let t=qo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function H_(n,e){n.uniform1iv(this.addr,e)}function G_(n,e){n.uniform2iv(this.addr,e)}function V_(n,e){n.uniform3iv(this.addr,e)}function W_(n,e){n.uniform4iv(this.addr,e)}function q_(n,e){n.uniform1uiv(this.addr,e)}function X_(n,e){n.uniform2uiv(this.addr,e)}function Y_(n,e){n.uniform3uiv(this.addr,e)}function K_(n,e){n.uniform4uiv(this.addr,e)}function Z_(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);ei(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ih(hm):o=um;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function J_(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);ei(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pm,r[o])}function $_(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);ei(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ih(dm):o=mm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Q_(n,e,t){let i=this.cache,s=e.length,r=nh(t,s);ei(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fm,r[o])}function j_(n){switch(n){case 5126:return N_;case 35664:return U_;case 35665:return F_;case 35666:return B_;case 35674:return O_;case 35675:return z_;case 35676:return k_;case 5124:case 35670:return H_;case 35667:case 35671:return G_;case 35668:case 35672:return V_;case 35669:case 35673:return W_;case 5125:return q_;case 36294:return X_;case 36295:return Y_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return Q_}}var id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=D_(t.type)}},sd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j_(t.type)}},rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},td=/(\w+)(\])?(\[|\.)?/g;function Kp(n,e){n.seq.push(e),n.map[e.id]=e}function e2(n,e,t){let i=n.name,s=i.length;for(td.lastIndex=0;;){let r=td.exec(i),o=td.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Kp(t,l===void 0?new id(a,n,e):new sd(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new rd(a),Kp(t,h)),t=h}}}var Wo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);e2(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Zp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var t2=37297,n2=0;function i2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Jp=new Ht;function s2(n){nn._getMatrix(Jp,nn.workingColorSpace,n);let e=`mat3( ${Jp.elements.map(t=>t.toFixed(4))} )`;switch(nn.getTransfer(n)){case Da:return[e,"LinearTransferOETF"];case gn:return[e,"sRGBTransferOETF"];default:return Ct("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $p(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+i2(n.getShaderSource(e),a)}else return r}function r2(n,e){let t=s2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o2={[fl]:"Linear",[pl]:"Reinhard",[ml]:"Cineon",[Jr]:"ACESFilmic",[xl]:"AgX",[yl]:"Neutral",[gl]:"Custom"};function a2(n,e){let t=o2[e];return t===void 0?(Ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eh=new D;function l2(){nn.getLuminanceCoefficients(eh);let n=eh.x.toFixed(4),e=eh.y.toFixed(4),t=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function u2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function h2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Al(n){return n!==""}function Qp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d2=/^[ \t]*#include +<([\w\d./]+)>/gm;function od(n){return n.replace(d2,f2)}function f2(n,e){let t=Zt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return od(t)}var p2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function em(n){return n.replace(p2,m2)}function m2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var g2={[dl]:"SHADOWMAP_TYPE_PCF",[ko]:"SHADOWMAP_TYPE_VSM"};function x2(n){return g2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y2={[Go]:"ENVMAP_MODE_REFRACTION"};function v2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":y2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _2={[R0]:"ENVMAP_BLENDING_MULTIPLY",[gp]:"ENVMAP_BLENDING_MIX",[xp]:"ENVMAP_BLENDING_ADD"};function M2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_2[n.combine]||"ENVMAP_BLENDING_NONE"}function b2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=x2(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=v2(t),h=M2(t),d=c2(t),p=u2(r),v=s.createProgram(),E,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Al).join(`
`),E.length>0&&(E+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Al).join(`
`),m.length>0&&(m+=`
`)):(E=[tm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),m=[tm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?Zt.tonemapping_pars_fragment:"",t.toneMapping!==Ms?a2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,r2("linearToOutputTexel",t.outputColorSpace),l2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Al).join(`
`)),o=od(o),o=Qp(o,t),o=jp(o,t),a=od(a),a=Qp(a,t),a=jp(a,t),o=em(o),a=em(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,E=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,m=["#define varying in",t.glslVersion===k0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===k0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=f+E+o,T=f+m+a,M=Zp(s,s.VERTEX_SHADER,b),R=Zp(s,s.FRAGMENT_SHADER,T);s.attachShader(v,M),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(B){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(v)||"",ie=s.getShaderInfoLog(M)||"",he=s.getShaderInfoLog(R)||"",N=X.trim(),q=ie.trim(),Y=he.trim(),J=!0,oe=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,M,R);else{let ae=$p(s,M,"vertex"),ne=$p(s,R,"fragment");Ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+N+`
`+ae+`
`+ne)}else N!==""?Ct("WebGLProgram: Program Info Log:",N):(q===""||Y==="")&&(oe=!1);oe&&(B.diagnostics={runnable:J,programLog:N,vertexShader:{log:q,prefix:E},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(M),s.deleteShader(R),x=new Wo(s,v),C=h2(s,v)}let x;this.getUniforms=function(){return x===void 0&&I(this),x};let C;this.getAttributes=function(){return C===void 0&&I(this),C};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(v,t2)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=n2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=R,this}var S2=0,ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ld(e),t.set(e,i)),i}},ld=class{constructor(e){this.id=S2++,this.code=e,this.usedTimes=0}};function w2(n){return n===_r||n===wl||n===El}function E2(n,e,t,i,s,r){let o=new Ba,a=new ad,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function v(x,C,F,B,X,ie){let he=B.fog,N=X.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=e.get(x.envMap||q,Y),oe=d[x.type],ae=i.precision;x.precision!==null&&(ae=i.getMaxPrecision(x.precision),ae!==x.precision&&Ct("WebGLProgram.getParameters:",x.precision,"not supported, using",ae,"instead."));let ne=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=ne!==void 0?ne.length:0,le=0;N.morphAttributes.position!==void 0&&(le=1),N.morphAttributes.normal!==void 0&&(le=2),N.morphAttributes.color!==void 0&&(le=3);let $,W,pe,te;if(oe){let Ne=ws[oe];$=Ne.vertexShader,W=Ne.fragmentShader}else{$=x.vertexShader,W=x.fragmentShader;let Ne=a.getVertexShaderStage(x),dn=a.getFragmentShaderStage(x);a.update(x,Ne,dn),pe=Ne.id,te=dn.id}let ye=n.getRenderTarget(),ke=n.state.buffers.depth.getReversed(),nt=X.isInstancedMesh===!0,Gt=X.isBatchedMesh===!0,ot=!!x.map,Mt=!!x.matcap,Et=!!J,Ae=Et&&J.isPMREMTexture===!0,Ze=!!x.aoMap,He=!!x.lightMap,et=!!x.bumpMap&&x.wireframe===!1,ze=!!x.normalMap,St=!!x.displacementMap,ct=!!x.emissiveMap,Bt=!!x.metalnessMap,Vt=!!x.roughnessMap,$t=x.anisotropy>0,re=x.clearcoat>0,En=x.diffuseRoughness>0,Rt=x.dispersion>0,un=x.retroreflectivity>0,Qe=x.iridescence>0,hn=x.sheen>0,vt=x.transmission>0,Tt=$t&&!!x.anisotropyMap,G=re&&!!x.clearcoatMap,P=re&&!!x.clearcoatNormalMap,ve=re&&!!x.clearcoatRoughnessMap,Re=En&&!!x.diffuseRoughnessMap,Ce=Qe&&!!x.iridescenceMap,Ke=Qe&&!!x.iridescenceThicknessMap,Ye=hn&&!!x.sheenColorMap,xe=hn&&!!x.sheenRoughnessMap,we=!!x.specularMap,$e=!!x.specularColorMap,j=!!x.specularIntensityMap,Me=vt&&!!x.transmissionMap,ue=vt&&!!x.thicknessMap,Oe=!!x.gradientMap,Ge=!!x.alphaMap,Xe=x.alphaTest>0,dt=!!x.alphaHash,It=!!x.extensions,Ve=Ms;x.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let xt=Ae?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Ot={shaderID:oe,shaderType:x.type,shaderName:x.name,vertexShader:$,fragmentShader:W,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:ae,batching:Gt,batchingColor:Gt&&X._colorsTexture!==null,instancing:nt,instancingColor:nt&&X.instanceColor!==null,instancingMorph:nt&&X.morphTexture!==null,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:nn.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ot,matcap:Mt,envMap:Et,envMapMode:Et&&J.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?xt.length-1:null,envMapSize:Ae?xt[0].width:null,aoMap:Ze,lightMap:He,bumpMap:et,normalMap:ze,displacementMap:St,emissiveMap:ct,normalMapObjectSpace:ze&&x.normalMapType===_p,normalMapTangentSpace:ze&&x.normalMapType===$u,packedNormalMap:ze&&x.normalMapType===$u&&w2(x.normalMap.format),metalnessMap:Bt,roughnessMap:Vt,anisotropy:$t,anisotropyMap:Tt,clearcoat:re,clearcoatMap:G,clearcoatNormalMap:P,clearcoatRoughnessMap:ve,diffuseRoughness:En,diffuseRoughnessMap:Re,dispersion:Rt,retroreflection:un,iridescence:Qe,iridescenceMap:Ce,iridescenceThicknessMap:Ke,sheen:hn,sheenColorMap:Ye,sheenRoughnessMap:xe,specularMap:we,specularColorMap:$e,specularIntensityMap:j,transmission:vt,transmissionMap:Me,thicknessMap:ue,gradientMap:Oe,opaque:x.transparent===!1&&x.blending===Ho&&x.alphaToCoverage===!1,alphaMap:Ge,alphaTest:Xe,alphaHash:dt,combine:x.combine,mapUv:ot&&p(x.map.channel),aoMapUv:Ze&&p(x.aoMap.channel),lightMapUv:He&&p(x.lightMap.channel),bumpMapUv:et&&p(x.bumpMap.channel),normalMapUv:ze&&p(x.normalMap.channel),displacementMapUv:St&&p(x.displacementMap.channel),emissiveMapUv:ct&&p(x.emissiveMap.channel),metalnessMapUv:Bt&&p(x.metalnessMap.channel),roughnessMapUv:Vt&&p(x.roughnessMap.channel),anisotropyMapUv:Tt&&p(x.anisotropyMap.channel),clearcoatMapUv:G&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:P&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Re&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(x.sheenRoughnessMap.channel),specularMapUv:we&&p(x.specularMap.channel),specularColorMapUv:$e&&p(x.specularColorMap.channel),specularIntensityMapUv:j&&p(x.specularIntensityMap.channel),transmissionMapUv:Me&&p(x.transmissionMap.channel),thicknessMapUv:ue&&p(x.thicknessMap.channel),alphaMapUv:Ge&&p(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ze||$t),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!N.attributes.uv&&(ot||Ge),fog:!!he,useFog:x.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&ze===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ke,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:le,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:ie.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:ot&&x.map.isVideoTexture===!0&&nn.getTransfer(x.map.colorSpace)===gn,decodeVideoTextureEmissive:ct&&x.emissiveMap.isVideoTexture===!0&&nn.getTransfer(x.emissiveMap.colorSpace)===gn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Rn,flipSided:x.side===ci,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:It&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&x.extensions.multiDraw===!0||Gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function E(x){let C=[];if(x.shaderID?C.push(x.shaderID):(C.push(x.customVertexShaderID),C.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)C.push(F),C.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(C,x),f(C,x),C.push(n.outputColorSpace)),C.push(x.customProgramCacheKey),C.join()}function m(x,C){x.push(C.precision),x.push(C.outputColorSpace),x.push(C.envMapMode),x.push(C.envMapPMREM),x.push(C.envMapMaxLod),x.push(C.envMapSize),x.push(C.mapUv),x.push(C.alphaMapUv),x.push(C.lightMapUv),x.push(C.aoMapUv),x.push(C.bumpMapUv),x.push(C.normalMapUv),x.push(C.displacementMapUv),x.push(C.emissiveMapUv),x.push(C.metalnessMapUv),x.push(C.roughnessMapUv),x.push(C.anisotropyMapUv),x.push(C.clearcoatMapUv),x.push(C.clearcoatNormalMapUv),x.push(C.clearcoatRoughnessMapUv),x.push(C.diffuseRoughnessMapUv),x.push(C.iridescenceMapUv),x.push(C.iridescenceThicknessMapUv),x.push(C.sheenColorMapUv),x.push(C.sheenRoughnessMapUv),x.push(C.specularMapUv),x.push(C.specularColorMapUv),x.push(C.specularIntensityMapUv),x.push(C.transmissionMapUv),x.push(C.thicknessMapUv),x.push(C.combine),x.push(C.fogExp2),x.push(C.sizeAttenuation),x.push(C.morphTargetsCount),x.push(C.numSunLights),x.push(C.numDirLights),x.push(C.numPointLights),x.push(C.numSpotLights),x.push(C.numSpotLightMaps),x.push(C.numHemiLights),x.push(C.numRectAreaLights),x.push(C.numSunLightShadows),x.push(C.numDirLightShadows),x.push(C.numPointLightShadows),x.push(C.numSpotLightShadows),x.push(C.numSpotLightShadowsWithMaps),x.push(C.numLightProbes),x.push(C.numLightProbeGrids),x.push(C.shadowMapType),x.push(C.toneMapping),x.push(C.numClippingPlanes),x.push(C.numClipIntersection),x.push(C.depthPacking)}function f(x,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function b(x){let C=d[x.type],F;if(C){let B=ws[C];F=$s.clone(B.uniforms)}else F=x.uniforms;return F}function T(x,C){let F=u.get(C);return F!==void 0?++F.usedTimes:(F=new b2(n,C,x,s),l.push(F),u.set(C,F)),F}function M(x){if(--x.usedTimes===0){let C=l.indexOf(x);l[C]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){a.remove(x)}function I(){a.dispose()}return{getParameters:v,getProgramCacheKey:E,getUniforms:b,acquireProgram:T,releaseProgram:M,releaseShaderCache:R,programs:l,dispose:I}}function T2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function A2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function nm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function im(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,v,E,m,f){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:p,material:v,materialVariant:o(d),groupOrder:E,renderOrder:d.renderOrder,z:m,group:f},n[e]=b):(b.id=d.id,b.object=d,b.geometry=p,b.material=v,b.materialVariant=o(d),b.groupOrder=E,b.renderOrder=d.renderOrder,b.z=m,b.group=f),e++,b}function c(d,p,v,E,m,f,b){b.reversedDepth===!0&&(m=-m);let T=a(d,p,v,E,m,f);v.transmission>0?i.push(T):v.transparent===!0?s.push(T):t.push(T)}function l(d,p,v,E,m,f){let b=a(d,p,v,E,m,f);v.transmission>0?i.unshift(b):v.transparent===!0?s.unshift(b):t.unshift(b)}function u(d,p){t.length>1&&t.sort(d||A2),i.length>1&&i.sort(p||nm),s.length>1&&s.sort(p||nm)}function h(){for(let d=e,p=n.length;d<p;d++){let v=n[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function R2(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new im,n.set(i,[o])):s>=r.length?(o=new im,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function C2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ue};break;case"SpotLight":t={position:new D,direction:new D,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function I2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var P2=0;function L2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function D2(n){let e=new C2,t=I2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new _n,o=new _n;function a(l){let u=0,h=0,d=0;for(let ie=0;ie<9;ie++)i.probe[ie].set(0,0,0);let p=0,v=0,E=0,m=0,f=0,b=0,T=0,M=0,R=0,I=0,x=0,C=0,F=0,B=0;l.sort(L2);for(let ie=0,he=l.length;ie<he;ie++){let N=l[ie],q=N.color,Y=N.intensity,J=N.distance,oe=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===_r?oe=N.shadow.map.texture:oe=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=q.r*Y,h+=q.g*Y,d+=q.b*Y;else if(N.isLightProbe){for(let ae=0;ae<9;ae++)i.probe[ae].addScaledVector(N.sh.coefficients[ae],Y);B++}else if(N.isSunLight){let ae=e.get(N);if(ae.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ne=N.shadow,Z=t.get(N);Z.shadowIntensity=ne.intensity,Z.shadowBias=ne.bias,Z.shadowNormalBias=ne.normalBias,Z.shadowRadius=ne.radius,Z.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[v]=Z,i.sunShadowMap[v]=oe;let le=ne.getViewportCount();for(let $=0;$<le;$++)i.sunShadowMatrix[E+$]=ne.getMatrix($),i.sunShadowCascade[E+$]=ne._cascadeData[$];E+=le,v++}i.sun[p]=ae,p++}else if(N.isDirectionalLight){let ae=e.get(N);if(ae.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ne=N.shadow,Z=t.get(N);Z.shadowIntensity=ne.intensity,Z.shadowBias=ne.bias,Z.shadowNormalBias=ne.normalBias,Z.shadowRadius=ne.radius,Z.shadowMapSize=ne.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=oe,i.directionalShadowMatrix[m]=N.shadow.matrix,R++}i.directional[m]=ae,m++}else if(N.isSpotLight){let ae=e.get(N);ae.position.setFromMatrixPosition(N.matrixWorld),ae.color.copy(q).multiplyScalar(Y),ae.distance=J,ae.coneCos=Math.cos(N.angle),ae.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ae.decay=N.decay,i.spot[b]=ae;let ne=N.shadow;if(N.map&&(i.spotLightMap[C]=N.map,C++,ne.updateMatrices(N),N.castShadow&&F++),i.spotLightMatrix[b]=ne.matrix,N.castShadow){let Z=t.get(N);Z.shadowIntensity=ne.intensity,Z.shadowBias=ne.bias,Z.shadowNormalBias=ne.normalBias,Z.shadowRadius=ne.radius,Z.shadowMapSize=ne.mapSize,i.spotShadow[b]=Z,i.spotShadowMap[b]=oe,x++}b++}else if(N.isRectAreaLight){let ae=e.get(N);ae.color.copy(q).multiplyScalar(Y),ae.halfWidth.set(N.width*.5,0,0),ae.halfHeight.set(0,N.height*.5,0),i.rectArea[T]=ae,T++}else if(N.isPointLight){let ae=e.get(N);if(ae.color.copy(N.color).multiplyScalar(N.intensity),ae.distance=N.distance,ae.decay=N.decay,N.castShadow){let ne=N.shadow,Z=t.get(N);Z.shadowIntensity=ne.intensity,Z.shadowBias=ne.bias,Z.shadowNormalBias=ne.normalBias,Z.shadowRadius=ne.radius,Z.shadowMapSize=ne.mapSize,Z.shadowCameraNear=ne.camera.near,Z.shadowCameraFar=ne.camera.far,i.pointShadow[f]=Z,i.pointShadowMap[f]=oe,i.pointShadowMatrix[f]=N.shadow.matrix,I++}i.point[f]=ae,f++}else if(N.isHemisphereLight){let ae=e.get(N);ae.skyColor.copy(N.color).multiplyScalar(Y),ae.groundColor.copy(N.groundColor).multiplyScalar(Y),i.hemi[M]=ae,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let X=i.hash;(X.sunLength!==p||X.directionalLength!==m||X.pointLength!==f||X.spotLength!==b||X.rectAreaLength!==T||X.hemiLength!==M||X.numSunShadows!==v||X.numDirectionalShadows!==R||X.numPointShadows!==I||X.numSpotShadows!==x||X.numSpotMaps!==C||X.numLightProbes!==B)&&(i.sun.length=p,i.directional.length=m,i.spot.length=b,i.rectArea.length=T,i.point.length=f,i.hemi.length=M,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=I,i.pointShadowMap.length=I,i.pointShadowMatrix.length=I,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+C-F,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=B,X.sunLength=p,X.directionalLength=m,X.pointLength=f,X.spotLength=b,X.rectAreaLength=T,X.hemiLength=M,X.numSunShadows=v,X.numDirectionalShadows=R,X.numPointShadows=I,X.numSpotShadows=x,X.numSpotMaps=C,X.numLightProbes=B,i.version=P2++)}function c(l,u){let h=0,d=0,p=0,v=0,E=0,m=0,f=u.matrixWorldInverse;for(let b=0,T=l.length;b<T;b++){let M=l[b];if(M.isSunLight){let R=i.sun[h];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(f),h++}else if(M.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),d++}else if(M.isSpotLight){let R=i.spot[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),v++}else if(M.isRectAreaLight){let R=i.rectArea[E];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(f),o.identity(),r.copy(M.matrixWorld),r.premultiply(f),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),E++}else if(M.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:a,setupView:c,state:i}}function sm(n){let e=new D2(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function N2(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new sm(n),e.set(s,[a])):r>=o.length?(a=new sm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var U2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F2=`uniform sampler2D shadow_pass;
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
}`,B2=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],O2=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],rm=new _n,Tl=new D,nd=new D;function z2(n,e,t){let i=new dr,s=new Ie,r=new Ie,o=new Bn,a=new Qc,c=new jc,l={},u=t.maxTextureSize,h={[yr]:ci,[ci]:yr,[Rn]:Rn},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:U2,fragmentShader:F2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new xn;v.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new je(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dl;let f=this.type;this.render=function(I,x,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;this.type===$f&&(Ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dl);let F=n.getRenderTarget(),B=n.getActiveCubeFace(),X=n.getActiveMipmapLevel(),ie=n.state;ie.setBlending(Xs),ie.buffers.depth.getReversed()===!0?ie.buffers.color.setClear(0,0,0,0):ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);let he=f!==this.type;he&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(q=>q.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,q=I.length;N<q;N++){let Y=I[N],J=Y.shadow;if(J===void 0){Ct("WebGLShadowMap:",Y,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let oe=J.getFrameExtents();s.multiply(oe),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,J.mapSize.y=r.y));let ae=n.state.buffers.depth.getReversed();if(J.camera._reversedDepth=ae,J.map===null||he===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===ko){if(Y.isPointLight){Ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Wn(s.x,s.y,{format:_r,type:jn,minFilter:yi,magFilter:yi,generateMipmaps:!1}),J.map.texture.name=Y.name+".shadowMap",J.map.depthTexture=new Gs(s.x,s.y,Zi),J.map.depthTexture.name=Y.name+".shadowMapDepth",J.map.depthTexture.format=ks,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=oi,J.map.depthTexture.magFilter=oi}else Y.isPointLight?(J.map=new Rl(s.x),J.map.depthTexture=new Xa(s.x,cs)):(J.map=new Wn(s.x,s.y),J.map.depthTexture=new Gs(s.x,s.y,cs)),J.map.depthTexture.name=Y.name+".shadowMap",J.map.depthTexture.format=ks,this.type===dl?(J.map.depthTexture.compareFunction=ae?B0:F0,J.map.depthTexture.minFilter=yi,J.map.depthTexture.magFilter=yi):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=oi,J.map.depthTexture.magFilter=oi);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let ne=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Y.isPointLight!==!0&&J.updateMatrices(Y,C);let Z=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:C.layers;for(let le=0;le<ne;le++){let $=J.getCamera(le);if(Y.isPointLight){let W=J.camera,pe=J.matrix,te=Y.distance||W.far;te!==W.far&&(W.far=te,W.updateProjectionMatrix()),Tl.setFromMatrixPosition(Y.matrixWorld),W.position.copy(Tl),nd.copy(W.position),nd.add(B2[le]),W.up.copy(O2[le]),W.lookAt(nd),W.updateMatrixWorld(),pe.makeTranslation(-Tl.x,-Tl.y,-Tl.z),rm.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),J._frustum.setFromProjectionMatrix(rm,W.coordinateSystem,W.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)n.setRenderTarget(J.map,le),n.clear();else{le===0&&(n.setRenderTarget(J.map),n.clear());let W=J.getViewport(le);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),ie.viewport(o)}i=J.getFrustum(le),M(x,C,$,Y,Z,this.type)}J.isPointLightShadow!==!0&&this.type===ko&&b(J,C),J.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(F,B,X)};function b(I,x){let C=e.update(E);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null?I.mapPass=new Wn(s.x,s.y,{format:_r,type:jn}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),d.uniforms.shadow_pass.value=I.map.depthTexture,d.uniforms.resolution.value.set(I.map.width,I.map.height),d.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(x,null,C,d,E,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value.set(I.map.width,I.map.height),p.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(x,null,C,p,E,null)}function T(I,x,C,F){let B=null,X=C.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(X!==void 0)B=X;else if(B=C.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let ie=B.uuid,he=x.uuid,N=l[ie];N===void 0&&(N={},l[ie]=N);let q=N[he];q===void 0&&(q=B.clone(),N[he]=q,x.addEventListener("dispose",R)),B=q}if(B.visible=x.visible,B.wireframe=x.wireframe,F===ko?B.side=x.shadowSide!==null?x.shadowSide:x.side:B.side=x.shadowSide!==null?x.shadowSide:h[x.side],B.alphaMap=x.alphaMap,B.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,B.map=x.map,B.clipShadows=x.clipShadows,B.clippingPlanes=x.clippingPlanes,B.clipIntersection=x.clipIntersection,B.displacementMap=x.displacementMap,B.displacementScale=x.displacementScale,B.displacementBias=x.displacementBias,B.wireframeLinewidth=x.wireframeLinewidth,B.linewidth=x.linewidth,C.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let ie=n.properties.get(B);ie.light=C}return B}function M(I,x,C,F,B,X){if(I.visible===!1)return;if(I.layers.test(B)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&X===ko)&&(!I.frustumCulled||I.intersectsFrustum(i))){I.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,I.matrixWorld);let N=e.update(I),q=I.material;if(Array.isArray(q)){let Y=N.groups;for(let J=0,oe=Y.length;J<oe;J++){let ae=Y[J],ne=q[ae.materialIndex];if(ne&&ne.visible){let Z=T(I,ne,F,X);I.onBeforeShadow(n,I,x,C,N,Z,ae),n.renderBufferDirect(C,null,N,Z,I,ae),I.onAfterShadow(n,I,x,C,N,Z,ae)}}}else if(q.visible){let Y=T(I,q,F,X);I.onBeforeShadow(n,I,x,C,N,Y,null),n.renderBufferDirect(C,null,N,Y,I,null),I.onAfterShadow(n,I,x,C,N,Y,null)}}let he=I.children;for(let N=0,q=he.length;N<q;N++)M(he[N],x,C,F,B,X)}function R(I){I.target.removeEventListener("dispose",R);for(let C in l){let F=l[C],B=I.target.uuid;B in F&&(F[B].dispose(),delete F[B])}}}function k2(n,e){function t(){let j=!1,Me=new Bn,ue=null,Oe=new Bn(0,0,0,0);return{setMask:function(Ge){ue!==Ge&&!j&&(n.colorMask(Ge,Ge,Ge,Ge),ue=Ge)},setLocked:function(Ge){j=Ge},setClear:function(Ge,Xe,dt,It,Ve){Ve===!0&&(Ge*=It,Xe*=It,dt*=It),Me.set(Ge,Xe,dt,It),Oe.equals(Me)===!1&&(n.clearColor(Ge,Xe,dt,It),Oe.copy(Me))},reset:function(){j=!1,ue=null,Oe.set(-1,0,0,0)}}}function i(){let j=!1,Me=!1,ue=null,Oe=null,Ge=null;return{setReversed:function(Xe){if(Me!==Xe){let dt=e.get("EXT_clip_control");Xe?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),Me=Xe;let It=Ge;Ge=null,this.setClear(It)}},getReversed:function(){return Me},setTest:function(Xe){Xe?ke(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(Xe){ue!==Xe&&!j&&(n.depthMask(Xe),ue=Xe)},setFunc:function(Xe){if(Me&&(Xe=Ip[Xe]),Oe!==Xe){switch(Xe){case Rc:n.depthFunc(n.NEVER);break;case Cc:n.depthFunc(n.ALWAYS);break;case Ic:n.depthFunc(n.LESS);break;case Ro:n.depthFunc(n.LEQUAL);break;case Pc:n.depthFunc(n.EQUAL);break;case Lc:n.depthFunc(n.GEQUAL);break;case Dc:n.depthFunc(n.GREATER);break;case Nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Oe=Xe}},setLocked:function(Xe){j=Xe},setClear:function(Xe){Ge!==Xe&&(Ge=Xe,Me&&(Xe=1-Xe),n.clearDepth(Xe))},reset:function(){j=!1,ue=null,Oe=null,Ge=null,Me=!1}}}function s(){let j=!1,Me=null,ue=null,Oe=null,Ge=null,Xe=null,dt=null,It=null,Ve=null;return{setTest:function(xt){j||(xt?ke(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(xt){Me!==xt&&!j&&(n.stencilMask(xt),Me=xt)},setFunc:function(xt,Ot,Ne){(ue!==xt||Oe!==Ot||Ge!==Ne)&&(n.stencilFunc(xt,Ot,Ne),ue=xt,Oe=Ot,Ge=Ne)},setOp:function(xt,Ot,Ne){(Xe!==xt||dt!==Ot||It!==Ne)&&(n.stencilOp(xt,Ot,Ne),Xe=xt,dt=Ot,It=Ne)},setLocked:function(xt){j=xt},setClear:function(xt){Ve!==xt&&(n.clearStencil(xt),Ve=xt)},reset:function(){j=!1,Me=null,ue=null,Oe=null,Ge=null,Xe=null,dt=null,It=null,Ve=null}}}let r=new t,o=new i,a=new s,c={},l=new WeakMap,u={},h={},d={},p=new WeakMap,v=[],E=null,m=!1,f=null,b=null,T=null,M=null,R=null,I=null,x=null,C=new Ue(0,0,0),F=0,B=!1,X=null,ie=null,he=null,N=null,q=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,oe=0,ae=n.getParameter(n.VERSION);ae.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(ae)[1]),J=oe>=1):ae.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),J=oe>=2);let ne=null,Z={},le=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),W=new Bn().fromArray(le),pe=new Bn().fromArray($);function te(j,Me,ue,Oe){let Ge=new Uint8Array(4),Xe=n.createTexture();n.bindTexture(j,Xe),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let dt=0;dt<ue;dt++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,Ge):n.texImage2D(Me+dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ge);return Xe}let ye={};ye[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ke(n.DEPTH_TEST),o.setFunc(Ro),et(!1),ze(S0),ke(n.CULL_FACE),Ze(Xs);function ke(j){u[j]!==!0&&(n.enable(j),u[j]=!0)}function nt(j){u[j]!==!1&&(n.disable(j),u[j]=!1)}function Gt(j,Me){return d[j]!==Me?(n.bindFramebuffer(j,Me),d[j]=Me,j===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Me),j===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function ot(j,Me){let ue=v,Oe=!1;if(j){ue=p.get(Me),ue===void 0&&(ue=[],p.set(Me,ue));let Ge=j.textures;if(ue.length!==Ge.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let Xe=0,dt=Ge.length;Xe<dt;Xe++)ue[Xe]=n.COLOR_ATTACHMENT0+Xe;ue.length=Ge.length,Oe=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,Oe=!0);Oe&&n.drawBuffers(ue)}function Mt(j){return E!==j?(n.useProgram(j),E=j,!0):!1}let Et={[Zr]:n.FUNC_ADD,[jf]:n.FUNC_SUBTRACT,[ep]:n.FUNC_REVERSE_SUBTRACT};Et[tp]=n.MIN,Et[np]=n.MAX;let Ae={[ip]:n.ZERO,[sp]:n.ONE,[rp]:n.SRC_COLOR,[T0]:n.SRC_ALPHA,[hp]:n.SRC_ALPHA_SATURATE,[cp]:n.DST_COLOR,[ap]:n.DST_ALPHA,[op]:n.ONE_MINUS_SRC_COLOR,[A0]:n.ONE_MINUS_SRC_ALPHA,[up]:n.ONE_MINUS_DST_COLOR,[lp]:n.ONE_MINUS_DST_ALPHA,[dp]:n.CONSTANT_COLOR,[fp]:n.ONE_MINUS_CONSTANT_COLOR,[pp]:n.CONSTANT_ALPHA,[mp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ze(j,Me,ue,Oe,Ge,Xe,dt,It,Ve,xt){if(j===Xs){m===!0&&(nt(n.BLEND),m=!1);return}if(m===!1&&(ke(n.BLEND),m=!0),j!==Qf){if(j!==f||xt!==B){if((b!==Zr||R!==Zr)&&(n.blendEquation(n.FUNC_ADD),b=Zr,R=Zr),xt)switch(j){case Ho:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fn:n.blendFunc(n.ONE,n.ONE);break;case w0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case E0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ut("WebGLState: Invalid blending: ",j);break}else switch(j){case Ho:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case w0:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case E0:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",j);break}T=null,M=null,I=null,x=null,C.set(0,0,0),F=0,f=j,B=xt}return}Ge=Ge||Me,Xe=Xe||ue,dt=dt||Oe,(Me!==b||Ge!==R)&&(n.blendEquationSeparate(Et[Me],Et[Ge]),b=Me,R=Ge),(ue!==T||Oe!==M||Xe!==I||dt!==x)&&(n.blendFuncSeparate(Ae[ue],Ae[Oe],Ae[Xe],Ae[dt]),T=ue,M=Oe,I=Xe,x=dt),(It.equals(C)===!1||Ve!==F)&&(n.blendColor(It.r,It.g,It.b,Ve),C.copy(It),F=Ve),f=j,B=!1}function He(j,Me){j.side===Rn?nt(n.CULL_FACE):ke(n.CULL_FACE);let ue=j.side===ci;Me&&(ue=!ue),et(ue),j.blending===Ho&&j.transparent===!1?Ze(Xs):Ze(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let Oe=j.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),ct(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?ke(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(j){X!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),X=j)}function ze(j){j!==Zf?(ke(n.CULL_FACE),j!==ie&&(j===S0?n.cullFace(n.BACK):j===Jf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),ie=j}function St(j){j!==he&&(J&&n.lineWidth(j),he=j)}function ct(j,Me,ue){j?(ke(n.POLYGON_OFFSET_FILL),(N!==Me||q!==ue)&&(N=Me,q=ue,o.getReversed()&&(Me=-Me,ue=-ue),n.polygonOffset(Me,ue))):nt(n.POLYGON_OFFSET_FILL)}function Bt(j){j?ke(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function Vt(j){j===void 0&&(j=n.TEXTURE0+Y-1),ne!==j&&(n.activeTexture(j),ne=j)}function $t(j,Me,ue){ue===void 0&&(ne===null?ue=n.TEXTURE0+Y-1:ue=ne);let Oe=Z[ue];Oe===void 0&&(Oe={type:void 0,texture:void 0},Z[ue]=Oe),(Oe.type!==j||Oe.texture!==Me)&&(ne!==ue&&(n.activeTexture(ue),ne=ue),n.bindTexture(j,Me||ye[j]),Oe.type=j,Oe.texture=Me)}function re(){let j=Z[ne];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function En(){try{n.compressedTexImage2D(...arguments)}catch(j){Ut("WebGLState:",j)}}function Rt(){try{n.compressedTexImage3D(...arguments)}catch(j){Ut("WebGLState:",j)}}function un(){try{n.texSubImage2D(...arguments)}catch(j){Ut("WebGLState:",j)}}function Qe(){try{n.texSubImage3D(...arguments)}catch(j){Ut("WebGLState:",j)}}function hn(){try{n.compressedTexSubImage2D(...arguments)}catch(j){Ut("WebGLState:",j)}}function vt(){try{n.compressedTexSubImage3D(...arguments)}catch(j){Ut("WebGLState:",j)}}function Tt(){try{n.texStorage2D(...arguments)}catch(j){Ut("WebGLState:",j)}}function G(){try{n.texStorage3D(...arguments)}catch(j){Ut("WebGLState:",j)}}function P(){try{n.texImage2D(...arguments)}catch(j){Ut("WebGLState:",j)}}function ve(){try{n.texImage3D(...arguments)}catch(j){Ut("WebGLState:",j)}}function Re(j){return h[j]!==void 0?h[j]:n.getParameter(j)}function Ce(j,Me){h[j]!==Me&&(n.pixelStorei(j,Me),h[j]=Me)}function Ke(j){W.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),W.copy(j))}function Ye(j){pe.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),pe.copy(j))}function xe(j,Me){let ue=l.get(Me);ue===void 0&&(ue=new WeakMap,l.set(Me,ue));let Oe=ue.get(j);Oe===void 0&&(Oe=n.getUniformBlockIndex(Me,j.name),n.uniformBlockBinding(Me,Oe,Oe),ue.set(j,Oe))}function we(j,Me,ue){let Ge=l.get(Me).get(j);c[Ge]!==ue&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ge,ue),c[Ge]=ue)}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},ne=null,Z={},d={},c={},p=new WeakMap,v=[],E=null,m=!1,f=null,b=null,T=null,M=null,R=null,I=null,x=null,C=new Ue(0,0,0),F=0,B=!1,X=null,ie=null,he=null,N=null,q=null,W.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ke,disable:nt,bindFramebuffer:Gt,drawBuffers:ot,useProgram:Mt,setBlending:Ze,setMaterial:He,setFlipSided:et,setCullFace:ze,setLineWidth:St,setPolygonOffset:ct,setScissorTest:Bt,activeTexture:Vt,bindTexture:$t,unbindTexture:re,compressedTexImage2D:En,compressedTexImage3D:Rt,texImage2D:P,texImage3D:ve,pixelStorei:Ce,getParameter:Re,updateUBOMapping:xe,uniformBlockBinding:we,texStorage2D:Tt,texStorage3D:G,texSubImage2D:un,texSubImage3D:Qe,compressedTexSubImage2D:hn,compressedTexSubImage3D:vt,scissor:Ke,viewport:Ye,reset:$e}}function H2(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,u=new WeakMap,h=new Set,d,p=new WeakMap,v=new Set,E=new FinalizationRegistry(G=>v.delete(G)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(G,P){return m?new OffscreenCanvas(G,P):Na("canvas")}function b(G,P,ve){let Re=1,Ce=Tt(G);if((Ce.width>ve||Ce.height>ve)&&(Re=ve/Math.max(Ce.width,Ce.height)),Re<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let Ke=Math.floor(Re*Ce.width),Ye=Math.floor(Re*Ce.height);d===void 0&&(d=f(Ke,Ye));let xe=P?f(Ke,Ye):d;return xe.width=Ke,xe.height=Ye,xe.getContext("2d").drawImage(G,0,0,Ke,Ye),Ct("WebGLRenderer: Texture has been resized from ("+Ce.width+"x"+Ce.height+") to ("+Ke+"x"+Ye+")."),xe}else return"data"in G&&Ct("WebGLRenderer: Image in DataTexture is too big ("+Ce.width+"x"+Ce.height+")."),G;return G}function T(G){return G.generateMipmaps}function M(G){n.generateMipmap(G)}function R(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(G,P,ve,Re,Ce,Ke=!1){if(G!==null){if(n[G]!==void 0)return n[G];Ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Ye;Re&&(Ye=e.get("EXT_texture_norm16"),Ye||Ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=P;if(P===n.RED&&(ve===n.FLOAT&&(xe=n.R32F),ve===n.HALF_FLOAT&&(xe=n.R16F),ve===n.UNSIGNED_BYTE&&(xe=n.R8),ve===n.UNSIGNED_SHORT&&Ye&&(xe=Ye.R16_EXT),ve===n.SHORT&&Ye&&(xe=Ye.R16_SNORM_EXT)),P===n.RED_INTEGER&&(ve===n.UNSIGNED_BYTE&&(xe=n.R8UI),ve===n.UNSIGNED_SHORT&&(xe=n.R16UI),ve===n.UNSIGNED_INT&&(xe=n.R32UI),ve===n.BYTE&&(xe=n.R8I),ve===n.SHORT&&(xe=n.R16I),ve===n.INT&&(xe=n.R32I)),P===n.RG&&(ve===n.FLOAT&&(xe=n.RG32F),ve===n.HALF_FLOAT&&(xe=n.RG16F),ve===n.UNSIGNED_BYTE&&(xe=n.RG8),ve===n.UNSIGNED_SHORT&&Ye&&(xe=Ye.RG16_EXT),ve===n.SHORT&&Ye&&(xe=Ye.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(ve===n.UNSIGNED_BYTE&&(xe=n.RG8UI),ve===n.UNSIGNED_SHORT&&(xe=n.RG16UI),ve===n.UNSIGNED_INT&&(xe=n.RG32UI),ve===n.BYTE&&(xe=n.RG8I),ve===n.SHORT&&(xe=n.RG16I),ve===n.INT&&(xe=n.RG32I)),P===n.RGB_INTEGER&&(ve===n.UNSIGNED_BYTE&&(xe=n.RGB8UI),ve===n.UNSIGNED_SHORT&&(xe=n.RGB16UI),ve===n.UNSIGNED_INT&&(xe=n.RGB32UI),ve===n.BYTE&&(xe=n.RGB8I),ve===n.SHORT&&(xe=n.RGB16I),ve===n.INT&&(xe=n.RGB32I)),P===n.RGBA_INTEGER&&(ve===n.UNSIGNED_BYTE&&(xe=n.RGBA8UI),ve===n.UNSIGNED_SHORT&&(xe=n.RGBA16UI),ve===n.UNSIGNED_INT&&(xe=n.RGBA32UI),ve===n.BYTE&&(xe=n.RGBA8I),ve===n.SHORT&&(xe=n.RGBA16I),ve===n.INT&&(xe=n.RGBA32I)),P===n.RGB&&(ve===n.UNSIGNED_SHORT&&Ye&&(xe=Ye.RGB16_EXT),ve===n.SHORT&&Ye&&(xe=Ye.RGB16_SNORM_EXT),ve===n.UNSIGNED_INT_5_9_9_9_REV&&(xe=n.RGB9_E5),ve===n.UNSIGNED_INT_10F_11F_11F_REV&&(xe=n.R11F_G11F_B10F)),P===n.RGBA){let we=Ke?Da:nn.getTransfer(Ce);ve===n.FLOAT&&(xe=n.RGBA32F),ve===n.HALF_FLOAT&&(xe=n.RGBA16F),ve===n.UNSIGNED_BYTE&&(xe=we===gn?n.SRGB8_ALPHA8:n.RGBA8),ve===n.UNSIGNED_SHORT&&Ye&&(xe=Ye.RGBA16_EXT),ve===n.SHORT&&Ye&&(xe=Ye.RGBA16_SNORM_EXT),ve===n.UNSIGNED_SHORT_4_4_4_4&&(xe=n.RGBA4),ve===n.UNSIGNED_SHORT_5_5_5_1&&(xe=n.RGB5_A1)}return(xe===n.R16F||xe===n.R32F||xe===n.RG16F||xe===n.RG32F||xe===n.RGBA16F||xe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function x(G,P){let ve;return G?P===null||P===cs||P===Qr?ve=n.DEPTH24_STENCIL8:P===Zi?ve=n.DEPTH32F_STENCIL8:P===Vo&&(ve=n.DEPTH24_STENCIL8,Ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===cs||P===Qr?ve=n.DEPTH_COMPONENT24:P===Zi?ve=n.DEPTH_COMPONENT32F:P===Vo&&(ve=n.DEPTH_COMPONENT16),ve}function C(G,P){return T(G)===!0||G.isFramebufferTexture&&G.minFilter!==oi&&G.minFilter!==yi?Math.log2(Math.max(P.width,P.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?P.mipmaps.length:1}function F(G){let P=new WeakRef(G);i.get(G).__ref=P,v.add(P),E.register(G,P,P)}function B(G){let P=i.get(G).__ref;P!==void 0&&(v.delete(P),E.unregister(P))}function X(G){he(G.target)}function ie(G){N(G.target)}function he(G){G.removeEventListener("dispose",X),B(G),Y(G),G.isVideoTexture&&u.delete(G),G.isHTMLTexture&&h.delete(G)}function N(G){G.removeEventListener("dispose",ie),B(G),oe(G)}function q(){for(let G of v){let P=G.deref();P!==void 0&&(P.isRenderTarget===!0?N(P):he(P))}v.clear(),h.clear()}function Y(G){let P=i.get(G);if(P.__webglInit===void 0)return;let ve=G.source,Re=p.get(ve);if(Re){let Ce=Re[P.__cacheKey];Ce.usedTimes--,Ce.usedTimes===0&&J(G),Object.keys(Re).length===0&&p.delete(ve)}i.remove(G)}function J(G){let P=i.get(G);n.deleteTexture(P.__webglTexture);let ve=G.source,Re=p.get(ve);delete Re[P.__cacheKey],o.memory.textures--}function oe(G){let P=i.get(G);P.__depthDisposeCallback&&P.__depthDisposeCallback();let ve=G.depthTexture;if(ve&&ve.renderTarget===G&&he(ve),G.isWebGLCubeRenderTarget)for(let Ce=0;Ce<6;Ce++){if(Array.isArray(P.__webglFramebuffer[Ce]))for(let Ke=0;Ke<P.__webglFramebuffer[Ce].length;Ke++)n.deleteFramebuffer(P.__webglFramebuffer[Ce][Ke]);else n.deleteFramebuffer(P.__webglFramebuffer[Ce]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[Ce])}else{if(Array.isArray(P.__webglFramebuffer))for(let Ce=0;Ce<P.__webglFramebuffer.length;Ce++)n.deleteFramebuffer(P.__webglFramebuffer[Ce]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let Ce=0;Ce<P.__webglColorRenderbuffer.length;Ce++)P.__webglColorRenderbuffer[Ce]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[Ce]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Re=G.textures;for(let Ce=0,Ke=Re.length;Ce<Ke;Ce++){let Ye=i.get(Re[Ce]);Ye.__webglTexture&&(n.deleteTexture(Ye.__webglTexture),o.memory.textures--),i.remove(Re[Ce])}i.remove(G)}let ae=0;function ne(){ae=0}function Z(){return ae}function le(G){ae=G}function $(){let G=ae;return G>=s.maxTextures&&Ct("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),ae+=1,G}function W(G){let P=[];return P.push(G.wrapS),P.push(G.wrapT),P.push(G.wrapR||0),P.push(G.magFilter),P.push(G.minFilter),P.push(G.anisotropy),P.push(G.internalFormat),P.push(G.format),P.push(G.type),P.push(G.generateMipmaps),P.push(G.mipmapsAutoUpdate),P.push(G.premultiplyAlpha),P.push(G.flipY),P.push(G.unpackAlignment),P.push(G.colorSpace),P.join()}function pe(G,P){let ve=i.get(G);if(G.isVideoTexture&&hn(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ve.__version!==G.version){let Re=G.image;if(Re===null)Ct("WebGLRenderer: Texture marked for update but no image data found.");else if(Re.complete===!1)Ct("WebGLRenderer: Texture marked for update but image is incomplete");else{He(ve,G,P);return}}else G.isExternalTexture&&(ve.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ve.__webglTexture,n.TEXTURE0+P)}function te(G,P){let ve=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ve.__version!==G.version){He(ve,G,P);return}else G.isExternalTexture&&(ve.__webglTexture=G.sourceTexture?G.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ve.__webglTexture,n.TEXTURE0+P)}function ye(G,P){let ve=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ve.__version!==G.version){He(ve,G,P);return}t.bindTexture(n.TEXTURE_3D,ve.__webglTexture,n.TEXTURE0+P)}function ke(G,P){let ve=i.get(G);if(G.version>0&&ve.__version!==G.version){et(ve,G,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture,n.TEXTURE0+P)}let nt={[Uc]:n.REPEAT,[ps]:n.CLAMP_TO_EDGE,[Fc]:n.MIRRORED_REPEAT},Gt={[oi]:n.NEAREST,[yp]:n.NEAREST_MIPMAP_NEAREST,[vl]:n.NEAREST_MIPMAP_LINEAR,[yi]:n.LINEAR,[fu]:n.LINEAR_MIPMAP_NEAREST,[Ys]:n.LINEAR_MIPMAP_LINEAR},ot={[bp]:n.NEVER,[O0]:n.ALWAYS,[Sp]:n.LESS,[F0]:n.LEQUAL,[wp]:n.EQUAL,[B0]:n.GEQUAL,[Ep]:n.GREATER,[Tp]:n.NOTEQUAL};function Mt(G,P){if(P.type===Zi&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===yi||P.magFilter===fu||P.magFilter===vl||P.magFilter===Ys||P.minFilter===yi||P.minFilter===fu||P.minFilter===vl||P.minFilter===Ys)&&Ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,nt[P.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,nt[P.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,nt[P.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,Gt[P.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,Gt[P.minFilter]),P.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,ot[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===oi||P.minFilter!==vl&&P.minFilter!==Ys||P.type===Zi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let ve=e.get("EXT_texture_filter_anisotropic");n.texParameterf(G,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Et(G,P){let ve=!1;G.__webglInit===void 0&&(G.__webglInit=!0,P.addEventListener("dispose",X),F(P));let Re=P.source,Ce=p.get(Re);Ce===void 0&&(Ce={},p.set(Re,Ce));let Ke=W(P);if(Ke!==G.__cacheKey){Ce[Ke]===void 0&&(Ce[Ke]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ve=!0),Ce[Ke].usedTimes++;let Ye=Ce[G.__cacheKey];Ye!==void 0&&(Ce[G.__cacheKey].usedTimes--,Ye.usedTimes===0&&J(P)),G.__cacheKey=Ke,G.__webglTexture=Ce[Ke].texture}return ve}function Ae(G,P,ve){return Math.floor(Math.floor(G/ve)/P)}function Ze(G,P,ve,Re){let Ke=G.updateRanges;if(Ke.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,ve,Re,P.data);else{Ke.sort((j,Me)=>j.start-Me.start);let Ye=0;for(let j=1;j<Ke.length;j++){let Me=Ke[Ye],ue=Ke[j],Oe=Me.start+Me.count,Ge=Ae(ue.start,P.width,4),Xe=Ae(Me.start,P.width,4);ue.start<=Oe+1&&Ge===Xe&&Ae(ue.start+ue.count-1,P.width,4)===Ge?Me.count=Math.max(Me.count,ue.start+ue.count-Me.start):(++Ye,Ke[Ye]=ue)}Ke.length=Ye+1;let xe=t.getParameter(n.UNPACK_ROW_LENGTH),we=t.getParameter(n.UNPACK_SKIP_PIXELS),$e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let j=0,Me=Ke.length;j<Me;j++){let ue=Ke[j],Oe=Math.floor(ue.start/4),Ge=Math.ceil(ue.count/4),Xe=Oe%P.width,dt=Math.floor(Oe/P.width),It=Ge,Ve=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,dt),t.texSubImage2D(n.TEXTURE_2D,0,Xe,dt,It,Ve,ve,Re,P.data)}G.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,xe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,we),t.pixelStorei(n.UNPACK_SKIP_ROWS,$e)}}function He(G,P,ve){let Re=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Re=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Re=n.TEXTURE_3D);let Ce=Et(G,P),Ke=P.source;t.bindTexture(Re,G.__webglTexture,n.TEXTURE0+ve);let Ye=i.get(Ke);if(Ke.version!==Ye.__version||Ce===!0){if(t.activeTexture(n.TEXTURE0+ve),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let Ve=nn.getPrimaries(nn.workingColorSpace),xt=P.colorSpace===Zs?null:nn.getPrimaries(P.colorSpace),Ot=P.colorSpace===Zs||Ve===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let we=b(P.image,!1,s.maxTextureSize);we=vt(P,we);let $e=r.convert(P.format,P.colorSpace),j=r.convert(P.type),Me=I(P.internalFormat,$e,j,P.normalized,P.colorSpace,P.isVideoTexture);Mt(Re,P);let ue,Oe=P.mipmaps,Ge=P.isVideoTexture!==!0,Xe=Ye.__version===void 0||Ce===!0,dt=Ke.dataReady,It=C(P,we);if(P.isDepthTexture)Me=x(P.format===Ks,P.type),Xe&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,Me,we.width,we.height):t.texImage2D(n.TEXTURE_2D,0,Me,we.width,we.height,0,$e,j,null));else if(P.isDataTexture)if(Oe.length>0){Ge&&Xe&&t.texStorage2D(n.TEXTURE_2D,It,Me,Oe[0].width,Oe[0].height);for(let Ve=0,xt=Oe.length;Ve<xt;Ve++)ue=Oe[Ve],Ge?dt&&t.texSubImage2D(n.TEXTURE_2D,Ve,0,0,ue.width,ue.height,$e,j,ue.data):t.texImage2D(n.TEXTURE_2D,Ve,Me,ue.width,ue.height,0,$e,j,ue.data);P.generateMipmaps=!1}else Ge?(Xe&&t.texStorage2D(n.TEXTURE_2D,It,Me,we.width,we.height),dt&&Ze(P,we,$e,j)):t.texImage2D(n.TEXTURE_2D,0,Me,we.width,we.height,0,$e,j,we.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ge&&Xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,It,Me,Oe[0].width,Oe[0].height,we.depth);for(let Ve=0,xt=Oe.length;Ve<xt;Ve++)if(ue=Oe[Ve],P.format!==us)if($e!==null)if(Ge){if(dt)if(P.layerUpdates.size>0){let Ot=Z0(ue.width,ue.height,P.format,P.type);for(let Ne of P.layerUpdates){let dn=ue.data.subarray(Ne*Ot/ue.data.BYTES_PER_ELEMENT,(Ne+1)*Ot/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ve,0,0,Ne,ue.width,ue.height,1,$e,dn)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ve,0,0,0,ue.width,ue.height,we.depth,$e,ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ve,Me,ue.width,ue.height,we.depth,0,ue.data,0,0);else Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?dt&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ve,0,0,0,ue.width,ue.height,we.depth,$e,j,ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ve,Me,ue.width,ue.height,we.depth,0,$e,j,ue.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Ge&&Xe&&t.texStorage2D(n.TEXTURE_2D,It,Me,Oe[0].width,Oe[0].height);for(let Ve=0,xt=Oe.length;Ve<xt;Ve++)ue=Oe[Ve],P.format!==us?$e!==null?Ge?dt&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ve,0,0,ue.width,ue.height,$e,ue.data):t.compressedTexImage2D(n.TEXTURE_2D,Ve,Me,ue.width,ue.height,0,ue.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?dt&&t.texSubImage2D(n.TEXTURE_2D,Ve,0,0,ue.width,ue.height,$e,j,ue.data):t.texImage2D(n.TEXTURE_2D,Ve,Me,ue.width,ue.height,0,$e,j,ue.data)}else if(P.isDataArrayTexture)if(Ge){if(Xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,It,Me,we.width,we.height,we.depth),dt)if(P.layerUpdates.size>0){let Ve=Z0(we.width,we.height,P.format,P.type);for(let xt of P.layerUpdates){let Ot=we.data.subarray(xt*Ve/we.data.BYTES_PER_ELEMENT,(xt+1)*Ve/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xt,we.width,we.height,1,$e,j,Ot)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,$e,j,we.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,we.width,we.height,we.depth,0,$e,j,we.data);else if(P.isData3DTexture)Ge?(Xe&&t.texStorage3D(n.TEXTURE_3D,It,Me,we.width,we.height,we.depth),dt&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,$e,j,we.data)):t.texImage3D(n.TEXTURE_3D,0,Me,we.width,we.height,we.depth,0,$e,j,we.data);else if(P.isFramebufferTexture){if(Xe)if(Ge)t.texStorage2D(n.TEXTURE_2D,It,Me,we.width,we.height);else{let Ve=we.width,xt=we.height;for(let Ot=0;Ot<It;Ot++)t.texImage2D(n.TEXTURE_2D,Ot,Me,Ve,xt,0,$e,j,null),Ve>>=1,xt>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in n){let Ve=n.canvas;if(Ve.hasAttribute("layoutsubtree")||Ve.setAttribute("layoutsubtree","true"),we.parentNode!==Ve){Ve.appendChild(we),h.add(P),Ve.onpaint=xt=>{let Ot=xt.changedElements;for(let Ne of h)Ot.includes(Ne.image)&&(Ne.needsUpdate=!0)},Ve.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,we);else{let Ot=n.RGBA,Ne=n.RGBA,dn=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ot,Ne,dn,we)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(Ge&&Xe){let Ve=Tt(Oe[0]);t.texStorage2D(n.TEXTURE_2D,It,Me,Ve.width,Ve.height)}for(let Ve=0,xt=Oe.length;Ve<xt;Ve++)ue=Oe[Ve],Ge?dt&&t.texSubImage2D(n.TEXTURE_2D,Ve,0,0,$e,j,ue):t.texImage2D(n.TEXTURE_2D,Ve,Me,$e,j,ue);P.generateMipmaps=!1}else if(Ge){if(Xe){let Ve=Tt(we);t.texStorage2D(n.TEXTURE_2D,It,Me,Ve.width,Ve.height)}dt&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,$e,j,we)}else t.texImage2D(n.TEXTURE_2D,0,Me,$e,j,we);T(P)&&P.mipmapsAutoUpdate===!0&&M(Re),Ye.__version=Ke.version,P.onUpdate&&P.onUpdate(P)}G.__version=P.version}function et(G,P,ve){if(P.image.length!==6)return;let Re=Et(G,P),Ce=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+ve);let Ke=i.get(Ce);if(Ce.version!==Ke.__version||Re===!0){t.activeTexture(n.TEXTURE0+ve);let Ye=nn.getPrimaries(nn.workingColorSpace),xe=P.colorSpace===Zs?null:nn.getPrimaries(P.colorSpace),we=P.colorSpace===Zs||Ye===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let $e=P.isCompressedTexture||P.image[0].isCompressedTexture,j=P.image[0]&&P.image[0].isDataTexture,Me=[];for(let Ne=0;Ne<6;Ne++)!$e&&!j?Me[Ne]=b(P.image[Ne],!0,s.maxCubemapSize):Me[Ne]=j?P.image[Ne].image:P.image[Ne],Me[Ne]=vt(P,Me[Ne]);let ue=Me[0],Oe=r.convert(P.format,P.colorSpace),Ge=r.convert(P.type),Xe=I(P.internalFormat,Oe,Ge,P.normalized,P.colorSpace),dt=P.isVideoTexture!==!0,It=Ke.__version===void 0||Re===!0,Ve=Ce.dataReady,xt=C(P,ue);Mt(n.TEXTURE_CUBE_MAP,P);let Ot;if(P.isDepthTexture){if(Xe=x(P.format===Ks,P.type),It)if(dt)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Xe,ue.width,ue.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Xe,ue.width,ue.height,0,Oe,Ge,null)}else if($e){dt&&It&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Xe,ue.width,ue.height);for(let Ne=0;Ne<6;Ne++){Ot=Me[Ne].mipmaps;for(let dn=0;dn<Ot.length;dn++){let On=Ot[dn];P.format!==us?Oe!==null?dt?Ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dn,0,0,On.width,On.height,Oe,On.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dn,Xe,On.width,On.height,0,On.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dn,0,0,On.width,On.height,Oe,Ge,On.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dn,Xe,On.width,On.height,0,Oe,Ge,On.data)}}}else{if(Ot=P.mipmaps,dt&&It){Ot.length>0&&xt++;let Ne=Tt(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Xe,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(j){dt?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Me[Ne].width,Me[Ne].height,Oe,Ge,Me[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Xe,Me[Ne].width,Me[Ne].height,0,Oe,Ge,Me[Ne].data);for(let dn=0;dn<Ot.length;dn++){let Hi=Ot[dn].image[Ne].image;dt?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dn+1,0,0,Hi.width,Hi.height,Oe,Ge,Hi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dn+1,Xe,Hi.width,Hi.height,0,Oe,Ge,Hi.data)}}else{dt?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Oe,Ge,Me[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Xe,Oe,Ge,Me[Ne]);for(let dn=0;dn<Ot.length;dn++){let On=Ot[dn];dt?Ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dn+1,0,0,Oe,Ge,On.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dn+1,Xe,Oe,Ge,On.image[Ne])}}}T(P)&&P.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Ke.__version=Ce.version,P.onUpdate&&P.onUpdate(P)}G.__version=P.version}function ze(G,P,ve,Re,Ce,Ke){let Ye=r.convert(ve.format,ve.colorSpace),xe=r.convert(ve.type),we=I(ve.internalFormat,Ye,xe,ve.normalized,ve.colorSpace),$e=i.get(P),j=i.get(ve);if(j.__renderTarget=P,!$e.__hasExternalTextures){let Me=Math.max(1,P.width>>Ke),ue=Math.max(1,P.height>>Ke);Ce===n.TEXTURE_3D||Ce===n.TEXTURE_2D_ARRAY?t.texImage3D(Ce,Ke,we,Me,ue,P.depth,0,Ye,xe,null):t.texImage2D(Ce,Ke,we,Me,ue,0,Ye,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,G),Qe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,Ce,j.__webglTexture,0,un(P)):(Ce===n.TEXTURE_2D||Ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Re,Ce,j.__webglTexture,Ke),t.bindFramebuffer(n.FRAMEBUFFER,null)}function St(G,P,ve){if(n.bindRenderbuffer(n.RENDERBUFFER,G),P.depthBuffer){let Re=P.depthTexture,Ce=Re&&Re.isDepthTexture?Re.type:null,Ke=x(P.stencilBuffer,Ce),Ye=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Qe(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,un(P),Ke,P.width,P.height):ve?n.renderbufferStorageMultisample(n.RENDERBUFFER,un(P),Ke,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ke,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ye,n.RENDERBUFFER,G)}else{let Re=P.textures;for(let Ce=0;Ce<Re.length;Ce++){let Ke=Re[Ce],Ye=r.convert(Ke.format,Ke.colorSpace),xe=r.convert(Ke.type),we=I(Ke.internalFormat,Ye,xe,Ke.normalized,Ke.colorSpace);Qe(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,un(P),we,P.width,P.height):ve?n.renderbufferStorageMultisample(n.RENDERBUFFER,un(P),we,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,we,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ct(G,P,ve){let Re=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,G),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ce=i.get(P.depthTexture);Ce.__renderTarget=P;let Ke=Re?P.depthTexture.image[0]:P.depthTexture.image;(!Ce.__webglTexture||Ke.width!==P.width||Ke.height!==P.height)&&(Ke.width=P.width,Ke.height=P.height,P.depthTexture.needsUpdate=!0),Re?ke(P.depthTexture,0):pe(P.depthTexture,0);let Ye=Ce.__webglTexture,xe=un(P),we=Re?n.TEXTURE_CUBE_MAP_POSITIVE_X+ve:n.TEXTURE_2D,$e=P.depthTexture.format===Ks?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===ks)Qe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$e,we,Ye,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,$e,we,Ye,0);else if(P.depthTexture.format===Ks)Qe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$e,we,Ye,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,$e,we,Ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(G){let P=i.get(G),ve=G.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==G.depthTexture){let Re=G.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Re){let Ce=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Re.removeEventListener("dispose",Ce)};Re.addEventListener("dispose",Ce),P.__depthDisposeCallback=Ce}P.__boundDepthTexture=Re}if(G.depthTexture&&!P.__autoAllocateDepthBuffer)if(ve)for(let Re=0;Re<6;Re++)ct(P.__webglFramebuffer[Re],G,Re);else G.texture.mipmaps.length>0?ct(P.__webglFramebuffer[0],G,0):ct(P.__webglFramebuffer,G,0);else if(ve){P.__webglDepthbuffer=[];for(let Re=0;Re<6;Re++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[Re]),P.__webglDepthbuffer[Re]===void 0)P.__webglDepthbuffer[Re]=n.createRenderbuffer(),St(P.__webglDepthbuffer[Re],G,!1);else{let Ce=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ke=P.__webglDepthbuffer[Re];n.bindRenderbuffer(n.RENDERBUFFER,Ke),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,Ke)}}else if(G.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),St(P.__webglDepthbuffer,G,!1);else{let Ce=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ke=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ke),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,Ke)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(G,P,ve){let Re=i.get(G);P!==void 0&&ze(Re.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ve!==void 0&&Bt(G)}function $t(G){let P=G.texture,ve=i.get(G),Re=i.get(P);G.addEventListener("dispose",ie),F(G);let Ce=G.textures,Ke=G.isWebGLCubeRenderTarget===!0,Ye=Ce.length>1;if(Ye||(Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture()),Re.__version=P.version,o.memory.textures++),Ke){ve.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(P.mipmaps.length>0){ve.__webglFramebuffer[xe]=[];for(let we=0;we<P.mipmaps.length;we++)ve.__webglFramebuffer[xe][we]=n.createFramebuffer()}else ve.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(P.mipmaps.length>0){ve.__webglFramebuffer=[];for(let xe=0;xe<P.mipmaps.length;xe++)ve.__webglFramebuffer[xe]=n.createFramebuffer()}else ve.__webglFramebuffer=n.createFramebuffer();if(Ye)for(let xe=0,we=Ce.length;xe<we;xe++){let $e=i.get(Ce[xe]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),o.memory.textures++)}if(G.samples>0&&Qe(G)===!1){ve.__webglMultisampledFramebuffer=n.createFramebuffer(),ve.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer);for(let xe=0;xe<Ce.length;xe++){let we=Ce[xe];ve.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let $e=r.convert(we.format,we.colorSpace),j=r.convert(we.type),Me=I(we.internalFormat,$e,j,we.normalized,we.colorSpace,G.isXRRenderTarget===!0),ue=un(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,Me,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ve.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(ve.__webglDepthRenderbuffer=n.createRenderbuffer(),St(ve.__webglDepthRenderbuffer,G,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ke){t.bindTexture(n.TEXTURE_CUBE_MAP,Re.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,P);for(let xe=0;xe<6;xe++)if(P.mipmaps.length>0)for(let we=0;we<P.mipmaps.length;we++)ze(ve.__webglFramebuffer[xe][we],G,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,we);else ze(ve.__webglFramebuffer[xe],G,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);T(P)?M(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Ye){for(let xe=0,we=Ce.length;xe<we;xe++){let $e=Ce[xe],j=i.get($e),Me=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Me=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,j.__webglTexture),Mt(Me,$e),ze(ve.__webglFramebuffer,G,$e,n.COLOR_ATTACHMENT0+xe,Me,0),T($e)&&M(Me)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(xe=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,Re.__webglTexture),Mt(xe,P),P.mipmaps.length>0)for(let we=0;we<P.mipmaps.length;we++)ze(ve.__webglFramebuffer[we],G,P,n.COLOR_ATTACHMENT0,xe,we);else ze(ve.__webglFramebuffer,G,P,n.COLOR_ATTACHMENT0,xe,0);T(P)?M(xe):P.mipmaps.length>0&&n.texParameteri(xe,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}G.depthBuffer&&Bt(G)}function re(G){let P=G.textures;for(let ve=0,Re=P.length;ve<Re;ve++){let Ce=P[ve];if(T(Ce)&&Ce.mipmapsAutoUpdate===!0){let Ke=R(G),Ye=i.get(Ce).__webglTexture;t.bindTexture(Ke,Ye),M(Ke),t.unbindTexture()}}}let En=[];function Rt(G){if(G.samples>0){if(Qe(G)===!1){let P=G.textures,ve=G.width,Re=G.height,Ce=n.COLOR_BUFFER_BIT,Ke=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ye=i.get(G),xe=P.length>1;if(xe)for(let $e=0;$e<P.length;$e++)t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let $e=0;$e<P.length;$e++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(Ce|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(Ce|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[$e]);let j=i.get(P[$e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,ve,Re,0,0,ve,Re,Ce,n.NEAREST),c===!0&&(En.length=0,En.push(n.COLOR_ATTACHMENT0+$e),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&En.push(Ke),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,En))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let $e=0;$e<P.length;$e++){t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[$e]);let j=i.get(P[$e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.TEXTURE_2D,j,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&c){let P=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function un(G){return Math.min(s.maxSamples,G.samples)}function Qe(G){let P=i.get(G);return G.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function hn(G){let P=o.render.frame;u.get(G)!==P&&(u.set(G,P),G.update())}function vt(G,P){let ve=G.colorSpace,Re=G.format,Ce=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ve!==La&&ve!==Zs&&(nn.getTransfer(ve)===gn?(Re!==us||Ce!==Ai)&&Ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",ve)),P}function Tt(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(l.width=G.naturalWidth||G.width,l.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(l.width=G.displayWidth,l.height=G.displayHeight):(l.width=G.width,l.height=G.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=ne,this.getTextureUnits=Z,this.setTextureUnits=le,this.setTexture2D=pe,this.setTexture2DArray=te,this.setTexture3D=ye,this.setTextureCube=ke,this.rebindTextures=Vt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Qe,this.dispose=q}function G2(n,e){function t(i,s=Zs){let r,o=nn.getTransfer(s);if(i===Ai)return n.UNSIGNED_BYTE;if(i===mu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===L0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===D0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===I0)return n.BYTE;if(i===P0)return n.SHORT;if(i===Vo)return n.UNSIGNED_SHORT;if(i===pu)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===Zi)return n.FLOAT;if(i===jn)return n.HALF_FLOAT;if(i===N0)return n.ALPHA;if(i===U0)return n.RGB;if(i===us)return n.RGBA;if(i===ks)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===xu)return n.RED;if(i===yu)return n.RED_INTEGER;if(i===_r)return n.RG;if(i===vu)return n.RG_INTEGER;if(i===_u)return n.RGBA_INTEGER;if(i===_l||i===Ml||i===bl||i===Sl)if(o===gn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mu||i===bu||i===Su||i===wu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eu||i===Tu||i===Au||i===Ru||i===Cu||i===wl||i===Iu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Eu||i===Tu)return o===gn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Au)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ru)return r.COMPRESSED_R11_EAC;if(i===Cu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wl)return r.COMPRESSED_RG11_EAC;if(i===Iu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pu||i===Lu||i===Du||i===Nu||i===Uu||i===Fu||i===Bu||i===Ou||i===zu||i===ku||i===Hu||i===Gu||i===Vu||i===Wu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Du)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ou)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ku)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wu)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qu||i===Xu||i===Yu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===qu)return o===gn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ku||i===Zu||i===El||i===Ju)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ku)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ju)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var V2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W2=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Sn({vertexShader:V2,fragmentShader:W2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new qr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends gs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,v=null,E=typeof XRWebGLBinding<"u",m=new cd,f={},b=t.getContextAttributes(),T=null,M=null,R=[],I=[],x=new Ie,C=null,F=null,B=new ri;B.viewport=new Bn;let X=new ri;X.viewport=new Bn;let ie=[B,X],he=new uu,N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let pe=R[W];return pe===void 0&&(pe=new Do,R[W]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(W){let pe=R[W];return pe===void 0&&(pe=new Do,R[W]=pe),pe.getGripSpace()},this.getHand=function(W){let pe=R[W];return pe===void 0&&(pe=new Do,R[W]=pe),pe.getHandSpace()};function Y(W){let pe=I.indexOf(W.inputSource);if(pe===-1)return;let te=R[pe];te!==void 0&&(te.update(W.inputSource,W.frame,l||o),te.dispatchEvent({type:W.type,data:W.inputSource}))}function J(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",oe);for(let W=0;W<R.length;W++){let pe=I[W];pe!==null&&(I[W]=null,R[W].disconnect(pe))}N=null,q=null,m.reset();for(let W in f)delete f[W];if(e.setRenderTarget(T),p=null,d=null,h=null,s=null,M=null,$.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(x.width,x.height,!1),F!==null){let W=F.camera;W.fov=F.fov,W.zoom=F.zoom,W.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&Ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&E&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",J),s.addEventListener("inputsourceschange",oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(x),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ye=null,ke=null;b.depth&&(ke=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=b.stencil?Ks:ks,ye=b.stencil?Qr:cs);let nt={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Wn(d.textureWidth,d.textureHeight,{format:us,type:Ai,depthTexture:new Gs(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Wn(p.framebufferWidth,p.framebufferHeight,{format:us,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(W){for(let pe=0;pe<W.removed.length;pe++){let te=W.removed[pe],ye=I.indexOf(te);ye>=0&&(I[ye]=null,R[ye].disconnect(te))}for(let pe=0;pe<W.added.length;pe++){let te=W.added[pe],ye=I.indexOf(te);if(ye===-1){for(let nt=0;nt<R.length;nt++)if(nt>=I.length){I.push(te),ye=nt;break}else if(I[nt]===null){I[nt]=te,ye=nt;break}if(ye===-1)break}let ke=R[ye];ke&&ke.connect(te)}}function ae(W,pe){pe===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(pe.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let pe=W.near,te=W.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(te=m.depthFar)),he.near=X.near=B.near=pe,he.far=X.far=B.far=te,(N!==he.near||q!==he.far)&&(s.updateRenderState({depthNear:he.near,depthFar:he.far}),N=he.near,q=he.far),he.layers.mask=W.layers.mask|6,B.layers.mask=he.layers.mask&-5,X.layers.mask=he.layers.mask&-3;let ye=W.parent,ke=he.cameras;ae(he,ye);for(let nt=0;nt<ke.length;nt++)ae(ke[nt],ye);he.projectionMatrix.copy(B.projectionMatrix),he.projectionMatrixInverse.copy(B.projectionMatrixInverse),F===null&&W.isPerspectiveCamera&&(F={camera:W,fov:W.fov,zoom:W.zoom}),ne(W,he,ye)};function ne(W,pe,te){te===null?W.matrix.copy(pe.matrixWorld):(W.matrix.copy(te.matrixWorld),W.matrix.invert(),W.matrix.multiply(pe.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(pe.projectionMatrix),W.projectionMatrixInverse.copy(pe.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Po*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return he},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(he)},this.getCameraTexture=function(W){return f[W]};let Z=null;function le(W,pe){if(u=pe.getViewerPose(l||o),v=pe,u!==null){let te=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ye=!1;te.length!==he.cameras.length&&(he.cameras.length=0,ye=!0);for(let ot=0;ot<te.length;ot++){let Mt=te[ot],Et=null;if(p!==null)Et=p.getViewport(Mt);else{let Ze=h.getViewSubImage(d,Mt);Et=Ze.viewport,ot===0&&(e.setRenderTargetTextures(M,Ze.colorTexture,Ze.depthStencilTexture),e.setRenderTarget(M))}let Ae=ie[ot];Ae===void 0&&(Ae=new ri,Ae.layers.enable(ot),Ae.viewport=new Bn,ie[ot]=Ae),Ae.matrix.fromArray(Mt.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Mt.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Et.x,Et.y,Et.width,Et.height),ot===0&&(he.matrix.copy(Ae.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale)),ye===!0&&he.cameras.push(Ae)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){h=i.getBinding();let ot=h.getDepthInformation(te[0]);ot&&ot.isValid&&ot.texture&&m.init(ot,s.renderState)}if(ke&&ke.includes("camera-access")&&E){e.state.unbindTexture(),h=i.getBinding();for(let ot=0;ot<te.length;ot++){let Mt=te[ot].camera;if(Mt){let Et=f[Mt];Et||(Et=new Ya,f[Mt]=Et);let Ae=h.getCameraImage(Mt);Et.sourceTexture=Ae}}}}for(let te=0;te<R.length;te++){let ye=I[te],ke=R[te];ye!==null&&ke!==void 0&&ke.update(ye,pe,l||o)}Z&&Z(W,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),v=null}let $=new om;$.setAnimationLoop(le),this.setAnimationLoop=function(W){Z=W},this.dispose=function(){}}},q2=new _n,gm=new Ht;gm.set(-1,0,0,0,1,0,0,0,1);function X2(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,X0(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,T,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),v(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),E(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,b,T):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ci&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ci&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=e.get(f),T=b.envMap,M=b.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(q2.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gm),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,b,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ci&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function E(m,f){let b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Y2(n,e,t,i){let s={},r={};function o(b,T){let M=T.program;i.uniformBlockBinding(b,M,s[b.id])}function a(b,T){let M=s[b.id];M===void 0&&(v(b),M=c(b),s[b.id]=M,b.addEventListener("dispose",m));let R=T.program;i.updateUBOMapping(b,R);let I=e.render.frame;r[b.id]!==I&&(l(b),r[b.id]=I)}function c(b){let T=n.createBuffer(),M=b.__size,R=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(b){let T=s[b.id],M=b.uniforms,R=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let I=0,x=M.length;I<x;I++){let C=M[I];if(Array.isArray(C))for(let F=0,B=C.length;F<B;F++)u(C[F],I,F,R);else u(C,I,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,T,M,R){if(d(b,T,M,R)===!0){let I=b.__offset,x=b.value;if(Array.isArray(x)){let C=0;for(let F=0;F<x.length;F++){let B=x[F],X=E(B,!0);h(B,b.__data,C),C+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,I,b.__data)}}function h(b,T,M){typeof b=="number"||typeof b=="boolean"?T[M]=b:b.isMatrix3?(T[M]=b.elements[0],T[M+1]=b.elements[1],T[M+2]=b.elements[2],T[M+3]=0,T[M+4]=b.elements[3],T[M+5]=b.elements[4],T[M+6]=b.elements[5],T[M+7]=0,T[M+8]=b.elements[6],T[M+9]=b.elements[7],T[M+10]=b.elements[8],T[M+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-M),M):b.toArray(T,M)}function d(b,T,M,R){let I=b.value,x=T+"_"+M;if(Array.isArray(I)){R[x]===void 0&&(R[x]=[]);let C=R[x],F=!1;for(let B=0;B<I.length;B++)p(I[B],C,B)===!0&&(F=!0);return F}return p(I,R,x)}function p(b,T,M){if(T[M]===void 0)return typeof b=="number"||typeof b=="boolean"?T[M]=b:ArrayBuffer.isView(b)?T[M]=b.slice():T[M]=b.clone(),!0;{let R=T[M];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return T[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function v(b){let T=b.uniforms,M=0,R=16;for(let x=0,C=T.length;x<C;x++){let F=Array.isArray(T[x])?T[x]:[T[x]];for(let B=0,X=F.length;B<X;B++){let ie=F[B],he=Array.isArray(ie.value)?ie.value:[ie.value],N=Array.isArray(T[x])||Array.isArray(ie.value),q=M;for(let J=0,oe=he.length;J<oe;J++){let ae=he[J],ne=E(ae,N),Z=M%R,le=Z%ne.boundary,$=Z+le;M+=le,$!==0&&R-$<ne.storage&&(M+=R-$),J===0&&(q=M),M+=ne.storage}let Y=ie.type==="int"?Int32Array:ie.type==="uint"?Uint32Array:Float32Array;ie.__data=new Y((M-q)/Float32Array.BYTES_PER_ELEMENT),ie.__offset=q}}let I=M%R;return I>0&&(M+=R-I),b.__size=M,b.__cache={},this}function E(b,T){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Ct("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(b){let T=b.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:f}}var K2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ss=null;function Z2(){return Ss===null&&(Ss=new Ga(K2,16,16,_r,jn),Ss.name="DFG_LUT",Ss.minFilter=yi,Ss.magFilter=yi,Ss.wrapS=ps,Ss.wrapT=ps,Ss.generateMipmaps=!1,Ss.needsUpdate=!0),Ss}var th=class{constructor(e={}){let{canvas:t=Ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ai}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;let E=p,m=new Set([_u,vu,yu]),f=new Set([Ai,cs,Vo,Qr,mu,gu]),b=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,I=null,x=[],C=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,X=!1,ie=null,he=null,N=null,q=null;this._outputColorSpace=zn;let Y=0,J=0,oe=null,ae=-1,ne=null,Z=new Bn,le=new Bn,$=null,W=new Ue(0),pe=0,te=t.width,ye=t.height,ke=1,nt=null,Gt=null,ot=new Bn(0,0,te,ye),Mt=new Bn(0,0,te,ye),Et=!1,Ae=new dr,Ze=new Gc,He=!1,et=!1,ze=new _n,St=new D,ct=new Bn,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function $t(){return oe===null?ke:1}let re=i;function En(A,V){return t.getContext(A,V)}let Rt,un,Qe,hn,vt,Tt,G,P,ve,Re,Ce,Ke,Ye,xe,we,$e,j,Me,ue,Oe,Ge,Xe,dt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",Ot,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),re===null){let V="webgl2";if(re=En(V,A),re===null)throw En(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(A){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",Ot,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Ut("WebGLRenderer: "+A.message),A}function It(){Rt=new o_(re),Rt.init(),Ge=new G2(re,Rt),un=new Zv(re,Rt,e,Ge),Qe=new k2(re,Rt),un.reversedDepthBuffer&&d&&Qe.buffers.depth.setReversed(!0),he=re.createFramebuffer(),N=re.createFramebuffer(),q=re.createFramebuffer(),hn=new c_(re),vt=new T2,Tt=new H2(re,Rt,Qe,vt,un,Ge,hn),G=new r_(B),P=new hx(re),Xe=new Yv(re,P),ve=new a_(re,P,hn,Xe),Re=new h_(re,ve,P,Xe,hn),Me=new u_(re,un,Tt),we=new Jv(vt),Ce=new E2(B,G,Rt,un,Xe,we),Ke=new X2(B,vt),Ye=new R2,xe=new N2(Rt),j=new Xv(B,G,Qe,Re,v,c),$e=new z2(B,Re,un),dt=new Y2(re,hn,un,Qe),ue=new Kv(re,Rt,hn),Oe=new l_(re,Rt,hn),hn.programs=Ce.programs,B.capabilities=un,B.extensions=Rt,B.properties=vt,B.renderLists=Ye,B.shadowMap=$e,B.state=Qe,B.info=hn}E!==Ai&&(F=new f_(E,t.width,t.height,a,s,r));let Ve=new ud(B,re);this.xr=Ve,this.getContext=function(){return re},this.getContextAttributes=function(){return re.getContextAttributes()},this.forceContextLoss=function(){let A=Rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ke},this.setPixelRatio=function(A){A!==void 0&&(ke=A,this.setSize(te,ye,!1))},this.getSize=function(A){return A.set(te,ye)},this.setSize=function(A,V,Q=!0){if(Ve.isPresenting){Ct("WebGLRenderer: Can't change size while VR device is presenting.");return}te=A,ye=V,t.width=Math.floor(A*ke),t.height=Math.floor(V*ke),Q===!0&&(t.style.width=A+"px",t.style.height=V+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(te*ke,ye*ke).floor()},this.setDrawingBufferSize=function(A,V,Q){te=A,ye=V,ke=Q,t.width=Math.floor(A*Q),t.height=Math.floor(V*Q),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(E===Ai){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){Ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(ot)},this.setViewport=function(A,V,Q,ee){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,V,Q,ee),Qe.viewport(Z.copy(ot).multiplyScalar($t()).round())},this.getScissor=function(A){return A.copy(Mt)},this.setScissor=function(A,V,Q,ee){A.isVector4?Mt.set(A.x,A.y,A.z,A.w):Mt.set(A,V,Q,ee),Qe.scissor(le.copy(Mt).multiplyScalar($t()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(A){Qe.setScissorTest(Et=A)},this.setOpaqueSort=function(A){nt=A},this.setTransparentSort=function(A){Gt=A},this.getClearColor=function(A){return A.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,Q=!0){let ee=0;if(A){let se=!1;if(oe!==null){let Ee=oe.texture.format;se=m.has(Ee)}if(se){let Ee=oe.texture.type,qe=f.has(Ee),Le=j.getClearColor(),Te=j.getClearAlpha(),Fe=Le.r,We=Le.g,ft=Le.b;qe?(b[0]=Fe,b[1]=We,b[2]=ft,b[3]=Te,re.clearBufferuiv(re.COLOR,0,b)):(T[0]=Fe,T[1]=We,T[2]=ft,T[3]=Te,re.clearBufferiv(re.COLOR,0,T))}else ee|=re.COLOR_BUFFER_BIT}V&&(ee|=re.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(ee|=re.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&re.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),ie=A},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",Ot,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),j.dispose(),Ye.dispose(),xe.dispose(),Tt.dispose(),vt.dispose(),G.dispose(),Re.dispose(),ve.dispose(),Xe.dispose(),dt.dispose(),Ce.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",Nr),Ve.removeEventListener("sessionend",ge),H.stop()};function xt(A){A.preventDefault(),Ua("WebGLRenderer: Context Lost."),X=!0}function Ot(){Ua("WebGLRenderer: Context Restored."),X=!1;let A=hn.autoReset,V=$e.enabled,Q=$e.autoUpdate,ee=$e.needsUpdate,se=$e.type;It(),hn.autoReset=A,$e.enabled=V,$e.autoUpdate=Q,$e.needsUpdate=ee,$e.type=se}function Ne(A){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function dn(A){let V=A.target;V.removeEventListener("dispose",dn),On(V)}function On(A){Hi(A),vt.remove(A)}function Hi(A){let V=vt.get(A).programs;V!==void 0&&(V.forEach(function(Q){Ce.releaseProgram(Q)}),A.isShaderMaterial&&Ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,Q,ee,se,Ee){V===null&&(V=Bt);let qe=se.isMesh&&se.matrixWorld.determinantAffine()<0,Le=_e(A,V,Q,ee,se);Qe.setMaterial(ee,qe);let Te=Q.index,Fe=1;if(ee.wireframe===!0){if(Te=ve.getWireframeAttribute(Q),Te===void 0)return;Fe=2}let We=Q.drawRange,ft=Q.attributes.position,Je=We.start*Fe,st=(We.start+We.count)*Fe;Ee!==null&&(Je=Math.max(Je,Ee.start*Fe),st=Math.min(st,(Ee.start+Ee.count)*Fe)),Te!==null?(Je=Math.max(Je,0),st=Math.min(st,Te.count)):ft!=null&&(Je=Math.max(Je,0),st=Math.min(st,ft.count));let an=st-Je;if(an<0||an===1/0)return;Xe.setup(se,ee,Le,Q,Te);let Qt,en=ue;if(Te!==null&&(Qt=P.get(Te),en=Oe,en.setIndex(Qt)),se.isMesh)ee.wireframe===!0?(Qe.setLineWidth(ee.wireframeLinewidth*$t()),en.setMode(re.LINES)):en.setMode(re.TRIANGLES);else if(se.isLine){let Pn=ee.linewidth;Pn===void 0&&(Pn=1),Qe.setLineWidth(Pn*$t()),se.isLineSegments?en.setMode(re.LINES):se.isLineLoop?en.setMode(re.LINE_LOOP):en.setMode(re.LINE_STRIP)}else se.isPoints?en.setMode(re.POINTS):se.isSprite&&en.setMode(re.TRIANGLES);if(se.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))en.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Pn=se._multiDrawStarts,ut=se._multiDrawCounts,Vn=se._multiDrawCount,ln=Te?P.get(Te).bytesPerElement:1,Lt=vt.get(ee).currentProgram.getUniforms();for(let gt=0;gt<Vn;gt++)Lt.setValue(re,"_gl_DrawID",gt),en.render(Pn[gt]/ln,ut[gt])}else if(se.isInstancedMesh)en.renderInstances(Je,an,se.count);else if(Q.isInstancedBufferGeometry){let Pn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ut=Math.min(Q.instanceCount,Pn);en.renderInstances(Je,an,ut)}else en.render(Je,an)};function Lr(A,V,Q,ee){ie!==null&&A.isNodeMaterial&&ie.setObject(ee,A),He===!0&&we.setState(A,Q,!1),A.transparent===!0&&A.side===Rn&&A.forceSinglePass===!1?(A.side=ci,A.needsUpdate=!0,k(A,V,ee),A.side=yr,A.needsUpdate=!0,k(A,V,ee),A.side=Rn):k(A,V,ee)}this.compile=function(A,V,Q=null){Q===null&&(Q=A),ie!==null&&ie.renderStart(A,V,Q),I=xe.get(Q),I.init(V),C.push(I),Q.traverseVisible(function(se){se.isLight&&se.layers.test(V.layers)&&(I.pushLight(se),se.castShadow&&I.pushShadow(se))}),A!==Q&&A.traverseVisible(function(se){se.isLight&&se.layers.test(V.layers)&&(I.pushLight(se),se.castShadow&&I.pushShadow(se))}),I.setupLights(),ie!==null&&ie.updateLights(I.state.lightsArray),et=this.localClippingEnabled,He=we.init(this.clippingPlanes,et),He===!0&&we.setGlobalState(this.clippingPlanes,V),ie!==null&&$e.render(I.state.shadowsArray,Q,V);let ee=new Set;return A.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ee=se.material;if(Ee)if(Array.isArray(Ee))for(let qe=0;qe<Ee.length;qe++){let Le=Ee[qe];Lr(Le,Q,V,se),ee.add(Le)}else Lr(Ee,Q,V,se),ee.add(Ee)}),I=C.pop(),ie!==null&&ie.renderEnd(),ee},this.compileAsync=function(A,V,Q=null){let ee=this.compile(A,V,Q);return new Promise(se=>{function Ee(){if(ee.forEach(function(qe){let Te=vt.get(qe).currentProgram;(Te===void 0||Te.isReady())&&ee.delete(qe)}),ee.size===0){se(A);return}setTimeout(Ee,10)}Rt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Dr=null;function fa(A){Dr&&Dr(A)}function Nr(){H.stop()}function ge(){H.start()}let H=new om;H.setAnimationLoop(fa),typeof self<"u"&&H.setContext(self),this.setAnimationLoop=function(A){Dr=A,Ve.setAnimationLoop(A),A===null?H.stop():H.start()},Ve.addEventListener("sessionstart",Nr),Ve.addEventListener("sessionend",ge),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;ie!==null&&ie.renderStart(A,V);let Q=Ve.enabled===!0&&Ve.isPresenting===!0,ee=F!==null&&(oe===null||Q)&&F.begin(B,oe);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(V),V=Ve.getCamera()),A.isScene===!0&&A.onBeforeRender(B,A,V,oe),I=xe.get(A,C.length),I.init(V),I.state.textureUnits=Tt.getTextureUnits(),C.push(I),ze.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Ze.setFromArrayCamera(V):Ae.setFromProjectionMatrix(ze,Wi,V.reversedDepth),et=this.localClippingEnabled,He=we.init(this.clippingPlanes,et),R=Ye.get(A,x.length),R.init(),x.push(R),this.info.render.frame++,Ve.enabled===!0&&Ve.isPresenting===!0){let qe=B.xr.getDepthSensingMesh();qe!==null&&ht(qe,V,-1/0,B.sortObjects)}ht(A,V,0,B.sortObjects),R.finish(),ie!==null&&ie.updateLights(I.state.lightsArray),B.sortObjects===!0&&R.sort(nt,Gt),Vt=Ve.enabled===!1||Ve.isPresenting===!1||Ve.hasDepthSensing()===!1,Vt&&j.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),He===!0&&we.beginShadows();let se=I.state.shadowsArray;if($e.render(se,A,V),He===!0&&we.endShadows(),(ee&&F.hasRenderPass())===!1){let qe=R.opaque,Le=R.transmissive;if(I.setupLights(),V.isArrayCamera){let Te=V.cameras;if(Le.length>0)for(let Fe=0,We=Te.length;Fe<We;Fe++){let ft=Te[Fe];_(qe,Le,A,ft)}Vt&&j.render(A);for(let Fe=0,We=Te.length;Fe<We;Fe++){let ft=Te[Fe];_t(R,A,ft,ft.viewport)}}else Le.length>0&&_(qe,Le,A,V),Vt&&j.render(A),_t(R,A,V)}oe!==null&&J===0&&(Tt.updateMultisampleRenderTarget(oe),Tt.updateRenderTargetMipmap(oe)),ee&&F.end(B),A.isScene===!0&&A.onAfterRender(B,A,V),Xe.resetDefaultState(),ae=-1,ne=null,C.pop(),C.length>0?(I=C[C.length-1],Tt.setTextureUnits(I.state.textureUnits),He===!0&&we.setGlobalState(B.clippingPlanes,I.state.camera)):I=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,ie!==null&&ie.renderEnd()};function ht(A,V,Q,ee){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)I.pushLight(A),A.castShadow&&I.pushShadow(A);else if(A.isSprite){let qe=V.isArrayCamera?Ze:Ae;if(!A.frustumCulled||A.intersectsFrustum(qe)){ee&&ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ze);let Le=Re.update(A),Te=A.material;Te.visible&&R.push(A,Le,Te,Q,ct.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let qe=V.isArrayCamera?Ze:Ae;if(!A.frustumCulled||A.intersectsFrustum(qe)){let Le=Re.update(A),Te=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ct.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ct.copy(Le.boundingSphere.center)),ct.applyMatrix4(A.matrixWorld).applyMatrix4(ze)),Array.isArray(Te)){let Fe=Le.groups;for(let We=0,ft=Fe.length;We<ft;We++){let Je=Fe[We],st=Te[Je.materialIndex];st&&st.visible&&R.push(A,Le,st,Q,ct.z,Je,V)}}else Te.visible&&R.push(A,Le,Te,Q,ct.z,null,V)}}}let Ee=A.children;for(let qe=0,Le=Ee.length;qe<Le;qe++)ht(Ee[qe],V,Q,ee)}function _t(A,V,Q,ee){let{opaque:se,transmissive:Ee,transparent:qe}=A;I.setupLightsView(Q),He===!0&&we.setGlobalState(B.clippingPlanes,Q),ee&&Qe.viewport(Z.copy(ee)),se.length>0&&S(se,V,Q),Ee.length>0&&S(Ee,V,Q),qe.length>0&&S(qe,V,Q),Qe.buffers.depth.setTest(!0),Qe.buffers.depth.setMask(!0),Qe.buffers.color.setMask(!0),Qe.setPolygonOffset(!1)}function _(A,V,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[ee.id]===void 0){let Je=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[ee.id]=new Wn(1,1,{generateMipmaps:!0,type:Je?jn:Ai,minFilter:Ys,samples:Math.max(4,un.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nn.workingColorSpace})}let Ee=I.state.transmissionRenderTarget[ee.id],qe=ee.viewport||Z;Ee.setSize(qe.z*B.transmissionResolutionScale,qe.w*B.transmissionResolutionScale);let Le=B.getRenderTarget(),Te=B.getActiveCubeFace(),Fe=B.getActiveMipmapLevel();B.setRenderTarget(Ee),B.getClearColor(W),pe=B.getClearAlpha(),pe<1&&B.setClearColor(16777215,.5),B.clear(),Vt&&j.render(Q);let We=B.toneMapping;B.toneMapping=Ms;let ft=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),I.setupLightsView(ee),He===!0&&we.setGlobalState(B.clippingPlanes,ee),S(A,Q,ee),Tt.updateMultisampleRenderTarget(Ee),Tt.updateRenderTargetMipmap(Ee),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let st=0,an=V.length;st<an;st++){let Qt=V[st],{object:en,geometry:Pn,material:ut,group:Vn}=Qt;if(ut.side===Rn&&en.layers.test(ee.layers)){let ln=ut.side;ut.side=ci,ut.needsUpdate=!0,w(en,Q,ee,Pn,ut,Vn),ut.side=ln,ut.needsUpdate=!0,Je=!0}}Je===!0&&(Tt.updateMultisampleRenderTarget(Ee),Tt.updateRenderTargetMipmap(Ee))}B.setRenderTarget(Le,Te,Fe),B.setClearColor(W,pe),ft!==void 0&&(ee.viewport=ft),B.toneMapping=We}function S(A,V,Q){let ee=V.isScene===!0?V.overrideMaterial:null;for(let se=0,Ee=A.length;se<Ee;se++){let qe=A[se],{object:Le,geometry:Te,group:Fe}=qe,We=qe.material;We.allowOverride===!0&&ee!==null&&(We=ee),Le.layers.test(Q.layers)&&w(Le,V,Q,Te,We,Fe)}}function w(A,V,Q,ee,se,Ee){ie!==null&&se.isNodeMaterial&&ie.setObject(A,se),A.onBeforeRender(B,V,Q,ee,se,Ee),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),se.onBeforeRender(B,V,Q,ee,A,Ee),se.transparent===!0&&se.side===Rn&&se.forceSinglePass===!1?(se.side=ci,se.needsUpdate=!0,B.renderBufferDirect(Q,V,ee,se,A,Ee),se.side=yr,se.needsUpdate=!0,B.renderBufferDirect(Q,V,ee,se,A,Ee),se.side=Rn):B.renderBufferDirect(Q,V,ee,se,A,Ee),A.onAfterRender(B,V,Q,ee,se,Ee)}function U(A){let V=0;for(let Q of A)Q.texture!==null&&V++;return V}function k(A,V,Q){V.isScene!==!0&&(V=Bt);let ee=vt.get(A),se=I.state.lights,Ee=I.state.shadowsArray,qe=se.state.version,Le=Ce.getParameters(A,se.state,Ee,V,Q,I.state.lightProbeGridArray),Te=Ce.getProgramCacheKey(Le),Fe=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,ee.fog=V.fog;let We=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=G.get(A.envMap||ee.environment,We),ee.envMapRotation=ee.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",dn),Fe=new Map,ee.programs=Fe,ee.programVariants=new Map);let ft=Fe.get(Te);if(ft!==void 0){if(ee.currentProgram===ft&&ee.lightsStateVersion===qe)return Se(A,Le),ft}else Le.uniforms=Ce.getUniforms(A),ie!==null&&A.isNodeMaterial&&ie.build(A,Q,Le),A.onBeforeCompile(Le,B),ft=Ce.acquireProgram(Le,Te),Fe.set(Te,ft),ee.uniforms=Le.uniforms;let Je=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Je.clippingPlanes=we.uniform),Se(A,Le),ee.needsLights=me(A),ee.lightsStateVersion=qe,ee.needsLights&&(Je.ambientLightColor.value=se.state.ambient,Je.lightProbe.value=se.state.probe,Je.sunLights.value=se.state.sun,Je.sunLightShadows.value=se.state.sunShadow,Je.directionalLights.value=se.state.directional,Je.directionalLightShadows.value=se.state.directionalShadow,Je.spotLights.value=se.state.spot,Je.spotLightShadows.value=se.state.spotShadow,Je.rectAreaLights.value=se.state.rectArea,Je.ltc_1.value=se.state.rectAreaLTC1,Je.ltc_2.value=se.state.rectAreaLTC2,Je.pointLights.value=se.state.point,Je.pointLightShadows.value=se.state.pointShadow,Je.hemisphereLights.value=se.state.hemi,Je.sunShadowMatrix.value=se.state.sunShadowMatrix,Je.sunShadowCascade.value=se.state.sunShadowCascade,Je.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Je.spotLightMatrix.value=se.state.spotLightMatrix,Je.spotLightMap.value=se.state.spotLightMap,Je.pointShadowMatrix.value=se.state.pointShadowMatrix),ee.numLightProbeGrids=U(I.state.lightProbeGridArray),ee.currentProgram=ft,ee.uniformsList=null,ft}function ce(A,V,Q,ee,se){let Ee=vt.get(A),qe=Ee.currentProgram.id+","+ee+","+se,Le=Ee.programVariants.get(qe);return Le===void 0?(Le=k(A,V,Q),Ee.programVariants.set(qe,Le)):(Ee.currentProgram=Le,Ee.uniformsList=null,Ee.outputColorSpace=ee,Ee.toneMapping=se),Le}function de(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Wo.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Se(A,V){let Q=vt.get(A);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function _e(A,V,Q,ee,se){V.isScene!==!0&&(V=Bt),Tt.resetTextureUnits();let Ee=V.fog,qe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?V.environment:null,Le=oe===null?B.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:nn.workingColorSpace,Te=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Fe=G.get(ee.envMap||qe,Te),We=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ft=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Je=!!Q.morphAttributes.position,st=!!Q.morphAttributes.normal,an=!!Q.morphAttributes.color,Qt=Ms;ee.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Qt=B.toneMapping);let en=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Pn=en!==void 0?en.length:0,ut=vt.get(ee),Vn=I.state.lights;if(He===!0&&(et===!0||A!==ne)){let tn=A===ne&&ee.id===ae;we.setState(ee,A,tn)}let ln=!1,Lt=!1;ee.version===ut.__version?ut.needsLights&&ut.lightsStateVersion!==Vn.state.version||se.isBatchedMesh&&ut.batching===!1||!se.isBatchedMesh&&ut.batching===!0||se.isBatchedMesh&&ut.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&ut.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&ut.instancing===!1||!se.isInstancedMesh&&ut.instancing===!0||se.isSkinnedMesh&&ut.skinning===!1||!se.isSkinnedMesh&&ut.skinning===!0||se.isInstancedMesh&&ut.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&ut.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&ut.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&ut.instancingMorph===!1&&se.morphTexture!==null||ut.envMap!==Fe||ee.fog===!0&&ut.fog!==Ee||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==we.numPlanes||ut.numIntersection!==we.numIntersection)||ut.vertexAlphas!==We||ut.vertexTangents!==ft||ut.morphTargets!==Je||ut.morphNormals!==st||ut.morphColors!==an||ut.morphTargetsCount!==Pn||ut.numLightProbeGrids!==U(I.state.lightProbeGridArray)?ln=!0:(ut.outputColorSpace!==Le||ut.toneMapping!==Qt)&&(Lt=!0):(ln=!0,ut.__version=ee.version);let gt=ut.currentProgram;(ln===!0||Lt===!0)&&(gt=Lt===!0?ce(ee,V,se,Le,Qt):k(ee,V,se),ie&&ee.isNodeMaterial&&ie.onUpdateProgram(ee,gt,ut));let sn=!1,Xt=!1,bn=!1,Dt=gt.getUniforms(),vn=ut.uniforms;if(Qe.useProgram(gt.program)&&(sn=!0,Xt=!0,bn=!0),ee.id!==ae&&(ae=ee.id,Xt=!0),sn||ne!==A){Qe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Dt.setValue(re,"projectionMatrix",A.projectionMatrix),Dt.setValue(re,"viewMatrix",A.matrixWorldInverse);let cn=Dt.map.cameraPosition;cn!==void 0&&cn.setValue(re,St.setFromMatrixPosition(A.matrixWorld)),un.logarithmicDepthBuffer&&Dt.setValue(re,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Dt.setValue(re,"isOrthographic",A.isOrthographicCamera===!0),ne!==A&&(ne=A,Xt=!0,bn=!0)}if(ut.needsLights&&(Vn.state.sunShadowMap.length>0&&Dt.setValue(re,"sunShadowMap",Vn.state.sunShadowMap,Tt),Vn.state.directionalShadowMap.length>0&&Dt.setValue(re,"directionalShadowMap",Vn.state.directionalShadowMap,Tt),Vn.state.spotShadowMap.length>0&&Dt.setValue(re,"spotShadowMap",Vn.state.spotShadowMap,Tt),Vn.state.pointShadowMap.length>0&&Dt.setValue(re,"pointShadowMap",Vn.state.pointShadowMap,Tt)),se.isSkinnedMesh){Dt.setOptional(re,se,"bindMatrix"),Dt.setOptional(re,se,"bindMatrixInverse");let tn=se.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Dt.setValue(re,"boneTexture",tn.boneTexture,Tt))}se.isBatchedMesh&&(Dt.setOptional(re,se,"batchingTexture"),Dt.setValue(re,"batchingTexture",se._matricesTexture,Tt),Dt.setOptional(re,se,"batchingIdTexture"),Dt.setValue(re,"batchingIdTexture",se._indirectTexture,Tt),Dt.setOptional(re,se,"batchingColorTexture"),se._colorsTexture!==null&&Dt.setValue(re,"batchingColorTexture",se._colorsTexture,Tt));let Dn=Q.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Me.update(se,Q,gt),(Xt||ut.receiveShadow!==se.receiveShadow)&&(ut.receiveShadow=se.receiveShadow,Dt.setValue(re,"receiveShadow",se.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&V.environment!==null&&(vn.envMapIntensity.value=V.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=Z2()),Xt){if(Dt.setValue(re,"toneMappingExposure",B.toneMappingExposure),ut.needsLights&&fe(vn,bn),Ee&&ee.fog===!0&&Ke.refreshFogUniforms(vn,Ee),Ke.refreshMaterialUniforms(vn,ee,ke,ye,I.state.transmissionRenderTarget[A.id]),ut.needsLights&&ut.numLightProbeGrids>0){let tn=M,cn=0;for(let Nn of I.state.lightProbeGridArray)Nn.texture!==null&&(tn.textures[cn]=Nn.texture,tn.min[cn]=Nn.boundingBox.min,tn.max[cn]=Nn.boundingBox.max,tn.resolution[cn]=Nn.resolution,cn++);for(let Nn in tn)tn[Nn].length=cn;vn.probesSH.value=tn.textures,vn.probesMin.value=tn.min,vn.probesMax.value=tn.max,vn.probesResolution.value=tn.resolution}Wo.upload(re,de(ut),vn,Tt)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Wo.upload(re,de(ut),vn,Tt),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Dt.setValue(re,"center",se.center),Dt.setValue(re,"modelViewMatrix",se.modelViewMatrix),Dt.setValue(re,"normalMatrix",se.normalMatrix),Dt.setValue(re,"modelMatrix",se.matrixWorld),ee.uniformsGroups!==void 0){let tn=ee.uniformsGroups;for(let cn=0,Nn=tn.length;cn<Nn;cn++){let ii=tn[cn];dt.update(ii,gt),dt.bind(ii,gt)}}return gt}function fe(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function me(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(A,V,Q){let ee=vt.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),vt.get(A.texture).__webglTexture=V,vt.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let Q=vt.get(A);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,Q=0){oe=A,Y=V,J=Q;let ee=null,se=!1,Ee=!1;if(A){let Le=vt.get(A);if(Le.__useDefaultFramebuffer!==void 0){Qe.bindFramebuffer(re.FRAMEBUFFER,Le.__webglFramebuffer),Z.copy(A.viewport),le.copy(A.scissor),$=A.scissorTest,Qe.viewport(Z),Qe.scissor(le),Qe.setScissorTest($),ae=-1;return}else if(Le.__webglFramebuffer===void 0)Tt.setupRenderTarget(A);else if(Le.__hasExternalTextures)Tt.rebindTextures(A,vt.get(A.texture).__webglTexture,vt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let We=A.depthTexture;if(Le.__boundDepthTexture!==We){if(We!==null&&vt.has(We)&&(A.width!==We.image.width||A.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(A)}}let Te=A.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Ee=!0);let Fe=vt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Fe[V])?ee=Fe[V][Q]:ee=Fe[V],se=!0):A.samples>0&&Tt.useMultisampledRTT(A)===!1?ee=vt.get(A).__webglMultisampledFramebuffer:Array.isArray(Fe)?ee=Fe[Q]:ee=Fe,Z.copy(A.viewport),le.copy(A.scissor),$=A.scissorTest}else Z.copy(ot).multiplyScalar(ke).floor(),le.copy(Mt).multiplyScalar(ke).floor(),$=Et;if(Q!==0&&(ee=he),Qe.bindFramebuffer(re.FRAMEBUFFER,ee)&&Qe.drawBuffers(A,ee),Qe.viewport(Z),Qe.scissor(le),Qe.setScissorTest($),se){let Le=vt.get(A.texture);re.framebufferTexture2D(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_CUBE_MAP_POSITIVE_X+V,Le.__webglTexture,Q)}else if(Ee){let Le=V;for(let Te=0;Te<A.textures.length;Te++){let Fe=vt.get(A.textures[Te]);re.framebufferTextureLayer(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0+Te,Fe.__webglTexture,Q,Le)}}else if(A!==null&&Q!==0){let Le=vt.get(A.texture);re.framebufferTexture2D(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_2D,Le.__webglTexture,Q)}ae=-1};function be(A){let V=vt.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=un.textureFormatReadable(A.format),V.__typeReadable=un.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,Q,ee,se,Ee,qe,Le=0){if(!(A&&A.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&qe!==void 0&&(Te=Te[qe],Array.isArray(Te)&&(Te=Te[0])),Te){Qe.bindFramebuffer(re.FRAMEBUFFER,Te);try{let Fe=A.textures[Le],We=Fe.format,ft=Fe.type;A.textures.length>1&&re.readBuffer(re.COLOR_ATTACHMENT0+Le);let Je=be(Fe);if(Je.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-ee&&Q>=0&&Q<=A.height-se&&re.readPixels(V,Q,ee,se,Ge.convert(We),Ge.convert(ft),Ee)}finally{let Fe=oe!==null?vt.get(oe).__webglFramebuffer:null;Qe.bindFramebuffer(re.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,V,Q,ee,se,Ee,qe,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&qe!==void 0&&(Te=Te[qe],Array.isArray(Te)&&(Te=Te[0])),Te)if(V>=0&&V<=A.width-ee&&Q>=0&&Q<=A.height-se){Qe.bindFramebuffer(re.FRAMEBUFFER,Te);let Fe=A.textures[Le],We=Fe.format,ft=Fe.type;A.textures.length>1&&re.readBuffer(re.COLOR_ATTACHMENT0+Le);let Je=be(Fe);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=re.createBuffer();re.bindBuffer(re.PIXEL_PACK_BUFFER,st),re.bufferData(re.PIXEL_PACK_BUFFER,Ee.byteLength,re.STREAM_READ),re.readPixels(V,Q,ee,se,Ge.convert(We),Ge.convert(ft),0),re.bindBuffer(re.PIXEL_PACK_BUFFER,null);let an=oe!==null?vt.get(oe).__webglFramebuffer:null;Qe.bindFramebuffer(re.FRAMEBUFFER,an);let Qt=re.fenceSync(re.SYNC_GPU_COMMANDS_COMPLETE,0);return re.flush(),await Cp(re,Qt,4),re.bindBuffer(re.PIXEL_PACK_BUFFER,st),re.getBufferSubData(re.PIXEL_PACK_BUFFER,0,Ee),re.bindBuffer(re.PIXEL_PACK_BUFFER,null),re.deleteBuffer(st),re.deleteSync(Qt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,Q=0){let ee=Math.pow(2,-Q),se=Math.floor(A.image.width*ee),Ee=Math.floor(A.image.height*ee),qe=V!==null?V.x:0,Le=V!==null?V.y:0;Tt.setTexture2D(A,0),re.copyTexSubImage2D(re.TEXTURE_2D,Q,0,0,qe,Le,se,Ee),Qe.unbindTexture()},this.copyTextureToTexture=function(A,V,Q=null,ee=null,se=0,Ee=0){let qe,Le,Te,Fe,We,ft,Je,st,an,Qt=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(Q!==null)qe=Q.max.x-Q.min.x,Le=Q.max.y-Q.min.y,Te=Q.isBox3?Q.max.z-Q.min.z:1,Fe=Q.min.x,We=Q.min.y,ft=Q.isBox3?Q.min.z:0;else{let Dt=Math.pow(2,-se);qe=Math.floor(Qt.width*Dt),Le=Math.floor(Qt.height*Dt),A.isDataArrayTexture?Te=Qt.depth:A.isData3DTexture?Te=Math.floor(Qt.depth*Dt):Te=1,Fe=0,We=0,ft=0}ee!==null?(Je=ee.x,st=ee.y,an=ee.z):(Je=0,st=0,an=0);let en=Ge.convert(V.format),Pn=Ge.convert(V.type),ut;V.isData3DTexture?(Tt.setTexture3D(V,0),ut=re.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Tt.setTexture2DArray(V,0),ut=re.TEXTURE_2D_ARRAY):(Tt.setTexture2D(V,0),ut=re.TEXTURE_2D),Qe.activeTexture(re.TEXTURE0),Qe.pixelStorei(re.UNPACK_FLIP_Y_WEBGL,V.flipY),Qe.pixelStorei(re.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Qe.pixelStorei(re.UNPACK_ALIGNMENT,V.unpackAlignment);let Vn=Qe.getParameter(re.UNPACK_ROW_LENGTH),ln=Qe.getParameter(re.UNPACK_IMAGE_HEIGHT),Lt=Qe.getParameter(re.UNPACK_SKIP_PIXELS),gt=Qe.getParameter(re.UNPACK_SKIP_ROWS),sn=Qe.getParameter(re.UNPACK_SKIP_IMAGES);Qe.pixelStorei(re.UNPACK_ROW_LENGTH,Qt.width),Qe.pixelStorei(re.UNPACK_IMAGE_HEIGHT,Qt.height),Qe.pixelStorei(re.UNPACK_SKIP_PIXELS,Fe),Qe.pixelStorei(re.UNPACK_SKIP_ROWS,We),Qe.pixelStorei(re.UNPACK_SKIP_IMAGES,ft);let Xt=A.isDataArrayTexture||A.isData3DTexture,bn=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Dt=vt.get(A),vn=vt.get(V),Dn=vt.get(Dt.__renderTarget),tn=vt.get(vn.__renderTarget);Qe.bindFramebuffer(re.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Qe.bindFramebuffer(re.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let cn=0;cn<Te;cn++)Xt&&(re.framebufferTextureLayer(re.READ_FRAMEBUFFER,re.COLOR_ATTACHMENT0,vt.get(A).__webglTexture,se,ft+cn),re.framebufferTextureLayer(re.DRAW_FRAMEBUFFER,re.COLOR_ATTACHMENT0,vt.get(V).__webglTexture,Ee,an+cn)),re.blitFramebuffer(Fe,We,Fe+qe,We+Le,Je,st,Je+qe,st+Le,re.DEPTH_BUFFER_BIT,re.NEAREST);Qe.bindFramebuffer(re.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(re.DRAW_FRAMEBUFFER,null)}else if(se!==0||A.isRenderTargetTexture||vt.has(A)){let Dt=vt.get(A),vn=vt.get(V);Qe.bindFramebuffer(re.READ_FRAMEBUFFER,N),Qe.bindFramebuffer(re.DRAW_FRAMEBUFFER,q);for(let Dn=0;Dn<Te;Dn++)Xt?re.framebufferTextureLayer(re.READ_FRAMEBUFFER,re.COLOR_ATTACHMENT0,Dt.__webglTexture,se,ft+Dn):re.framebufferTexture2D(re.READ_FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_2D,Dt.__webglTexture,se),bn?re.framebufferTextureLayer(re.DRAW_FRAMEBUFFER,re.COLOR_ATTACHMENT0,vn.__webglTexture,Ee,an+Dn):re.framebufferTexture2D(re.DRAW_FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_2D,vn.__webglTexture,Ee),se!==0?re.blitFramebuffer(Fe,We,Fe+qe,We+Le,Je,st,Je+qe,st+Le,re.COLOR_BUFFER_BIT,re.NEAREST):bn?re.copyTexSubImage3D(ut,Ee,Je,st,an+Dn,Fe,We,qe,Le):re.copyTexSubImage2D(ut,Ee,Je,st,Fe,We,qe,Le);Qe.bindFramebuffer(re.READ_FRAMEBUFFER,null),Qe.bindFramebuffer(re.DRAW_FRAMEBUFFER,null)}else bn?A.isDataTexture||A.isData3DTexture?re.texSubImage3D(ut,Ee,Je,st,an,qe,Le,Te,en,Pn,Qt.data):V.isCompressedArrayTexture?re.compressedTexSubImage3D(ut,Ee,Je,st,an,qe,Le,Te,en,Qt.data):re.texSubImage3D(ut,Ee,Je,st,an,qe,Le,Te,en,Pn,Qt):A.isDataTexture?re.texSubImage2D(re.TEXTURE_2D,Ee,Je,st,qe,Le,en,Pn,Qt.data):A.isCompressedTexture?re.compressedTexSubImage2D(re.TEXTURE_2D,Ee,Je,st,Qt.width,Qt.height,en,Qt.data):re.texSubImage2D(re.TEXTURE_2D,Ee,Je,st,qe,Le,en,Pn,Qt);Qe.pixelStorei(re.UNPACK_ROW_LENGTH,Vn),Qe.pixelStorei(re.UNPACK_IMAGE_HEIGHT,ln),Qe.pixelStorei(re.UNPACK_SKIP_PIXELS,Lt),Qe.pixelStorei(re.UNPACK_SKIP_ROWS,gt),Qe.pixelStorei(re.UNPACK_SKIP_IMAGES,sn),Ee===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&re.generateMipmap(ut),Qe.unbindTexture()},this.initRenderTarget=function(A){vt.get(A).__webglFramebuffer===void 0&&Tt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Tt.setTextureCube(A,0):A.isData3DTexture?Tt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Tt.setTexture2DArray(A,0):Tt.setTexture2D(A,0),Qe.unbindTexture()},this.resetState=function(){Y=0,J=0,oe=null,Qe.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nn._getDrawingBufferColorSpace(e),t.unpackColorSpace=nn._getUnpackColorSpace()}};var Xo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ui=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},J2=new Yr(-1,1,1,-1,0,1),hd=class extends xn{constructor(){super(),this.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pt([0,2,0,0,2,0],2))}},$2=new hd,br=class{constructor(e){this._mesh=new je($2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,J2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var eo=class extends Ui{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Sn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$s.clone(e.uniforms),this.material=new Sn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new br(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Pl=class extends Ui{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},sh=class extends Ui{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var rh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ie);this._width=i.width,this._height=i.height,t=new Wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new eo(Xo),this.copyPass.material.blending=Xs,this.timer=new hl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Pl!==void 0&&(o instanceof Pl?i=!0:o instanceof sh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var oh=class extends Ui{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ue}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var xm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Yo=class n extends Ui{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new Ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Wn(r,o,{type:jn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new Wn(r,o,{type:jn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Wn(r,o,{type:jn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=xm;this.highPassUniforms=$s.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Sn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$s.clone(Xo.uniforms),this.blendMaterial=new Sn({uniforms:this.copyUniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader,premultipliedAlpha:!0,blending:fn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ue,this._oldClearAlpha=1,this._basic=new Cn,this._fsQuad=new br(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ie(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],c=o+1<e?t[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new Sn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Sn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Yo.BlurDirectionX=new Ie(1,0);Yo.BlurDirectionY=new Ie(0,1);var Ll={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ah=class extends Ui{constructor(){super(),this.isOutputPass=!0,this.uniforms=$s.clone(Ll.uniforms),this.material=new Oo({name:Ll.name,uniforms:this.uniforms,vertexShader:Ll.vertexShader,fragmentShader:Ll.fragmentShader}),this._fsQuad=new br(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nn.getTransfer(this._outputColorSpace)===gn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Jr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var De={brand:{title:"DAWNBREAK",cn:"\u7834\u6653\u534F\u8BAE",edition:"2K EDITION",latin:"HODIE \xB7 PRIMUM LUMEN",credit:"AEGIS WORKS \xB7 BUILT FROM SCRATCH ON THREE.JS"},menu:{kicker:"\u56DB\u91CD\u957F\u591C \xB7 \u957F\u660E\u706F\u544A\u6025",taglineZh:"\u522B\u7B49\u5929\u4EAE\u3002\u4ECA\u5929\uFF0C\u505A\u7B2C\u4E00\u675F\u5149\u3002",taglineEn:"DON'T WAIT FOR DAWN. BE THE FIRST LIGHT.",intro:"\u795E\u76FE\u5C16\u5854\u60AC\u4E8E\u6C14\u6001\u5DE8\u884C\u661F\u7684\u98CE\u66B4\u4E4B\u4E0A\uFF0C\u9ECE\u660E\u6838\u5FC3\u53EA\u5269\u6700\u540E\u4E00\u7F15\u706B\u3002\u4F60\u662F\u6700\u540E\u7684\u6267\u706B\u8005\u2014\u2014\u63A8\u5F00\u56DB\u91CD\u957F\u591C\uFF1A\u9752\u51A5\u53E4\u89C2\u3001\u8840\u6708\u5893\u56ED\u3001\u6DF1\u6E0A\u8089\u5DE2\uFF0C\u6700\u540E\u56DE\u5230\u7834\u6653\u5C16\u5854\u3002\u6BCF\u91CD\u4E09\u5341\u4E8C\u8F6E\uFF0C\u65A9\u843D\u56DB\u4F4D\u4E3B\u5BB0\uFF0C\u8BA9\u7B2C\u4E00\u675F\u5149\u91CD\u65B0\u843D\u5728\u4ECA\u5929\u3002",cta:"\u70B9\u71C3\u9ECE\u660E",ctaSub:"IGNITE THE DAWN",meta:["4 \u91CD\u957F\u591C \xB7 128 \u8F6E \xB7 \u6BCF\u5173 32 \u8F6E","3 \u628A\u6B66\u5668 \xB7 \u65F6\u95F4\u51DD\u6EDE \xB7 \u76F8\u4F4D\u51B2\u523A \xB7 \u6ED1\u94F2","2K \u539F\u751F \xB7 \u6D4F\u89C8\u5668\u5373\u5F00\u5373\u73A9"],briefTitle:"\u884C\u52A8\u7B80\u62A5",brief:[{label:"\u4EFB\u52A1",text:"\u5B88\u4F4F\u957F\u660E\u706F/\u6838\u5FC3\uFF0C\u95EF\u8FC7\u56DB\u91CD\u957F\u591C\uFF1A\u9752\u51A5\u53E4\u89C2 \u2192 \u8840\u6708\u5893\u56ED \u2192 \u6DF1\u6E0A\u8089\u5DE2 \u2192 \u7834\u6653\u5C16\u5854\u3002\u6BCF\u5173 32 \u8F6E\uFF0C\u7B2C 32 \u8F6E\u8FCE\u6218\u8BE5\u5173\u4E3B\u5BB0\uFF1B\u56DB\u4F4D\u4E3B\u5BB0\u5012\u4E0B\uFF0C\u5929\u624D\u4F1A\u4EAE\u3002"},{label:"\u88C5\u5907",text:"\u8109\u51B2\u6B65\u67AA\u3001\u65E5\u5195\u9730\u5F39\u3001\u5947\u70B9\u78C1\u8F68\u968F\u65F6\u5207\u6362\uFF1BQ \u65F6\u95F4\u51DD\u6EDE\uFF0CV \u76F8\u4F4D\u51B2\u523A\uFF0CC \u6ED1\u94F2\uFF0C\u90FD\u662F\u4F60\u7684\u5E95\u724C\u3002"},{label:"\u706B\u79CD",text:"\u6BCF\u8F6E\u7ED3\u675F\uFF0C\u4ECE\u4E09\u5F20\u5F3A\u5316\u724C\u4E2D\u62E9\u4E00\u6DFB\u8FDB\u706B\u79CD\uFF1B\u5F3A\u5316\u8DE8\u5173\u7EE7\u627F\u3002\u8FDE\u51FB\u4E0E\u547D\u4E2D\uFF0C\u51B3\u5B9A\u4F60\u4EE5\u4F55\u79CD\u59FF\u6001\u89C1\u5230\u9ECE\u660E\u3002"}],hint:"\u70B9\u51FB\u8FDB\u5165\u540E\u5C06\u9501\u5B9A\u9F20\u6807\u6307\u9488\u2014\u2014\u5EFA\u8BAE\u6234\u4E0A\u8033\u673A\uFF0C\u542C\u89C1\u957F\u660E\u706F\u7684\u4F4E\u9E23\u3002",qualityLabel:"\u753B\u8D28",soundOn:"\u97F3\u6548\u5F00\u542F",soundOff:"\u97F3\u6548\u5173\u95ED"},hud:{wave:"\u6CE2\u6B21",waveEn:"WAVE",score:"\u5F97\u5206",scoreEn:"SCORE",chain:"\u8FDE\u51FB",time:"\u884C\u52A8\u65F6\u957F",shield:"\u62A4\u76FE",health:"\u751F\u547D",reloading:"\u534F\u8BAE\u91CD\u6784\u4E2D",lowAmmo:"\u5F39\u836F\u544A\u6025",chrono:"\u65F6\u95F4\u51DD\u6EDE",dash:"\u76F8\u4F4D\u51B2\u523A",ready:"\u5C31\u7EEA",coreOnline:"\u9ECE\u660E\u6838\u5FC3 \xB7 \u5728\u7EBF",bossLabel:"\u6700\u7EC8\u534F\u8BAE",paused:"\u5DF2\u6682\u505C"},controls:[{keys:"W A S D",label:"\u79FB\u52A8"},{keys:"\u9F20\u6807",label:"\u7784\u51C6"},{keys:"\u5DE6\u952E",label:"\u5F00\u706B"},{keys:"\u53F3\u952E",label:"\u673A\u7784"},{keys:"\u7A7A\u683C",label:"\u8DF3\u8DC3"},{keys:"SHIFT",label:"\u75BE\u8DD1"},{keys:"V",label:"\u76F8\u4F4D\u51B2\u523A"},{keys:"C",label:"\u6ED1\u94F2"},{keys:"Q",label:"\u65F6\u95F4\u51DD\u6EDE"},{keys:"R",label:"\u88C5\u586B"},{keys:"1 / 2 / 3",label:"\u5207\u6362\u6B66\u5668"},{keys:"ESC",label:"\u6682\u505C"}],weapons:{pulse:{name:"\u8109\u51B2\u6B65\u67AA",en:"PULSE RIFLE",tagline:"\u5168\u81EA\u52A8\u80FD\u91CF\u6B65\u67AA\u3002\u7A33\u5B9A\u3001\u7EF5\u5BC6\uFF0C\u628A\u6D8C\u6765\u7684\u591C\u8272\u4E00\u53D1\u4E00\u53D1\u9489\u56DE\u9ED1\u6697\u3002"},corona:{name:"\u65E5\u5195\u9730\u5F39",en:"CORONA SCATTER",tagline:"\u8FD1\u8DDD\u6563\u5C04\u3002\u9760\u5F97\u8DB3\u591F\u8FD1\uFF0C\u8BA9\u8680\u5F71\u5728\u65E5\u5195\u7684\u6E29\u5EA6\u91CC\u4E00\u8D77\u84B8\u53D1\u3002"},rail:{name:"\u5947\u70B9\u78C1\u8F68",en:"SINGULARITY RAIL",tagline:"\u91CD\u578B\u7A7F\u900F\u78C1\u8F68\u70AE\u3002\u4E00\u7EBF\u6D1E\u7A7F\uFF0C\u56DE\u58F0\u672A\u843D\uFF0C\u957F\u591C\u5DF2\u591A\u4E86\u4E00\u9053\u7F3A\u53E3\u3002"}},enemies:{wraith:{name:"\u8680\u5F71",en:"WRAITH",desc:"\u6BCF\u91CD\u591C\u5B83\u90FD\u6362\u4E00\u526F\u9762\u76EE\uFF1A\u9752\u51A5\u53E4\u89C2\u4E2D\uFF0C\u662F\u62AB\u7740\u7EB8\u8863\u3001\u816E\u70B9\u6731\u7802\u7684\u7EB8\u624E\u4EBA\uFF0C\u80F8\u53E3\u7684\u70DB\u706B\u900F\u8FC7\u7EB8\u9AA8\uFF1B\u8840\u6708\u5893\u56ED\u91CC\uFF0C\u662F\u60AC\u7A7A\u6F02\u6765\u7684\u88C2\u9885\u5E72\u5C38\uFF1B\u800C\u5728\u7834\u6653\u5C16\u5854\u4E0A\uFF0C\u5B83\u56DE\u5230\u6700\u521D\u7684\u6A21\u6837\u2014\u2014\u7626\u9AA8\u3001\u88C2\u53E3\u3001\u5782\u7740\u957F\u722A\u7684\u8680\u5F71\u3002\u6210\u7FA4\u6E38\u8361\uFF0C\u8106\u5F31\u5374\u4E0D\u77E5\u75B2\u5026\u2014\u2014\u522B\u8BA9\u5B83\u4EEC\u628A\u4F60\u56F4\u5728\u4E2D\u592E\u3002"},stalker:{name:"\u88C2\u722A",en:"STALKER",desc:"\u9752\u51A5\u53E4\u89C2\u91CC\uFF0C\u5B83\u662F\u7EB8\u9A6C\u624E\u6210\u7684\u56DB\u8DB3\u5080\u5121\u517D\uFF0C\u7AF9\u9AA8\u5916\u9732\u3001\u7EA2\u7EF3\u7CFB\u53E3\uFF0C\u989D\u524D\u8D34\u7740\u4E00\u5F20\u7B26\uFF1B\u8840\u6708\u4E4B\u4E0B\u4E0E\u7834\u6653\u5C16\u5854\u4E0A\uFF0C\u5B83\u624D\u9732\u51FA\u516D\u773C\u4E0E\u9570\u80A2\u3002\u5B83\u9AD8\u901F\u7A81\u8FDB\u3001\u4E13\u6311\u4FA7\u7FFC\u4E0E\u80CC\u540E\u2014\u2014\u542C\u89C1\u5B83\u7684\u6B65\u70B9\u58F0\u65F6\uFF0C\u5B83\u5DF2\u7ECF\u79BB\u4F60\u5F88\u8FD1\u4E86\u3002"},bulwark:{name:"\u58C1\u5792",en:"BULWARK",desc:"\u9752\u51A5\u53E4\u89C2\u4E2D\uFF0C\u5B83\u62AB\u7532\u5982\u95E8\u795E\uFF0C\u5F69\u7ED8\u795E\u9762\uFF0C\u62D6\u7740\u4E00\u9762\u6731\u7EA2\u5DE8\u76FE\uFF0C\u80CC\u540E\u706F\u9F9B\u91CC\u9501\u7740\u4E00\u76CF\u957F\u660E\u706F\uFF1B\u8840\u6708\u4E4B\u4E0B\u624D\u662F\u94C1\u7B3C\u9AA8\u5323\u7684\u5904\u5211\u8005\uFF1B\u7834\u6653\u5C16\u5854\u4E0A\uFF0C\u5B83\u56DE\u5230\u6700\u521D\u7684\u91CD\u7532\u58C1\u5792\u2014\u2014\u9AA8\u76D4\u3001\u94C1\u80A9\u3001\u5DE8\u76FE\u3002\u6B63\u9762\u62A4\u76FE\u5927\u5E45\u524A\u51CF\u4F24\u5BB3\u2014\u2014\u7ED5\u5230\u4FA7\u7FFC\u6216\u80CC\u540E\uFF0C\u5B83\u6162\u5F97\u6765\u4E0D\u53CA\u8F6C\u8EAB\u3002"},boss:{name:"\u591C\u5195",en:"NOCTURNE",title:"\u957F\u591C\u4E4B\u738B",desc:"\u591C\u5195\u5728\u6BCF\u4E00\u91CD\u591C\u6362\u4E00\u526F\u6CD5\u8EAB\uFF1A\u9752\u51A5\u53E4\u89C2\u91CC\u662F\u62AB\u7740\u7EA2\u9ED1\u50A9\u888D\u3001\u5782\u7740\u5341\u4E8C\u65D2\u5195\u73E0\u7684\u591C\u6E38\u4E4B\u795E\uFF0C\u50A9\u9762\u4E4B\u4E0B\u6CA1\u6709\u8138\uFF0C\u53EA\u6709\u70DB\u706B\u900F\u8FC7\u88C2\u7EB9\u770B\u7740\u4F60\uFF1B\u56DE\u5230\u7834\u6653\u5C16\u5854\uFF0C\u5B83\u73B0\u51FA\u4F2A\u5929\u4F7F\u7684\u771F\u8EAB\u2014\u2014\u5206\u88C2\u7684\u9762\u5177\u3001\u4E03\u8292\u51A0\u3001\u6B8B\u7834\u7684\u53CC\u7FFC\uFF0C\u548C\u4E00\u9897\u71C3\u70E7\u7684\u6838\u5FC3\u3002\u5B83\u5728 66% \u4E0E 33% \u5207\u6362\u4E09\u6001\uFF0C\u6BCF\u4E00\u5C42\u90FD\u6BD4\u4E0A\u4E00\u5C42\u66F4\u63A5\u8FD1\u6C38\u591C\u3002"}},stages:[{id:1,roman:"I",name:"\u9752\u51A5\u53E4\u89C2",en:"AZURE ABBEY",subtitle:"\u7B2C\u4E00\u91CD\u591C \xB7 \u957F\u660E\u706F",intro:"\u9752\u51A5\u5C71\u5DC5\uFF0C\u96FE\u9501\u77F3\u9636\u3002\u53E4\u89C2\u91CC\u9053\u58EB\u6563\u5C3D\uFF0C\u53EA\u5269\u90A3\u76CF\u957F\u660E\u706F\u8FD8\u4EAE\u7740\uFF0C\u706F\u6CB9\u5374\u53EA\u591F\u4ECA\u591C\u3002\u4F60\u662F\u6700\u540E\u7684\u5B88\u706F\u4EBA\u2014\u2014\u5B88\u4F4F\u5B83\uFF0C\u8D70\u5B8C\u8FD9\u4E09\u5341\u4E8C\u8F6E\u3002",clearQuote:"\u53E4\u89C2\u7684\u949F\u81EA\u5DF1\u54CD\u4E86\u3002\u957F\u660E\u706F\u8FD8\u4EAE\u7740\u2014\u2014\u4F46\u5C71\u95E8\u4E4B\u5916\uFF0C\u8840\u6708\u5DF2\u7ECF\u5347\u8D77\u3002",chapters:[{name:"\u5C71\u95E8",en:"MOUNTAIN GATE",subtitle:"\u5C71\u96FE\u541E\u4E86\u77F3\u9636\uFF0C\u53E4\u89C2\u53EA\u5269\u4E00\u76CF\u957F\u660E\u706F\u3002"},{name:"\u591C\u8BFE",en:"NIGHT VIGIL",subtitle:"\u9053\u58EB\u90FD\u8D70\u4E86\uFF0C\u7ECF\u58F0\u8FD8\u5728\u6BBF\u91CC\u81EA\u5DF1\u5FF5\u3002"},{name:"\u7EB8\u4EBA",en:"PAPER SOULS",subtitle:"\u7EB8\u624E\u7684\u7AE5\u5B50\u62AC\u8D77\u4E86\u8138\u2014\u2014\u5B83\u6570\u8FC7\u4F60\u51E0\u56DE\u3002"},{name:"\u50A9\u9762",en:"NUO MASKS",subtitle:"\u9762\u5177\u540E\u9762\u6CA1\u6709\u8138\uFF0C\u53EA\u6709\u53E6\u4E00\u5F20\u9762\u5177\u3002"},{name:"\u767E\u9B3C",en:"HUNDRED HAUNTS",subtitle:"\u5B50\u65F6\u5F00\u89C2\uFF0C\u767E\u5E74\u672A\u5F52\u7684\u4E1C\u897F\u4E00\u8D77\u56DE\u4E86\u5BB6\u3002"},{name:"\u957F\u660E",en:"THE ETERNAL LAMP",subtitle:"\u706F\u6CB9\u5C06\u5C3D\u3002\u591C\u5195\u62AB\u7740\u5195\u65D2\uFF0C\u4ECE\u4F9B\u53F0\u540E\u8D77\u8EAB\u3002"}],boss:{name:"\u591C\u5195",en:"NOCTURNE",title:"\u957F\u591C\u4E4B\u738B",warning:"\u8B66\u62A5 \xB7 \u957F\u660E\u706F\u5C06\u7184",intro:"\u957F\u660E\u706F\u7684\u706B\u82D7\u5F2F\u5411\u4F9B\u53F0\u3002\u591C\u5195\u6234\u7740\u50A9\u9762\u4E0E\u5341\u4E8C\u65D2\u5195\u73E0\u4ECE\u6697\u5904\u8D77\u8EAB\u2014\u2014\u5B83\u6765\u5439\u7184\u6700\u540E\u4E00\u76CF\u706F\u3002",phases:["\u5F62\u6001\u4E00 \xB7 \u8D77\u50A9\uFF1A\u50A9\u9762\u5F00\u773C\uFF0C\u6BBF\u4E2D\u7EB8\u94B1\u7FFB\u98DE\uFF0C\u957F\u591C\u968F\u4E4B\u8D77\u821E\u3002","\u5F62\u6001\u4E8C \xB7 \u5F00\u9762\uFF1A\u5B83\u63ED\u4E0B\u7B2C\u4E00\u5F20\u9762\u5177\u2014\u2014\u4E0B\u9762\u8FD8\u6709\u5343\u767E\u5F20\u5728\u7B11\u3002","\u5F62\u6001\u4E09 \xB7 \u6536\u9B42\uFF1A\u5195\u65D2\u5782\u4E0B\u5982\u5E18\uFF0C\u5B83\u8981\u6536\u8D70\u89C2\u91CC\u6700\u540E\u4E00\u70B9\u4EBA\u6C14\u3002"],taunts:["\u201C\u706F\u6CB9\u5C3D\u4E86\uFF0C\u5C31\u662F\u5C3D\u4E86\u7684\u3002\u201D","\u201C\u4F60\u5B88\u7684\u8FD9\u76CF\u706F\uFF0C\u7167\u8FC7\u591A\u5C11\u4EE3\u5B88\u706F\u4EBA\uFF1F\u4ED6\u4EEC\u90FD\u5728\u8FD9\u513F\u3002\u201D","\u201C\u9762\u5177\u6234\u4E45\u4E86\uFF0C\u4F60\u8FD8\u8BB0\u5F97\u81EA\u5DF1\u7684\u8138\u4E48\uFF1F\u201D","\u201C\u628A\u706F\u7ED9\u6211\u3002\u6211\u66FF\u4F60\u5439\u7184\uFF0C\u5C31\u4E0D\u5FC5\u6015\u9ED1\u4E86\u3002\u201D"],death:"\u50A9\u9762\u88C2\u6210\u4E24\u534A\uFF0C\u5195\u65D2\u6563\u4F5C\u6EE1\u5730\u7EB8\u94B1\u3002\u957F\u660E\u706F\u9AA4\u4EAE\u2014\u2014\u7B2C\u4E00\u675F\u5149\u843D\u5728\u4F60\u7684\u80A9\u4E0A\u3002",bannerCn:"\u957F\u591C\u5D29\u89E3",bannerEn:"NOCTURNE FALLS"}},{id:2,roman:"II",name:"\u8840\u6708\u5893\u56ED",en:"BLOODMOON NECROPOLIS",subtitle:"\u7B2C\u4E8C\u91CD\u591C \xB7 \u8840\u6708\u53F8\u796D",intro:"\u53E4\u89C2\u4E4B\u5916\u4E0D\u662F\u5929\u7A7A\uFF0C\u662F\u5893\u56ED\u3002\u7B2C\u4E8C\u91CD\u591C\u7528\u8840\u6708\u7167\u660E\uFF0C\u6BCF\u4E00\u5757\u5893\u7891\u4E0A\u90FD\u523B\u7740\u4F60\u7684\u540D\u5B57\u2014\u2014\u5B83\u4EEC\u60F3\u628A\u4F60\u7559\u5728\u8FD9\u91CC\uFF0C\u6210\u4E3A\u5176\u4E2D\u6700\u5B89\u9759\u7684\u4E00\u5757\u3002",clearQuote:"\u8840\u6708\u6C89\u4E86\u4E0B\u53BB\uFF0C\u5893\u56ED\u7B2C\u4E00\u6B21\u5B89\u9759\u5F97\u50CF\u9ECE\u660E\u3002\u4F46\u811A\u4E0B\u7684\u77F3\u677F\u5F00\u59CB\u547C\u5438\u2014\u2014\u7B2C\u4E09\u91CD\u591C\uFF0C\u5728\u66F4\u6DF1\u7684\u5730\u65B9\u7B49\u4F60\u3002",chapters:[{name:"\u5893\u95E8",en:"GRAVEGATE",subtitle:"\u4F60\u63A8\u5F00\u4E86\u7B2C\u4E8C\u91CD\u591C\u7684\u95E8\uFF0C\u5893\u571F\u662F\u6696\u7684\u3002"},{name:"\u9001\u846C",en:"CORONACH",subtitle:"\u9001\u846C\u7684\u949F\u58F0\u4E0D\u4E3A\u6B7B\u8005\u800C\u9E23\uFF0C\u5B83\u5728\u6570\u4F60\u3002"},{name:"\u6398\u5893",en:"EXHUME",subtitle:"\u5B83\u4EEC\u4ECE\u516D\u5C3A\u4E4B\u4E0B\u722C\u51FA\uFF0C\u60F3\u628A\u706B\u5149\u4E5F\u62D6\u8FDB\u53BB\u3002"},{name:"\u633D\u6B4C",en:"ELEGY",subtitle:"\u6708\u4EAE\u5F00\u59CB\u6D41\u8840\uFF0C\u5893\u7891\u4E0A\u7684\u540D\u5B57\u5F00\u59CB\u6539\u5199\u3002"},{name:"\u8840\u6708",en:"BLOODMOON",subtitle:"\u8840\u6708\u5347\u5230\u4E2D\u5929\uFF0C\u5893\u5730\u6BD4\u767D\u663C\u66F4\u4EAE\u3002"},{name:"\u591C\u846C",en:"NIGHTBURIAL",subtitle:"\u949F\u58F0\u505C\u4E86\u3002\u7EEF\u6708\u53F8\u796D\u8D70\u4E0B\u796D\u575B\uFF0C\u6765\u6536\u4F60\u7684\u706B\u3002"}],boss:{name:"\u7EEF\u6708",en:"SANGUINE",title:"\u8840\u6708\u53F8\u796D",warning:"\u8B66\u62A5 \xB7 \u8840\u6708\u5347\u81F3\u4E2D\u5929",intro:"\u796D\u575B\u7684\u949F\u58F0\u505C\u4E86\u3002\u7EEF\u6708\u53F8\u796D\u62AB\u7740\u9E7F\u89D2\u4E0E\u8840\u8272\u957F\u888D\u8D70\u4E0B\u53F0\u9636\u2014\u2014\u5979\u4E3A\u8FD9\u573A\u846C\u793C\uFF0C\u7B49\u4E86\u4F60\u5F88\u4E45\u3002",phases:["\u5F62\u6001\u4E00 \xB7 \u8BF5\u7ECF\uFF1A\u5979\u5FF5\u51FA\u4F60\u7684\u540D\u5B57\uFF0C\u5893\u571F\u968F\u58F0\u88C2\u5F00\u3002","\u5F62\u6001\u4E8C \xB7 \u8840\u796D\uFF1A\u8840\u6708\u5782\u843D\uFF0C\u6574\u7247\u5893\u56ED\u4E0E\u5979\u4E00\u540C\u4F4E\u8BED\u3002","\u5F62\u6001\u4E09 \xB7 \u5B89\u9B42\uFF1A\u5979\u5F20\u5F00\u53CC\u81C2\uFF0C\u8981\u628A\u4F60\u6536\u8FDB\u6700\u540E\u4E00\u573A\u5F25\u6492\u3002"],taunts:["\u201C\u522B\u6015\u3002\u5893\u662F\u6696\u7684\u3002\u201D","\u201C\u4F60\u7684\u540D\u5B57\uFF0C\u6211\u523B\u8FC7\u4E00\u5343\u904D\u3002\u201D","\u201C\u706B\u4F1A\u706D\u7684\u3002\u6708\u4EAE\u4E0D\u4F1A\u3002\u201D","\u201C\u8DEA\u4E0B\u6765\u2014\u2014\u6211\u4E3A\u4F60\u5FF5\u6700\u540E\u4E00\u904D\u5B89\u9B42\u66F2\u3002\u201D"],death:"\u8840\u6708\u788E\u4E86\uFF0C\u50CF\u4E00\u679A\u6C89\u5165\u5730\u5E95\u7684\u65E7\u5FBD\u7AE0\u3002\u5893\u56ED\u5B89\u9759\u4E0B\u6765\u2014\u2014\u7B2C\u4E00\u7F15\u4E0D\u5C5E\u4E8E\u8840\u8272\u7684\u5149\uFF0C\u843D\u5728\u4F60\u7684\u80A9\u4E0A\u3002",bannerCn:"\u8840\u6708\u6C89\u843D",bannerEn:"THE BLOOD MOON SETS"}},{id:3,roman:"III",name:"\u6DF1\u6E0A\u8089\u5DE2",en:"ABYSSAL MAW",subtitle:"\u7B2C\u4E09\u91CD\u591C \xB7 \u4E07\u76EE\u51DD\u89C6",intro:"\u5893\u56ED\u5C3D\u5934\u662F\u4E00\u9053\u6253\u5F00\u7684\u88C2\u53E3\u3002\u7B2C\u4E09\u91CD\u591C\u6CA1\u6709\u5929\u7A7A\uFF0C\u53EA\u6709\u4F1A\u547C\u5438\u7684\u77F3\u58C1\u3001\u60AC\u6302\u7684\u9501\u94FE\uFF0C\u548C\u6570\u4E0D\u6E05\u7684\u773C\u775B\u3002\u5B83\u4ECE\u4F60\u51FA\u751F\u524D\u5C31\u5728\u770B\u7740\u4F60\u2014\u2014\u73B0\u5728\uFF0C\u5B83\u60F3\u628A\u4F60\u7559\u4E0B\u3002",clearQuote:"\u8089\u5DE2\u505C\u6B62\u4E86\u547C\u5438\uFF0C\u6240\u6709\u773C\u775B\u540C\u65F6\u9616\u4E0A\u3002\u957F\u591C\u53EA\u5269\u6700\u540E\u4E00\u91CD\u2014\u2014\u5929\uFF0C\u771F\u7684\u8981\u4EAE\u4E86\u3002",chapters:[{name:"\u88C2\u53E3",en:"THE MAW",subtitle:"\u811A\u4E0B\u7684\u77F3\u677F\u8FD8\u5728\uFF0C\u53EA\u662F\u5DF2\u7ECF\u5F00\u59CB\u547C\u5438\u3002"},{name:"\u5FC3\u8DF3",en:"HEARTBEAT",subtitle:"\u6574\u5EA7\u5DE2\u5728\u6570\u4F60\u7684\u5FC3\u8DF3\uFF0C\u4E00\u4E0B\uFF0C\u4E0D\u591A\u4E0D\u5C11\u3002"},{name:"\u5B75\u5316",en:"HATCHING",subtitle:"\u5899\u58C1\u5728\u4EA7\u5375\uFF0C\u5F71\u5B50\u7834\u58F3\u800C\u51FA\u3002"},{name:"\u7FA4\u76EE",en:"THE WATCHERS",subtitle:"\u4F60\u7EC8\u4E8E\u610F\u8BC6\u5230\uFF0C\u90A3\u4E9B\u4E0D\u662F\u661F\u661F\u3002"},{name:"\u541E\u54BD",en:"SWALLOWED",subtitle:"\u957F\u591C\u628A\u4F60\u542B\u5728\u5634\u91CC\uFF0C\u5B83\u4ECE\u4E0D\u7740\u6025\u3002"},{name:"\u6BCD\u5DE2",en:"THE MOTHER",subtitle:"\u4E07\u76EE\u7741\u5F00\u3002\u5B83\u770B\u4E86\u4F60\u5F88\u4E45\u5F88\u4E45\uFF0C\u4ECE\u4F60\u51FA\u751F\u4E4B\u524D\u3002"}],boss:{name:"\u4E07\u76EE",en:"THE WITNESS",title:"\u4E07\u76EE\u51DD\u89C6\u8005",warning:"\u8B66\u62A5 \xB7 \u6240\u6709\u773C\u775B\u540C\u65F6\u7741\u5F00",intro:"\u6BCD\u5DE2\u7684\u7A79\u9876\u88C2\u5F00\uFF0C\u5343\u4E07\u53EA\u773C\u775B\u540C\u65F6\u8F6C\u5411\u4F60\u3002\u4E07\u76EE\u964D\u4E34\u2014\u2014\u5B83\u4E0D\u662F\u6765\u6740\u4F60\u7684\uFF0C\u5B83\u662F\u6765\u786E\u8BA4\u4F60\u7EC8\u4E8E\u8D70\u5230\u4E86\u8FD9\u91CC\u3002",phases:["\u5F62\u6001\u4E00 \xB7 \u51DD\u89C6\uFF1A\u7B2C\u4E00\u53EA\u773C\u770B\u7A7F\u4F60\u7684\u62A4\u76FE\uFF0C\u7B2C\u4E8C\u53EA\u773C\u5F00\u59CB\u6570\u4F60\u7684\u5FC3\u8DF3\u3002","\u5F62\u6001\u4E8C \xB7 \u6495\u626F\uFF1A\u9501\u94FE\u7F20\u4E0A\u5DE2\u58C1\uFF0C\u5B83\u7684\u6BCF\u4E00\u53EA\u773C\u90FD\u5728\u4E0B\u4EE4\u3002","\u5F62\u6001\u4E09 \xB7 \u7EC8\u4E8E\u770B\u89C1\uFF1A\u6240\u6709\u773C\u775B\u540C\u65F6\u805A\u7126\u4E8E\u4F60\u2014\u2014\u5B83\u7B2C\u4E00\u6B21\uFF0C\u8BA4\u771F\u5730\u770B\u4E00\u4E2A\u4EBA\u3002"],taunts:["\u201C\u6211\u89C1\u8FC7\u6BCF\u4E00\u4E2A\u5929\u4EAE\u4E4B\u524D\u7684\u4EBA\u3002\u201D","\u201C\u4F60\u4EE5\u4E3A\u4F60\u5728\u8D70\u5411\u5149\uFF1F\u201D","\u201C\u522B\u7728\u773C\u2014\u2014\u6211\u8981\u597D\u597D\u770B\u770B\u4F60\u3002\u201D","\u201C\u4F60\u7EC8\u4E8E\u6765\u4E86\u3002\u6211\u7B49\u4F60\uFF0C\u6BD4\u591C\u8FD8\u4E45\u3002\u201D"],death:"\u5343\u4E07\u53EA\u773C\u775B\uFF0C\u4E00\u53EA\u4E00\u53EA\u5730\u9616\u4E0A\u3002\u957F\u591C\u5B89\u9759\u4E86\u2014\u2014\u4F60\u7AD9\u5728\u4E16\u754C\u7684\u88C2\u53E3\u524D\uFF0C\u628A\u6700\u540E\u4E00\u628A\u706B\u4E3E\u8FC7\u5934\u9876\u3002",bannerCn:"\u4E07\u76EE\u9616\u4E0A",bannerEn:"ALL EYES CLOSE"}},{id:4,roman:"IV",name:"\u7834\u6653\u5C16\u5854",en:"THE DAWN SPIRE",subtitle:"\u7B2C\u56DB\u91CD\u591C \xB7 \u957F\u591C\u4E4B\u5195",intro:"\u795E\u76FE\u5C16\u5854\u60AC\u4E8E\u6C14\u6001\u5DE8\u884C\u661F\u7684\u98CE\u66B4\u4E4B\u4E0A\uFF0C\u9ECE\u660E\u6838\u5FC3\u53EA\u5269\u6700\u540E\u4E00\u7F15\u706B\u3002\u4E09\u91CD\u957F\u591C\u4E4B\u540E\uFF0C\u6700\u540E\u7684\u6267\u706B\u8005\u56DE\u5230\u6700\u521D\u7684\u5C16\u5854\u2014\u2014\u5B88\u4F4F\u5B83\uFF0C\u8D70\u5B8C\u8FD9\u4E09\u5341\u4E8C\u8F6E\uFF0C\u8BA9\u5929\u771F\u6B63\u4EAE\u8D77\u6765\u3002",clearQuote:"\u5C16\u5854\u7684\u949F\u58F0\u7B2C\u4E00\u6B21\u4E3A\u4F60\u800C\u9E23\u3002\u957F\u591C\u9000\u6F6E\u2014\u2014\u7B2C\u4E00\u675F\u5149\u843D\u5728\u4F60\u7684\u80A9\u4E0A\u3002",chapters:[{name:"\u4F59\u70EC",en:"EMBERS",subtitle:"\u6838\u5FC3\u53EA\u5269\u6700\u540E\u4E00\u7F15\u706B\uFF0C\u957F\u591C\u5F00\u59CB\u9760\u8FD1\u3002"},{name:"\u661F\u706B",en:"SPARKS",subtitle:"\u4E00\u70B9\u706B\uFF0C\u4E5F\u80FD\u8BA9\u591C\u8272\u8FDF\u7591\u3002"},{name:"\u5F15\u71C3",en:"KINDLING",subtitle:"\u98CE\u8D77\u4E86\uFF0C\u706B\u820C\u5B66\u4F1A\u4E86\u4F38\u5C55\u3002"},{name:"\u71CE\u539F",en:"WILDFIRE",subtitle:"\u4E00\u5904\u706B\uFF0C\u70E7\u6210\u4E00\u6574\u7247\u5929\u3002"},{name:"\u711A\u591C",en:"PYRE",subtitle:"\u628A\u591C\u8272\u5F53\u67F4\uFF0C\u70E7\u5F97\u518D\u4EAE\u4E00\u4E9B\u3002"},{name:"\u5C06\u660E",en:"FIRST LIGHT",subtitle:"\u5929\u5C06\u4EAE\u672A\u4EAE\uFF0C\u957F\u591C\u505A\u6700\u540E\u7684\u53CD\u6251\u3002"}],boss:{name:"\u591C\u5195",en:"NOCTURNE",title:"\u957F\u591C\u4E4B\u738B",warning:"\u8B66\u62A5 \xB7 \u957F\u591C\u6B63\u5728\u6536\u675F",intro:"\u9ECE\u660E\u6838\u5FC3\u7684\u5149\u5F00\u59CB\u98A4\u6296\u3002\u591C\u5195\u81EA\u5854\u9876\u964D\u4E34\u2014\u2014\u5B83\u6765\u7184\u706D\u6700\u540E\u4E00\u628A\u706B\u3002",phases:["\u5F62\u6001\u4E00 \xB7 \u8680\u5149\uFF1A\u5B83\u541E\u4E0B\u6838\u5FC3\u7684\u5149\uFF0C\u6697\u6F6E\u5F00\u59CB\u4E0A\u6DA8\u3002","\u5F62\u6001\u4E8C \xB7 \u88C2\u754C\uFF1A\u5C16\u5854\u5728\u5B83\u811A\u4E0B\u4F4E\u9E23\uFF0C\u88C2\u9699\u541E\u6CA1\u7ACB\u8DB3\u4E4B\u5730\u3002","\u5F62\u6001\u4E09 \xB7 \u7EC8\u7109\uFF1A\u5B83\u4E0D\u518D\u4FDD\u7559\uFF0C\u6574\u7247\u591C\u8272\u671D\u4F60\u538B\u6765\u3002"],taunts:["\u201C\u706B\uFF1F\u6211\u89C1\u8FC7\u5B83\u4E00\u4E07\u6B21\u7184\u706D\u3002\u201D","\u201C\u4F60\u4E3E\u7740\u7684\uFF0C\u4E0D\u8FC7\u662F\u4E00\u7C92\u5782\u6B7B\u7684\u706B\u661F\u3002\u201D","\u201C\u9ECE\u660E\u4ECE\u4E0D\u66FE\u5230\u6765\uFF0C\u5B83\u53EA\u662F\u4F60\u4EEC\u7684\u4E00\u573A\u5E7B\u89C9\u3002\u201D","\u201C\u518D\u4EAE\u4E00\u70B9\u2014\u2014\u8FD9\u6837\u6211\u78BE\u788E\u4F60\u65F6\uFF0C\u624D\u770B\u5F97\u6E05\u3002\u201D"],death:"\u591C\u5195\u5D29\u89E3\uFF0C\u5316\u4F5C\u6F2B\u5929\u4F59\u70EC\u3002\u957F\u591C\u9000\u6F6E\u2014\u2014\u7B2C\u4E00\u675F\u5149\u843D\u5728\u4F60\u7684\u80A9\u4E0A\u3002",bannerCn:"\u957F\u591C\u5D29\u89E3",bannerEn:"NOCTURNE FALLS"}}],stageClear:{kicker:"STAGE CLEAR \xB7 \u957F\u591C\u9000\u6F6E",title:"\u957F\u591C\u9000\u6F6E",en:"THE NIGHT RECEDES",subtitle:"\u4F60\u6495\u5F00\u4E86\u8FD9\u4E00\u91CD\u591C\u7684\u4E00\u89D2\u3002\u706B\u8FD8\u71C3\u7740\uFF0C\u800C\u9ECE\u660E\uFF0C\u5728\u66F4\u6DF1\u7684\u5730\u65B9\u3002",cta:"\u6DF1\u5165\u4E0B\u4E00\u91CD\u591C",ctaSub:"DESCEND",stats:{score:"\u672C\u5173\u5F97\u5206",kills:"\u672C\u5173\u51C0\u5316",accuracy:"\u547D\u4E2D\u7387",time:"\u672C\u5173\u65F6\u957F",combo:"\u6700\u9AD8\u8FDE\u51FB",rank:"\u6267\u706B\u8005\u8BC4\u7EA7"}},upgrades:{overcharge:{name:"\u8FC7\u8F7D",en:"OVERCHARGE",desc:"\u6BCF\u7EA7\u6B66\u5668\u4F24\u5BB3 +20%",flavor:"\u628A\u5B89\u5168\u9608\u503C\u70E7\u65AD\uFF0C\u5F39\u5323\u91CC\u53EA\u5269\u4E0B\u4E00\u79CD\u6E29\u5EA6\u3002",glyph:"\u2301"},overspeed:{name:"\u8D85\u9891",en:"OVERCLOCK",desc:"\u6BCF\u7EA7\u5C04\u901F +8%\uFF0C\u6362\u5F39\u901F\u5EA6 +6%",flavor:"\u6273\u673A\u8FD8\u6CA1\u5230\u5E95\uFF0C\u67AA\u53E3\u5DF2\u7ECF\u5728\u7B49\u4E0B\u4E00\u53D1\u3002",glyph:"\u27DF"},aegis:{name:"\u795E\u76FE",en:"AEGIS",desc:"\u6BCF\u7EA7\u62A4\u76FE\u4E0A\u9650 +15\uFF0C\u62A4\u76FE\u6062\u590D\u901F\u5EA6 +15%",flavor:"\u957F\u591C\u649E\u4E0A\u6765\uFF0C\u788E\u7684\u662F\u957F\u591C\u3002",glyph:"\u25C8"},siphon:{name:"\u8679\u5438",en:"SIPHON",desc:"\u6BCF\u7EA7\u51FB\u6740\u56DE\u590D 2 \u751F\u547D\u4E0E 2 \u62A4\u76FE",flavor:"\u591C\u8680\u6D88\u6563\u65F6\uFF0C\u628A\u6700\u540E\u4E00\u70B9\u6E29\u5EA6\u7559\u7ED9\u4F60\u3002",glyph:"\u2727"},chrono:{name:"\u51DD\u65F6",en:"STASIS",desc:"\u6BCF\u7EA7\u65F6\u95F4\u51DD\u6EDE\u51B7\u5374 -8%\uFF0C\u6301\u7EED\u65F6\u95F4 +0.5 \u79D2",flavor:"\u4E00\u79D2\u949F\u591F\u957F\u4E86\u2014\u2014\u53EA\u8981\u5B83\u80AF\u4E3A\u4F60\u505C\u4F4F\u3002",glyph:"\u25C7"},dash:{name:"\u76F8\u4F4D",en:"PHASE",desc:"\u6BCF\u7EA7\u76F8\u4F4D\u51B2\u523A\u51B7\u5374 -10%\uFF0C\u65E0\u654C\u65F6\u95F4 +0.03 \u79D2",flavor:"\u4F60\u4E0D\u662F\u5728\u9003\uFF0C\u4F60\u53EA\u662F\u6BD4\u9ED1\u6697\u5148\u5230\u4E86\u4E00\u6B65\u3002",glyph:"\u27C1"},pierce:{name:"\u8D2F\u7A7F",en:"PIERCE",desc:"\u6BCF\u7EA7\u8109\u51B2\u6B65\u67AA\u4E0E\u5947\u70B9\u78C1\u8F68\u989D\u5916\u7A7F\u900F 1 \u4E2A\u76EE\u6807",flavor:"\u4E00\u7EBF\u4E4B\u95F4\uFF0C\u6CA1\u6709\u5148\u540E\uFF0C\u53EA\u6709\u4E00\u4E32\u7184\u706D\u7684\u591C\u3002",glyph:"\u2316"},nova:{name:"\u65B0\u661F",en:"NOVA",desc:"\u6BCF\u7EA7\u51FB\u6740\u89E6\u53D1\u65B0\u661F\uFF1A\u8303\u56F4\u4F24\u5BB3 +30\uFF0C\u534A\u5F84 +0.1 \u7C73",flavor:"\u6BCF\u4E00\u58F0\u7EC8\u7ED3\uFF0C\u90FD\u662F\u4E00\u573A\u5FAE\u578B\u7684\u65E5\u51FA\u3002",glyph:"\u2726"},renewal:{name:"\u65B0\u751F",en:"RENEWAL",desc:"\u6BCF\u7EA7\u6BCF\u8F6E\u7ED3\u675F\u56DE\u590D 8 \u70B9\u751F\u547D",flavor:"\u8F6E\u6B21\u4E4B\u95F4\uFF0C\u628A\u706B\u4ECE\u7070\u70EC\u91CC\u91CD\u65B0\u62E2\u8D77\u6765\u3002",glyph:"\u25B3"}},upgradeScreen:{kicker:"\u706B\u79CD \xB7 \u6DFB\u85AA",title:"\u9009\u62E9\u4F60\u7684\u706B\u79CD",subtitle:"\u4E09\u5F20\u724C\uFF0C\u53D6\u4E00\u5F20\u2014\u2014\u4ECA\u665A\u7684\u706B\uFF0C\u7531\u4F60\u6765\u6DFB\u3002",hint:"\u5F3A\u5316\u7ACB\u5373\u751F\u6548\uFF0C\u672C\u5C40\u5168\u7A0B\u6709\u6548\uFF1B\u6570\u5B57\u952E\u6216\u9F20\u6807\uFF0C\u9009\u4E00\u5F20\u5E26\u8D70\u3002",level:"\u5F3A\u5316\u7B49\u7EA7",pickHint:"\u6309\u4E0B 1 / 2 / 3 \u6216\u70B9\u51FB\u5361\u724C"},pause:{kicker:"\u7A0D\u4F5C\u505C\u987F",title:"\u957F\u591C\u6682\u6B47",subtitle:"\u706B\u79CD\u8FD8\u5728\uFF0C\u8DEF\u8FD8\u5728\u3002\u51C6\u5907\u597D\uFF0C\u5C31\u56DE\u5230\u706B\u7EBF\u3002",resume:"\u56DE\u5230\u706B\u7EBF",restart:"\u91CD\u65B0\u5F00\u59CB",quit:"\u79BB\u5F00\u957F\u591C",settingsTitle:"\u8BBE\u7F6E",sensitivity:"\u9F20\u6807\u7075\u654F\u5EA6",masterVolume:"\u4E3B\u97F3\u91CF",musicVolume:"\u97F3\u4E50\u97F3\u91CF",quality:"\u6E32\u67D3\u753B\u8D28",qualityOptions:["2K \u539F\u751F","1080P","\u81EA\u9002\u5E94"],adsMode:"\u5F00\u955C\u65B9\u5F0F",adsOptions:["\u6309\u4F4F\u53F3\u952E","\u5207\u6362\u5F00\u955C"],controlsTitle:"\u64CD\u4F5C\u6307\u5357"},victory:{kicker:"\u56DB\u91CD\u957F\u591C\u5DF2\u5C3D \xB7 \u7B2C\u4E00\u675F\u5149",title:"\u7834\u6653",en:"DAYBREAK",subtitle:"\u4F60\u8D70\u8FC7\u4E86\u53E4\u89C2\u3001\u5893\u56ED\u3001\u8089\u5DE2\u4E0E\u5C16\u5854\uFF0C\u628A\u4E00\u767E\u4E8C\u5341\u516B\u8F6E\u957F\u591C\u70E7\u6210\u4E86\u4E00\u4E2A\u7F3A\u53E3\u3002\u5149\uFF0C\u4ECE\u90A3\u91CC\u6D8C\u4E86\u8FDB\u6765\u3002",quote:"\u4F60\u5B88\u4F4F\u7684\u4E0D\u4EC5\u662F\u9ECE\u660E\uFF0C\u8FD8\u6709\u90A3\u4E2A\u4E00\u63D0\u8D77\u672A\u6765\u5C31\u4F1A\u53D1\u5149\u7684\u81EA\u5DF1\u3002\u5929\u4EAE\u4E86\u2014\u2014\u4ECA\u5929\uFF0C\u624D\u521A\u521A\u5F00\u59CB\u3002",cta:"\u518D\u71C3\u4E00\u5C40",ctaSub:"REKINDLE",stats:{score:"\u603B\u5F97\u5206",kills:"\u51C0\u5316\u6570",accuracy:"\u547D\u4E2D\u7387",time:"\u884C\u52A8\u65F6\u957F",combo:"\u6700\u9AD8\u8FDE\u51FB",rank:"\u6267\u706B\u8005\u8BC4\u7EA7"}},defeat:{kicker:"\u706B\u79CD\u5C1A\u5B58 \xB7 \u957F\u591C\u672A\u592E",title:"\u706B\u79CD\u672A\u7184",en:"STILL BURNING",subtitle:"\u957F\u591C\u8D62\u4E0B\u4E86\u8FD9\u4E00\u8F6E\uFF0C\u4F46\u5B83\u6CA1\u80FD\u62FF\u8D70\u4F60\u624B\u91CC\u7684\u706B\u3002",quote:"\u5012\u4E0B\u53EA\u662F\u4E0B\u4E00\u6B21\u70B9\u706B\u524D\u7684\u4E00\u5C0F\u6BB5\u9ED1\u6697\u3002\u628A\u706B\u4E3E\u5F97\u66F4\u9AD8\u4E00\u70B9\uFF0C\u56DE\u5230\u957F\u591C\u2014\u2014\u4ECA\u5929\u7684\u9ECE\u660E\uFF0C\u8FD8\u6765\u5F97\u53CA\u7531\u4F60\u6765\u70B9\u3002",cta:"\u91CD\u65B0\u70B9\u71C3",ctaSub:"REIGNITE",stats:{wave:"\u62B5\u8FBE\u5173\u5361",kills:"\u51C0\u5316\u6570",accuracy:"\u547D\u4E2D\u7387",score:"\u603B\u5F97\u5206"}},tips:["\u8109\u51B2\u6B65\u67AA\u538B\u5236\u4E2D\u8DDD\u79BB\uFF0C\u65E5\u5195\u9730\u5F39\u4E13\u6CBB\u8D34\u8138\uFF0C\u5947\u70B9\u78C1\u8F68\u8D1F\u8D23\u4E00\u7EBF\u8D2F\u7A7F\u3002","\u58C1\u5792\u7684\u62A4\u76FE\u53EA\u62A4\u6B63\u9762\u2014\u2014\u7ED5\u5230\u4FA7\u7FFC\u6216\u80CC\u540E\uFF0C\u5B83\u6162\u5F97\u6765\u4E0D\u53CA\u8F6C\u8EAB\u3002","\u65F6\u95F4\u51DD\u6EDE\uFF08Q\uFF09\u3001\u76F8\u4F4D\u51B2\u523A\uFF08V\uFF09\u4E0E\u6ED1\u94F2\uFF08C\uFF09\u662F\u4F60\u7684\u4E09\u5F20\u5E95\u724C\uFF1B\u51B2\u523A\u7684\u65E0\u654C\u65F6\u95F4\uFF0C\u80FD\u5E26\u4F60\u7A7F\u8FC7\u6700\u5BC6\u7684\u706B\u529B\u3002","\u8FDE\u51FB\u8D8A\u957F\uFF0C\u5F97\u5206\u8D8A\u9AD8\u3002\u51C6\u661F\u7A33\u4E00\u70B9\uFF0C\u6BD4\u5F00\u67AA\u5FEB\u4E00\u70B9\u66F4\u503C\u94B1\u3002","\u62A4\u76FE\u4F1A\u81EA\u884C\u6062\u590D\uFF0C\u751F\u547D\u4E0D\u4F1A\uFF1B\u4E2D\u5F39\u540E\u5148\u62C9\u5F00\u8DDD\u79BB\uFF0C\u522B\u7528\u5269\u4E0B\u7684\u8840\u53BB\u6362\u4E00\u4E2A\u8FDE\u6740\u3002","\u6BCF\u8F6E\u7ED3\u675F\uFF0C\u4E09\u9009\u4E00\u5F3A\u5316\u2014\u2014\u6CA1\u6709\u552F\u4E00\u6B63\u786E\u7684\u706B\uFF0C\u53EA\u6709\u4F60\u4ECA\u665A\u60F3\u600E\u4E48\u70E7\u3002"],floaters:{waveClear:"\u957F\u591C\u9000\u53BB\u4E00\u7A0B",coreResonance:"\u6838\u5FC3\u5171\u9E23 +",shieldBreak:"\u62A4\u76FE\u788E\u88C2",chrono:"\u4E07\u7C41\u51DD\u6EDE",bossPhase:"\u4E3B\u5BB0 \xB7 \u8715\u53D8",dashReady:"\u76F8\u4F4D\u5C31\u7EEA"},rank:{S:"\u6267\u706B\u8005 \xB7 \u4F60\u8BA9\u9ECE\u660E\u63D0\u524D\u5230\u6765",A:"\u71C3\u706F\u4EBA \xB7 \u957F\u591C\u4E3A\u4F60\u9000\u8BA9\u4E09\u5206",B:"\u5B88\u706B\u4EBA \xB7 \u706B\u79CD\u672A\u7184\uFF0C\u5C1A\u5F85\u71CE\u539F",C:"\u62B1\u85AA\u8005 \xB7 \u5148\u62A4\u4F4F\u8FD9\u7C07\u706B\uFF0C\u518D\u8C08\u5929\u4EAE"}};var Ln=45,Es=Ln-1.9,to=Ln*.62,yn=Math.PI*2,ym=bs.clamp,O3=bs.lerp;function Dl(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Nl(n,e,t,i=Es){let s=!1;for(let r=0;r<2;r++)for(let o of t)if(o.kind==="circle"){let a=n.x-o.x,c=n.z-o.z,l=o.r+e,u=a*a+c*c;if(u<l*l){let h=Math.sqrt(u)||1e-4,d=(l-h)/h;n.x+=a*d,n.z+=c*d,s=!0}}else if(o.kind==="box"){let a=n.x-o.x,c=n.z-o.z,l=Math.cos(o.rot),u=Math.sin(o.rot),h=a*l-c*u,d=a*u+c*l,p=ym(h,-o.hx,o.hx),v=ym(d,-o.hz,o.hz),E=h-p,m=d-v,f=E*E+m*m;if(f>e*e)continue;let b=h,T=d;if(f>1e-8){let I=Math.sqrt(f),x=e-I;b+=E/I*x,T+=m/I*x}else{let I=o.hx-Math.abs(h),x=o.hz-Math.abs(d);I<x?b=(h>=0?1:-1)*(o.hx+e):T=(d>=0?1:-1)*(o.hz+e)}let M=b*l+T*u,R=-b*u+T*l;n.x=o.x+M,n.z=o.z+R,s=!0}if(i){let r=Math.hypot(n.x,n.z),o=i-e;r>o&&(n.x*=o/r,n.z*=o/r,s=!0)}return s}function vm(n,e,t,i,s=!0){let r=null,o=(a,c,l)=>{a>5e-4&&a<t&&(!r||a<r.t)&&(r={t:a,normal:c?c.clone():new D(0,1,0),kind:l,point:null})};if(s&&e.y<-1e-5){let a=-n.y/e.y;a>0&&o(a,new D(0,1,0),"floor")}for(let a of i)if(a.kind==="circle"){let c=n.x-a.x,l=n.z-a.z,u=e.x*e.x+e.z*e.z;if(u<1e-9)continue;let h=2*(c*e.x+l*e.z),d=c*c+l*l-a.r*a.r,p=h*h-4*u*d;if(p<0)continue;let v=Math.sqrt(p),E=(-h-v)/(2*u);if(E<5e-4&&(E=(-h+v)/(2*u)),E<5e-4)continue;let m=n.y+e.y*E;if(m<0||m>a.h||m<.001)continue;let f=n.x+e.x*E-a.x,b=n.z+e.z*E-a.z;o(E,new D(f,0,b).normalize(),"static")}else if(a.kind==="box"){let c=Math.cos(a.rot),l=Math.sin(a.rot),u=n.x-a.x,h=n.z-a.z,d=u*c-h*l,p=u*l+h*c,v=n.y,E=e.x*c-e.z*l,m=e.x*l+e.z*c,f=e.y,b=-1/0,T=1/0,M=-1,R=1,I=[[d,E,-a.hx,a.hx,0],[v,f,0,a.h,1],[p,m,-a.hz,a.hz,2]],x=!1;for(let[X,ie,he,N,q]of I){if(Math.abs(ie)<1e-7){if(X<he||X>N){x=!0;break}continue}let Y=(he-X)/ie,J=(N-X)/ie,oe=-1;if(Y>J){let ae=Y;Y=J,J=ae,oe=1}if(Y>b&&(b=Y,M=q,R=oe),J<T&&(T=J),b>T){x=!0;break}}if(x||T<5e-4)continue;let C=b>5e-4?b:T;if(C>=t)continue;let F=M===0?new D(R,0,0):M===1?new D(0,R,0):new D(0,0,R),B=new D(F.x*c+F.z*l,F.y,-F.x*l+F.z*c);o(C,B,"static")}return r&&(r.point=n.clone().addScaledVector(e,r.t)),r}var Q2=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position.z = gl_Position.w;
}
`,j2=`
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

// Stage 3 (restored pre-\u56FD\u98CE): celestial starlit dawn sky
vec3 celestialSky(vec3 dir) {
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
// Stage 0 helpers: periodic ink-wash ridgelines and crane silhouettes
float inkRidge(float az, float seed) {
  float x = cos(az), z = sin(az);
  float n = fbm(vec2(x * 2.2 + seed, z * 2.2 - seed * 0.6));
  float n2 = noise(vec2(x * 6.0 - seed * 0.8, z * 6.0 + seed * 1.6) + 2.3);
  float peaks = 0.5 + 0.5 * sin(az * 3.0 + seed * 1.7) * sin(az * 1.0 - seed * 0.9 + 0.6);
  return 0.020 + 0.082 * pow(peaks, 1.30) + 0.055 * n * (0.40 + 0.60 * peaks) + 0.020 * (n2 - 0.5);
}

float craneShape(vec3 dir, vec3 cen, float size, float yaw, float flap) {
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), cen) + vec3(0.0001, 0.0, 0.0));
  vec3 up = cross(cen, right);
  vec2 p = vec2(dot(dir, right), dot(dir, up)) / size;
  float cs = cos(yaw), sn = sin(yaw);
  p = vec2(cs * p.x - sn * p.y, sn * p.x + cs * p.y);
  float body = smoothstep(0.26, 0.14, length(vec2(p.x * 0.75, p.y * 2.8)));
  float neck = smoothstep(0.06, 0.015, abs(p.y - 0.05 - 0.09 * p.x)) * smoothstep(0.15, 0.32, p.x) * smoothstep(1.15, 0.82, p.x);
  float wing = 0.0;
  for (int i = 0; i < 2; i++) {
    float s = i == 0 ? 1.0 : -1.0;
    float curve = s * (0.52 * abs(p.x) - 0.20 * p.x * p.x) + flap * abs(p.x) * 0.22;
    float w = smoothstep(0.085, 0.022, abs(p.y - curve)) * smoothstep(1.05, 0.86, abs(p.x)) * smoothstep(0.08, 0.20, abs(p.x));
    wing = max(wing, w);
  }
  return max(max(body, neck), wing);
}

// Stage 0: ink-wash dawn (\u56FD\u98CE) \u2014 \u9752\u9EDB hills, pale moon, ink clouds, cranes
vec3 dawnSky(vec3 dir) {
  float az = atan(dir.z, dir.x);
  vec3 col = mix(uSkyHorizon, uSkyTop, smoothstep(0.0, 0.68, dir.y));
  col += uHazeB * exp(-abs(dir.y - 0.06) * 9.0) * 0.20;

  // sparse stars washed in moonlight
  col += starField(dir) * vec3(0.80, 0.88, 0.95) * 0.28 * smoothstep(0.04, 0.40, dir.y);

  // drifting ink cloud bands
  vec2 cp = dir.xz * 2.1 + dir.y * 0.95;
  float w = fbm(cp * 1.3 + vec2(uTime * 0.006, 0.0));
  float cl = fbm(cp * 2.5 + w * 1.7 + 4.1);
  float cl2 = fbm(cp * 5.2 - w * 0.7 + 9.3);
  float spread = exp(-abs(dir.y - 0.20) * 3.8);
  float cloud = smoothstep(0.44, 0.82, cl) * spread;
  col = mix(col, uHazeA, cloud * 0.72);
  col += uHazeB * smoothstep(0.66, 0.92, cl2) * spread * 0.22;

  // pale amber moon with a soft halo
  vec3 moonDir = normalize(uBodyDir);
  float sd = max(dot(dir, moonDir), 0.0);
  col += uBodyGlow * (pow(sd, 4.0) * 0.28 + pow(sd, 18.0) * 0.32 + pow(sd, 120.0) * 0.55);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), moonDir) + vec3(0.0001, 0.0, 0.0));
  vec3 up = cross(moonDir, right);
  vec2 q = vec2(dot(dir, right), dot(dir, up)) / max(uBodyRadius, 0.001);
  float mr = length(q);
  if (mr < 1.0) {
    float z = sqrt(max(1.0 - mr * mr, 0.0));
    float m1 = fbm(q * 2.2 + 3.4);
    float m2 = fbm(q * 5.6 + 8.6);
    vec3 mc = uBodyCol * (0.86 + 0.16 * m2);
    mc = mix(mc, uBodyCol * vec3(0.72, 0.78, 0.86), smoothstep(0.36, 0.72, m1) * 0.55);
    mc *= 0.80 + 0.20 * z;
    mc += uBodyGlow * 0.25 * pow(1.0 - z, 2.5);
    col = mix(col, mc, smoothstep(1.0, 0.95, mr));
  }

  // a thin ink veil drifting across the moon
  float veil = smoothstep(0.58, 0.86, cl2) * exp(-abs(dir.y - 0.24) * 7.0);
  col = mix(col, uHazeA, veil * 0.30);

  // crane silhouettes
  float cranes = 0.0;
  cranes = max(cranes, craneShape(dir, normalize(vec3(-0.52, 0.48, -0.72)), 0.034, 0.16, sin(uTime * 1.6) * 0.16 + 0.05));
  cranes = max(cranes, craneShape(dir, normalize(vec3(-0.30, 0.40, -0.89)), 0.026, 0.06, sin(uTime * 1.9 + 1.1) * 0.14 + 0.03));
  cranes = max(cranes, craneShape(dir, normalize(vec3(0.42, 0.43, -0.81)), 0.030, -0.14, sin(uTime * 1.5 + 2.2) * 0.15 + 0.04));
  cranes = max(cranes, craneShape(dir, normalize(vec3(0.60, 0.34, -0.73)), 0.022, -0.08, sin(uTime * 2.0 + 0.6) * 0.13 + 0.02));
  col = mix(col, vec3(0.014, 0.020, 0.024), clamp(cranes, 0.0, 1.0) * 0.92 * smoothstep(-0.10, 0.15, dir.y));

  // three layers of ink-wash mountains around the horizon
  float hFar = 0.085 + inkRidge(az, 1.3) * 0.90;
  float mFar = smoothstep(hFar + 0.008, hFar - 0.008, dir.y);
  vec3 farCol = mix(vec3(0.105, 0.155, 0.170), vec3(0.045, 0.072, 0.086), smoothstep(0.02, 0.26, dir.y));
  farCol += uHorizonGlow * exp(-abs(dir.y - 0.07) * 14.0) * 0.35;
  col = mix(col, farCol, mFar * 0.90);

  float hMid = 0.055 + inkRidge(az, 2.7) * 0.74;
  float mMid = smoothstep(hMid + 0.007, hMid - 0.007, dir.y);
  vec3 midCol = mix(vec3(0.050, 0.078, 0.090), vec3(0.018, 0.030, 0.038), smoothstep(0.01, 0.22, dir.y));
  midCol += uHorizonGlow * exp(-abs(dir.y - 0.04) * 18.0) * 0.18;
  col = mix(col, midCol, mMid * 0.94);

  float hNear = 0.030 + inkRidge(az, 4.4) * 0.58;
  float mNear = smoothstep(hNear + 0.006, hNear - 0.006, dir.y);
  col = mix(col, vec3(0.010, 0.017, 0.021), mNear * 0.97);

  // warm low mist over the ridgeline, strongest under the moon
  vec3 dirFlat = normalize(vec3(dir.x, 0.0001, dir.z));
  vec3 moonFlat = normalize(vec3(moonDir.x, 0.0, moonDir.z));
  float azWarm = pow(max(dot(dirFlat, moonFlat), 0.0), 3.0);
  col += uHorizonGlow * exp(-abs(dir.y) * 10.0) * (0.25 + 0.55 * azWarm) * 0.55;

  // below the horizon \u2014 indigo ink abyss
  col = mix(col, vec3(0.006, 0.010, 0.014) + vec3(0.02, 0.035, 0.04) * pow(max(-dir.y, 0.0), 0.6), smoothstep(0.0, -0.35, dir.y) * 0.85);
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
  else if (uTheme < 2.5) col = mawSky(dir);
  else col = celestialSky(dir);
  gl_FragColor = vec4(col, 1.0);
}
`,eM=`
varying vec3 vWorld;
void main() {
  vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,tM=`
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

// Stage 0: auspicious cloud scrolls (\u4E91\u7EB9) in a band around the centre
float cloudScrolls(float r, float a, float S) {
  float band = smoothstep(18.7 * S, 19.0 * S, r) * smoothstep(21.7 * S, 21.3 * S, r);
  if (band <= 0.001) return 0.0;
  float u = a / TAU * 36.0;
  float v = (r - 18.9 * S) / (2.3 * S);
  float cell = floor(u);
  vec2 q = vec2(fract(u) - 0.5 + 0.12 * mod(cell, 2.0), v - 0.25);
  float s = 0.0;
  float d = length(q - vec2(-0.24, 0.28));
  s += smoothstep(0.055, 0.018, abs(d - 0.17));
  d = length(q - vec2(0.22, 0.34));
  s += smoothstep(0.050, 0.016, abs(d - 0.14));
  d = length(q - vec2(0.0, 0.20));
  s += smoothstep(0.045, 0.015, abs(d - 0.22));
  s += smoothstep(0.050, 0.015, abs(q.y - 0.10 - 0.10 * sin(q.x * 9.0))) * smoothstep(0.48, 0.38, abs(q.x)) * 0.8;
  return clamp(s, 0.0, 1.0) * band;
}

// Stage 0: \u56DE\u7EB9 meander border tracing the outer rim
float meanderBorder(float r, float a, float S) {
  float band = smoothstep(26.6 * S, 26.85 * S, r) * smoothstep(28.15 * S, 27.9 * S, r);
  if (band <= 0.001) return 0.0;
  float u = a / TAU * 72.0 + 0.5;
  float cf = fract(u);
  float v = (r - 26.65 * S) / (1.5 * S);
  vec2 q = vec2((cf - 0.5) * 0.72, v - 0.5);
  float sq = max(abs(q.x), abs(q.y));
  float s = smoothstep(0.045, 0.02, abs(sq - 0.36));
  s += smoothstep(0.045, 0.02, abs(sq - 0.18));
  s += smoothstep(0.050, 0.02, abs(q.x)) * step(0.05, q.y) * smoothstep(0.40, 0.34, abs(q.y)) * step(0.20, abs(q.y)) * 0.8;
  s += smoothstep(0.045, 0.02, abs(q.y)) * step(0.0, q.x) * smoothstep(0.40, 0.34, abs(q.x)) * step(0.22, abs(q.x)) * 0.7;
  return clamp(s, 0.0, 1.0) * band;
}

// Stage 0: square \u6731\u7802 seal marks in a ring
float sealMarks(float r, float a, float S) {
  float band = smoothstep(24.0 * S, 24.2 * S, r) * smoothstep(26.0 * S, 25.8 * S, r);
  if (band <= 0.001) return 0.0;
  float u = a / TAU * 48.0 + 0.5;
  float ci = floor(u);
  float h = hash21(vec2(ci, 7.3));
  if (h < 0.16) return 0.0;
  float v = (r - 24.05 * S) / (1.8 * S);
  vec2 q = vec2((fract(u) - 0.5) * 0.66, v - 0.5);
  float sq = max(abs(q.x), abs(q.y));
  float s = smoothstep(0.05, 0.02, abs(sq - 0.38));
  s += smoothstep(0.04, 0.015, abs(q.x + 0.10)) * step(abs(q.y), 0.22) * step(0.35, fract(h * 9.1));
  s += smoothstep(0.04, 0.015, abs(q.y + 0.10)) * step(abs(q.x), 0.22) * step(0.40, fract(h * 13.7));
  s += smoothstep(0.04, 0.015, abs(q.y - 0.15)) * step(abs(q.x), 0.18) * step(0.55, fract(h * 5.3));
  s += smoothstep(0.30, 0.20, length(q - vec2(0.12, -0.08))) * step(0.70, fract(h * 3.7)) * 0.7;
  return clamp(s, 0.0, 1.0) * band;
}

void main() {
  vec2 p = vWorld.xz;
  float r = length(p);
  float a = atan(p.y, p.x);
  float S = ${Ln.toFixed(1)} / 30.0;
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

  // Stage 0: ink-stone wash, \u56DE\u7EB9 / \u4E91\u7EB9 borders and a cinnabar seal ring
  if (uTheme < 0.5) {
    float inkWarp = fbm(p * (0.18 / S) + vec2(uTime * 0.020, -uTime * 0.012) + 2.0);
    float inkFlow = fbm(p * (0.34 / S) + vec2(-uTime * 0.016, uTime * 0.020) + inkWarp * 1.6 + 7.3);
    col += vec3(0.020, 0.026, 0.028) * (inkWarp - 0.5);
    col += vec3(0.030, 0.040, 0.040) * smoothstep(0.55, 0.85, inkFlow) * 0.55;
    float m = meanderBorder(r, a, S);
    float cs = cloudScrolls(r, a, S);
    float seal = sealMarks(r, a, S);
    float goldPulse = 0.72 + 0.20 * sin(uTime * 0.9 + r * 0.35);
    col += vec3(0.42, 0.30, 0.14) * (m * 0.5 + cs * 0.34) * goldPulse;
    col += uRuneColor * seal * (0.55 + 0.14 * sin(uTime * 1.2 + a * 2.0));
    float ripple = smoothstep(0.06, 0.0, abs(fract(r * (0.11 / S) + sin(a * 7.0 + uTime * 0.2) * 0.15) - 0.5));
    col += vec3(0.045, 0.060, 0.065) * ripple * smoothstep(18.0 * S, 26.0 * S, r) * 0.35;
  }

  col += glow;
  gl_FragColor = vec4(col, 1.0);
}
`,nM=`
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
`,iM=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,sM=`
varying vec3 vN;
varying vec3 vW;
void main() {
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,rM=`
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
`,oM=`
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
`,aM=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,lM=`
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
`,cM=`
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
`,uM=`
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
`,hM=`
precision highp float;
uniform vec3 uColor;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.0, d); a *= a;
  gl_FragColor = vec4(uColor * (0.8 + vA), a * vA * 0.85);
}
`,dM=[{name:"Ink-Wash Dawn (\u56FD\u98CE\xB7\u58A8\u6708\u5C71\u95E8)",fogColor:726297,fogDensity:.0038,envIntensity:.48,hemiSky:8165544,hemiGround:2365202,hemiIntensity:.46,ambientColor:2701890,ambientIntensity:.3,sunColor:16767142,sunIntensity:1.3,rimColor:5210504,rimIntensity:.52,lightDir:[-.42,.3,-.86],sky:{bodyDir:[-.42,.3,-.86],bodyRadius:.155,bodyCol:[.78,.66,.46],bodyGlow:[.4,.27,.14],top:[.004,.007,.012],horizon:[.026,.042,.05],hazeA:[.012,.019,.024],hazeB:[.055,.082,.088],horizonGlow:[.13,.09,.048]},giant:{deep:[.01,.02,.025],mid:[.06,.1,.11],band:[.18,.24,.23],vein:[.1,.15,.15],rim:[.3,.45,.5]},floor:{baseCol:[.008,.01,.011],baseVar:[.012,.015,.016],baseHi:[.017,.02,.021],glowA:[.26,.185,.085],glowB:[.32,.085,.05],glowC:[.34,.29,.2],accent:[.32,.14,.06],corePool:[.15,.105,.045],playerGlow:[.12,.088,.052],rimSpill:[.045,.032,.015],rimViolet:[.012,.026,.022],rune:0,runeColor:[.58,.05,.03],membrane:0},core:{base:16761178,boss:16730674,victory:16770736,crystalColor:3812374,inner:[1.05,.82,.42],halo:[[.98,.64,.22],[.88,.23,.12],[.28,.55,.52]],shardColor:3023894,shardEmissive:16761178,warmColor:16756832,warmIntensity:8},rim:{base:[.88,.57,.22],boss:[.95,.19,.12],victory:[1.05,.82,.36]},pedestalGold:[1.05,.67,.25],rimUnder:[.58,.22,.09],pylon:{bandA:[.82,.54,.19],bandB:[.86,.22,.09],crystalA:[.92,.64,.23],crystalB:[.92,.27,.1]},cover:{tip:[.82,.55,.2],slit:[.68,.42,.15],emblem:[.95,.33,.12]},portalA:[.7,.23,.1],portalB:[.55,.44,.21],crownEmissive:1708552,crownGlow:[.38,.28,.12],monoGlowA:[.32,.25,.11],monoGlowB:[.45,.19,.09],motes:[.3,.22,.11]},{name:"Bloodmoon Necropolis",fogColor:1311501,fogDensity:.0052,envIntensity:.78,hemiSky:16738906,hemiGround:1968930,hemiIntensity:.9,ambientColor:3806754,ambientIntensity:.6,sunColor:16734790,sunIntensity:2.15,rimColor:10110719,rimIntensity:1.15,lightDir:[.22,.3,-.93],sky:{bodyDir:[.22,.3,-.93],bodyRadius:.25,bodyCol:[1,.2,.095],bodyGlow:[1.15,.16,.1],top:[.02,.004,.016],horizon:[.25,.022,.048],hazeA:[.48,.045,.07],hazeB:[.5,.06,.08],horizonGlow:[.62,.07,.055]},giant:{deep:[.03,.006,.018],mid:[.26,.05,.085],band:[.1,.02,.1],vein:[.42,.06,.08],rim:[.9,.16,.22]},floor:{baseCol:[.008,.006,.014],baseVar:[.018,.01,.026],baseHi:[.02,.012,.032],glowA:[1,.08,.1],glowB:[.75,.18,1],glowC:[1,.7,.26],accent:[.75,.22,1],corePool:[.55,.12,.14],playerGlow:[.5,.13,.14],rimSpill:[.14,.025,.035],rimViolet:[.11,.03,.16],rune:1,runeColor:[1.35,.1,.08],membrane:0},core:{base:16722486,boss:11816191,victory:16761946,crystalColor:3803922,inner:[3,.55,.65],halo:[[3,.65,.45],[2.2,.35,3],[3,.25,.35]],shardColor:3806752,shardEmissive:16730682,warmColor:16734762,warmIntensity:34},rim:{base:[2.6,.35,.4],boss:[2.2,.4,3],victory:[2.6,1.8,.6]},pedestalGold:[3,.5,.55],rimUnder:[2.4,.25,.3],pylon:{bandA:[2.6,.3,.35],bandB:[1.8,.35,2.9],crystalA:[3,.4,.45],crystalB:[2.2,.45,3]},cover:{tip:[2.6,.35,.4],slit:[2.2,.28,.35],emblem:[2.4,.45,2.8]},portalA:[2.8,.3,.36],portalB:[1.5,.35,3],crownEmissive:2492424,crownGlow:[1.3,.15,.2],monoGlowA:[1.5,.2,.25],monoGlowB:[2.2,.45,.4],motes:[1,.32,.34]},{name:"Abyssal Maw",fogColor:726280,fogDensity:.0058,envIntensity:.82,hemiSky:10931298,hemiGround:1712660,hemiIntensity:.9,ambientColor:2767388,ambientIntensity:.62,sunColor:14082160,sunIntensity:2.05,rimColor:4181914,rimIntensity:1.2,lightDir:[.1,.17,-.98],sky:{bodyDir:[.1,.17,-.98],bodyRadius:.2,bodyCol:[.62,.78,.22],bodyGlow:[.45,.62,.18],top:[.006,.02,.018],horizon:[.13,.17,.055],hazeA:[.17,.3,.1],hazeB:[.4,.48,.1],horizonGlow:[.34,.44,.12]},giant:{deep:[.008,.028,.016],mid:[.12,.22,.07],band:[.24,.18,.03],vein:[.2,.36,.08],rim:[.35,.75,.25]},floor:{baseCol:[.012,.018,.012],baseVar:[.022,.026,.014],baseHi:[.03,.022,.016],glowA:[.32,1,.28],glowB:[1,.55,.15],glowC:[1,.75,.3],accent:[.85,.95,.2],corePool:[.35,.62,.22],playerGlow:[.22,.48,.16],rimSpill:[.07,.1,.03],rimViolet:[.1,.07,.02],rune:0,runeColor:[1.35,.1,.08],membrane:1},core:{base:9305914,boss:16734762,victory:16761946,crystalColor:1849869,inner:[1.6,3,.75],halo:[[2.4,3,.55],[1.4,2.6,.5],[.4,2.4,1.4]],shardColor:1978392,shardEmissive:8257338,warmColor:13172570,warmIntensity:30},rim:{base:[.5,2.4,.55],boss:[2.8,1.4,.25],victory:[2.6,1.8,.6]},pedestalGold:[.65,2.6,.45],rimUnder:[.45,1.9,.35],pylon:{bandA:[.45,2.4,.6],bandB:[2.2,2.2,.4],crystalA:[.55,2.8,.65],crystalB:[2.6,2.3,.45]},cover:{tip:[.5,2.4,.65],slit:[.42,2,.5],emblem:[2.4,2,.35]},portalA:[.55,2.8,.62],portalB:[1.7,2.5,.38],crownEmissive:796168,crownGlow:[.55,1.2,.38],monoGlowA:[.45,1.3,.45],monoGlowB:[1.6,1.5,.35],motes:[.62,.95,.3]},{name:"Starlit Dawn",fogColor:395282,fogDensity:.0032,envIntensity:.72,hemiSky:8228351,hemiGround:1839142,hemiIntensity:.85,ambientColor:2240597,ambientIntensity:.55,sunColor:16758660,sunIntensity:2.3,rimColor:4156927,rimIntensity:1.15,lightDir:[-.55,.065,-.83],sky:{bodyDir:[-.55,.065,-.83],bodyRadius:.2,bodyCol:[0,0,0],bodyGlow:[0,0,0],top:[0,0,0],horizon:[0,0,0],hazeA:[0,0,0],hazeB:[0,0,0],horizonGlow:[0,0,0]},giant:{deep:[.012,.03,.085],mid:[.08,.22,.36],band:[.46,.2,.22],vein:[.05,.2,.24],rim:[.2,.48,.95]},floor:{baseCol:[.01,.015,.028],baseVar:[.014,.022,.04],baseHi:[.016,.02,.034],glowA:[.06,.72,1],glowB:[1,.12,.42],glowC:[1,.7,.26],accent:[1,.46,.15],corePool:[.389,.713,.741],playerGlow:[.1,.42,.65],rimSpill:[.045,.065,.11],rimViolet:[.1,.04,.15],rune:0,runeColor:[1.35,.1,.08],membrane:0},core:{base:2611711,boss:16725596,victory:16761946,crystalColor:732730,inner:[1.6,2.6,3],halo:[[2.7,1.65,.5],[.3,1.9,2.8],[2.4,.55,1.2]],shardColor:1780538,shardEmissive:2873855,warmColor:16754250,warmIntensity:30},rim:{base:[.16,1.6,2.4],boss:[2.4,.5,.85],victory:[2.6,1.8,.6]},pedestalGold:[2.8,1.55,.42],rimUnder:[2,.5,.18],pylon:{bandA:[.18,1.8,2.6],bandB:[2.6,1.2,.35],crystalA:[.28,1.9,2.8],crystalB:[2.8,1.35,.42]},cover:{tip:[.2,1.6,2.3],slit:[.12,1.2,1.9],emblem:[2.4,1.15,.35]},portalA:[2.3,.45,3.2],portalB:[2.3,.45,3.2],crownEmissive:531494,crownGlow:[.1,1,1.5],monoGlowA:[.12,1.2,1.7],monoGlowB:[1.8,.85,.3],motes:[.35,.85,1]}];function _m(n,e){let t=Dl(20261218),i=[],s=[],r=[],o=[],a=[],c=[],l=[],u=null,h=null,d=null;n.fog=new Oa(395282,.0032);let p=document.createElement("canvas");p.width=512,p.height=256;let v=p.getContext("2d"),E=v.createLinearGradient(0,0,0,256);E.addColorStop(0,"#04050d"),E.addColorStop(.38,"#101533"),E.addColorStop(.52,"#4a2c54"),E.addColorStop(.56,"#c56b3a"),E.addColorStop(.66,"#17112e"),E.addColorStop(1,"#02030a"),v.fillStyle=E,v.fillRect(0,0,512,256);let m=(ge,H,ht,_t)=>{let _=v.createRadialGradient(ge,H,0,ge,H,ht);_.addColorStop(0,_t),_.addColorStop(1,"rgba(0,0,0,0)"),v.fillStyle=_,v.fillRect(ge-ht,H-ht,ht*2,ht*2)};m(105,140,120,"rgba(255,160,90,0.85)"),m(360,95,100,"rgba(50,190,255,0.55)"),m(430,170,90,"rgba(180,70,255,0.45)");let f=new qi(p);f.mapping=vr,f.colorSpace=zn;let b=new Mr(e),T=b.fromEquirectangular(f);n.environment=T.texture,n.environmentIntensity=.72,f.dispose(),b.dispose();let M=new D(-.55,.065,-.83).normalize(),R=new Sn({uniforms:{uTime:{value:0},uSunDir:{value:M},uTheme:{value:0},uBodyDir:{value:new D(.22,.3,-.93).normalize()},uBodyRadius:{value:.25},uBodyCol:{value:new Ue(1,.2,.095)},uBodyGlow:{value:new Ue(1.15,.16,.1)},uSkyTop:{value:new Ue(.02,.004,.016)},uSkyHorizon:{value:new Ue(.25,.022,.048)},uHazeA:{value:new Ue(.48,.045,.07)},uHazeB:{value:new Ue(.5,.06,.08)},uHorizonGlow:{value:new Ue(.62,.07,.055)}},vertexShader:Q2,fragmentShader:j2,side:ci,depthWrite:!1,depthTest:!1,fog:!1}),I=new je(new _i(1,72,48),R);I.frustumCulled=!1,I.renderOrder=-100,n.add(I);let x=new Sn({uniforms:{uTime:{value:0},uDeep:{value:new Ue(.012,.03,.085)},uMid:{value:new Ue(.08,.22,.36)},uBand:{value:new Ue(.46,.2,.22)},uVein:{value:new Ue(.05,.2,.24)},uRimCol:{value:new Ue(.2,.48,.95)}},vertexShader:sM,fragmentShader:rM,fog:!1}),C=new je(new _i(280,64,48),x);C.position.set(0,-335,-10),C.renderOrder=-90,n.add(C);let F=new ll(8228351,1839142,.85);n.add(F);let B=new Kr(2240597,.55);n.add(B);let X=new _s(16758660,2.3);X.position.copy(M).multiplyScalar(80),n.add(X);let ie=new _s(4156927,1.15);ie.position.set(50,26,60),n.add(ie);let he=new rn({color:725277,metalness:.92,roughness:.32}),N=new rn({color:1581882,metalness:.85,roughness:.38}),q=new rn({color:2761267,metalness:.8,roughness:.42}),Y=(ge,H,ht)=>new Ue(ge,H,ht),J=(ge,H,ht,_t={})=>new Cn({color:Y(ge,H,ht),..._t}),oe=new Sn({uniforms:{uTime:{value:0},uPlayer:{value:new D(0,0,to)},uBoss:{value:0},uVictory:{value:0},uPower:{value:1},uTheme:{value:0},uBaseCol:{value:new Ue(.01,.015,.028)},uBaseVar:{value:new Ue(.014,.022,.04)},uBaseHi:{value:new Ue(.016,.02,.034)},uGlowA:{value:new Ue(.06,.72,1)},uGlowB:{value:new Ue(1,.12,.42)},uGlowC:{value:new Ue(1,.7,.26)},uAccent:{value:new Ue(1,.46,.15)},uCorePool:{value:new Ue(.389,.713,.741)},uPlayerGlow:{value:new Ue(.1,.42,.65)},uRimSpill:{value:new Ue(.045,.065,.11)},uRimViolet:{value:new Ue(.1,.04,.15)},uRuneColor:{value:new Ue(1.35,.1,.08)},uRune:{value:0},uMembrane:{value:0}},vertexShader:eM,fragmentShader:tM,fog:!1}),ae=new je(new Xi(Ln,128),oe);ae.rotation.x=-Math.PI/2,ae.position.y=.005,n.add(ae);let ne=new je(new Mn(Ln,Ln*.93,2.6,96,1,!1),he);ne.position.y=-1.3,n.add(ne);let Z=new je(new Ti(Ln*.92,15,64,1,!0),he);Z.rotation.x=Math.PI,Z.position.y=-10.1,n.add(Z);let le=new je(new An(Ln+.1,.26,8,160),N);le.rotation.x=Math.PI/2,le.position.y=.04,n.add(le);let $=new je(new An(Ln-.12,.055,6,160),J(.16,1.6,2.4));$.rotation.x=Math.PI/2,$.position.y=.1,n.add($);let W=new je(new An(Ln*.95,.12,6,160),J(2,.5,.18));W.rotation.x=Math.PI/2,W.position.y=-2.55,n.add(W);for(let ge=0;ge<24;ge++){let H=ge/24*yn,ht=new je(new Tn(.35,3.4,2.6),N);ht.position.set(Math.cos(H)*(Ln-.4),-3.5,Math.sin(H)*(Ln-.4)),ht.rotation.y=-H+Math.PI/2,ht.rotation.z=.25,n.add(ht)}for(let ge=0;ge<12;ge++){let H=ge/12*yn,ht=Ln*.902,_t=Math.cos(H)*ht,_=Math.sin(H)*ht,S=new Be;S.position.set(_t,0,_),S.rotation.y=-H;let w=new je(new Mn(1.15,1.45,.7,6),he);w.position.y=.35,S.add(w);let U=new je(new Mn(.3,.82,7.2,4,1),N);U.position.y=4.2,U.rotation.y=Math.PI/4,S.add(U);let k=new je(new Mn(.52,.28,.55,4),he);k.position.y=8,k.rotation.y=Math.PI/4,S.add(k);let ce=ge%2===0?J(.18,1.8,2.6):J(2.6,1.2,.35);c.push({mat:ce,key:ge%2===0?"bandA":"bandB"});for(let _e=0;_e<4;_e++){let fe=new je(new Mn(.7-_e*.11,.74-_e*.11,.055,4),ce);fe.position.y=2.2+_e*1.45,fe.rotation.y=Math.PI/4,S.add(fe)}let de=J(ge%2===0?.28:2.8,ge%2===0?1.9:1.35,ge%2===0?2.8:.42);c.push({mat:de,key:ge%2===0?"crystalA":"crystalB"});let Se=new je(new ls(.36,0),de);Se.position.y=9.35,S.add(Se),S.userData={crystal:Se,phase:ge*1.3},n.add(S),i.push({obj:Se,kind:"float",baseY:9.35,phase:ge*1.3}),o.push({kind:"circle",x:_t,z:_,r:1.05,h:8.5,tag:"pylon"})}let pe=[{radius:Ln*.26,offsetDeg:0,count:6,scale:.82},{radius:Ln*.52,offsetDeg:22.5,count:8,scale:1}];for(let ge of pe)for(let H=0;H<ge.count;H++){let _t=(ge.offsetDeg+H/ge.count*360)*Math.PI/180,_=ge.radius,S=Math.cos(_t)*_,w=Math.sin(_t)*_,U=-(_t+Math.PI/2),k=new Be;k.position.set(S,0,w),k.rotation.y=U,k.scale.setScalar(ge.scale);let ce=new je(new Tn(5.4,1.55,.86),N);ce.position.y=.86,k.add(ce);let de=new je(new Tn(5.9,.22,1.25),he);de.position.y=.11,k.add(de);let Se=new je(new Tn(5.55,.14,1),q);Se.position.y=1.68,k.add(Se);let _e=J(.2,1.6,2.3);for(let A of[-2.72,2.72]){let V=new je(new Mn(.22,.4,2.1,4),he);V.position.set(A,1.05,0),V.rotation.y=Math.PI/4,k.add(V);let Q=new je(new ls(.19,0),_e);Q.position.set(A,2.35,0),k.add(Q)}let fe=J(.12,1.2,1.9),me=J(2.4,1.15,.35);for(let A of[-1.5,0,1.5]){let V=new je(new Tn(.62,.62,.92),fe);V.position.set(A,.9,0),k.add(V)}let be=new je(new An(.27,.035,6,20),me);be.position.set(0,1.28,0),k.add(be),l.push({mat:_e,key:"tip"},{mat:fe,key:"slit"},{mat:me,key:"emblem"}),n.add(k),o.push({kind:"box",x:S,z:w,hx:2.85*ge.scale,hz:.58*ge.scale,h:2.1*ge.scale,rot:U,tag:"cover"})}let te=new Be;te.position.set(0,0,0),n.add(te);let ye=new je(new Mn(2.65,3.25,.82,8),he);ye.position.y=.41,ye.rotation.y=Math.PI/8,te.add(ye);let ke=new je(new Mn(1.95,2.5,.35,8),N);ke.position.y=.98,ke.rotation.y=Math.PI/8,te.add(ke);let nt=new je(new An(2.35,.06,6,64),J(.25,1.9,2.8));nt.rotation.x=Math.PI/2,nt.position.y=1.17,te.add(nt);let Gt=new je(new An(2.72,.035,6,64),J(2.8,1.55,.42));Gt.rotation.x=Math.PI/2,Gt.position.y=.82,te.add(Gt);let ot=new rn({color:732730,emissive:2611711,emissiveIntensity:2.8,metalness:.4,roughness:.15}),Mt=new je(new ls(1.05,0),ot);Mt.scale.set(.78,1.55,.78),Mt.position.y=3.45,te.add(Mt);let Et=new je(new ls(.48,0),J(1.6,2.6,3));Et.scale.set(.8,1.5,.8),Et.position.y=3.45,te.add(Et);let Ae=new Be;Ae.position.y=3.45,te.add(Ae);let Ze=[[1.55,.035,.4,0,.2],[1.9,.045,-.6,.5,0],[2.25,.028,.2,-.7,.6]],He=[J(2.7,1.65,.5),J(.3,1.9,2.8),J(2.4,.55,1.2)];Ze.forEach(([ge,H,ht,_t,_],S)=>{let w=new je(new An(ge,H,6,72),He[S]);w.rotation.set(ht,_,_t),w.userData.baseRot=w.rotation.clone(),Ae.add(w),i.push({obj:w,kind:"halo",speed:[.35,-.27,.21][S]})});let et=new rn({color:1780538,emissive:2873855,emissiveIntensity:1.2,metalness:.8,roughness:.25});for(let ge=0;ge<5;ge++){let H=new je(new ol(.17,0),ge%2?He[0]:et);H.position.set(Math.cos(ge*1.256)*1.35,0,Math.sin(ge*1.256)*1.35),Ae.add(H)}let ze=new je(new Mn(.55,1.25,60,24,1,!0),new Sn({uniforms:{uTime:{value:0},uPower:{value:.55},uColor:{value:Y(.25,.9,1.25)}},vertexShader:iM,fragmentShader:nM,transparent:!0,blending:fn,depthWrite:!1,side:Rn,fog:!1}));ze.position.y=30.2,te.add(ze);let St=new Ki(4839679,150,Ln*1.6,2);St.position.set(0,3.6,0),te.add(St);let ct=new Ki(16753226,30,Ln*.7,2);ct.position.set(0,1.6,0),te.add(ct),o.push({kind:"circle",x:0,z:0,r:2.85,h:5.5,tag:"core"});for(let ge=0;ge<12;ge++){let H=(15+ge*30)*Math.PI/180,ht=Ln*.844,_t=Math.cos(H)*ht,_=Math.sin(H)*ht;r.push(new D(_t,0,_));let S=new Be;S.position.set(_t,0,_),S.lookAt(0,0,0);let w=new Ue(2.3,.45,3.2),U=new Cn({color:w.clone(),transparent:!0,opacity:.4,blending:fn,depthWrite:!1}),k=new je(new An(1.42,.075,6,48),U);k.position.y=2.25,S.add(k);let ce=new Cn({color:w.clone().multiplyScalar(.75),transparent:!0,opacity:.3,blending:fn,depthWrite:!1}),de=new je(new An(1.05,.035,6,40),ce);de.position.set(0,2.25,.04),S.add(de);let Se=new Sn({uniforms:{uTime:{value:0},uFlash:{value:0},uColor:{value:w.clone()}},vertexShader:aM,fragmentShader:oM,transparent:!0,blending:fn,depthWrite:!1,side:Rn,fog:!1}),_e=new je(new Xi(1.36,40),Se);_e.position.y=2.25,S.add(_e);let fe=new Cn({color:w.clone(),transparent:!0,opacity:.35,blending:fn,depthWrite:!1}),me=new je(new An(1.5,.04,6,48),fe);me.rotation.x=Math.PI/2,me.position.y=.07,S.add(me);for(let be of[-1.7,1.7]){let A=new je(new Tn(.16,2.6,.4),N);A.position.set(be,1.4,0),S.add(A)}n.add(S),s.push({group:S,ring:k,ring2:de,disc:_e,discMat:Se,ringMat:U,ringMat2:ce,groundRing:me,groundMat:fe,flash:0,phase:ge*.8,alt:ge%2})}let Bt=new Be,Vt=new rn({color:461846,metalness:.9,roughness:.5,emissive:531494,emissiveIntensity:.6}),$t=J(.1,1,1.5),re=[[86,4.5,1.15,0,2.4,34],[97,2,.8,2.4,-5,26],[108,-7.5,1.35,4.2,2,30]];for(let[ge,H,ht,_t,_,S]of re){let w=new je(new An(ge,ht,6,96,_*Math.PI/180),Vt);w.rotation.x=Math.PI/2,w.rotation.z=0;let U=new Be;U.rotation.y=_t,U.position.y=H,w.rotation.z=0,U.add(w);let k=new je(new An(ge-ht*.65,.06,4,80,_*Math.PI/180),$t);k.rotation.x=Math.PI/2,U.add(k),k.position.y=.05,Bt.add(U)}n.add(Bt);let En=new Be;n.add(En);let Rt=new rn({color:461588,metalness:.82,roughness:.55}),un=J(.12,1.2,1.7),Qe=J(1.8,.85,.3);for(let ge=0;ge<16;ge++){let H=t()*yn,ht=Ln+22+t()*95,_t=10+t()*46,_=2.2+t()*5,S=-16+(ge<9?t()*30:t()*56),w=new Be;w.position.set(Math.cos(H)*ht,S,Math.sin(H)*ht),w.rotation.y=t()*yn,w.rotation.z=(t()-.5)*.35;let U=new je(new Mn(_*.38,_*.72,_t,4,1),Rt);U.rotation.y=Math.PI/4,w.add(U);let k=new je(new Ti(_*.38,_t*.28,4),Rt);if(k.position.y=_t*.64,k.rotation.y=Math.PI/4,w.add(k),ge%2===0){let ce=new je(new Tn(.14,_t*.55,.14),ge%4===0?un:Qe);ce.position.set(0,-_t*.1,_*.52),w.add(ce)}else{let ce=new je(new An(_*.55,.1,4,16),un);ce.rotation.x=Math.PI/2,ce.position.y=_t*.18,w.add(ce)}En.add(w)}for(let ge=0;ge<28;ge++){let H=t()*yn,ht=Ln+3+t()*30,_t=.4+t()*1.6,_=new je(new Za(_t,0),Rt);_.position.set(Math.cos(H)*ht,-3-t()*12,Math.sin(H)*ht),_.rotation.set(t()*3,t()*3,t()*3),En.add(_)}let hn=560,vt=new Float32Array(hn*3),Tt=new Float32Array(hn);for(let ge=0;ge<hn;ge++){let H=t()*yn,ht=4+Math.sqrt(t())*(Ln*1.2);vt[ge*3]=Math.cos(H)*ht,vt[ge*3+1]=.3+t()*17,vt[ge*3+2]=Math.sin(H)*ht,Tt[ge]=t()}let G=new xn;G.setAttribute("position",new Fn(vt,3)),G.setAttribute("aSeed",new Fn(Tt,1));let P=new Sn({uniforms:{uTime:{value:0},uColor:{value:new Ue(.35,.85,1)},uPixelRatio:{value:Math.min(e.getPixelRatio(),2)}},vertexShader:`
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
    `,transparent:!0,blending:fn,depthWrite:!1,fog:!1}),ve=new fr(G,P);ve.frustumCulled=!1,n.add(ve);let Re=new qn,Ce=new D(0,1,0),Ke=new D,Ye=new D;function xe(ge,H,ht,_t){if(!_t.length)return null;let _=new Hs(H,ht,_t.length);for(let S=0;S<_t.length;S++){let w=_t[S];Re.position.set(w.x||0,w.y||0,w.z||0),Re.rotation.set(w.rx||0,w.ry||0,w.rz||0);let U=w.s??1;Re.scale.set(w.sx??U,w.sy??U,w.sz??U),Re.updateMatrix(),_.setMatrixAt(S,Re.matrix)}return _.instanceMatrix.needsUpdate=!0,_.frustumCulled=!1,ge.add(_),_}function we(ge,H,ht,_t,_,S,w,U){let k=Dl(U),ce=new Float32Array(H*3),de=new Float32Array(H);for(let me=0;me<H;me++){let be=k()*yn,A=ht+Math.sqrt(k())*(_t-ht);ce[me*3]=Math.cos(be)*A,ce[me*3+1]=_+k()*(S-_),ce[me*3+2]=Math.sin(be)*A,de[me]=k()}let Se=new xn;Se.setAttribute("position",new Fn(ce,3)),Se.setAttribute("aSeed",new Fn(de,1));let _e=new Sn({uniforms:{uTime:{value:0},uColor:{value:new Ue(w[0],w[1],w[2])}},vertexShader:uM,fragmentShader:hM,transparent:!0,blending:fn,depthWrite:!1,fog:!1}),fe=new fr(Se,_e);return fe.frustumCulled=!1,ge.add(fe),_e}function $e(){let ge=new Be;ge.visible=!1;let H=Dl(453431309),ht=new rn({color:2761780,roughness:.92,metalness:.08,emissive:1574153,emissiveIntensity:.75,flatShading:!0,fog:!1}),_t=new rn({color:1183514,roughness:.9,metalness:.12,emissive:852743,emissiveIntensity:.6,flatShading:!0,fog:!1}),_=new rn({color:1775394,roughness:.5,metalness:.8,emissive:2492432,emissiveIntensity:.5,fog:!1}),S=new rn({color:1445913,roughness:.95,metalness:0,emissive:1180682,emissiveIntensity:.5,fog:!1}),w=new Cn({color:591375,fog:!1}),U=J(2.8,.85,.3),k=J(2.6,.3,.22),ce=J(1.4,.25,.5),de=new Di,Se=.85,_e=2.85;de.moveTo(-Se,0),de.lineTo(-Se,_e-Se),de.absarc(0,_e-Se,Se,Math.PI,0,!0),de.lineTo(Se,0),de.closePath();let fe=new Ws(de,{depth:.38,bevelEnabled:!1,curveSegments:10});fe.translate(0,0,-.19);let me=[];for(let Lt=0;Lt<84;Lt++){let gt=H()*yn,sn=49.5+Math.pow(H(),.8)*17,Xt=.8+H()*.9;me.push({x:Math.cos(gt)*sn,y:-.25,z:Math.sin(gt)*sn,ry:-gt-Math.PI/2+(H()-.5)*.7,rx:(H()-.5)*.18,rz:(H()-.5)*.42,sx:Xt*(.85+H()*.3),sy:Xt*(.85+H()*.5),sz:Xt})}xe(ge,fe,ht,me);let be=new Di;be.moveTo(-.17,0),be.lineTo(-.17,1.55),be.lineTo(-.62,1.55),be.lineTo(-.62,1.9),be.lineTo(-.17,1.9),be.lineTo(-.17,2.65),be.lineTo(.17,2.65),be.lineTo(.17,1.9),be.lineTo(.62,1.9),be.lineTo(.62,1.55),be.lineTo(.17,1.55),be.lineTo(.17,0),be.closePath();let A=new Ws(be,{depth:.22,bevelEnabled:!1});A.translate(0,0,-.11);let V=[];for(let Lt=0;Lt<26;Lt++){let gt=H()*yn,sn=50.5+H()*16,Xt=1+H()*.8;V.push({x:Math.cos(gt)*sn,y:-.25,z:Math.sin(gt)*sn,ry:-gt-Math.PI/2+(H()-.5)*.7,rx:(H()-.5)*.2,rz:(H()-.5)*.52,s:Xt})}xe(ge,A,_t,V);let Q=new Tn(1,1,1);Q.translate(0,.5,0);let ee=[];for(let Lt=0;Lt<10;Lt++){let gt=H()*yn,sn=58+H()*16;ee.push({x:Math.cos(gt)*sn,y:-.4,z:Math.sin(gt)*sn,ry:-gt-Math.PI/2+(H()-.5)*.5,rz:(H()-.5)*.12,sx:4.2+H()*2.2,sy:3.4+H()*1.8,sz:4.2+H()*2})}xe(ge,Q,_t,ee);let se=[];for(let Lt=0;Lt<15;Lt++){let gt=H()*yn,sn=53+H()*25,Xt=new D(Math.cos(gt)*sn,-.6,Math.sin(gt)*sn),bn=5+H()*5,Dt=H()*yn,vn=.12+H()*.32,Dn=new D(Math.sin(vn)*Math.cos(Dt),1,Math.sin(vn)*Math.sin(Dt)).normalize(),tn=(cn,Nn,ii,Gi,or)=>{let Ur=cn.clone().addScaledVector(Nn,ii);if(se.push({a:cn,b:Ur,r:Gi}),or<=0)return;let oo=or>=2?H()<.6?3:2:H()<.5?2:1;for(let Ls=0;Ls<oo;Ls++){let Zl=new D(H()-.5,H()*.4,H()-.5).normalize(),Fr=Nn.clone().applyAxisAngle(Zl,.5+H()*.55);Fr.y=Math.abs(Fr.y)*.8+.28,Fr.normalize(),tn(Ur,Fr,ii*(.62+H()*.16),Gi*(.62+H()*.12),or-1)}};tn(Xt,Dn,bn*.55,.38+H()*.22,3)}let Ee=new Mn(.5,1,1,5,1,!0),qe=new Hs(Ee,S,se.length);for(let Lt=0;Lt<se.length;Lt++){let gt=se[Lt];Ye.subVectors(gt.b,gt.a);let sn=Ye.length();Ke.addVectors(gt.a,gt.b).multiplyScalar(.5),Ye.multiplyScalar(1/sn),Re.position.copy(Ke),Re.quaternion.setFromUnitVectors(Ce,Ye),Re.scale.set(gt.r,sn,gt.r),Re.updateMatrix(),qe.setMatrixAt(Lt,Re.matrix)}qe.instanceMatrix.needsUpdate=!0,qe.frustumCulled=!1,ge.add(qe);let Le=[],Te=66;for(let Lt=0;Lt<Te;Lt++){if(H()<.2)continue;let gt=Lt/Te*yn+(H()-.5)*.02,sn=47.6+(H()-.5)*.5,Xt=Math.cos(gt)*sn,bn=Math.sin(gt)*sn,Dt=-Math.sin(gt),vn=Math.cos(gt),Dn=yn*sn/Te*.96,tn=-gt-Math.PI/2,cn=2.3+H()*.7,Nn=(H()-.5)*.22;for(let ii of[-.47,.47])Le.push({x:Xt+Dt*ii*Dn,y:(cn+.6)*.5,z:bn+vn*ii*Dn,ry:tn,rz:Nn,sx:.24,sy:cn+.6,sz:.24});for(let ii of[-.3,-.1,.1,.3])Le.push({x:Xt+Dt*ii*Dn,y:cn*.5,z:bn+vn*ii*Dn,ry:tn,rz:Nn*.5,sx:.11,sy:cn,sz:.11});for(let ii of[cn*.34,cn*.78])Le.push({x:Xt,y:ii,z:bn,ry:tn,rz:Nn*.3,sx:Dn,sy:.1,sz:.12})}xe(ge,new Tn(1,1,1),_,Le);let Fe=new Di,We=3,ft=5.2,Je=10.4,st=.62;Fe.moveTo(-We,0),Fe.lineTo(-We,ft),Fe.quadraticCurveTo(-We,Je-1.6,0,Je),Fe.quadraticCurveTo(We,Je-1.6,We,ft),Fe.lineTo(We,0),Fe.lineTo(We-st,0),Fe.lineTo(We-st,ft),Fe.quadraticCurveTo(We-st,Je-1.6-st,0,Je-st),Fe.quadraticCurveTo(-We+st,Je-1.6-st,-We+st,ft),Fe.lineTo(-We+st,0),Fe.closePath();let an=new Ws(Fe,{depth:.7,bevelEnabled:!1,curveSegments:10});an.translate(0,0,-.35);let Qt=new rn({color:2301228,roughness:.92,metalness:.08,emissive:2229770,emissiveIntensity:.8,flatShading:!0,fog:!1}),en=[];for(let Lt=0;Lt<14;Lt++){let gt=Lt/14*yn+(H()-.5)*.2,sn=62+H()*16,Xt=1+H()*.7;en.push({x:Math.cos(gt)*sn,y:-.5,z:Math.sin(gt)*sn,ry:-gt-Math.PI/2+(H()-.5)*.25,rz:(H()-.5)*.1,sx:Xt,sy:Xt*(.9+H()*.25),sz:Xt})}xe(ge,an,Qt,en);let Pn=(Lt,gt,sn)=>{let Xt=new Be,bn=(cn,Nn,ii,Gi,or,Ur,oo)=>{let Ls=new je(new Tn(cn,Nn,ii),oo);return Ls.position.set(Gi,or,Ur),Xt.add(Ls),Ls};bn(20,26,14,0,13,0,w),bn(8,18,20,-14,9,2,w),bn(8,18,20,14,9,2,w),bn(8,46,8,-14,23,-2,w),bn(8,46,8,14,23,-2,w);let Dt=new Ti(6.2,18,4);for(let cn of[-14,14]){let Nn=new je(Dt,w);Nn.position.set(cn,55,-2),Nn.rotation.y=Math.PI/4,Xt.add(Nn)}let vn=new je(new Ti(6.5,16,4),w);vn.position.set(0,34,0),vn.rotation.y=Math.PI/4,Xt.add(vn);let Dn=new je(new Xi(3.4,24),k);Dn.position.set(0,17,7.1),Xt.add(Dn);let tn=new je(new An(3.7,.35,6,24),w);return tn.position.set(0,17,7.2),Xt.add(tn),bn(1.6,6.5,.4,-14,30,2.2,ce),bn(1.6,6.5,.4,14,30,2.2,ce),bn(1.6,5,.4,-14,16,2.2,ce),bn(1.6,5,.4,14,16,2.2,ce),bn(3.6,6.5,.4,0,3.4,7.2,ce),Xt.position.set(Math.cos(gt)*Lt,0,Math.sin(gt)*Lt),Xt.rotation.y=-gt-Math.PI/2,Xt.scale.setScalar(sn),Xt};ge.add(Pn(112,.85,1.25)),ge.add(Pn(128,4.15,1.4));let ut=[],Vn=[];for(let Lt=0;Lt<30;Lt++){let gt=Lt/30*yn+(H()-.5)*.12,sn=48.2+H()*2.4,Xt=Math.cos(gt)*sn,bn=Math.sin(gt)*sn,Dt=2.6+H()*.9;ut.push({x:Xt,y:Dt*.5,z:bn,ry:-gt,sx:.18,sy:Dt,sz:.18}),Vn.push({x:Xt,y:Dt+.25,z:bn,s:.26+H()*.1,ry:H()*yn})}xe(ge,new Tn(1,1,1),_,ut),xe(ge,new ls(1,0),U,Vn);let ln=we(ge,130,46.5,86,.6,16,[1,.34,.16],19226);return ge.userData.animate=Lt=>{ln.uniforms.uTime.value=Lt;let gt=.74+.26*Math.sin(Lt*5.1)*Math.sin(Lt*1.7+1.2);U.color.setRGB(2.8*gt,.85*gt,.3*gt);let sn=.82+.18*Math.sin(Lt*1.3+.5);k.color.setRGB(2.6*sn,.3*sn,.22*sn)},ge}function j(){let ge=new Be;ge.visible=!1;let H=Dl(700757),ht=new rn({color:7035974,roughness:.85,metalness:.05,emissive:2371599,emissiveIntensity:.7,flatShading:!0,fog:!1}),_t=new rn({color:8007208,roughness:.8,metalness:.05,emissive:3411980,emissiveIntensity:.8,flatShading:!0,fog:!1}),_=new rn({color:3818532,roughness:.75,metalness:.08,emissive:1845772,emissiveIntensity:.8,flatShading:!0,fog:!1}),S=new rn({color:2369055,roughness:.45,metalness:.75,emissive:857610,emissiveIntensity:.6,fog:!1}),w=new Vs([new D(0,0,0),new D(.5,5,1),new D(-.4,11,2.6),new D(.3,17,4.8),new D(-.2,22,7.6),new D(.4,25,10.5)]),U=new pr(w,22,.95,7,!1),k=[],ce=[];for(let Te=0;Te<24;Te++){let Fe=Te/24*yn+(H()-.5)*.2,We=57+H()*19,ft=.7+H()*.65,Je={x:Math.cos(Fe)*We,y:-.8,z:Math.sin(Fe)*We,ry:-Fe-Math.PI/2+(H()-.5)*.3,rz:(H()-.5)*.12,sx:ft,sy:ft*(.85+H()*.3),sz:ft};Te%3===0?ce.push(Je):k.push(Je)}xe(ge,U,ht,k),xe(ge,U,_t,ce);let de=new Vs([new D(0,0,0),new D(.6,2.6,.3),new D(-.5,5.4,.9),new D(.7,8.2,.5),new D(.1,10.6,1.5),new D(1.1,12.2,2.6),new D(2.4,12.9,3)]),Se=new pr(de,26,.62,6,!1),_e=26,fe=new Hs(Se,_,_e);fe.instanceMatrix.setUsage(hs),fe.frustumCulled=!1;let me=[];for(let Te=0;Te<_e;Te++){let Fe=Te/_e*yn+(H()-.5)*.18,We=50.5+H()*16;me.push({x:Math.cos(Fe)*We,z:Math.sin(Fe)*We,ry:-Fe-Math.PI/2+(H()-.5)*.4,s:.75+H()*.9,phase:H()*yn,speed:.5+H()*.6,amp:.05+H()*.08})}ge.add(fe);function be(Te){for(let Fe=0;Fe<me.length;Fe++){let We=me[Fe],ft=Math.sin(Te*We.speed+We.phase)*We.amp,Je=Math.cos(Te*We.speed*.7+We.phase*1.7)*We.amp*.7;Re.position.set(We.x,-.8,We.z),Re.rotation.set(Je,We.ry,ft),Re.scale.set(We.s,We.s*1.05,We.s),Re.updateMatrix(),fe.setMatrixAt(Fe,Re.matrix)}fe.instanceMatrix.needsUpdate=!0}be(0);let A=[];for(let Te=0;Te<13;Te++){let Fe=H()*yn,We=47.5+H()*14,ft=24+H()*16,Je=7+H()*16,st=Math.floor(Je/.82),an=(H()-.5)*.14,Qt=(H()-.5)*.14;for(let en=0;en<st;en++){let Pn=ft-en*.82;A.push({x:Math.cos(Fe)*We+an*(ft-Pn),y:Pn,z:Math.sin(Fe)*We+Qt*(ft-Pn),rx:H()*.2-.1,ry:(en%2===0?0:Math.PI/2)+Fe,rz:H()*.2-.1,s:.85+H()*.3})}}xe(ge,new An(.42,.11,5,9),S,A);let V=new _i(1,32,22),Q=[],ee=[[.55,100,30,11,[.8,.82,.34],[.42,1,.24]],[1.75,122,36,14,[.76,.8,.3],[.5,1,.2]],[2.95,108,26,10,[.82,.84,.36],[.36,.95,.22]],[4.05,132,40,15,[.78,.8,.32],[.46,1,.26]],[5.3,112,32,12,[.8,.83,.34],[.4,1,.22]]];for(let[Te,Fe,We,ft,Je,st]of ee){let an=new Sn({uniforms:{uTime:{value:0},uLook:{value:new D(0,0,1)},uBlink:{value:0},uSclera:{value:new Ue(Je[0],Je[1],Je[2])},uIris:{value:new Ue(st[0],st[1],st[2])},uPupil:{value:new Ue(.015,.04,.01)}},vertexShader:lM,fragmentShader:cM}),Qt=new je(V,an);Qt.position.set(Math.cos(Te)*Fe,We,Math.sin(Te)*Fe),Qt.scale.set(ft,ft*.96,ft),Qt.frustumCulled=!1,ge.add(Qt),Q.push({mesh:Qt,mat:an,phase:Q.length*1.7+.4})}let se=new D,Ee=new D;function qe(Te,Fe){se.set(Fe.x,1.7,Fe.z);for(let We=0;We<Q.length;We++){let ft=Q[We];Ee.subVectors(se,ft.mesh.position).normalize(),Ee.x+=Math.sin(Te*.7+ft.phase)*.12,Ee.y+=Math.sin(Te*.5+ft.phase*2.1)*.06,Ee.normalize(),ft.mat.uniforms.uLook.value.copy(Ee),ft.mat.uniforms.uTime.value=Te;let Je=Math.sin(Te*.62+ft.phase),st=Je>.965?(Je-.965)/.035:0;st=st*st*(3-2*st),ft.mat.uniforms.uBlink.value=st}}let Le=we(ge,150,46,92,.8,20,[.62,.95,.3],30634);return ge.userData.animate=(Te,Fe,We)=>{Le.uniforms.uTime.value=Te,be(Te),qe(Te,We),ht.emissiveIntensity=.62+.22*Math.sin(Te*.8),_t.emissiveIntensity=.72+.28*Math.sin(Te*1.1+1)},ge}function Me(){let ge=new Be;ge.visible=!1;let H=Dl(10120961),ht=new rn({color:1779756,roughness:.9,metalness:.08,emissive:660760,emissiveIntensity:.24,flatShading:!0,fog:!1}),_t=new rn({color:2898493,roughness:.88,metalness:.1,emissive:1055774,emissiveIntensity:.22,flatShading:!0,fog:!1}),_=new rn({color:5905426,roughness:.8,metalness:.12,emissive:2754564,emissiveIntensity:.28,flatShading:!0,fog:!1}),S=new rn({color:1121312,roughness:.82,metalness:.18,emissive:463638,emissiveIntensity:.2,flatShading:!0,fog:!1}),w=new rn({color:2890772,roughness:.9,metalness:.05,emissive:1378822,emissiveIntensity:.22,flatShading:!0,fog:!1}),U=new rn({color:2634294,roughness:.95,metalness:.02,emissive:922646,emissiveIntensity:.22,flatShading:!0,fog:!1}),k=new rn({color:4871767,roughness:.9,metalness:.05,emissive:1318174,emissiveIntensity:.2,flatShading:!0,fog:!1}),ce=new rn({color:1522220,roughness:.95,metalness:.02,emissive:662806,emissiveIntensity:.24,flatShading:!0,fog:!1}),de=new rn({color:4020782,roughness:.85,metalness:.02,emissive:1648655,emissiveIntensity:.24,flatShading:!0,fog:!1}),Se=new rn({color:8003344,roughness:.68,metalness:0,emissive:16734744,emissiveIntensity:.55,flatShading:!0,fog:!1}),_e=J(1.1,.7,.27,{fog:!1}),fe=J(.95,.55,.18,{fog:!1}),me=J(.9,.58,.2,{fog:!1}),be=J(.65,.1,.05,{fog:!1}),A=J(.85,.34,.11,{fog:!1}),V=[{a:Math.PI/2,rad:56},{a:Math.PI*1.18,rad:62},{a:Math.PI*1.82,rad:59}],Q=(rt,pt,bt)=>{let kt=Math.cos(rt.a)*rt.rad,Kt=Math.sin(rt.a)*rt.rad,zt=-rt.a-Math.PI/2,At=Math.cos(zt)*pt+Math.sin(zt)*bt,$n=-Math.sin(zt)*pt+Math.cos(zt)*bt;return{x:kt+At,z:Kt+$n,ry:zt}},ee=new Di;ee.moveTo(-.64,.46),ee.quadraticCurveTo(-.5,.38,-.44,.44),ee.quadraticCurveTo(-.2,.68,0,.92),ee.quadraticCurveTo(.2,.68,.44,.44),ee.quadraticCurveTo(.5,.38,.64,.46),ee.quadraticCurveTo(.6,.36,.5,.34),ee.lineTo(-.5,.34),ee.quadraticCurveTo(-.6,.36,-.64,.46),ee.closePath();let se=new Ws(ee,{depth:1,bevelEnabled:!1,curveSegments:6});se.translate(0,0,-.5);let Ee=[],qe=[],Le=[],Te=[],Fe=[],We=[],ft=[[-3.2,10.6],[3.2,10.6],[-6.6,8.4],[6.6,8.4]],Je=[[0,6.3,7.4,.5,.55],[0,9,7.9,.5,.55],[0,10.25,8.7,.34,.6],[-4.95,6.6,4.1,.36,.48],[4.95,6.6,4.1,.36,.48],[-4.95,7.9,4.1,.34,.46],[4.95,7.9,4.1,.34,.46],[0,4.55,13.8,.42,.55]];for(let rt of V){for(let[Kt,zt]of ft){let At=Q(rt,Kt,0);Ee.push({x:At.x,y:zt/2-.15,z:At.z,ry:At.ry,sx:.62,sy:zt,sz:.62}),qe.push({x:At.x,y:.25,z:At.z,ry:At.ry,sx:1.15,sy:.5,sz:1.15})}for(let[Kt,zt,At,$n,gi]of Je){let Qn=Q(rt,Kt,0);Le.push({x:Qn.x,y:zt,z:Qn.z,ry:Qn.ry,sx:At,sy:$n,sz:gi})}let pt=Q(rt,0,0);Te.push({x:pt.x,y:9.95,z:pt.z,ry:pt.ry,sx:9.8,sy:2.1,sz:3.2});for(let Kt of[-4.95,4.95]){let zt=Q(rt,Kt,0);Te.push({x:zt.x,y:7.8,z:zt.z,ry:zt.ry,sx:5.2,sy:1.7,sz:2.5})}let bt=Q(rt,0,.36);Fe.push({x:bt.x,y:7.62,z:bt.z,ry:bt.ry,sx:3.1,sy:1.15,sz:.18});let kt=Q(rt,0,.48);We.push({x:kt.x,y:7.62,z:kt.z,ry:kt.ry,sx:2.7,sy:.8,sz:.16})}let st=new Tn(1,1,1);xe(ge,st,_,Ee),xe(ge,st,ht,qe),xe(ge,st,w,Le),xe(ge,se,S,Te),xe(ge,st,_t,Fe),xe(ge,st,me,We);let an=[],Qt=[],en=[],Pn=[],ut=30;for(let rt=0;rt<ut;rt++){let pt=rt/ut*yn+(H()-.5)*.1,bt=48.6+H()*1.8,kt=Math.cos(pt)*bt,Kt=Math.sin(pt)*bt,zt=-pt+(H()-.5)*.2,At=.9+H()*.25;an.push({x:kt,y:.16*At,z:Kt,ry:zt,sx:.95*At,sy:.32*At,sz:.95*At}),an.push({x:kt,y:2.52*At,z:Kt,ry:zt,sx:.7*At,sy:.62*At,sz:.7*At}),Qt.push({x:kt,y:1.25*At,z:Kt,ry:zt,sx:.15*At,sy:2*At,sz:.15*At}),en.push({x:kt,y:2.52*At,z:Kt,ry:zt,sx:.74*At,sy:.4*At,sz:.48*At}),Pn.push({x:kt,y:3.06*At,z:Kt,ry:zt+Math.PI/4,sx:1.22*At,sy:.55*At,sz:1.22*At})}xe(ge,st,_t,an),xe(ge,new Mn(.85,1,1,6),ht,Qt),xe(ge,st,_e,en),xe(ge,new Ti(1,1,4),S,Pn);let Vn=[],ln=[],Lt=[],gt=12;for(let rt=0;rt<gt;rt++){let pt=rt/gt*yn+.16,bt=49.2+H()*1.2,kt=Math.cos(pt)*bt,Kt=Math.sin(pt)*bt,zt=-pt-Math.PI/2,At=5.4+H()*.9;Vn.push({x:kt,y:At/2,z:Kt,ry:zt,sx:.16,sy:At,sz:.16}),ln.push({x:kt,y:At-.18,z:Kt,ry:zt,sx:1.8,sy:.13,sz:.13});let $n=-Math.sin(pt),gi=Math.cos(pt);for(let Qn of[-.68,.68])Lt.push({x:kt+$n*Qn,y:At-.28,z:Kt+gi*Qn,ry:pt+(H()-.5)*.2,s:.95+H()*.25,phase:H()*yn,speed:.65+H()*.5,amp:.05+H()*.07})}for(let rt of V)for(let pt of[-2.1,2.1]){let bt=Q(rt,pt,.25);Lt.push({x:bt.x,y:10.08,z:bt.z,ry:bt.ry,s:1.15+H()*.2,phase:H()*yn,speed:.55+H()*.4,amp:.05+H()*.05})}xe(ge,new Mn(.7,1,1,6),w,Vn),xe(ge,st,w,ln);let sn=new sl([new Ie(.1,0),new Ie(.14,-.05),new Ie(.3,-.16),new Ie(.42,-.38),new Ie(.4,-.62),new Ie(.26,-.82),new Ie(.1,-.92),new Ie(0,-.95)],12),Xt=new Hs(sn,Se,Lt.length);Xt.instanceMatrix.setUsage(hs),Xt.frustumCulled=!1,ge.add(Xt);function bn(rt){for(let pt=0;pt<Lt.length;pt++){let bt=Lt[pt],kt=Math.sin(rt*bt.speed+bt.phase)*bt.amp,Kt=Math.cos(rt*bt.speed*.73+bt.phase*1.7)*bt.amp*.7;Re.position.set(bt.x,bt.y,bt.z),Re.rotation.set(Kt,bt.ry,kt),Re.scale.set(bt.s,bt.s,bt.s),Re.updateMatrix(),Xt.setMatrixAt(pt,Re.matrix)}Xt.instanceMatrix.needsUpdate=!0}bn(0);let Dt=[],vn=[],Dn=(rt,pt,bt,kt,Kt)=>{let zt=rt.clone().addScaledVector(pt,bt);if(Dt.push({a:rt,b:zt,r:kt}),Kt<=0){vn.push({x:zt.x,y:zt.y+.2,z:zt.z,s:1.1+H()*.9});return}Kt<=1&&vn.push({x:zt.x,y:zt.y+.2,z:zt.z,s:1.5+H()*1.1});let At=Kt>=2?3:2;for(let $n=0;$n<At;$n++){let gi=new D(H()-.5,H()*.4,H()-.5).normalize(),Qn=pt.clone().applyAxisAngle(gi,.55+H()*.55);Qn.y=Math.abs(Qn.y)*.6+.35,Qn.normalize(),Dn(zt,Qn,bt*(.6+H()*.16),kt*(.6+H()*.12),Kt-1)}};for(let rt=0;rt<9;rt++){let pt=rt/9*yn+(H()-.5)*.5,bt=55+H()*25,kt=new D(Math.cos(pt)*bt,-.5,Math.sin(pt)*bt),Kt=5+H()*3,zt=H()*yn,At=.15+H()*.35,$n=new D(Math.sin(At)*Math.cos(zt),1,Math.sin(At)*Math.sin(zt)).normalize();Dn(kt,$n,Kt*.42,.36+H()*.16,3)}let tn=new Hs(new Mn(.5,1,1,5,1,!0),w,Dt.length);for(let rt=0;rt<Dt.length;rt++){let pt=Dt[rt];Ye.subVectors(pt.b,pt.a);let bt=Ye.length();Ke.addVectors(pt.a,pt.b).multiplyScalar(.5),Ye.multiplyScalar(1/bt),Re.position.copy(Ke),Re.quaternion.setFromUnitVectors(Ce,Ye),Re.scale.set(pt.r,bt,pt.r),Re.updateMatrix(),tn.setMatrixAt(rt,Re.matrix)}tn.instanceMatrix.needsUpdate=!0,tn.frustumCulled=!1,ge.add(tn);let cn=[];for(let rt of vn)cn.push({x:rt.x,y:rt.y,z:rt.z,ry:H()*yn,sx:rt.s,sy:rt.s*.42,sz:rt.s});xe(ge,new Yi(1,0),ce,cn);let Nn=[],ii=[];for(let rt=0;rt<6;rt++){let pt=rt/6*yn+.4+(H()-.5)*.4,bt=51+H()*13,kt=Math.cos(pt)*bt,Kt=Math.sin(pt)*bt,zt=7+Math.floor(H()*4);for(let At=0;At<zt;At++){let $n=kt+(H()-.5)*2.6,gi=Kt+(H()-.5)*2.6,Qn=6.5+H()*3.6;Nn.push({x:$n,y:-.4+Qn/2,z:gi,rx:(H()-.5)*.09,ry:H()*yn,rz:(H()-.5)*.09,sx:.055+H()*.035,sy:Qn,sz:.055+H()*.035});for(let ao=0;ao<3;ao++)ii.push({x:$n+(H()-.5)*.9,y:-.4+Qn*(.72+ao*.11),z:gi+(H()-.5)*.9,ry:H()*yn,rz:(H()-.5)*.4,sx:.45+H()*.3,sy:.1+H()*.06,sz:.85+H()*.45})}}xe(ge,new Mn(1,1,1,5),de,Nn),xe(ge,new Yi(1,0),de,ii);let Gi=new Di;Gi.moveTo(-.85,0),Gi.lineTo(-.85,2.1),Gi.quadraticCurveTo(-.85,2.65,0,2.85),Gi.quadraticCurveTo(.85,2.65,.85,2.1),Gi.lineTo(.85,0),Gi.closePath();let or=new Ws(Gi,{depth:.26,bevelEnabled:!1,curveSegments:6});or.translate(0,0,-.13);let Ur=[],oo=[];for(let rt=0;rt<16;rt++){let pt=rt/16*yn+(H()-.5)*.25,bt=51+H()*11,kt=.9+H()*.6,Kt=Math.cos(pt)*bt,zt=Math.sin(pt)*bt,At=-pt-Math.PI/2+(H()-.5)*.25;Ur.push({x:Kt,y:-.3,z:zt,ry:At,rz:(H()-.5)*.15,s:kt}),oo.push({x:Kt-Math.cos(pt)*.2,y:-.3+1.35*kt,z:zt-Math.sin(pt)*.2,ry:At,sx:.3*kt,sy:1.15*kt,sz:.08})}xe(ge,or,_t,Ur),xe(ge,st,be,oo);let Ls=[],Zl=[],Fr=[],ef=[],tf=[],nf=[],pa=V[0];for(let rt of[-8.6,8.6]){let pt=Q(pa,rt,2.6);Ls.push({x:pt.x,y:.42,z:pt.z,ry:pt.ry,sx:1.55,sy:.84,sz:2.6}),Zl.push({x:pt.x,y:1.42,z:pt.z,ry:pt.ry,sx:.72,sy:.85,sz:1.15});let bt=Q(pa,rt,3.7);Fr.push({x:bt.x,y:2.28,z:bt.z,ry:pt.ry,s:.62});let kt=Q(pa,rt,3.45);ef.push({x:kt.x,y:2.32,z:kt.z,ry:pt.ry,s:.68});for(let[Kt,zt]of[[-.38,3],[.38,3],[-.4,2.1],[.4,2.1]]){let At=Q(pa,rt+Kt,zt);tf.push({x:At.x,y:.92,z:At.z,ry:pt.ry,sx:.18,sy:.82,sz:.2})}for(let Kt of[-.22,.22]){let zt=Q(pa,rt+Kt,4.25);nf.push({x:zt.x,y:2.34,z:zt.z,ry:pt.ry,s:.075})}}let Bh=new _i(1,10,8);xe(ge,st,_t,Ls),xe(ge,Bh,k,Zl),xe(ge,Bh,k,Fr),xe(ge,new Yi(1,0),ht,ef),xe(ge,st,k,tf),xe(ge,Bh,A,nf);let Og=[{a:.72,rad:86,tiers:8,scale:1.15},{a:2.72,rad:96,tiers:7,scale:1.35},{a:4.72,rad:80,tiers:9,scale:1.05}],sf=[],rf=[],of=[],af=[];for(let rt of Og){let pt=Math.cos(rt.a)*rt.rad,bt=Math.sin(rt.a)*rt.rad,kt=rt.scale,Kt=-.6,zt=2.6*kt;for(let At=0;At<rt.tiers;At++){let $n=zt*Math.pow(.88,At),gi=2.5*kt,Qn=1.25*kt;sf.push({x:pt,y:Kt+gi/2,z:bt,sx:$n,sy:gi,sz:$n}),rf.push({x:pt,y:Kt+gi+Qn*.42,z:bt,sx:$n*1.65,sy:Qn,sz:$n*1.65});let ao=$n*.93;for(let Oh=0;Oh<4;Oh++){let zh=Oh*Math.PI/2;of.push({x:pt+Math.sin(zh)*ao,y:Kt+gi*.55,z:bt+Math.cos(zh)*ao,ry:zh,sx:.58*kt,sy:gi*.45,sz:.16*kt})}Kt+=gi+Qn*.6}af.push({x:pt,y:Kt+1.4*kt,z:bt,sx:.32*kt,sy:2.8*kt,sz:.32*kt})}xe(ge,new Mn(.86,1,1,8),_t,sf),xe(ge,new Ti(1,1,8),S,rf),xe(ge,st,fe,of),xe(ge,new Ti(1,1,6),S,af);let zg=we(ge,120,46.5,84,.6,14,[.5,.26,.1],39520);return ge.userData.animate=rt=>{zg.uniforms.uTime.value=rt,bn(rt);let pt=.8+.2*Math.sin(rt*4.1)*Math.sin(rt*1.6+.8);_e.color.setRGB(1.1*pt,.7*pt,.27*pt);let bt=.86+.14*Math.sin(rt*2.3+.6);fe.color.setRGB(.95*bt,.55*bt,.18*bt);let kt=.88+.12*Math.sin(rt*1.1+2);me.color.setRGB(.9*kt,.58*kt,.2*kt),be.color.setRGB(.65*(.9+.1*Math.sin(rt*1.7)),.1,.05),A.color.setRGB(.85*(.8+.2*Math.sin(rt*2+.3)),.34,.11),Se.emissiveIntensity=.5+.1*Math.sin(rt*3.2+.4)*Math.sin(rt*1.25)},ge}u=Me(),h=$e(),d=j(),n.add(u),n.add(h),n.add(d);let ue={time:0,boss:0,bossTarget:0,victory:0,victoryTarget:0,power:1,powerTarget:1},Oe=new Ue,Ge=new Ue(2611711),Xe=new Ue(16725596),dt=new Ue(16761946),It=new Ue(.16,1.6,2.4),Ve=new Ue(2.4,.5,.85),xt=new Ue(2.6,1.8,.6),Ot=[new Ue(2.3,.45,3.2),new Ue(2.3,.45,3.2)],Ne=(ge,H)=>ge.setRGB(H[0],H[1],H[2]);function dn(){let ge=ue.boss>.01||ue.victory>.01;for(let H of s)Oe.copy(Ot[H.alt]),ue.boss>.01&&Oe.setRGB(1.6+1.2*ue.boss,.25,.9+.8*ue.boss),ue.victory>.01&&Oe.setRGB(1.6,1.1,.5),H.ringMat.color.copy(Oe),H.groundMat.color.copy(Oe),H.ringMat2.color.copy(Oe),ge||H.ringMat2.color.multiplyScalar(.75),H.discMat.uniforms.uColor.value.copy(Oe)}function On(ge){ge=ge===1?1:ge===2?2:ge===3?3:0;let H=dM[ge];Nr.stage=ge,n.fog.color.setHex(H.fogColor),n.fog.density=H.fogDensity,n.environmentIntensity!==void 0&&(n.environmentIntensity=H.envIntensity),F.color.setHex(H.hemiSky),F.groundColor.setHex(H.hemiGround),F.intensity=H.hemiIntensity,B.color.setHex(H.ambientColor),B.intensity=H.ambientIntensity,X.color.setHex(H.sunColor),X.intensity=H.sunIntensity,M.set(H.lightDir[0],H.lightDir[1],H.lightDir[2]).normalize(),X.position.copy(M).multiplyScalar(80),ie.color.setHex(H.rimColor),ie.intensity=H.rimIntensity;let ht=R.uniforms;ht.uTheme.value=ge,ht.uBodyDir.value.set(H.sky.bodyDir[0],H.sky.bodyDir[1],H.sky.bodyDir[2]).normalize(),ht.uBodyRadius.value=H.sky.bodyRadius,Ne(ht.uBodyCol.value,H.sky.bodyCol),Ne(ht.uBodyGlow.value,H.sky.bodyGlow),Ne(ht.uSkyTop.value,H.sky.top),Ne(ht.uSkyHorizon.value,H.sky.horizon),Ne(ht.uHazeA.value,H.sky.hazeA),Ne(ht.uHazeB.value,H.sky.hazeB),Ne(ht.uHorizonGlow.value,H.sky.horizonGlow);let _t=x.uniforms;Ne(_t.uDeep.value,H.giant.deep),Ne(_t.uMid.value,H.giant.mid),Ne(_t.uBand.value,H.giant.band),Ne(_t.uVein.value,H.giant.vein),Ne(_t.uRimCol.value,H.giant.rim);let _=oe.uniforms;_.uTheme.value=ge,Ne(_.uBaseCol.value,H.floor.baseCol),Ne(_.uBaseVar.value,H.floor.baseVar),Ne(_.uBaseHi.value,H.floor.baseHi),Ne(_.uGlowA.value,H.floor.glowA),Ne(_.uGlowB.value,H.floor.glowB),Ne(_.uGlowC.value,H.floor.glowC),Ne(_.uAccent.value,H.floor.accent),Ne(_.uCorePool.value,H.floor.corePool),Ne(_.uPlayerGlow.value,H.floor.playerGlow),Ne(_.uRimSpill.value,H.floor.rimSpill),Ne(_.uRimViolet.value,H.floor.rimViolet),Ne(_.uRuneColor.value,H.floor.runeColor),_.uRune.value=H.floor.rune,_.uMembrane.value=H.floor.membrane,Ge.setHex(H.core.base),Xe.setHex(H.core.boss),dt.setHex(H.core.victory),ot.color.setHex(H.core.crystalColor),ot.emissive.copy(Ge).lerp(dt,ue.victory).lerp(Xe,ue.boss*.55),Ne(Et.material.color,H.core.inner);for(let w=0;w<He.length;w++)Ne(He[w].color,H.core.halo[w]);et.color.setHex(H.core.shardColor),et.emissive.setHex(H.core.shardEmissive),ct.color.setHex(H.core.warmColor),ct.intensity=H.core.warmIntensity,St.color.copy(Ge).lerp(dt,ue.victory).lerp(Xe,ue.boss*.5),ze.material.uniforms.uColor.value.copy(Ge).lerp(dt,ue.victory).lerp(Xe,ue.boss*.45).multiplyScalar(1.15),It.setRGB(H.rim.base[0],H.rim.base[1],H.rim.base[2]),Ve.setRGB(H.rim.boss[0],H.rim.boss[1],H.rim.boss[2]),xt.setRGB(H.rim.victory[0],H.rim.victory[1],H.rim.victory[2]),Gt.material.color.setRGB(H.pedestalGold[0],H.pedestalGold[1],H.pedestalGold[2]),W.material.color.setRGB(H.rimUnder[0],H.rimUnder[1],H.rimUnder[2]),Oe.copy(It).lerp(Ve,ue.boss).lerp(xt,ue.victory),$.material.color.copy(Oe),nt.material.color.copy(Oe);for(let w of c)Ne(w.mat.color,H.pylon[w.key]);for(let w of l)Ne(w.mat.color,H.cover[w.key]);Vt.emissive.setHex(H.crownEmissive),Ne($t.color,H.crownGlow),Ne(un.color,H.monoGlowA),Ne(Qe.color,H.monoGlowB),Ne(P.uniforms.uColor.value,H.motes),Ne(Ot[0],H.portalA),Ne(Ot[1],H.portalB),dn(),u.visible=ge===0,h.visible=ge===1,d.visible=ge===2;let S=ge!==0;C.visible=S,Bt.visible=S,En.visible=S}function Hi(ge){let H=s[ge%s.length];H&&(H.flash=1)}function Lr(ge){ue.bossTarget=ge?1:0}function Dr(ge){ue.victoryTarget=ge?1:0}function fa(ge,H,ht,_t,_={}){ue.time=H,ue.boss+=(ue.bossTarget-ue.boss)*Math.min(1,ge*1.6),ue.victory+=(ue.victoryTarget-ue.victory)*Math.min(1,ge*2.2),_.power!==void 0&&(ue.power+=(_.power-ue.power)*Math.min(1,ge*2.5));let S=.86+.14*Math.sin(H*2.1);I.position.copy(ht.position),R.uniforms.uTime.value=H,x.uniforms.uTime.value=H,oe.uniforms.uTime.value=H*(_.timeScale??1),oe.uniforms.uPlayer.value.copy(_t),oe.uniforms.uBoss.value=ue.boss,oe.uniforms.uVictory.value=ue.victory,oe.uniforms.uPower.value=ue.power,P.uniforms.uTime.value=H,Oe.copy(It).lerp(Ve,ue.boss).lerp(xt,ue.victory),$.material.color.copy(Oe),$.material.color.multiplyScalar(S),nt.material.color.copy(It).lerp(Ve,ue.boss).lerp(xt,ue.victory),Mt.rotation.y+=ge*(.45+ue.boss*.7),Mt.position.y=3.45+Math.sin(H*1.25)*.13,Et.rotation.y-=ge*.8,Et.position.y=Mt.position.y,Ae.position.y=Mt.position.y,Ae.rotation.y+=ge*.35;for(let U of i)U.kind==="halo"?U.obj.rotation.z+=ge*U.speed:U.kind==="float"&&(U.obj.position.y=U.baseY+Math.sin(H*1.1+U.phase)*.22,U.obj.rotation.y+=ge*.6);let w=ue.boss*.55+ue.victory*(1-ue.boss*.55);ot.emissive.copy(Ge).lerp(dt,ue.victory).lerp(Xe,ue.boss*.55),ot.emissiveIntensity=(1.15+ue.victory*.9)*S*(.75+.25*ue.power),St.color.copy(Ge).lerp(dt,ue.victory).lerp(Xe,ue.boss*.5),St.intensity=(32+ue.victory*28)*S*(.7+.3*ue.power),ze.material.uniforms.uTime.value=H,ze.material.uniforms.uPower.value=(.22+ue.victory*.55)*(.65+.35*ue.power),ze.material.uniforms.uColor.value.copy(Ge).lerp(dt,ue.victory).lerp(Xe,ue.boss*.45).multiplyScalar(.85),ze.scale.x=ze.scale.z=1+ue.victory*.7;for(let U of s){U.flash=Math.max(0,U.flash-ge*.85),U.ring.rotation.z+=ge*(.25+U.flash*3.5),U.ring2.rotation.z-=ge*(.5+U.flash*4.5);let k=.3+.08*Math.sin(H*1.7+U.phase);U.ringMat.opacity=k+U.flash*.55,U.ringMat2.opacity=k*.8+U.flash*.5,U.groundMat.opacity=k*.8+U.flash*.5;let ce=1+U.flash*.22;U.ring.scale.setScalar(ce),U.disc.scale.setScalar(1+U.flash*.12),U.discMat.uniforms.uTime.value=H,U.discMat.uniforms.uFlash.value=U.flash,Oe.copy(Ot[U.alt]),ue.boss>.01&&Oe.setRGB(1.6+1.2*ue.boss,.25,.9+.8*ue.boss),ue.victory>.01&&Oe.setRGB(1.6,1.1,.5),U.ringMat.color.copy(Oe),U.ringMat2.color.copy(Oe),U.groundMat.color.copy(Oe),ue.boss<=.01&&ue.victory<=.01&&U.ringMat2.color.multiplyScalar(.75),U.discMat.uniforms.uColor.value.copy(Oe)}Bt.rotation.y+=ge*.008,En.rotation.y+=ge*.0025,u.visible&&u.userData.animate&&u.userData.animate(H,ge,_t),h.visible&&h.userData.animate&&h.userData.animate(H,ge,_t),d.visible&&d.userData.animate&&d.userData.animate(H,ge,_t)}let Nr={sky:I,giant:C,floor:ae,coreGroup:te,coreCrystal:Mt,coreHalo:Ae,coreLight:St,coreBeam:ze,portals:s,spawnPoints:r,colliders:o,sunDir:M,flashPortal:Hi,setBossMode:Lr,setVictory:Dr,update:fa,setStage:On,stage:0,state:ue};return On(0),Nr}var Fi=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n);var fM=new D(0,1,0);function Ts(n,e=1){return Array.isArray(n)?[n[0]*e,n[1]*e,n[2]*e]:n&&n.isColor?[n.r*e,n.g*e,n.b*e]:[e,e,e]}function Mm(n,e){let i=new Float32Array(10800),s=new Float32Array(3600*3),r=new Float32Array(3600),o=new Float32Array(3600),a=[],c=new xn;c.setAttribute("position",new Fn(i,3).setUsage(hs)),c.setAttribute("aColor",new Fn(s,3).setUsage(hs)),c.setAttribute("aSize",new Fn(r,1).setUsage(hs)),c.setAttribute("aAlpha",new Fn(o,1).setUsage(hs)),c.setDrawRange(0,0);let l=new Sn({uniforms:{uScale:{value:1100}},vertexShader:`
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
    `,transparent:!0,blending:fn,depthWrite:!1,depthTest:!0,fog:!1}),u=new fr(c,l);u.frustumCulled=!1,u.renderOrder=40,n.add(u);function h(ne,Z,le,$,W,pe,te,ye,ke,nt=0,Gt=0,ot=0,Mt=!1){if(a.length>=3600)return;let Et={x:ne,y:Z,z:le,vx:$,vy:W,vz:pe,life:te,maxLife:te,size:ye,r:ke[0],g:ke[1],b:ke[2],gravity:nt,drag:Gt,grow:ot,floor:Mt};a.push(Et)}function d(ne,Z={}){let le=Z.count??14,$=Ts(Z.color??[.4,.9,1.6],Z.intensity??1),W=Z.speedMin??1.5,pe=Z.speedMax??7.5,te=Z.life??.55,ye=Z.size??.11,ke=Z.gravity??2.2,nt=Z.drag??1.6,Gt=Z.grow??-.08,ot=Z.radius??.05,Mt=Z.dir||null,Et=Z.cone??0,Ae=Z.up??0;for(let Ze=0;Ze<le;Ze++){let He=Fi(-1,1),et=Fi(-1,1),ze=Fi(-1,1),St=Math.hypot(He,et,ze)||1;if(He/=St,et/=St,ze/=St,Mt){He=Mt.x+He*Et,et=Mt.y+et*Et,ze=Mt.z+ze*Et;let Vt=Math.hypot(He,et,ze)||1;He/=Vt,et/=Vt,ze/=Vt}let ct=Fi(W,pe),Bt=Fi(.82,1.22);h(ne.x+Fi(-ot,ot),ne.y+Fi(-ot,ot),ne.z+Fi(-ot,ot),He*ct+Fi(-1,1)*(Z.jitter??.7),et*ct+Ae+Fi(-1,1)*(Z.jitter??.7),ze*ct+Fi(-1,1)*(Z.jitter??.7),te*Fi(.55,1.15),ye*Fi(.6,1.35),[$[0]*Bt,$[1]*Bt,$[2]*Bt],ke,nt,Gt,Z.floor??!1)}}let p=220,v=new Float32Array(p*6),E=new Float32Array(p*6),m=[],f=new xn;f.setAttribute("position",new Fn(v,3).setUsage(hs)),f.setAttribute("color",new Fn(E,3).setUsage(hs)),f.setDrawRange(0,0);let b=new Uo({vertexColors:!0,transparent:!0,opacity:1,blending:fn,depthWrite:!1,depthTest:!1,fog:!1}),T=new Wa(f,b);T.frustumCulled=!1,T.renderOrder=60,n.add(T);function M(ne,Z,le,$={}){m.length>=p&&m.shift();let W=Ts(le,$.intensity??1.9);m.push({x1:ne.x,y1:ne.y,z1:ne.z,x2:Z.x,y2:Z.y,z2:Z.z,r:W[0],g:W[1],b:W[2],life:$.life??.065,maxLife:$.life??.065})}let R=new Mn(1,1,1,6,1,!0),I=[];for(let ne=0;ne<28;ne++){let Z=new Cn({color:16777215,transparent:!0,opacity:1,blending:fn,depthWrite:!1,fog:!1}),le=new je(R,Z);le.visible=!1,le.frustumCulled=!1,le.renderOrder=50,n.add(le),I.push({mesh:le,mat:Z,life:0,maxLife:1,intensity:1,radius:.05})}function x(ne,Z,le,$={}){let W=$.radius??.05,pe=$.life??.12,te=Ts(le,$.intensity??1.8),ye=I.find(Gt=>Gt.life<=0)||I[0],ke=new D().subVectors(Z,ne),nt=ke.length();nt<.001||(ke.multiplyScalar(1/nt),ye.mesh.position.copy(ne).addScaledVector(ke,nt*.5),ye.mesh.quaternion.setFromUnitVectors(fM,ke),ye.mesh.scale.set(W,nt,W),ye.mesh.visible=!0,ye.mat.color.setRGB(te[0],te[1],te[2]),ye.mat.opacity=1,ye.life=pe,ye.maxLife=pe,ye.intensity=$.fade??1,ye.radius=W)}let C=new qs(.8,1,72),F=[];for(let ne=0;ne<22;ne++){let Z=new Cn({color:16777215,transparent:!0,opacity:0,side:Rn,blending:fn,depthWrite:!1,fog:!1}),le=new je(C,Z);le.visible=!1,le.frustumCulled=!1,le.renderOrder=45,n.add(le),F.push({mesh:le,mat:Z,life:0,maxLife:1,from:.2,to:5,intensity:1,billboard:!1})}function B(ne,Z,le={}){if(le.billboard&&!e)return;let $=F.find(te=>te.life<=0)||F[0],W=Ts(Z,le.intensity??1.4);$.mesh.position.copy(ne),le.floor&&($.mesh.position.y+=le.yOffset??.04),$.mesh.visible=!0,$.mat.color.setRGB(W[0],W[1],W[2]),$.mat.opacity=1,le.billboard?($.mesh.quaternion.copy(e.quaternion),$.billboard=!0):($.mesh.rotation.set(-Math.PI/2,0,0),$.billboard=!1);let pe=le.from??.3;$.mesh.scale.setScalar(pe),$.life=le.life??.45,$.maxLife=le.life??.45,$.from=pe,$.to=le.to??4.5,$.intensity=le.fade??1,$.ease=le.ease??3}let X=[];for(let ne=0;ne<4;ne++){let Z=new Ki(16777215,0,16,2);Z.userData.life=0,Z.userData.maxLife=1,Z.userData.base=0,n.add(Z),X.push(Z)}function ie(ne,Z,le=30,$=14,W=.12){let pe=X.find(ye=>ye.userData.life<=0)||X[0];pe.position.copy(ne);let te=Array.isArray(Z)?new Ue(Z[0],Z[1],Z[2]):Z;pe.color.copy(te),pe.distance=$,pe.intensity=le,pe.userData.base=le,pe.userData.life=W,pe.userData.maxLife=W}function he(ne,Z,le,$=1){let W=Ts(le,1.5),pe=Z?Z.clone().normalize():new D(0,1,0);d(ne,{count:Math.round(7*$),color:W,speedMin:1.5,speedMax:6.5,life:.34,size:.085,dir:pe,cone:.9,gravity:7,drag:2.5,grow:-.12,radius:.04}),d(ne,{count:Math.round(3*$),color:[2.2,1.7,1.2],speedMin:.4,speedMax:2.2,life:.22,size:.13,dir:pe,cone:.7,gravity:0,drag:3,grow:.1,radius:.02}),B(ne,W,{billboard:!0,from:.08,to:.55*$,life:.22,intensity:.8})}function N(ne,Z,le={}){let $=le.scale??1,W=Ts(Z,1.7);ie(ne,Array.isArray(Z)?new Ue(Z[0],Z[1],Z[2]):Z,44*$,22*$,.26),d(ne,{count:Math.round(24*$),color:W,speedMin:2.5,speedMax:11*$,life:.62,size:.15*$,gravity:3.5,drag:2.2,grow:-.14,radius:.35,up:.5}),d(ne,{count:Math.round(10*$),color:[2.6,2,1.4],speedMin:1,speedMax:5.5*$,life:.34,size:.19*$,gravity:1.2,drag:3,grow:.15,radius:.25}),d(ne,{count:Math.round(14*$),color:Ts(Z,1.1),speedMin:.4,speedMax:2.4,life:1.15,size:.075*$,gravity:-.6,drag:.8,radius:.4,up:1.1}),B(ne,W,{billboard:!0,from:.3*$,to:3.6*$,life:.4,intensity:1.3}),B(new D(ne.x,.04,ne.z),W,{floor:!0,from:.5*$,to:5.2*$,life:.55,intensity:1.1})}function q(ne,Z,le,$=1){let W=Ts(le,2.2);ie(ne,Array.isArray(le)?new Ue(le[0],le[1],le[2]):le,16*$,12,.07),d(ne,{count:Math.round(6*$),color:W,speedMin:5,speedMax:16,life:.16,size:.075,dir:Z,cone:.32,gravity:.5,drag:3.5,grow:-.2,radius:.02,intensity:1.1})}function Y(ne,Z,le=1){let $=Ts(Z,1.5);B(new D(ne.x,.05,ne.z),$,{floor:!0,from:.2,to:2.8*le,life:.6,intensity:1}),d(new D(ne.x,1,ne.z),{count:Math.round(14*le),color:$,speedMin:1.2,speedMax:5.5,life:.7,size:.1,gravity:-1.4,drag:1.5,radius:.8,up:1.8}),x(new D(ne.x,.1,ne.z),new D(ne.x,7,ne.z),$,{radius:.07,life:.35,intensity:1.2})}function J(ne,Z){let le=Ts(Z,1.6);d(ne,{count:18,color:le,speedMin:1.2,speedMax:4.5,life:.55,size:.11,gravity:-1.6,drag:2,radius:.2,up:1.2}),B(ne,le,{billboard:!0,from:.1,to:1.6,life:.32,intensity:1.2})}function oe(ne){for(let $=a.length-1;$>=0;$--){let W=a[$];if(W.life-=ne,W.life<=0){a[$]=a[a.length-1],a.pop();continue}let pe=1/(1+W.drag*ne);W.vx*=pe,W.vz*=pe,W.vy=W.vy*pe+W.gravity*ne,W.x+=W.vx*ne,W.y+=W.vy*ne,W.z+=W.vz*ne,W.floor&&W.y<.04&&(W.y=.04,W.vy=Math.abs(W.vy)*.32,W.vx*=.65,W.vz*=.65),W.size=Math.max(.005,W.size+W.grow*ne)}let Z=Math.min(a.length,3600);for(let $=0;$<Z;$++){let W=a[$],pe=W.life/W.maxLife;i[$*3]=W.x,i[$*3+1]=W.y,i[$*3+2]=W.z,s[$*3]=W.r,s[$*3+1]=W.g,s[$*3+2]=W.b,r[$]=W.size,o[$]=Math.min(1,pe*2.2)*Math.min(1,pe*1.8+.15)}c.setDrawRange(0,Z),Z>0&&(c.attributes.position.needsUpdate=!0,c.attributes.aColor.needsUpdate=!0,c.attributes.aSize.needsUpdate=!0,c.attributes.aAlpha.needsUpdate=!0);for(let $=m.length-1;$>=0;$--)m[$].life-=ne,m[$].life<=0&&(m[$]=m[m.length-1],m.pop());let le=Math.min(m.length,p);for(let $=0;$<le;$++){let W=m[$],pe=Math.max(0,W.life/W.maxLife);v[$*6]=W.x1,v[$*6+1]=W.y1,v[$*6+2]=W.z1,v[$*6+3]=W.x2,v[$*6+4]=W.y2,v[$*6+5]=W.z2,E[$*6]=W.r*pe,E[$*6+1]=W.g*pe,E[$*6+2]=W.b*pe,E[$*6+3]=W.r*pe,E[$*6+4]=W.g*pe,E[$*6+5]=W.b*pe}f.setDrawRange(0,le*2),le>0&&(f.attributes.position.needsUpdate=!0,f.attributes.color.needsUpdate=!0);for(let $ of I){if($.life<=0)continue;if($.life-=ne,$.life<=0){$.mesh.visible=!1;continue}let W=$.life/$.maxLife;$.mat.opacity=Math.pow(W,.7)*$.intensity;let pe=.65+.35*W;$.mesh.scale.x=$.mesh.scale.z=$.radius*pe}for(let $ of F){if($.life<=0)continue;if($.life-=ne,$.life<=0){$.mesh.visible=!1;continue}let W=1-$.life/$.maxLife,pe=1-Math.pow(1-W,$.ease);$.mesh.scale.setScalar($.from+($.to-$.from)*pe),$.mat.opacity=Math.pow(1-W,1.5)*$.intensity,$.billboard&&$.mesh.quaternion.copy(e.quaternion)}for(let $ of X){if($.userData.life<=0){$.intensity!==0&&($.intensity=0);continue}$.userData.life-=ne;let W=Math.max(0,$.userData.life/$.userData.maxLife);$.intensity=$.userData.base*W*W}}function ae(ne,Z){l.uniforms.uScale.value=ne*Math.min(Z,2)*.62}return{update:oe,setViewport:ae,burst:d,tracer:M,beam:x,ring:B,flashLight:ie,hitSpark:he,explosion:N,muzzle:q,spawnBurst:Y,pickupBurst:J,particles:a,tracers:m}}var pM=Math.PI*2,Ko=bs.lerp,bm=bs.clamp;function mM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.9)"),t.addColorStop(.45,"rgba(255,255,255,0.3)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.globalCompositeOperation="lighter",e.fillStyle="rgba(255,255,255,0.75)",e.beginPath(),e.moveTo(64,4),e.lineTo(69,58),e.lineTo(124,64),e.lineTo(69,70),e.lineTo(64,124),e.lineTo(59,70),e.lineTo(4,64),e.lineTo(59,58),e.closePath(),e.fill();let i=new qi(n);return i.colorSpace=zn,i}function gM(){let n=document.createElement("canvas");n.width=256,n.height=128;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#05060e"),t.addColorStop(.42,"#171a3a"),t.addColorStop(.55,"#5a2a4a"),t.addColorStop(.62,"#d0783c"),t.addColorStop(.75,"#1a1236"),t.addColorStop(1,"#03040a"),e.fillStyle=t,e.fillRect(0,0,256,128);let i=(r,o,a,c)=>{let l=e.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,c),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(r-a,o-a,a*2,a*2)};i(60,82,56,"rgba(255,170,100,0.9)"),i(185,48,62,"rgba(70,190,255,0.6)"),i(228,96,50,"rgba(190,80,255,0.4)");let s=new qi(n);return s.mapping=vr,s.colorSpace=zn,s}function Sr(n,e,t,i=0,s=0){return new rn({color:n,metalness:e,roughness:t,emissive:i,emissiveIntensity:s})}function lh(n,e,t,i=1){let s=Math.min(1,.85/Math.max(n,e,t,.001));return new Cn({color:new Ue(n*s,e*s,t*s),transparent:i<1,opacity:i,toneMapped:!1,fog:!1})}function tt(n,e,t=0,i=0,s=0,r=1,o=1,a=1,c=0,l=0,u=0){let h=new je(n,e);return h.position.set(t,i,s),h.scale.set(r,o,a),h.rotation.set(c,l,u),h}function Sm(n){let e=new Hr,t=new ri(55,1,.01,20);e.add(t);let i=new Be;e.add(i);let s=new Mr(n),r=gM();e.environment=s.fromEquirectangular(r).texture,e.environmentIntensity=.62,r.dispose(),s.dispose(),e.add(new Kr(9676031,.34));let o=new _s(16762010,1.5);o.position.set(-1.2,1.8,1.4),e.add(o);let a=new _s(5209599,1);a.position.set(1.4,.5,.8),e.add(a);let c=new _s(16731530,.75);c.position.set(.2,.6,-1.6),e.add(c);let l=new Ki(16777215,0,4,2);l.position.set(.08,.08,-.75),t.add(l);let u=mM(),h={dark:Sr(658711,.88,.3,197900,.35),mid:Sr(1778231,.78,.36,395538,.4),light:Sr(3884128,.7,.32,658454,.3),rubber:Sr(526864,.15,.85),brass:Sr(11897402,.9,.3),cyan:lh(.25,1.9,2.8),cyanSoft:Sr(532522,.5,.3,2611711,.95),orange:lh(2.8,1.15,.35),orangeSoft:Sr(2758152,.5,.35,16742938,.9),violet:lh(1.5,.55,3),violetSoft:Sr(1444394,.5,.3,10114559,.95),gold:lh(2.6,1.7,.6),redDot:new Cn({color:new Ue(1,.1,.06),toneMapped:!1,fog:!1}),redGlow:new wi({map:u,color:new Ue(1,.16,.1),transparent:!0,opacity:.55,blending:fn,depthWrite:!1,depthTest:!1,toneMapped:!1}),glass:new Cn({color:new Ue(.14,.62,.85),transparent:!0,opacity:.18,blending:fn,depthWrite:!1,side:Rn,toneMapped:!1})},d={box:new Tn(1,1,1),cyl:new Mn(1,1,1,12),cyl8:new Mn(1,1,1,8),torus:new An(1,.08,8,32),sphere:new _i(1,16,12),plane:new qr(1,1)};function p(){let x=new Be;x.add(tt(d.box,h.dark,0,0,.02,.105,.13,.44)),x.add(tt(d.box,h.mid,0,.085,0,.075,.045,.5)),x.add(tt(d.box,h.mid,0,-.02,-.19,.095,.09,.16)),x.add(tt(d.cyl,h.dark,0,.022,-.36,.07,.32,.07,Math.PI/2)),x.add(tt(d.cyl,h.light,0,.022,-.55,.042,.16,.042,Math.PI/2)),x.add(tt(d.cyl,h.mid,0,.022,-.615,.085,.07,.085,Math.PI/2)),x.add(tt(d.cyl,h.cyan,0,.022,-.654,.062,.012,.062,Math.PI/2)),x.add(tt(d.box,h.cyan,-.055,.025,0,.012,.028,.3)),x.add(tt(d.box,h.cyan,.055,.025,0,.012,.028,.3)),x.add(tt(d.box,h.cyan,0,.112,-.08,.02,.012,.22)),x.add(tt(d.box,h.mid,-.055,.025,.24,.03,.07,.08)),x.add(tt(d.box,h.rubber,.02,-.15,.05,.06,.22,.12,-.16)),x.add(tt(d.box,h.cyan,.02,-.15,.112,.032,.16,.012,-.16)),x.add(tt(d.box,h.rubber,0,-.135,.2,.055,.17,.08,-.36)),x.add(tt(d.torus,h.mid,0,-.075,.14,.045,.035,.05,0,0,0)),x.add(tt(d.box,h.mid,0,-.015,.32,.06,.1,.24)),x.add(tt(d.box,h.dark,0,-.035,.44,.075,.16,.035)),x.add(tt(d.box,h.mid,0,-.065,-.28,.06,.055,.22)),x.add(tt(d.box,h.rubber,0,-.105,-.22,.045,.09,.06,.3)),x.add(tt(d.box,h.dark,0,.112,.02,.085,.022,.12)),x.add(tt(d.box,h.dark,-.047,.152,.02,.014,.08,.105)),x.add(tt(d.box,h.dark,.047,.152,.02,.014,.08,.105)),x.add(tt(d.box,h.dark,0,.196,.02,.108,.014,.105)),x.add(tt(d.plane,h.glass,0,.154,.03,.083,.066,1)),x.add(tt(d.plane,h.redDot,0,.154,.032,.011,.011,1));{let F=new Ei(h.redGlow);F.position.set(0,.154,.034),F.scale.setScalar(.035),x.add(F)}let C=new Ei(new wi({map:u,color:new Ue(.15,.55,.85),transparent:!0,opacity:0,blending:fn,depthWrite:!1,depthTest:!1,toneMapped:!1}));return C.position.set(0,.022,-.69),x.add(C),{key:"pulse",group:x,flash:C,flashColor:7332863,flashSize:.34,kick:.5,basePos:new D(.27,-.235,-.56),baseRot:new fi(.015,-.055,-.015),adsPos:new D(0,-.154,-.37),adsRot:new fi(0,0,0),sight:new D(0,.154,.032),adsEye:.34,muzzle:new D(0,.022,-.69)}}function v(){let x=new Be;x.add(tt(d.box,h.dark,0,0,.03,.135,.145,.42)),x.add(tt(d.box,h.mid,0,.03,-.2,.125,.125,.26)),x.add(tt(d.cyl8,h.light,-.037,.035,-.42,.062,.52,.062,Math.PI/2)),x.add(tt(d.cyl8,h.light,.037,.035,-.42,.062,.52,.062,Math.PI/2)),x.add(tt(d.cyl8,h.dark,-.037,.035,-.68,.075,.06,.075,Math.PI/2)),x.add(tt(d.cyl8,h.dark,.037,.035,-.68,.075,.06,.075,Math.PI/2)),x.add(tt(d.box,h.orange,-.068,.035,-.24,.012,.02,.34)),x.add(tt(d.box,h.orange,.068,.035,-.24,.012,.02,.34)),x.add(tt(d.box,h.rubber,0,-.055,-.25,.13,.085,.22));for(let F=0;F<4;F++)x.add(tt(d.box,h.mid,0,-.055,-.32+F*.046,.14,.06,.018));x.add(tt(d.box,h.mid,0,.105,-.26,.08,.025,.36));for(let F=0;F<5;F++)x.add(tt(d.box,h.orange,0,.121,-.15-F*.062,.05,.012,.022));x.add(tt(d.box,h.mid,0,.08,.06,.1,.05,.26));for(let F=0;F<4;F++)x.add(tt(d.cyl,h.brass,-.085,.01,-.02+F*.036,.022,.075,.022)),x.add(tt(d.cyl,h.orange,-.085,-.028+F*0,-.02+F*.036,.018,.018,.018,0,0,0));x.add(tt(d.box,h.rubber,0,-.14,.2,.06,.18,.085,-.38)),x.add(tt(d.box,h.mid,0,-.06,.32,.085,.13,.3,.08)),x.add(tt(d.box,h.rubber,0,-.085,.475,.1,.19,.04,.08)),x.add(tt(d.box,h.orange,0,.02,.42,.02,.035,.12)),x.add(tt(d.sphere,h.orange,0,.13,-.52,.014,.014,.014)),x.add(tt(d.box,h.dark,0,.12,-.42,.02,.035,.05)),x.add(tt(d.box,h.dark,0,.112,.03,.1,.02,.14)),x.add(tt(d.box,h.dark,-.052,.155,.03,.014,.085,.12)),x.add(tt(d.box,h.dark,.052,.155,.03,.014,.085,.12)),x.add(tt(d.box,h.dark,0,.2,.03,.118,.014,.12)),x.add(tt(d.plane,h.glass,0,.157,.036,.092,.072,1)),x.add(tt(d.plane,h.redDot,0,.157,.038,.012,.012,1));{let F=new Ei(h.redGlow);F.position.set(0,.157,.04),F.scale.setScalar(.038),x.add(F)}let C=new Ei(new wi({map:u,color:new Ue(.85,.38,.13),transparent:!0,opacity:0,blending:fn,depthWrite:!1,depthTest:!1,toneMapped:!1}));return C.position.set(0,.035,-.73),x.add(C),{key:"corona",group:x,flash:C,flashColor:16753226,flashSize:.55,kick:1.25,basePos:new D(.29,-.265,-.53),baseRot:new fi(.02,-.065,-.01),adsPos:new D(0,-.157,-.376),adsRot:new fi(0,0,0),sight:new D(0,.157,.038),adsEye:.34,muzzle:new D(0,.035,-.73)}}function E(){let x=new Be;x.add(tt(d.box,h.dark,0,0,.04,.095,.125,.52)),x.add(tt(d.box,h.mid,0,.075,.02,.075,.05,.46)),x.add(tt(d.box,h.dark,0,.02,-.44,.06,.07,.56));for(let F=0;F<5;F++){let B=-.24-F*.1;x.add(tt(d.torus,F%2?h.violet:h.cyan,0,.022,B,.058-F*.004,.058-F*.004,.09))}x.add(tt(d.box,h.mid,-.045,.025,-.78,.026,.04,.26)),x.add(tt(d.box,h.mid,.045,.025,-.78,.026,.04,.26)),x.add(tt(d.box,h.violet,-.045,.05,-.76,.012,.012,.22)),x.add(tt(d.box,h.violet,.045,.05,-.76,.012,.012,.22)),x.add(tt(d.sphere,h.gold,0,.025,-.92,.026,.026,.026));for(let F of[-1,1])x.add(tt(d.cyl,h.mid,F*.072,.035,-.12,.042,.2,.042,Math.PI/2)),x.add(tt(d.cyl,h.violet,F*.072,.035,-.12,.048,.025,.048,Math.PI/2)),x.add(tt(d.cyl,h.cyan,F*.072,.035,-.022,.048,.014,.048,Math.PI/2)),x.add(tt(d.box,h.violet,F*.051,.03,.06,.012,.022,.28));x.add(tt(d.cyl,h.dark,0,.155,-.01,.052,.32,.052,Math.PI/2)),x.add(tt(d.cyl,h.light,0,.155,-.16,.068,.07,.068,Math.PI/2)),x.add(tt(d.cyl,h.light,0,.155,.15,.06,.05,.06,Math.PI/2)),x.add(tt(d.cyl,h.violet,0,.155,-.02,.056,.012,.056,Math.PI/2)),x.add(tt(d.cyl,h.violet,0,.155,.06,.056,.012,.056,Math.PI/2)),x.add(tt(d.plane,h.glass,0,.155,-.198,.115,.115,1)),x.add(tt(d.plane,h.glass,0,.155,.176,.095,.095,1)),x.add(tt(d.torus,h.gold,0,.155,.176,.05,.05,.02)),x.add(tt(d.box,h.dark,-.035,.115,.04,.022,.05,.03)),x.add(tt(d.box,h.dark,.035,.115,.04,.022,.05,.03)),x.add(tt(d.box,h.dark,0,.215,0,.03,.03,.05)),x.add(tt(d.box,h.rubber,.02,-.13,.06,.065,.18,.13,-.1)),x.add(tt(d.box,h.violet,.02,-.13,.128,.03,.13,.012,-.1)),x.add(tt(d.box,h.rubber,0,-.14,.22,.055,.17,.08,-.36)),x.add(tt(d.box,h.mid,0,-.01,.36,.06,.11,.28)),x.add(tt(d.box,h.rubber,0,-.04,.5,.08,.17,.04)),x.add(tt(d.box,h.cyan,0,.05,.36,.015,.015,.22));let C=new Ei(new wi({map:u,color:new Ue(.53,.29,.85),transparent:!0,opacity:0,blending:fn,depthWrite:!1,depthTest:!1,toneMapped:!1}));return C.position.set(0,.025,-.94),x.add(C),{key:"rail",group:x,flash:C,flashColor:11893759,flashSize:.5,kick:1.4,basePos:new D(.26,-.235,-.5),baseRot:new fi(.012,-.05,-.01),adsPos:new D(0,-.155,-.42),adsRot:new fi(0,0,0),sight:new D(0,.155,.176),adsEye:.25,muzzle:new D(0,.025,-.94)}}let m={pulse:p(),corona:v(),rail:E()};for(let x of Object.values(m)){if(x.sight){let C=x.adsEye??.34;x.adsPos.set(-x.sight.x,-x.sight.y,-(C+x.sight.z))}x.group.visible=!1,i.add(x.group)}let f={current:"pulse",recoil:0,flashT:0,switchT:0,ads:0,swayX:0,swayY:0,bobPhase:0,bobAmp:0,landing:0,reloading:!1,reloadK:0,time:0,moveSpeed:0};m.pulse.group.visible=!0;function b(x){if(!(!m[x]||f.current===x)){f.current=x,f.switchT=.3,f.recoil=0,f.flashT=0;for(let[C,F]of Object.entries(m))F.group.visible=C===x}}function T(x=1,C=1){let F=m[f.current];f.recoil=Math.min(1.6,f.recoil+.75*x*F.kick+.2),f.flashT=.06,F.flash.material.opacity=1,F.flash.material.rotation=Math.random()*pM,l.color.setHex(F.flashColor),l.intensity=3.2*C}function M(x,C){f.time+=x;let F=m[f.current],B=C.ads?1:0;f.ads+=(B-f.ads)*Math.min(1,x*12),f.swayX+=((C.swayX??0)-f.swayX)*Math.min(1,x*10),f.swayY+=((C.swayY??0)-f.swayY)*Math.min(1,x*10),f.moveSpeed+=((C.moveSpeed??0)-f.moveSpeed)*Math.min(1,x*8),f.landing=Math.max(0,(f.landing??0)-x*4.5),C.landing&&(f.landing=Math.max(f.landing,C.landing)),f.recoil*=Math.exp(-x*13),f.flashT=Math.max(0,f.flashT-x),f.switchT=Math.max(0,f.switchT-x),f.reloading=!!C.reloading,f.reloadK=C.reloadK??0,l.intensity*=Math.exp(-x*26);let X=bm(f.moveSpeed/7,0,1.5);f.bobPhase+=x*(4.6+f.moveSpeed*.85);let ie=(C.grounded?X:.25*X)*(1-f.ads*.78);f.bobAmp+=(ie-f.bobAmp)*Math.min(1,x*8);let he=Math.sin(f.bobPhase)*.014*f.bobAmp,N=Math.abs(Math.cos(f.bobPhase))*.012*f.bobAmp,q=Math.sin(f.time*1.3)*.0022*(1-f.ads*.6),Y=f.ads,J=f.switchT>0?Math.pow(f.switchT/.3,1.6):0,oe=f.reloading?Math.sin(Math.PI*bm(f.reloadK,0,1)):0,ae=f.recoil,ne=Ko(F.basePos.x,F.adsPos.x,Y)+he-f.swayX*.055*(1-Y*.7)-oe*.035+J*.05,Z=Ko(F.basePos.y,F.adsPos.y,Y)+N+q-oe*.17-J*.3-f.landing*.035+ae*.012*F.kick,le=Ko(F.basePos.z,F.adsPos.z,Y)+ae*.055*F.kick;i.position.set(ne,Z,le);let $=Ko(F.baseRot.x,F.adsRot.x,Y)+f.swayY*.035*(1-Y*.6)+oe*.3-J*.35-ae*.055*F.kick+Math.abs(Math.cos(f.bobPhase))*.008*f.bobAmp,W=Ko(F.baseRot.y,F.adsRot.y,Y)+f.swayX*.06*(1-Y*.6)+oe*.16+J*.2,pe=Ko(F.baseRot.z,F.adsRot.z,Y)+Math.sin(f.bobPhase)*.012*f.bobAmp+oe*.42+J*.28+(C.strafe??0)*.025;i.rotation.set($,W,pe,"YXZ");let te=F.flash;if(f.flashT>0){let ye=f.flashT/.06;te.material.opacity=Math.min(1,ye*1.6);let ke=F.flashSize*(.55+(1-ye)*.8+Math.random()*.18);te.scale.set(ke*1.05,ke*1.05,1)}else te.material.opacity=0,te.scale.set(.001,.001,1)}function R(x){i.visible=x}function I(x){t.aspect=x,t.updateProjectionMatrix()}return{scene:e,camera:t,switchTo:b,fire:T,update:M,setVisible:R,resize:I,state:f,models:m}}var Ul=.12096774193548387,wr=Ul*16,xM=25,yM=.12,wm=Ul*3,dd=.36,vM=.5,_M=.9,MM=.62,Em=680,bM=1.18,Qs=(n,e,t)=>n<e?e:n>t?t:n,wn=n=>440*Math.pow(2,(n-69)/12),Zn={Dm:{root:38,pad:[50,57,62,65,69],arp:[62,65,69,74,77,81],boss:[63,68]},Bb:{root:34,pad:[46,53,58,62,65,69],arp:[58,62,65,70,74,77],boss:[59,64]},F:{root:41,pad:[53,60,65,69,72,76],arp:[65,69,72,77,81,84]},C:{root:36,pad:[48,55,60,64,67,72],arp:[60,64,67,72,76,79]},Gm:{root:43,pad:[43,50,55,58,62,65],arp:[55,58,62,67,70,74],boss:[56,61]},A:{root:33,pad:[45,52,57,61,64,69],arp:[57,61,64,69,73,76],boss:[58,63]},G:{root:43,pad:[43,50,55,59,62,67],arp:[67,71,74,79,83,86]},Am:{root:45,pad:[45,52,57,60,64,69],arp:[57,60,64,69,72,76]}},Tm=[[Zn.Dm,Zn.Bb,Zn.F,Zn.C],[Zn.Dm,Zn.Bb,Zn.F,Zn.C],[Zn.Dm,Zn.Bb,Zn.F,Zn.C],[Zn.Dm,Zn.Bb,Zn.Gm,Zn.A],[Zn.F,Zn.C,Zn.G,Zn.Am]],SM=[null,[0,null,0,null,0,null,12,null,0,null,0,null,0,null,12,null],[0,0,12,0,0,0,12,0,0,0,12,0,0,12,0,12],[0,0,0,12,0,0,12,0,0,0,0,12,0,12,13,12],[0,null,0,null,0,null,7,null,0,null,0,null,0,null,12,null]],wM=[null,{hi:720,lo:170,q:3,vol:.42},{hi:1500,lo:190,q:5,vol:.46},{hi:2e3,lo:170,q:7,vol:.48},{hi:1100,lo:220,q:3,vol:.42}],EM=[[0,null,null,null,2,null,null,null,4,null,null,null,3,null,null,null],[0,null,2,null,4,null,null,null,0,null,2,null,4,null,3,null],[0,1,2,3,4,3,2,1,0,1,2,3,4,5,4,3],[0,2,1,3,2,4,3,2,0,2,1,3,5,4,3,2],[0,2,4,5,4,2,3,1,0,2,4,5,4,3,2,1]],TM={hi:2100,lo:900,q:1.2,vol:.15,dec:.34,w1:"triangle",w2:"sine",send:.8,pan:.35},AM=[null,{hi:2600,lo:850,q:2,vol:.14,dec:.22,w1:"triangle",w2:"sawtooth",send:.55,pan:.28},{hi:3300,lo:720,q:2.4,vol:.115,dec:.17,w1:"sawtooth",w2:"square",send:.5,pan:.3},{hi:2400,lo:480,q:3.2,vol:.12,dec:.15,w1:"square",w2:"sawtooth",send:.45,pan:.36},{hi:4200,lo:1e3,q:1.5,vol:.12,dec:.22,w1:"triangle",w2:"sawtooth",send:.55,pan:.28}],RM=[null,[0,8],[0,4,8,12],[0,4,7,8,12,14],[0,8]],CM=[null,[12],[4,12],[4,12],[4,12]],IM=[1,.82,.88,.84,1],PM=[.85,.82,.92,.98,.8],LM=[1,.82,.9,.9,1],DM=[.55,.55,.85,1,.62],Jn={D:{root:38,pad:[50,57,62,65,69],arp:[62,65,69,74,77,81]},C:{root:36,pad:[48,55,60,62,67,72],arp:[60,62,67,72,74,79]},F:{root:41,pad:[53,57,60,65,69,72],arp:[65,69,72,77,81,84]},G:{root:43,pad:[43,50,55,62,67,69],arp:[67,69,74,79,81,86]},A:{root:45,pad:[45,50,57,60,62,67],arp:[57,60,62,67,69,74]}},Am=[[Jn.D,Jn.F,Jn.D,Jn.C],[Jn.D,Jn.C,Jn.F,Jn.G],[Jn.D,Jn.C,Jn.F,Jn.G],[Jn.D,Jn.F,Jn.G,Jn.A],[Jn.F,Jn.C,Jn.G,Jn.F]],NM=[null,[0,null,0,null,0,null,12,null,0,null,0,null,0,null,7,null],[0,0,12,0,0,0,12,0,0,0,12,0,0,12,0,12],[0,0,0,12,0,0,12,0,0,0,0,12,0,12,13,12],[0,null,0,null,0,null,7,null,0,null,0,null,0,null,12,null]],UM=[[0,null,null,null,null,null,3,null,null,null,4,null,2,null,null,null],[0,null,2,null,4,null,null,null,0,null,2,null,4,null,3,null],[0,1,2,3,4,3,2,1,0,1,2,3,4,5,4,3],[0,2,1,3,2,4,3,2,0,2,1,3,5,4,3,2],[0,2,4,5,4,2,3,1,0,2,4,5,4,3,2,1]],FM=[[],[[6,3,4],[14,2,2]],[[2,3,3],[8,4,2],[12,2,3]],[[1,4,2],[3,3,2],[9,5,2],[11,4,2],[15,3,2]],[[0,2,3],[4,3,2],[8,4,3],[12,3,2]]],BM=[null,[0,8],[0,4,8,12],[0,4,7,8,12,14],[0,8]],OM=[null,[12],[4,12],[4,12],[4,12]],As=[{dec:1.8,hi:2400,lo:600,q:1,vol:.13,send:.9,pan:.4,ratio:2,index:1.4,bright:.07},{dec:.5,hi:2800,lo:700,q:1.2,vol:.14,send:.6,pan:.3,ratio:2,index:2.2,bright:.05},{dec:.32,hi:3600,lo:900,q:1.4,vol:.13,send:.5,pan:.3,ratio:2,index:2.8,bright:.035},{dec:.25,hi:3200,lo:650,q:1.8,vol:.14,send:.45,pan:.36,ratio:2,index:3.2,bright:.03},{dec:.42,hi:4200,lo:1e3,q:1.2,vol:.14,send:.6,pan:.28,ratio:2,index:2.4,bright:.04}];function Rm(){let n=null,e=null,t=null,i=null,s=null,r=null,o=null,a=null,c=null,l=null,u=null,h=null,d=null,p=null,v=null,E=null,m=null,f=null,b=null,T=null,M=null,R=null,I=null,x=null,C=.8,F=.9,B=!1,X=!1,ie=!1,he=0,N=0,q=!0,Y=!1,J=null,oe=0,ae=0,ne=null,Z=null,le=new Set;function $(_,S,w){try{let U=n.currentTime;_.cancelScheduledValues(U),_.setTargetAtTime(S,U,Math.max(.005,w))}catch{}}function W(_,S,w){try{for(let k=0;k<_.length;k++)try{_[k].stop(w)}catch{}let U=_[_.length-1];if(!U)return;U.onended=function(){for(let k=0;k<_.length;k++)try{_[k].disconnect()}catch{}for(let k=0;k<S.length;k++)try{S[k].disconnect()}catch{}}}catch{}}function pe(_,S,w){try{for(let ce=0;ce<_.length;ce++)le.add(_[ce]);W(_,S,w);let U=_[_.length-1];if(!U)return;let k=U.onended;U.onended=function(ce){for(let de=0;de<_.length;de++)try{le.delete(_[de])}catch{}if(k)try{k.call(this,ce)}catch{}}}catch{}}function te(_,S){let w=_+.1;try{let U=n;if(!U)return w;let k=Math.max(.008,S.dur==null?.2:S.dur),ce=Math.max(.001,S.att==null?.004:S.att),de=Math.max(0,S.hold||0),Se=Math.max(2e-4,S.vol==null?.2:S.vol),_e=Math.max(8,S.f0==null?440:S.f0);w=_+ce+de+k;let fe=[],me=[],be=U.createOscillator();if(be.type=S.type||"sine",be.frequency.setValueAtTime(_e,_),S.f1){let Q=Math.max(.005,S.glide==null?ce+de+k:S.glide);be.frequency.exponentialRampToValueAtTime(Math.max(8,S.f1),_+Q)}S.detune&&be.detune.setValueAtTime(S.detune,_);let A=be;if(S.filter){let Q=U.createBiquadFilter();Q.type=S.filter.type||"lowpass",Q.frequency.setValueAtTime(Math.max(20,S.filter.freq||1200),_),S.filter.to&&Q.frequency.exponentialRampToValueAtTime(Math.max(20,S.filter.to),w),Q.Q.value=S.filter.q==null?.8:S.filter.q,A.connect(Q),A=Q,me.push(Q)}if(S.drive&&x){let Q=U.createWaveShaper();Q.curve=x,Q.oversample="2x",A.connect(Q),A=Q,me.push(Q)}let V=U.createGain();if(V.gain.setValueAtTime(1e-4,_),V.gain.linearRampToValueAtTime(Se,_+ce),de>0&&V.gain.setValueAtTime(Se,_+ce+de),V.gain.exponentialRampToValueAtTime(1e-4,w),A.connect(V),V.connect(S.dest),me.push(V),S.trem){let Q=U.createOscillator();Q.type="sine",Q.frequency.value=Math.max(.5,S.trem.rate||20);let ee=U.createGain();ee.gain.value=Math.min(S.trem.depth==null?Se*.4:S.trem.depth,Se*.85),Q.connect(ee),ee.connect(V.gain),me.push(ee),Q.start(_),fe.push(Q)}be.start(_),fe.push(be),S.music?pe(fe,me,w+.04):W(fe,me,w+.04)}catch{}return w}function ye(_,S){let w=_+.1;try{let U=n;if(!U||!I)return w;let k=Math.max(.008,S.dur==null?.2:S.dur),ce=Math.max(.001,S.att==null?.002:S.att),de=Math.max(0,S.hold||0),Se=Math.max(2e-4,S.vol==null?.2:S.vol);w=_+ce+de+k;let _e=U.createBufferSource();_e.buffer=I,_e.loop=!0,S.rate&&(_e.playbackRate.value=S.rate);let fe=_e,me=[];if(S.hp){let A=U.createBiquadFilter();A.type="highpass",A.frequency.setValueAtTime(Math.max(20,S.hp),_),A.Q.value=S.hpQ||.7,fe.connect(A),fe=A,me.push(A)}if(S.type&&S.freq){let A=U.createBiquadFilter();A.type=S.type,A.frequency.setValueAtTime(Math.max(20,S.freq),_),S.freqTo&&A.frequency.exponentialRampToValueAtTime(Math.max(20,S.freqTo),w),A.Q.value=S.q==null?S.type==="bandpass"?1:.7:S.q,fe.connect(A),fe=A,me.push(A)}let be=U.createGain();be.gain.setValueAtTime(1e-4,_),S.attackExp?be.gain.exponentialRampToValueAtTime(Se,_+ce):be.gain.linearRampToValueAtTime(Se,_+ce),de>0&&be.gain.setValueAtTime(Se,_+ce+de),be.gain.exponentialRampToValueAtTime(1e-4,w),fe.connect(be),be.connect(S.dest),me.push(be),_e.start(_,Math.random()*1.2),S.music?pe([_e],me,w+.04):W([_e],me,w+.04)}catch{}return w}function ke(_){let S=n.sampleRate||44100,w=Math.max(1,Math.floor(S*_)),U=n.createBuffer(1,w,S),k=U.getChannelData(0);for(let ce=0;ce<w;ce++)k[ce]=Math.random()*2-1;return U}function nt(_,S){let w=n.sampleRate||44100,U=Math.max(1,Math.floor(w*_)),k=n.createBuffer(2,U,w),ce=Math.floor(w*.012);for(let de=0;de<2;de++){let Se=k.getChannelData(de),_e=0;for(let fe=0;fe<U;fe++){let me=Math.random()*2-1;if(_e+=.32*(me-_e),fe<ce){Se[fe]=0;continue}Se[fe]=_e*Math.pow(1-fe/U,S)}}return k}function Gt(){let S=new Float32Array(512);for(let w=0;w<512;w++){let U=w/511*2-1;S[w]=Math.tanh(3*U)}return S}function ot(){let _=n;s=_.createGain(),s.gain.value=1,i=_.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=18,i.ratio.value=6,i.attack.value=.003,i.release.value=.2,e=_.createGain(),e.gain.value=1e-4,t=_.createGain(),t.gain.value=X?1e-4:1,s.connect(i),i.connect(e),e.connect(t),t.connect(_.destination),r=_.createGain(),r.gain.value=_M,r.connect(s),o=_.createGain(),o.gain.value=1,a=_.createGain(),a.gain.value=1,c=_.createBiquadFilter(),c.type="lowpass",c.frequency.value=ie?Em:18e3,c.Q.value=ie?1.8:.6,l=_.createGain(),l.gain.value=1e-4,o.connect(a),a.connect(c),c.connect(l),l.connect(s),u=_.createGain(),u.gain.value=1,u.connect(o),h=_.createGain(),h.gain.value=1,h.connect(o),d=_.createGain(),d.gain.value=1,d.connect(o),p=_.createGain(),p.gain.value=1,p.connect(o),v=_.createGain(),v.gain.value=1,E=_.createConvolver(),E.buffer=nt(2.2,2.4),m=_.createGain(),m.gain.value=.55,v.connect(E),E.connect(m),m.connect(o),f=_.createDelay(1.5),f.delayTime.value=wm,b=_.createBiquadFilter(),b.type="lowpass",b.frequency.value=2600,b.Q.value=.6,T=_.createGain(),T.gain.value=dd,M=_.createGain(),M.gain.value=.34,f.connect(b),b.connect(T),T.connect(f),f.connect(M),M.connect(o),R=_.createGain(),R.gain.value=.5,R.connect(f),I=ke(2),x=Gt()}function Mt(_,S,w){try{let U=n,k=wr,de=_+k+.55,Se=w===3?760:w===4?1500:w===0?950:1150,_e=U.createBiquadFilter();_e.type="lowpass",_e.Q.value=.8,_e.frequency.setValueAtTime(Se*1.7,_),_e.frequency.exponentialRampToValueAtTime(Se*.8,de);let fe=U.createGain(),me=fe.gain,be=w===0?.65:.35;me.setValueAtTime(1e-4,_),me.linearRampToValueAtTime(1,_+be),me.linearRampToValueAtTime(.8,_+be+.6),me.setValueAtTime(.8,_+k),me.exponentialRampToValueAtTime(1e-4,de),_e.connect(fe),fe.connect(u);let A=U.createGain();A.gain.value=w===0?.7:.5,fe.connect(A),A.connect(v);let V=[],Q=[_e,fe,A],ee=S.pad,se=.045*(w===0?1.08:1);for(let Ee=0;Ee<ee.length;Ee++){let qe=wn(ee[Ee]);for(let Le=0;Le<2;Le++){let Te=U.createOscillator();Te.type="sawtooth",Te.frequency.setValueAtTime(qe,_),Te.detune.setValueAtTime(Le===0?-6-Ee%3:6+Ee%3,_);let Fe=U.createGain();Fe.gain.value=se,Te.connect(Fe),Fe.connect(_e),Te.start(_),V.push(Te),Q.push(Fe)}}if(w===3&&S.boss)for(let Ee=0;Ee<S.boss.length;Ee++){let qe=U.createOscillator();qe.type="sawtooth",qe.frequency.setValueAtTime(wn(S.boss[Ee]),_);let Le=U.createGain();Le.gain.value=.022,qe.connect(Le),Le.connect(_e),qe.start(_),V.push(qe),Q.push(Le)}pe(V,Q,de+.06)}catch{}}function Et(_,S,w,U){try{let k=n,ce=wn(S),de=k.createBiquadFilter();de.type="lowpass",de.frequency.value=170,de.Q.value=.6;let Se=k.createGain();Se.gain.setValueAtTime(1e-4,_),Se.gain.linearRampToValueAtTime(.26*U,_+.06),Se.gain.setValueAtTime(.26*U,_+w),Se.gain.exponentialRampToValueAtTime(1e-4,_+w+.2),de.connect(Se),Se.connect(h);let _e=k.createOscillator();_e.type="sine",_e.frequency.setValueAtTime(ce,_);let fe=k.createOscillator();fe.type="triangle",fe.frequency.setValueAtTime(ce,_),fe.detune.setValueAtTime(4,_);let me=k.createGain();me.gain.value=.4,_e.connect(de),fe.connect(me),me.connect(de),_e.start(_),fe.start(_),pe([_e,fe],[de,Se,me],_+w+.26)}catch{}}function Ae(_,S,w,U){try{let k=n,ce=wM[w];if(!ce)return;let de=wn(S),Se=Ul*(w===3?.74:.84),_e=_+Se+.05,fe=k.createBiquadFilter();fe.type="lowpass",fe.Q.value=ce.q,fe.frequency.setValueAtTime(ce.hi,_),fe.frequency.exponentialRampToValueAtTime(ce.lo,_+Se);let me=k.createGain();me.gain.setValueAtTime(1e-4,_),me.gain.linearRampToValueAtTime(ce.vol*U,_+.005),me.gain.exponentialRampToValueAtTime(1e-4,_e),fe.connect(me),me.connect(h);let be=[],A=[fe,me],V=(Q,ee,se)=>{let Ee=k.createOscillator();Ee.type=Q,Ee.frequency.setValueAtTime(de,_),se&&Ee.detune.setValueAtTime(se,_);let qe=k.createGain();qe.gain.value=ee,Ee.connect(qe),qe.connect(fe),Ee.start(_),be.push(Ee),A.push(qe)};V("sawtooth",.5,0),w===2||w===3?V("square",.24,6):V("triangle",.38,3),pe(be,A,_e+.05)}catch{}}function Ze(_,S,w,U,k){try{let ce=n,de=w===0?TM:AM[w];if(!de)return;let Se=wn(S),_e=_+de.dec+.06,fe=ce.createBiquadFilter();fe.type="lowpass",fe.Q.value=de.q,fe.frequency.setValueAtTime(de.hi,_),fe.frequency.exponentialRampToValueAtTime(de.lo,_+de.dec);let me=ce.createGain();me.gain.setValueAtTime(1e-4,_),me.gain.linearRampToValueAtTime(de.vol*U,_+.004),me.gain.exponentialRampToValueAtTime(1e-4,_+de.dec),fe.connect(me);let be=[],A=[fe,me],V=me;if(ce.createStereoPanner){let se=ce.createStereoPanner();se.pan.setValueAtTime((k%2?1:-1)*de.pan,_),me.connect(se),V=se,A.push(se)}V.connect(d);let Q=ce.createGain();Q.gain.value=de.send,V.connect(Q),Q.connect(R),A.push(Q);let ee=(se,Ee,qe)=>{let Le=ce.createOscillator();Le.type=se,Le.frequency.setValueAtTime(Se,_),qe&&Le.detune.setValueAtTime(qe,_);let Te=ce.createGain();Te.gain.value=Ee,Le.connect(Te),Te.connect(fe),Le.start(_),be.push(Le),A.push(Te)};ee(de.w1,1,0),ee(de.w2,.42,7),pe(be,A,_e+.05)}catch{}}function He(_,S,w,U){try{let k=n,ce=k.createOscillator();ce.type="sine",ce.frequency.setValueAtTime(w?165:150,_),ce.frequency.exponentialRampToValueAtTime(w?40:46,_+(w?.15:.105));let de=k.createGain(),Se=(U?.5:.95)*S;de.gain.setValueAtTime(1e-4,_),de.gain.linearRampToValueAtTime(Se,_+.004),de.gain.exponentialRampToValueAtTime(1e-4,_+(U?.25:w?.42:.3)),ce.connect(de),de.connect(p),ce.start(_),pe([ce],[de],_+(U?.3:w?.47:.35)),U||ye(_,{att:.001,dur:.018,vol:.12*S,dest:p,type:"highpass",freq:1800,music:!0})}catch{}}function et(_,S,w){try{ye(_,{att:.002,dur:w?.22:.16,vol:(w?.42:.32)*S,dest:p,type:"bandpass",freq:w?1600:1900,q:.8,music:!0}),ye(_,{att:.001,dur:.09,vol:.12*S,dest:p,type:"highpass",freq:5e3,music:!0}),te(_,{type:"triangle",f0:w?200:190,f1:w?135:150,glide:.09,dur:.11,vol:(w?.34:.24)*S,dest:p,att:.002,music:!0})}catch{}}function ze(_,S){ye(_,{att:.001,dur:.045,vol:.2*S,dest:p,type:"highpass",freq:7500,q:.7,music:!0})}function St(_,S){ye(_,{att:.002,dur:.24,vol:.19*S,dest:p,type:"highpass",freq:6500,q:.7,music:!0})}function ct(_,S,w){te(_,{type:"sine",f0:w*1.7,f1:w*.62,glide:.2,dur:.28,vol:.55*S,dest:p,att:.003,music:!0}),ye(_,{att:.002,dur:.1,vol:.12*S,dest:p,type:"lowpass",freq:450,q:.9,music:!0})}function Bt(_,S){ye(_,{att:.001,dur:.16,vol:.22*S,dest:p,type:"bandpass",freq:340,q:5,music:!0}),te(_,{type:"square",f0:82,f1:60,dur:.1,vol:.16*S,dest:p,filter:{type:"lowpass",freq:500,q:1},music:!0})}function Vt(_,S){ye(_,{att:.004,dur:1.15,vol:.26*S,dest:p,type:"highpass",freq:4200,q:.6,music:!0}),ye(_,{att:.002,dur:.5,vol:.12*S,dest:p,type:"bandpass",freq:8200,q:.8,music:!0})}function $t(_,S,w){try{let U=n,k=U.createGain();k.gain.value=1,k.connect(p);let ce=U.createGain();ce.gain.value=.6,k.connect(ce),ce.connect(v);let de=ye(_,{att:S*.92,dur:.06,vol:w,dest:k,type:"bandpass",freq:260,freqTo:7e3,q:1.4,attackExp:!0,music:!0}),Se=ye(_,{att:S*.92,dur:.06,vol:w*.45,dest:k,type:"highpass",freq:4500,q:.7,attackExp:!0,music:!0}),_e=Math.max(de,Se);setTimeout(function(){try{k.disconnect()}catch{}try{ce.disconnect()}catch{}},Math.max(60,(_e-U.currentTime+.4)*1e3))}catch{}}function re(_,S,w,U,k,ce){let de=_+.1;try{let Se=n;if(!Se)return de;let _e=wn(S),fe=Math.max(.08,U.dec||.3);de=_+fe+.08;let me=k||d,be=[],A=[],V=Se.createOscillator();V.type="triangle",V.frequency.setValueAtTime(_e,_);let Q=Se.createOscillator();Q.type="sine",Q.frequency.setValueAtTime(_e*(U.ratio||2),_);let ee=Se.createGain();ee.gain.setValueAtTime(Math.max(1,_e*(U.index||2)*.5),_),ee.gain.exponentialRampToValueAtTime(Math.max(.5,_e*.04),_+(U.bright||.05)),Q.connect(ee),ee.connect(V.frequency);let se=Se.createBiquadFilter();se.type="lowpass",se.Q.value=U.q||1.2,se.frequency.setValueAtTime(Math.max(80,U.hi||3e3),_),se.frequency.exponentialRampToValueAtTime(Math.max(60,U.lo||800),_+fe);let Ee=Se.createGain();Ee.gain.setValueAtTime(1e-4,_),Ee.gain.linearRampToValueAtTime(Math.max(3e-4,w),_+.004),Ee.gain.exponentialRampToValueAtTime(Math.max(2e-4,w*.3),_+fe*.34),Ee.gain.exponentialRampToValueAtTime(1e-4,de),V.connect(se),se.connect(Ee),A.push(ee,se,Ee);let qe=Ee;if(Se.createStereoPanner&&U.pan){let Le=Se.createStereoPanner();Le.pan.setValueAtTime(Qs(U.pan,-1,1),_),Ee.connect(Le),qe=Le,A.push(Le)}if(qe.connect(me),U.send>0&&R){let Le=Se.createGain();Le.gain.value=U.send,qe.connect(Le),Le.connect(R),A.push(Le)}ye(_,{att:.001,dur:.016,vol:Math.min(.16,w*1.1),dest:me,type:"bandpass",freq:Math.min(7e3,2400+_e*1.6),q:1.8,music:!!ce}),V.start(_),Q.start(_),ce?pe([V,Q],A,de+.05):W([V,Q],A,de+.05)}catch{}return de}function En(_,S,w){try{let U=wr,k=.7,ce=w===3?760:w===4?1600:w===0?820:1050,de=S.pad,Se=w===0?Math.min(4,de.length):de.length,_e=w===0?.7:.32,fe=w===0?.036:.032;for(let me=0;me<Se;me++){let be=wn(de[me]),A=fe*(me===0?1.35:me===1?.9:.72),V={type:"triangle",f0:be,dur:k,hold:Math.max(.1,U-_e),att:_e,vol:A,dest:u,filter:{type:"lowpass",freq:ce,to:ce*.7,q:.5},music:!0};me<2&&(V.trem={rate:4.6+me*.5,depth:A*.26}),te(_,V),te(_,{type:"sine",f0:be,detune:5,dur:k,hold:Math.max(.1,U-_e),att:_e+.1,vol:A*.6,dest:u,filter:{type:"lowpass",freq:ce*1.3,q:.5},music:!0})}if(ye(_,{att:Math.max(.25,_e*.8),hold:Math.max(.1,U-_e-.3),dur:.9,vol:w===0?.014:.009,dest:u,type:"bandpass",freq:1e3+ce*.35,freqTo:700,q:1.1,music:!0}),w!==0&&w!==4&&te(_,{type:"sawtooth",f0:wn(S.root+12),dur:k,hold:Math.max(.1,U-_e-.1),att:_e+.12,vol:.015*(w===3?1.5:1),dest:u,filter:{type:"lowpass",freq:420,q:.7},music:!0}),w===3){let me=[63,68];for(let be=0;be<me.length;be++)te(_,{type:"sawtooth",f0:wn(me[be]),detune:be?7:-7,dur:k,hold:Math.max(.1,U-.5),att:.5,vol:.02,dest:u,filter:{type:"lowpass",freq:780,q:1.4},trem:{rate:2.4,depth:.004},music:!0})}}catch{}}function Rt(_,S,w,U,k,ce){let de=_+.1;try{let Se=n;if(!Se)return de;let _e=k||o,fe=ce!==!1,me=Se.createGain();me.gain.value=1,me.connect(_e);let be=null;fe&&k==null&&(be=Se.createGain(),be.gain.value=.65,me.connect(be),be.connect(v));let A=wn(S),V=[1,2,2.76,4.1,5.4],Q=[.2,.1,.07,.045,.03],ee=U?2.8:1.3;for(let se=0;se<V.length;se++){let Ee=te(_,{type:"sine",f0:A*V[se],dur:ee*(1-se*.12),vol:Q[se]*w,att:.004,dest:me,music:fe});Ee>de&&(de=Ee)}ye(_,{att:.001,dur:.03,vol:.08*w,dest:me,type:"bandpass",freq:2600,q:1.4,music:fe}),setTimeout(function(){try{me.disconnect()}catch{}if(be)try{be.disconnect()}catch{}},Math.max(200,(de-Se.currentTime+.7)*1e3))}catch{}return de}function un(_,S,w,U,k){let ce=_+.2;try{let de=n;if(!de)return ce;let Se=wn(S),_e=.075,fe=Math.max(.04,w-_e);ce=_+_e+fe+.24;let me=k===3?1e3:k===4?1900:1500,be=de.createBiquadFilter();be.type="lowpass",be.Q.value=1.1,be.frequency.setValueAtTime(me,_),be.frequency.linearRampToValueAtTime(me*.7,ce);let A=de.createGain();A.gain.setValueAtTime(1e-4,_),A.gain.linearRampToValueAtTime(U,_+_e),A.gain.setValueAtTime(U,_+_e+fe),A.gain.exponentialRampToValueAtTime(1e-4,ce),be.connect(A);let V=[],Q=[be,A],ee=A;if(de.createStereoPanner){let We=de.createStereoPanner();We.pan.setValueAtTime(-.12,_),A.connect(We),ee=We,Q.push(We)}ee.connect(d);let se=de.createGain();se.gain.value=.55,ee.connect(se),se.connect(v),Q.push(se);let Ee=function(We,ft,Je){let st=de.createOscillator();st.type=We,st.frequency.setValueAtTime(Se,_),Je&&st.detune.setValueAtTime(Je,_);let an=de.createGain();return an.gain.value=ft,st.connect(an),an.connect(be),st.start(_),V.push(st),st},qe=Ee("sawtooth",.42,0),Le=Ee("triangle",.5,4),Te=de.createOscillator();Te.type="sine",Te.frequency.value=k===3?6.1:5.3;let Fe=de.createGain();Fe.gain.value=k===3?12:9,Te.connect(Fe),Fe.connect(qe.detune),Fe.connect(Le.detune),Te.start(_),V.push(Te),Q.push(Fe),pe(V,Q,ce+.05)}catch{}return ce}function Qe(_,S,w){try{te(_,{type:"sine",f0:w?118:105,f1:w?36:44,glide:w?.22:.14,dur:w?.5:.32,vol:(w?.95:.72)*S,att:.004,dest:p,music:!0}),te(_,{type:"triangle",f0:w?62:70,f1:w?45:52,glide:.18,dur:.2,vol:.16*S,att:.004,dest:p,filter:{type:"lowpass",freq:240,q:.7},music:!0}),ye(_,{att:.002,dur:w?.2:.11,vol:.15*S,dest:p,type:"lowpass",freq:300,freqTo:90,q:.8,music:!0})}catch{}}function hn(_,S,w){try{let U=w||800;te(_,{type:"triangle",f0:U,f1:U*.92,glide:.02,dur:.05,vol:.15*S,att:.001,dest:p,filter:{type:"bandpass",freq:900,q:3.5},music:!0}),ye(_,{att:.001,dur:.018,vol:.075*S,dest:p,type:"bandpass",freq:1700,q:2.2,music:!0})}catch{}}function vt(_,S,w,U){try{let k=U||(w?140:185);te(_,{type:"triangle",f0:k*1.55,f1:k*.6,glide:.14,dur:w?.26:.17,vol:.3*S,att:.003,dest:p,music:!0}),te(_,{type:"sine",f0:k*.9,f1:k*.5,glide:.12,dur:w?.24:.16,vol:.24*S,att:.003,dest:p,music:!0}),ye(_,{att:.002,dur:.07,vol:.1*S,dest:p,type:"bandpass",freq:750,freqTo:380,q:1.1,music:!0})}catch{}}function Tt(_,S,w,U,k){let ce=_+.1;try{let de=n;if(!de)return ce;let Se=U||p,_e=k!==!1,fe=w?118:190,me=w?2.4:1.1,be=[1,1.48,2.02,2.71,3.56,4.9],A=[.22,.12,.1,.07,.045,.03],V=de.createGain();V.gain.value=1,V.connect(Se);let Q=null;_e&&U==null&&(Q=de.createGain(),Q.gain.value=.55,V.connect(Q),Q.connect(v));for(let ee=0;ee<be.length;ee++){let se={type:"sine",f0:fe*be[ee]*1.02,f1:fe*be[ee]*.97,glide:me*.7,dur:me*(1-ee*.1),vol:A[ee]*S,att:.008,dest:V,music:_e};ee<2&&(se.trem={rate:5.5,depth:A[ee]*S*.25});let Ee=te(_,se);Ee>ce&&(ce=Ee)}ye(_,{att:.006,dur:me*.8,vol:.14*S,dest:V,type:"bandpass",freq:w?1400:2200,freqTo:w?420:900,q:1.2,music:_e}),ye(_,{att:.004,dur:.4,vol:.06*S,dest:V,type:"highpass",freq:5e3,q:.7,music:_e}),setTimeout(function(){try{V.disconnect()}catch{}if(Q)try{Q.disconnect()}catch{}},Math.max(200,(ce-de.currentTime+.7)*1e3))}catch{}return ce}function G(_,S,w){try{let U=w||.24;ye(_,{att:.002,dur:U,vol:.15*S,dest:p,type:"highpass",freq:5200,q:.7,music:!0}),ye(_,{att:.002,dur:U*.6,vol:.08*S,dest:p,type:"bandpass",freq:3400,q:1.2,music:!0})}catch{}}function P(_,S,w,U,k){let ce=S;try{let de=Qs(isFinite(U)?U:1,.3,3),Se=12*Math.log(de)/Math.LN2,_e=k?null:w,fe=!0;if(_==="waveStart")ce=Math.max(ce,Rt(S,74+Se,.42,!0,_e,fe)),ce=Math.max(ce,ve(S+.18,.9,820*de,w)),ce=Math.max(ce,ve(S+.3,.7,820*de,w));else if(_==="waveClear"){ce=Math.max(ce,Rt(S,81+Se,.36,!0,_e,fe));let me=[74,77,81,86];for(let be=0;be<me.length;be++)ce=Math.max(ce,re(S+.02+be*.07,me[be]+Se,.11,As[2],_e||d,fe))}else if(_==="boss")ce=Math.max(ce,Tt(S,.75,!0,_e,fe)),ce=Math.max(ce,Rt(S+.05,63+Se,.25,!0,_e,fe));else if(_==="victory"){ce=Math.max(ce,Rt(S,74+Se,.4,!0,_e,fe)),ce=Math.max(ce,Rt(S+.22,81+Se,.34,!0,_e,fe));let me=[74,77,81,86,89,93];for(let be=0;be<me.length;be++)ce=Math.max(ce,re(S+.05+be*.085,me[be]+Se,.12,As[4],_e||d,fe))}else if(_==="defeat")ce=Math.max(ce,Rt(S,62+Se,.36,!0,_e,fe)),ce=Math.max(ce,re(S+.35,57+Se,.1,As[0],_e||d,fe)),ce=Math.max(ce,re(S+.75,50+Se,.12,As[0],_e||d,fe));else if(_==="upgrade"){ce=Math.max(ce,Rt(S,81+Se,.32,!1,_e,fe));let me=[74,77,81,86];for(let be=0;be<me.length;be++)ce=Math.max(ce,re(S+be*.07,me[be]+Se,.1,As[2],_e||d,fe))}}catch{}return ce}function ve(_,S,w,U){let k=te(_,{type:"triangle",f0:w,f1:w*.92,glide:.02,dur:.05,vol:.5*S,att:.001,dest:U,filter:{type:"bandpass",freq:w*1.1,q:3.5}}),ce=ye(_,{att:.001,dur:.018,vol:.25*S,dest:U,type:"bandpass",freq:1700,q:2.2});return Math.max(k,ce)}function Re(_,S,w,U){let k=S;try{let ce=Qs(isFinite(U)?U:1,.3,3),de=12*Math.log(ce)/Math.LN2;_==="pickup"?(k=Math.max(k,re(S,81+de,.1,As[2],w,!1)),k=Math.max(k,re(S+.05,86+de,.07,As[2],w,!1))):_==="upgrade_pick"?k=Math.max(k,Rt(S,81+de,.3,!1,w,!1)):_==="combo_up"&&(k=Math.max(k,re(S,74+de,.05,As[2],w,!1)))}catch{}return k}function Ce(_,S){try{let w=Math.floor(_/16),U=_%16,k=he,ce=Am[k]||Am[0],de=ce[w%ce.length];if(U===0&&(En(S,de,k),k===0?w%2===0&&Rt(S,w%4===0?74:69,.5,!0,null,!0):k===4?(Rt(S,w%4===0?77:72,.42,!1,null,!0),w>0&&w%4===0&&Tt(S,.55,!1)):w>0&&w%4===0&&Tt(S,k===3?1:.75,k===3),k===2||k===3?w%4===3&&$t(S,wr*.95,k===3?.2:.15):k===4&&w%4===3&&$t(S,wr*.95,.09)),k===0)U===0&&(Et(S,de.root,wr*.86,.8),re(S+.03,de.pad[0],.085,As[0],d,!0));else{let me=NM[k],be=me?me[U]:null;if(be!=null){let A=U%4===0?1:U%2===0?.84:.72;Ae(S,de.root+be,k,A)}}let Se=UM[k],_e=Se?Se[U]:null;if(_e!=null){let me=de.arp,be=me[(_e%me.length+me.length)%me.length],A=As[k],V=U%4===0?1:U%2===0?.8:.64;re(S,be,A.vol*V,A,d,!0)}let fe=FM[k];if(fe&&fe.length)for(let me=0;me<fe.length;me++){let be=fe[me];if(be[0]===U){let A=de.arp,V=A[(be[1]%A.length+A.length)%A.length],Q=Math.max(.12,be[2]*Ul*.92);un(S,V,Q,k===3?.08:k===4?.07:k===1?.04:.055,k)}}if(k===0)U===8&&hn(S,.4,760);else{let me=BM[k];me&&me.indexOf(U)>=0&&Qe(S,k===3?1:k===1?.66:k===4?.6:.86,k===3);let be=OM[k];be&&be.indexOf(U)>=0&&vt(S,k===3?1:k===1?.42:k===4?.55:.82,k===3),k===1?U%4===2&&hn(S,.55,820):k===2||k===3?(U%2===0&&U!==14&&hn(S,(U%4===2?.8:.52)*(k===3?1.15:1),U%4===2?840:760),U===14&&G(S,k===3?1:.8,k===3?.34:.24),k===3&&((U===10||U===15)&&vt(S,.9,!0,U===10?130:100),(U===3||U===11)&&hn(S,.85,680))):k===4&&(U%4===2&&hn(S,.55,820),U%4===0&&U!==0&&hn(S,.32,760),U===14&&G(S,.45,.22))}}catch{}}function Ke(_,S){try{if(N===0){Ce(_,S);return}let w=Math.floor(_/16),U=_%16,k=he,ce=Tm[k]||Tm[0],de=ce[w%ce.length];if(U===0&&(Mt(S,de,k),k>=2&&w>0&&w%4===0&&Vt(S,k===3?1:.8),k>=2&&w%4===3&&$t(S,wr*.95,k===3?.2:.15)),k===0)U===0?Et(S,de.root,wr*.47,1):U===8&&Et(S,de.root+7,wr*.45,.78);else{let fe=SM[k],me=fe?fe[U]:null;if(me!=null){let be=U%4===0?1:U%2===0?.84:.72;Ae(S,de.root+me,k,be)}}let Se=EM[k],_e=Se?Se[U]:null;if(_e!=null){let fe=de.arp,me=fe[(_e%fe.length+fe.length)%fe.length],be=U%4===0?1:U%2===0?.82:.68;Ze(S,me,k,be,U)}if(k===0)U===0&&He(S,.32,!1,!0);else{let fe=RM[k];fe&&fe.indexOf(U)>=0&&He(S,k===3?1:k===1?.7:.88,k===3,!1);let me=CM[k];me&&me.indexOf(U)>=0&&et(S,k===1?.5:k===3?1:k===4?.7:.9,k===3),k===1?U%4===2&&ze(S,.55):k===2||k===3?U!==14&&ze(S,(U%2===0?.8:.5)*(k===3?1.1:1)):k===4&&U%2===0&&U!==14&&ze(S,.62),U===14&&St(S,k===3?1:k===1?.5:.85),k===3&&((U===10||U===15)&&ct(S,.95,U===10?118:92),(U===3||U===11)&&Bt(S,.8))}}catch{}}function Ye(){try{if(!n||!Y||X||n.state!=="running")return;let _=n.currentTime;ae<_-.05&&(ae=_+.06);let S=0;for(;ae<_+yM&&S<24;)Ke(oe,ae),oe++,ae+=Ul,S++}catch{}}function xe(){try{for(let _ of Array.from(le))try{_.stop(0)}catch{}if(le.clear(),n&&a){let _=n.currentTime;a.gain.cancelScheduledValues(_),a.gain.setValueAtTime(1,_)}if(n&&T){let _=n.currentTime;T.gain.cancelScheduledValues(_),T.gain.setValueAtTime(dd,_)}if(n&&M){let _=n.currentTime;M.gain.cancelScheduledValues(_),M.gain.setValueAtTime(.34,_)}}catch{}}function we(_,S,w){try{let U=n,k=[],ce=[],de=U.createBiquadFilter();de.type="lowpass",de.Q.value=2,de.frequency.setValueAtTime(520,_),de.frequency.exponentialRampToValueAtTime(160,_+1.25);let Se=U.createWaveShaper();Se.curve=x,Se.oversample="2x";let _e=U.createGain();_e.gain.value=.5;let fe=U.createGain();fe.gain.setValueAtTime(1e-4,_),fe.gain.linearRampToValueAtTime(.6,_+.08),fe.gain.setValueAtTime(.6,_+.95),fe.gain.exponentialRampToValueAtTime(1e-4,_+1.62),de.connect(Se),Se.connect(_e),_e.connect(fe),fe.connect(S),ce.push(de,Se,_e,fe);let me=[[58,-14],[58,17],[41,5]];for(let V=0;V<me.length;V++){let Q=me[V][0]*w,ee=U.createOscillator();ee.type="sawtooth",ee.frequency.setValueAtTime(Q,_),ee.frequency.exponentialRampToValueAtTime(Q*.84,_+1.2),ee.detune.setValueAtTime(me[V][1],_);let se=U.createGain();se.gain.value=.5,ee.connect(se),se.connect(de),ee.start(_),k.push(ee),ce.push(se)}let be=U.createOscillator();be.type="sine",be.frequency.value=24;let A=U.createGain();A.gain.value=.3,be.connect(A),A.connect(_e.gain),be.start(_),k.push(be),ce.push(A),W(k,ce,_+1.72)}catch{}return te(_,{type:"sine",f0:44*w,f1:30*w,glide:.3,dur:1.1,vol:.4,att:.06,hold:.6,dest:S}),ye(_,{att:.05,dur:.8,vol:.2,dest:S,type:"bandpass",freq:700*w,freqTo:260*w,q:1}),te(_+.12,{type:"square",f0:320*w,f1:300*w,glide:.7,dur:.8,vol:.09,att:.02,dest:S,filter:{type:"bandpass",freq:950*w,to:700*w,q:7}}),te(_+.12,{type:"triangle",f0:467*w,f1:440*w,glide:.8,dur:.7,vol:.07,att:.03,dest:S,filter:{type:"bandpass",freq:1300*w,q:9}}),_+1.75}function $e(_,S,w){try{let U=n,k=[],ce=[],de=U.createBiquadFilter();de.type="bandpass",de.frequency.setValueAtTime(1900*w,_),de.frequency.exponentialRampToValueAtTime(1200*w,_+.9),de.Q.value=1.3;let Se=U.createWaveShaper();Se.curve=x,Se.oversample="2x";let _e=U.createGain();_e.gain.value=.5;let fe=U.createGain();fe.gain.setValueAtTime(1e-4,_),fe.gain.linearRampToValueAtTime(.55,_+.02),fe.gain.setValueAtTime(.55,_+.62),fe.gain.exponentialRampToValueAtTime(1e-4,_+.92),de.connect(Se),Se.connect(_e),_e.connect(fe),fe.connect(S),ce.push(de,Se,_e,fe);let me=[[210,-8,"sawtooth"],[213,9,"square"],[420,0,"sawtooth"]];for(let V=0;V<me.length;V++){let Q=me[V][0]*w,ee=U.createOscillator();ee.type=me[V][2],ee.frequency.setValueAtTime(Q,_),ee.frequency.exponentialRampToValueAtTime(Q*.93,_+.6),ee.detune.setValueAtTime(me[V][1],_);let se=U.createGain();se.gain.value=.45,ee.connect(se),se.connect(de),ee.start(_),k.push(ee),ce.push(se)}let be=U.createOscillator();be.type="square",be.frequency.value=46;let A=U.createGain();A.gain.value=.32,be.connect(A),A.connect(_e.gain),be.start(_),k.push(be),ce.push(A),W(k,ce,_+.98)}catch{}return ye(_,{att:.01,dur:.7,vol:.14,dest:S,type:"highpass",freq:2400*w,freqTo:5200*w,q:.7}),te(_,{type:"sine",f0:74*w,f1:58*w,glide:.6,dur:.7,vol:.3,att:.01,hold:.2,dest:S}),_+1}function j(_,S,w,U,k){let ce=S+.4,de=(_e,fe)=>{fe.dest=w,k&&(fe.music=!0);let me=te(_e,fe);return me>ce&&(ce=me),me},Se=(_e,fe)=>{fe.dest=w,k&&(fe.music=!0);let me=ye(_e,fe);return me>ce&&(ce=me),me};try{if(_==="waveStart"){let _e=[62,69,74,77,81,86];for(let fe=0;fe<_e.length;fe++){let me=_e[fe];de(S+fe*.065,{type:fe<2?"triangle":"sawtooth",f0:wn(me)*U,dur:.34,vol:.11,att:.004,filter:{type:"lowpass",freq:3600,to:1400,q:2}}),de(S+fe*.065,{type:"sine",f0:wn(me+12)*U,dur:.2,vol:.03,att:.004})}de(S,{type:"sine",f0:84*U,f1:45*U,glide:.12,dur:.38,vol:.32,att:.004}),Se(S,{att:.28,dur:.14,vol:.07,type:"bandpass",freq:1200*U,freqTo:6e3*U,q:1.4,attackExp:!0})}else if(_==="waveClear"){let _e=[72,77,81,84,89,93];for(let fe=0;fe<_e.length;fe++){let me=_e[fe];de(S+fe*.06,{type:fe%2?"sine":"triangle",f0:wn(me)*U,dur:.42,vol:.1,att:.004}),de(S+fe*.06,{type:"sine",f0:wn(me+12)*U,dur:.25,vol:.028,att:.004})}de(S,{type:"triangle",f0:wn(41)*U,dur:.5,vol:.2,att:.02,hold:.35})}else if(_==="boss"){let _e=[38,45,51];for(let fe=0;fe<_e.length;fe++)de(S+fe*.02,{type:"sawtooth",f0:wn(_e[fe])*U,detune:fe%2?8:-8,dur:.6,vol:.14,att:.14,hold:.45,filter:{type:"lowpass",freq:620,to:280,q:1.6},drive:!0});de(S,{type:"sine",f0:55*U,f1:34*U,glide:.6,dur:.7,vol:.5,att:.05,hold:.5}),de(S+.1,{type:"square",f0:328*U,f1:300*U,glide:.7,dur:.8,vol:.08,att:.05,filter:{type:"bandpass",freq:900,q:8}}),Se(S,{att:.3,dur:.5,vol:.14,type:"bandpass",freq:300,freqTo:2200,q:1.5,attackExp:!0})}else if(_==="victory"){let _e=[53,60,65,69,72,76];for(let me=0;me<_e.length;me++)de(S,{type:"sawtooth",f0:wn(_e[me])*U,detune:(me%3-1)*6,dur:.8,vol:.055,att:.1,hold:.9,filter:{type:"lowpass",freq:1500,to:800,q:.8}});let fe=[65,69,72,77,81,84,89];for(let me=0;me<fe.length;me++)de(S+.05+me*.085,{type:me%2?"sine":"triangle",f0:wn(fe[me])*U,dur:.55,vol:.1,att:.004}),de(S+.05+me*.085,{type:"sine",f0:wn(fe[me]+12)*U,dur:.3,vol:.03,att:.004});de(S,{type:"sine",f0:wn(41)*U,dur:.9,vol:.28,att:.03,hold:.8}),Se(S+.25,{att:.25,dur:.6,vol:.06,type:"highpass",freq:6e3,q:.7})}else if(_==="defeat"){let _e=[69,65,62,57];for(let me=0;me<_e.length;me++)de(S+me*.24,{type:"triangle",f0:wn(_e[me])*U,dur:.55,vol:.13,att:.004,filter:{type:"lowpass",freq:1600,to:700,q:1.5}}),de(S+me*.24,{type:"sawtooth",f0:wn(_e[me]-12)*U,dur:.6,vol:.06,att:.004,filter:{type:"lowpass",freq:700,q:1}});let fe=[38,45,50,53];for(let me=0;me<fe.length;me++)de(S+.9,{type:"sawtooth",f0:wn(fe[me])*U,detune:me%2?7:-7,dur:.9,vol:.05,att:.35,hold:.8,filter:{type:"lowpass",freq:700,to:350,q:.8}});de(S+.9,{type:"sine",f0:73.4*U,f1:46*U,glide:1.2,dur:1,vol:.25,att:.1,hold:.7})}else if(_==="upgrade"){let _e=N===0?[74,77,81,86,89]:[74,78,81,86,90];for(let fe=0;fe<_e.length;fe++)de(S+fe*.055,{type:fe%2?"sine":"triangle",f0:wn(_e[fe])*U,dur:.32,vol:.1,att:.004}),de(S+fe*.055,{type:"sine",f0:wn(_e[fe]+12)*U,dur:.2,vol:.03,att:.004});Se(S+.05,{att:.16,dur:.25,vol:.05,type:"highpass",freq:6500*U,q:.7})}}catch{}if(N===0)try{let _e=P(_,S,w,U,k);_e>ce&&(ce=_e)}catch{}return ce}let Me={shoot_pulse(_,S,w){return te(_,{type:"sawtooth",f0:1500*w,f1:240*w,glide:.055,dur:.06,vol:.14,att:.001,dest:S,filter:{type:"lowpass",freq:3200*w,to:900*w,q:3}}),te(_,{type:"square",f0:300*w,f1:90*w,glide:.04,dur:.05,vol:.09,att:.001,dest:S,filter:{type:"lowpass",freq:900*w,q:1}}),te(_,{type:"sine",f0:165*w,f1:52*w,glide:.08,dur:.13,vol:.5,att:.002,dest:S}),ye(_,{att:.001,dur:.03,vol:.13,dest:S,type:"highpass",freq:3500*w,q:.7}),ye(_,{att:.001,dur:.05,vol:.1,dest:S,type:"bandpass",freq:1800*w,freqTo:700*w,q:2}),_+.2},shoot_corona(_,S,w){ye(_,{att:.002,dur:.24,vol:.42,dest:S,type:"bandpass",freq:1400*w,freqTo:260*w,q:.8}),ye(_,{att:.002,dur:.1,vol:.2,dest:S,type:"highpass",freq:1200*w,q:.7}),te(_,{type:"sine",f0:130*w,f1:42*w,glide:.12,dur:.32,vol:.62,att:.003,dest:S}),te(_,{type:"triangle",f0:230*w,f1:70*w,glide:.18,dur:.2,vol:.22,att:.002,dest:S,filter:{type:"lowpass",freq:800*w,q:1}});let U=[.02,.055,.095,.14];for(let k=0;k<U.length;k++)ye(_+U[k],{att:.001,dur:.035,vol:.12-k*.02,dest:S,type:"bandpass",freq:(2400-k*350)*w,q:3});return _+.42},shoot_rail(_,S,w){return te(_,{type:"sawtooth",f0:1900*w,f1:140*w,glide:.12,dur:.22,vol:.24,att:.001,dest:S,filter:{type:"lowpass",freq:5200*w,to:1200*w,q:2}}),ye(_,{att:.001,dur:.16,vol:.38,dest:S,type:"bandpass",freq:3200*w,freqTo:700*w,q:2}),ye(_+.02,{att:.01,dur:.5,vol:.3,dest:S,type:"bandpass",freq:3600*w,freqTo:280*w,q:1.2}),ye(_+.02,{att:.03,dur:.35,vol:.12,dest:S,type:"highpass",freq:5e3*w,freqTo:1200*w,q:.7}),te(_,{type:"sine",f0:95*w,f1:32*w,glide:.22,dur:.6,vol:.85,att:.003,dest:S}),te(_,{type:"triangle",f0:190*w,f1:58*w,glide:.2,dur:.28,vol:.3,att:.002,dest:S,filter:{type:"lowpass",freq:700*w,q:1}}),te(_+.015,{type:"square",f0:2600*w,f1:420*w,glide:.3,dur:.3,vol:.06,att:.005,dest:S,filter:{type:"lowpass",freq:4e3*w,to:900*w,q:4}}),_+.8},hit(_,S,w){return te(_,{type:"triangle",f0:1500*w,f1:1250*w,glide:.04,dur:.055,vol:.22,att:.001,dest:S}),te(_,{type:"square",f0:2900*w,dur:.02,vol:.06,att:.001,dest:S,filter:{type:"lowpass",freq:5e3*w,q:1}}),ye(_,{att:.001,dur:.015,vol:.1,dest:S,type:"highpass",freq:5e3*w,q:.7}),_+.1},kill(_,S,w){let U=[880,1109,1397,1760];for(let k=0;k<U.length;k++)te(_+k*.045,{type:k%2?"sine":"triangle",f0:U[k]*w,f1:U[k]*1.05*w,dur:.1,vol:.15-k*.02,att:.002,dest:S});return ye(_,{att:.02,dur:.2,vol:.07,dest:S,type:"highpass",freq:5e3*w,freqTo:9e3*w,q:.7}),_+.3},explosion(_,S,w){return ye(_,{att:.004,dur:.65,vol:.62,dest:S,type:"lowpass",freq:2200*w,freqTo:110*w,q:1}),ye(_,{att:.002,dur:.45,vol:.26,dest:S,type:"bandpass",freq:650*w,freqTo:180*w,q:.7}),te(_,{type:"sine",f0:115*w,f1:30*w,glide:.16,dur:.62,vol:.8,att:.004,dest:S}),te(_,{type:"sawtooth",f0:72*w,f1:36*w,glide:.3,dur:.5,vol:.25,att:.006,dest:S,filter:{type:"lowpass",freq:320,q:1.2}}),_+.85},player_hurt(_,S,w){return te(_,{type:"sine",f0:155*w,f1:54*w,glide:.1,dur:.22,vol:.55,att:.003,dest:S}),te(_,{type:"sawtooth",f0:115*w,f1:70*w,glide:.15,dur:.16,vol:.2,att:.002,dest:S,drive:!0,filter:{type:"lowpass",freq:650,q:1.2}}),ye(_,{att:.002,dur:.12,vol:.2,dest:S,type:"lowpass",freq:500,q:.8}),te(_,{type:"square",f0:260*w,f1:170*w,glide:.06,dur:.05,vol:.08,att:.001,dest:S,drive:!0,filter:{type:"lowpass",freq:900,q:2}}),_+.4},shield_break(_,S,w){let U=[2637,3136,2093,2794,1568,3520];for(let k=0;k<U.length;k++)te(_+k*.018,{type:k%2?"triangle":"sine",f0:U[k]*w,f1:U[k]*.55*w,glide:.3,dur:Math.max(.12,.34-k*.02),vol:.085,att:.002,dest:S});return ye(_,{att:.002,dur:.28,vol:.2,dest:S,type:"highpass",freq:4200*w,freqTo:2500*w,q:.7}),te(_,{type:"sine",f0:130*w,f1:48*w,glide:.15,dur:.24,vol:.3,att:.003,dest:S}),_+.6},shield_recharge(_,S,w){return te(_,{type:"sine",f0:392*w,f1:784*w,glide:.5,dur:.2,vol:.1,att:.12,hold:.35,dest:S}),te(_+.15,{type:"sine",f0:587*w,f1:1175*w,glide:.45,dur:.2,vol:.08,att:.1,hold:.3,dest:S}),te(_+.28,{type:"triangle",f0:880*w,f1:1760*w,glide:.35,dur:.18,vol:.06,att:.08,hold:.2,dest:S}),ye(_,{att:.34,dur:.14,vol:.05,dest:S,type:"bandpass",freq:2500*w,freqTo:6500*w,q:2,attackExp:!0}),_+.95},dash(_,S,w){return ye(_,{att:.05,dur:.12,vol:.26,dest:S,type:"bandpass",freq:350*w,freqTo:1900*w,q:1.4}),ye(_+.06,{att:.02,dur:.24,vol:.24,dest:S,type:"bandpass",freq:1900*w,freqTo:320*w,q:1.6}),ye(_,{att:.03,dur:.2,vol:.08,dest:S,type:"highpass",freq:3500*w,q:.7}),te(_,{type:"sine",f0:280*w,f1:420*w,glide:.1,dur:.1,vol:.06,att:.03,dest:S}),_+.4},jump(_,S,w){return ye(_,{att:.025,dur:.12,vol:.14,dest:S,type:"bandpass",freq:480*w,freqTo:1500*w,q:1.2}),te(_,{type:"sine",f0:250*w,f1:430*w,glide:.12,dur:.1,vol:.1,att:.015,dest:S}),_+.22},land(_,S,w){return te(_,{type:"sine",f0:140*w,f1:44*w,glide:.09,dur:.17,vol:.42,att:.003,dest:S}),ye(_,{att:.002,dur:.11,vol:.2,dest:S,type:"lowpass",freq:320,q:.9}),te(_,{type:"triangle",f0:90*w,dur:.08,vol:.12,att:.002,dest:S}),_+.26},dry_fire(_,S,w){return ye(_,{att:.001,dur:.025,vol:.16,dest:S,type:"highpass",freq:2200*w,q:1}),te(_,{type:"triangle",f0:340*w,f1:220*w,glide:.02,dur:.035,vol:.12,att:.001,dest:S}),_+.07},swap(_,S,w){return ye(_,{att:.02,dur:.11,vol:.15,dest:S,type:"bandpass",freq:2600*w,freqTo:1100*w,q:1}),te(_+.03,{type:"triangle",f0:1500*w,f1:1100*w,glide:.03,dur:.05,vol:.06,att:.002,dest:S}),ye(_+.05,{att:.001,dur:.02,vol:.09,dest:S,type:"highpass",freq:4200*w,q:.9}),_+.2},reload_start(_,S,w){return ye(_,{att:.001,dur:.05,vol:.22,dest:S,type:"bandpass",freq:1900*w,q:3}),te(_,{type:"square",f0:190*w,f1:130*w,glide:.03,dur:.04,vol:.12,att:.001,dest:S,filter:{type:"lowpass",freq:800,q:1}}),ye(_+.1,{att:.07,dur:.14,vol:.08,dest:S,type:"bandpass",freq:1100*w,freqTo:2400*w,q:4}),te(_+.1,{type:"sawtooth",f0:230*w,f1:420*w,glide:.3,dur:.12,vol:.06,att:.06,hold:.16,dest:S,filter:{type:"lowpass",freq:1500,q:2},trem:{rate:34,depth:.03}}),ye(_+.3,{att:.001,dur:.03,vol:.14,dest:S,type:"bandpass",freq:1500*w,q:3}),_+.6},reload_done(_,S,w){return te(_,{type:"sine",f0:150*w,f1:66*w,glide:.05,dur:.09,vol:.3,att:.002,dest:S}),ye(_,{att:.001,dur:.04,vol:.12,dest:S,type:"bandpass",freq:800*w,q:2}),te(_+.05,{type:"triangle",f0:880*w,dur:.22,vol:.1,att:.003,dest:S}),te(_+.11,{type:"triangle",f0:1320*w,dur:.22,vol:.1,att:.003,dest:S}),_+.45},enemy_shoot_bulwark(_,S,w){return te(_,{type:"sine",f0:270*w,f1:68*w,glide:.2,dur:.32,vol:.5,att:.004,dest:S}),te(_,{type:"sawtooth",f0:180*w,f1:58*w,glide:.22,dur:.26,vol:.15,att:.003,dest:S,filter:{type:"lowpass",freq:700,to:300,q:2}}),ye(_,{att:.003,dur:.16,vol:.2,dest:S,type:"lowpass",freq:900*w,freqTo:300,q:1}),_+.42},enemy_shoot_boss(_,S,w){return te(_,{type:"sawtooth",f0:330*w,f1:88*w,glide:.26,dur:.3,vol:.24,att:.004,dest:S,drive:!0,filter:{type:"lowpass",freq:1100,to:400,q:4}}),te(_,{type:"square",f0:333*w,f1:90*w,glide:.26,dur:.28,vol:.1,att:.004,dest:S,filter:{type:"lowpass",freq:900,to:300,q:3}}),te(_,{type:"sine",f0:72*w,f1:40*w,glide:.2,dur:.34,vol:.45,att:.004,dest:S}),ye(_,{att:.01,dur:.2,vol:.12,dest:S,type:"bandpass",freq:1600*w,freqTo:320*w,q:1.5}),_+.45},enemy_spawn(_,S,w){return te(_,{type:"sine",f0:185*w,f1:540*w,glide:.55,dur:.2,vol:.12,att:.14,hold:.3,dest:S}),te(_,{type:"triangle",f0:192*w,f1:562*w,glide:.55,dur:.2,vol:.1,att:.16,hold:.28,dest:S}),te(_+.1,{type:"sawtooth",f0:370*w,f1:1080*w,glide:.5,dur:.2,vol:.05,att:.2,hold:.2,dest:S,filter:{type:"lowpass",freq:1500,q:2}}),ye(_,{att:.3,dur:.2,vol:.12,dest:S,type:"bandpass",freq:420*w,freqTo:2600*w,q:1.8,attackExp:!0}),_+.8},boss_roar(_,S,w){return we(_,S,w)},boss_laser_warn(_,S,w){te(_,{type:"triangle",f0:520*w,f1:1320*w,glide:.75,dur:.18,vol:.17,att:.06,hold:.42,dest:S,trem:{rate:18,depth:.025}}),te(_,{type:"square",f0:1040*w,f1:2640*w,glide:.75,dur:.18,vol:.05,att:.08,hold:.38,dest:S,filter:{type:"lowpass",freq:3e3,q:1}});for(let U=0;U<4;U++)te(_+U*.18,{type:"sine",f0:880*Math.pow(1.12,U)*w,dur:.07,vol:.1,att:.005,dest:S});return _+1},boss_laser(_,S,w){return $e(_,S,w)},chrono_on(_,S,w){te(_,{type:"sine",f0:190*w,f1:42*w,glide:.7,dur:.5,vol:.34,att:.06,hold:.15,dest:S}),te(_,{type:"triangle",f0:380*w,f1:84*w,glide:.7,dur:.45,vol:.12,att:.1,hold:.1,dest:S}),ye(_,{att:.25,hold:.15,dur:.4,vol:.16,dest:S,type:"bandpass",freq:180*w,freqTo:3200*w,q:2,attackExp:!0});let U=[[.3,1175],[.42,1480],[.54,1760],[.66,2349],[.8,2960]];for(let k=0;k<U.length;k++)te(_+U[k][0],{type:"sine",f0:U[k][1]*w,dur:.5,vol:.045,att:.05,dest:S});return _+1.35},chrono_off(_,S,w){return ye(_,{att:.22,dur:.02,vol:.2,dest:S,type:"bandpass",freq:2500*w,freqTo:5200*w,q:2,attackExp:!0}),te(_+.22,{type:"sine",f0:140*w,f1:46*w,glide:.08,dur:.22,vol:.45,att:.003,dest:S}),te(_+.22,{type:"square",f0:1300*w,f1:200*w,glide:.05,dur:.06,vol:.14,att:.001,dest:S,filter:{type:"lowpass",freq:3e3,q:2}}),ye(_+.22,{att:.001,dur:.035,vol:.16,dest:S,type:"highpass",freq:3200*w,q:.8}),_+.55},pickup(_,S,w){let U=[[0,1175],[.055,1480],[.11,1760]];for(let k=0;k<U.length;k++)te(_+U[k][0],{type:"triangle",f0:U[k][1]*w,dur:.3,vol:.12,att:.003,dest:S}),te(_+U[k][0],{type:"sine",f0:U[k][1]*2*w,dur:.2,vol:.04,att:.003,dest:S});return ye(_,{att:.02,dur:.25,vol:.05,dest:S,type:"highpass",freq:6e3*w,q:.7}),_+.5},ui_hover(_,S,w){return te(_,{type:"sine",f0:1250*w,f1:1500*w,glide:.03,dur:.035,vol:.055,att:.002,dest:S}),ye(_,{att:.001,dur:.015,vol:.025,dest:S,type:"highpass",freq:5200*w,q:.8}),_+.07},ui_click(_,S,w){return te(_,{type:"triangle",f0:950*w,f1:680*w,glide:.03,dur:.055,vol:.15,att:.001,dest:S}),te(_,{type:"square",f0:1900*w,dur:.02,vol:.035,att:.001,dest:S,filter:{type:"lowpass",freq:4e3,q:1}}),ye(_,{att:.001,dur:.02,vol:.06,dest:S,type:"highpass",freq:3200*w,q:.8}),_+.09},wave_clear(_,S,w){return j("waveClear",_,S,w,!1)},upgrade_pick(_,S,w){let U=N===0?[74,77,81,86]:[74,78,81,86];for(let k=0;k<U.length;k++)te(_+k*.06,{type:"triangle",f0:wn(U[k])*w,dur:.3,vol:.11,att:.003,dest:S}),te(_+k*.06,{type:"sine",f0:wn(U[k]+12)*w,dur:.22,vol:.035,att:.003,dest:S});return ye(_+.1,{att:.15,dur:.22,vol:.05,dest:S,type:"highpass",freq:6e3*w,q:.7}),_+.65},defeat(_,S,w){return j("defeat",_,S,w,!1)},victory(_,S,w){return j("victory",_,S,w,!1)},combo_up(_,S,w){return te(_,{type:"triangle",f0:1400*w,dur:.045,vol:.075,att:.002,dest:S}),te(_+.05,{type:"triangle",f0:1865*w,dur:.055,vol:.075,att:.002,dest:S}),_+.14},headshot(_,S,w){return te(_,{type:"triangle",f0:2100*w,f1:1800*w,glide:.05,dur:.09,vol:.2,att:.001,dest:S}),te(_,{type:"sine",f0:3136*w,dur:.16,vol:.1,att:.002,dest:S}),te(_,{type:"sine",f0:180*w,f1:70*w,glide:.05,dur:.1,vol:.3,att:.002,dest:S}),ye(_,{att:.001,dur:.03,vol:.14,dest:S,type:"highpass",freq:4500*w,q:.8}),ye(_,{att:.001,dur:.06,vol:.1,dest:S,type:"bandpass",freq:2300*w,freqTo:1500*w,q:2}),_+.22},shield_hit(_,S,w){return te(_,{type:"triangle",f0:1900*w,f1:1500*w,glide:.08,dur:.14,vol:.14,att:.001,dest:S}),te(_,{type:"square",f0:760*w,dur:.06,vol:.06,att:.001,dest:S,filter:{type:"bandpass",freq:1400*w,q:4}}),ye(_,{att:.001,dur:.08,vol:.14,dest:S,type:"bandpass",freq:3e3*w,freqTo:1200*w,q:2.5}),te(_,{type:"sine",f0:120*w,f1:70*w,glide:.05,dur:.08,vol:.16,att:.002,dest:S}),_+.2},enemy_shoot(_,S,w){return te(_,{type:"sawtooth",f0:420*w,f1:110*w,glide:.16,dur:.2,vol:.16,att:.003,dest:S,filter:{type:"lowpass",freq:1400,to:500,q:3}}),te(_,{type:"square",f0:210*w,f1:80*w,glide:.14,dur:.16,vol:.1,att:.003,dest:S,filter:{type:"lowpass",freq:900,q:2}}),te(_,{type:"sine",f0:110*w,f1:48*w,glide:.12,dur:.2,vol:.3,att:.003,dest:S}),ye(_,{att:.003,dur:.12,vol:.12,dest:S,type:"bandpass",freq:1200*w,freqTo:380*w,q:1.6}),_+.3},boss_phase(_,S,w){te(_,{type:"sawtooth",f0:260*w,f1:1300*w,glide:.5,dur:.15,vol:.1,att:.15,hold:.1,dest:S,filter:{type:"lowpass",freq:2600,q:2},trem:{rate:22,depth:.03}});let U=_+.5;te(U,{type:"sine",f0:120*w,f1:28*w,glide:.25,dur:.95,vol:.7,att:.004,dest:S}),ye(U,{att:.003,dur:.9,vol:.3,dest:S,type:"lowpass",freq:2400*w,freqTo:140,q:1.2});let k=[38,45,51];for(let ce=0;ce<k.length;ce++)te(U,{type:"sawtooth",f0:wn(k[ce])*w,detune:ce%2?9:-9,dur:.9,vol:.13,att:.02,hold:.5,dest:S,filter:{type:"lowpass",freq:700,to:260,q:1.8},drive:!0});return ye(U,{att:.003,dur:.5,vol:.16,dest:S,type:"bandpass",freq:900*w,freqTo:2400*w,q:4}),te(U,{type:"square",f0:320*w,f1:280*w,glide:.8,dur:.9,vol:.08,att:.02,dest:S,filter:{type:"bandpass",freq:1e3*w,q:8}}),_+1.9},boss_death(_,S,w){ye(_,{att:.004,dur:1.6,vol:.6,dest:S,type:"lowpass",freq:3e3*w,freqTo:90,q:1.1}),ye(_+.05,{att:.003,dur:.9,vol:.3,dest:S,type:"bandpass",freq:900*w,freqTo:150,q:.8}),te(_,{type:"sine",f0:130*w,f1:26*w,glide:.3,dur:1.5,vol:.8,att:.005,dest:S}),te(_,{type:"sawtooth",f0:180*w,f1:34*w,glide:1,dur:1.2,vol:.2,att:.01,dest:S,drive:!0,filter:{type:"lowpass",freq:800,to:200,q:2}});let U=[[.7,1175],[.85,1480],[1,1760],[1.15,2349],[1.3,2960],[1.45,3520]];for(let k=0;k<U.length;k++)te(_+U[k][0],{type:"sine",f0:U[k][1]*w,dur:.7,vol:.055,att:.04,dest:S});return ye(_+.6,{att:.5,dur:1,vol:.08,dest:S,type:"highpass",freq:6e3,q:.7}),_+2.3},nova(_,S,w){ye(_,{att:.3,dur:.08,vol:.22,dest:S,type:"bandpass",freq:400*w,freqTo:4200*w,q:1.6,attackExp:!0});let U=_+.3;ye(U,{att:.004,dur:1.2,vol:.55,dest:S,type:"lowpass",freq:3600*w,freqTo:120,q:1}),ye(U,{att:.003,dur:.7,vol:.25,dest:S,type:"bandpass",freq:2200*w,freqTo:300,q:1}),te(U,{type:"sine",f0:150*w,f1:28*w,glide:.35,dur:1.2,vol:.85,att:.005,dest:S}),te(U,{type:"triangle",f0:300*w,f1:70*w,glide:.4,dur:.8,vol:.25,att:.004,dest:S,filter:{type:"lowpass",freq:1200,to:300,q:1.5}});let k=[[.45,1175],[.55,1480],[.65,1760],[.78,2349],[.9,2960],[1.05,3520]];for(let ce=0;ce<k.length;ce++)te(_+k[ce][0],{type:"sine",f0:k[ce][1]*w,dur:.6,vol:.05,att:.03,dest:S});return _+2},wave_start(_,S,w){return j("waveStart",_,S,w,!1)}};Me.reload=function(_,S,w){return Me.reload_start(_,S,w)},Me.weapon_switch=function(_,S,w){return Me.swap(_,S,w)},Me.hurt=function(_,S,w){return Me.player_hurt(_,S,w)};function ue(){n&&e&&$(e.gain,B?0:C,.02)}function Oe(_){n&&l&&$(l.gain,vM*F*(ie?MM:1),_??.03)}function Ge(_){!n||!u||($(u.gain,IM[he],_),$(h.gain,PM[he],_),$(d.gain,LM[he],_),$(p.gain,DM[he],_))}function Xe(_){if(!(!n||!c))try{let S=n.currentTime,w=_??.08;c.frequency.cancelScheduledValues(S),c.frequency.setTargetAtTime(ie?Em:18e3,S,w),c.Q.setTargetAtTime(ie?1.8:.6,S,.12),f&&(f.delayTime.cancelScheduledValues(S),f.delayTime.setTargetAtTime(wm*(ie?bM:1),S,Math.max(.12,w)))}catch{}}function dt(){if(n)try{$(e.gain,B?0:C,.02),$(t.gain,X?1e-4:1,.02),Oe(.03),Ge(.02),Xe(.05);try{T.gain.setTargetAtTime(dd,n.currentTime,.05)}catch{}try{a.gain.setTargetAtTime(1,n.currentTime,.05)}catch{}}catch{}}function It(_){try{let S=Math.round(Number(_));isFinite(S)||(S=0),he=Qs(S,0,4),Ge(.3)}catch{}}function Ve(_){ie=!!_;try{if(!n)return;Xe(ie?.07:.22),Oe(.05)}catch{}}let xt=2;function Ot(_){try{_?(he!==3&&(xt=he),It(3)):he===3&&It(xt)}catch{}}function Ne(_){try{N=Math.round(Number(_))===0?0:1}catch{}}function dn(_){B=!!_,ue()}function On(_){let S=Number(_);C=Qs(isFinite(S)?S:0,0,1),ue()}function Hi(_){let S=Number(_);F=Qs(isFinite(S)?S:0,0,1),Oe(.03)}function Lr(_){q=!0;try{if(_==="menu"?It(0):_==="combat"&&he<2&&It(2),!n||(ne&&(clearTimeout(ne),ne=null,xe()),Y||n.state==="closed"))return;Y=!0,oe=0,ae=n.currentTime+.08,J&&clearInterval(J),J=setInterval(Ye,xM),Ye()}catch{}}function Dr(){q=!1;try{if(J&&(clearInterval(J),J=null),Y=!1,!n||!a)return;let _=n.currentTime;try{let S=a.gain;S.cancelScheduledValues(_),S.setValueAtTime(Math.max(1e-4,S.value),_),S.linearRampToValueAtTime(1e-4,_+.05)}catch{}try{let S=T.gain;S.cancelScheduledValues(_),S.setValueAtTime(Math.max(1e-4,S.value),_),S.linearRampToValueAtTime(1e-4,_+.05)}catch{}ne&&clearTimeout(ne),ne=setTimeout(function(){ne=null,xe()},110)}catch{}}function fa(){try{if(X||(X=!0,!n||!t))return;let _=n.currentTime;try{let S=t.gain;S.cancelScheduledValues(_),S.setValueAtTime(Math.max(1e-4,S.value),_),S.linearRampToValueAtTime(1e-4,_+.07)}catch{}Z&&clearTimeout(Z),Z=setTimeout(function(){Z=null;try{if(X&&n&&n.state==="running"&&n.suspend){let S=n.suspend();S&&S.catch&&S.catch(function(){})}}catch{}},130)}catch{}}function Nr(){try{if(!X||(X=!1,Z&&(clearTimeout(Z),Z=null),!n))return;try{let _=n.resume();_&&_.catch&&_.catch(function(){})}catch{}if(t){let _=n.currentTime;try{let S=t.gain;S.cancelScheduledValues(_),S.setValueAtTime(Math.max(1e-4,S.value),_),S.linearRampToValueAtTime(1,_+.06)}catch{}}}catch{}}function ge(){try{if(n&&n.state==="closed"&&(n=null),n){let k=n,ce=function(){try{return H(),k.state==="running"}catch{return!1}};if(k.state==="suspended"&&!X){let de=null;try{de=k.resume()}catch{de=null}return Promise.resolve(de).then(ce,ce)}try{k.state==="running"&&H()}catch{}return Promise.resolve(k.state==="running")}let _=typeof globalThis<"u"&&(globalThis.AudioContext||globalThis.webkitAudioContext)||null;if(!_)return Promise.resolve(!1);let S=null;try{S=new _({latencyHint:"interactive"})}catch{try{S=new _}catch{return Promise.resolve(!1)}}n=S;try{ot(),dt()}catch{try{S.close&&S.close()}catch{}return n=null,Promise.resolve(!1)}let w=null;try{w=S.resume()}catch{w=null}let U=function(){try{return H(),n===S&&S.state==="running"}catch{return!1}};return Promise.resolve(w).then(U,U)}catch{return Promise.resolve(!1)}}function H(){q&&!Y&&Lr()}function ht(_,S){try{if(!n||!r||!n.state||n.state==="closed"||X)return;let w=Me[_];if(typeof w!="function")return;let U=S||{},k=n.currentTime+.008,ce=n.createGain(),de=Number(U.volume);ce.gain.value=Qs(isFinite(de)?de:1,0,3);let Se=null,_e=Number(U.pan),fe=isFinite(_e)?Qs(_e,-1,1):0;fe!==0&&n.createStereoPanner?(Se=n.createStereoPanner(),Se.pan.value=fe,ce.connect(Se),Se.connect(r)):ce.connect(r);let me=Number(U.pitch),be=Qs(isFinite(me)?me:1,.3,3),A=w(k,ce,be),V=typeof A=="number"&&A>k?A:k+.5;if(N===0)try{let Q=Re(_,k,ce,be);Q>V&&(V=Q)}catch{}setTimeout(function(){try{ce.disconnect()}catch{}try{Se&&Se.disconnect()}catch{}},Math.max(150,(V-n.currentTime+.4)*1e3))}catch{}}function _t(_){try{if(!n||!o||X||!n.state||n.state==="closed")return;let w={waveStart:"waveStart",waveClear:"waveClear",boss:"boss",victory:"victory",defeat:"defeat",upgrade:"upgrade",wave_start:"waveStart",wave_clear:"waveClear",boss_phase:"boss",upgrade_pick:"upgrade"}[_];if(!w)return;let U=n.currentTime+.02,k=n.createGain();k.gain.value=.9,k.connect(o);let ce=n.createGain();ce.gain.value=.4,k.connect(ce),ce.connect(v);let de=j(w,U,k,1,!0);setTimeout(function(){try{k.disconnect()}catch{}try{ce.disconnect()}catch{}},Math.max(200,(de-n.currentTime+.6)*1e3))}catch{}}return{unlock:ge,startMusic:Lr,stopMusic:Dr,pause:fa,resume:Nr,setIntensity:It,setSlowmo:Ve,bossMode:Ot,setStage:Ne,setMuted:dn,setMasterVolume:On,setMusicVolume:Hi,sfx:ht,sting:_t}}var Mi=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),In=Math.PI*2,Rs=bs.clamp,Ji=bs.lerp,uh=document.createElement("canvas");uh.width=uh.height=128;{let n=uh.getContext("2d"),e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.55)"),e.addColorStop(.6,"rgba(255,255,255,0.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}var Pm=new qi(uh);Pm.colorSpace=zn;function Wt(n,e,t,i=1){return new Cn({color:new Ue(n,e,t),transparent:i<1,opacity:i,blending:fn,depthWrite:!1,fog:!1,toneMapped:!1})}function Er(n,e,t,i=1,s=.8){let r=new wi({map:Pm,color:new Ue(n,e,t),transparent:!0,opacity:s,blending:fn,depthWrite:!1,fog:!1,toneMapped:!1}),o=new Ei(r);return o.scale.setScalar(i),o}function Hn(n,e,t,i=.75,s=.35,r=!0){return new rn({color:n,emissive:e,emissiveIntensity:t,metalness:i,roughness:s,flatShading:r})}function z(n,e,t=0,i=0,s=0,r=1,o=1,a=1,c=0,l=0,u=0){let h=new je(n,e);return h.position.set(t,i,s),h.scale.set(r,o,a),h.rotation.set(c,l,u),h}function js(n,e){let t=Math.sin(n*13.7+e*7.1)*Math.sin(n*5.3+e*2.3),i=Math.pow(Math.max(0,Math.sin(n*2.3+e*3.7)),30);return t*.55+Math.sign(Math.sin(n*29.3+e*11.7))*i*.9}function Cm(n,e,t,i,s){let o=[],a=[];for(let l=0;l<3;l++){let u=l/2,h=n+(e-n)*u*u,d=-t*u;for(let p=0;p<=i;p++){let v=p/i*In,E=p===i?0:p,m=u===1?(.42+.52*Math.abs(Math.sin(E*2.7+.6)))*s*t*(E%2?1:.5):0,f=h*(u===1?.9+.12*Math.sin(E*1.9+.4):1);o.push(Math.cos(v)*f,d-m,Math.sin(v)*f)}}for(let l=0;l<2;l++)for(let u=0;u<i;u++){let h=l*(i+1)+u,d=h+1,p=h+i+1,v=p+1;a.push(h,p,d,d,p,v)}let c=new xn;return c.setAttribute("position",new Pt(o,3)),c.setIndex(a),c.computeVertexNormals(),c}function fd(n,e,t=5,i=14){let s=new Vs(n.map(r=>new D(r[0],r[1],r[2])));return new pr(s,i,e,t,!1)}var yd=new Di;yd.absarc(0,0,.5,0,In,!1);{let n=new Vr;n.moveTo(-.17,-.17),n.lineTo(.17,-.17),n.lineTo(.17,.17),n.lineTo(-.17,.17),n.closePath(),yd.holes.push(n)}var O={ico:new Yi(.5,0),icoHi:new Yi(.5,1),octa:new ls(.5,0),sphere:new _i(.5,10,8),spike:new Ti(.5,1,4),limb:new Ti(.5,1,5),bone:new Mn(.3,.5,1,5),cyl:new Mn(.5,.5,1,6),box:new Tn(1,1,1),torus:new An(1,.04,6,48),ring:new An(1,.018,4,48),planeDisc:new Xi(1,6),disc:new Xi(1,20),shieldRing:new qs(.94,1,6),arc:new An(.5,.055,4,12,Math.PI*1.08),blade:new An(.5,.032,4,14,Math.PI*1.3),tatter:Cm(.32,1,1,16,.42),tatterWide:Cm(.22,1,1,18,.55),tentacle:fd([[0,0,0],[.22,-.3,.06],[-.16,-.62,.12],[.14,-.92,.02],[.02,-1.18,-.08]],.09,5,14),tentacleCurl:fd([[0,0,0],[.2,-.18,.22],[.42,-.36,.38],[.36,-.62,.58],[.12,-.78,.7]],.11,5,16),tentacleUp:fd([[0,0,0],[.12,.28,-.05],[-.08,.58,.04],[.1,.86,.02],[.02,1.06,-.04]],.09,5,14),coin:new rl(yd,12)},Lm=["\u9752\u51A5\u53E4\u89C2","\u8840\u6708\u5893\u56ED","\u6DF1\u6E0A\u8089\u5DE2","\u7834\u6653\u5C16\u5854"],$i=[{wraith:{skin:15129796,skinEm:4865066,skinEi:.32,bone:11569746,boneEm:3811856,boneEi:.28,cloth:1709074,clothEm:2759186,clothEi:.3,iron:7215634,ironEm:3803654,ironEi:.35,core:[2.8,1,.3],eye:[3,1.5,.5],eye2:[2.8,.4,.25],fx:[2.6,.7,.25]},stalker:{skin:14998210,skinEm:4865066,skinEi:.3,bone:11569746,boneEm:3811856,boneEi:.28,cloth:8001554,clothEm:4851718,clothEi:.4,iron:7215634,ironEm:3803654,ironEi:.35,core:[2.8,1,.3],eye:[3,1.4,.5],eye2:[2.9,.35,.2],fx:[2.6,.35,.22]},bulwark:{skin:3812384,skinEm:3808268,skinEi:.3,bone:13214282,boneEm:5913104,boneEi:.4,cloth:8001554,clothEm:3803142,clothEi:.4,iron:2761244,ironEm:3810322,ironEi:.3,core:[2.8,1.2,.35],eye:[3,1.8,.5],eye2:[2.9,.5,.25],fx:[2.6,.8,.3],shieldFace:[2.2,1.6,.5],shieldEdge:[3,1.8,.5]},boss:{skin:1314830,skinEm:3804168,skinEi:.4,bone:13214282,boneEm:5913104,boneEi:.4,cloth:5901322,clothEm:4851718,clothEi:.5,iron:1709074,ironEm:3807756,ironEi:.35,core:[3,.45,.2],eye:[3.2,1.8,.5],eye2:[3,.4,.25],fx:[3,.4,.22]}},{wraith:{skin:1705996,skinEm:7999512,skinEi:.55,bone:13812900,boneEm:5913130,boneEi:.3,cloth:2755088,clothEm:5903384,clothEi:.45,iron:1708560,ironEm:4857872,ironEi:.35,core:[2.6,.35,.3],eye:[3.2,2.2,1.2],eye2:[2.6,.9,.4],fx:[2.4,.35,.3]},stalker:{skin:1313290,skinEm:9051154,skinEi:.5,bone:13352348,boneEm:4860440,boneEi:.3,cloth:2363408,clothEm:6953490,clothEi:.4,iron:1576974,ironEm:4857360,ironEi:.35,core:[2.7,.8,.25],eye:[3.2,1.8,.7],eye2:[2.8,.5,.3],fx:[2.4,.6,.2]},bulwark:{skin:1445900,skinEm:8006164,skinEi:.5,bone:14076068,boneEm:5913114,boneEi:.3,cloth:2755084,clothEm:5903376,clothEi:.45,iron:1708560,ironEm:5907474,ironEi:.35,core:[2.7,.6,.25],eye:[3.2,1.9,.6],eye2:[2.8,.8,.3],fx:[2.6,.6,.25],shieldFace:[2.2,.6,.25],shieldEdge:[3,1,.4]},boss:{skin:1837068,skinEm:5901328,skinEi:.45,bone:14207140,boneEm:5913114,boneEi:.3,cloth:3803662,clothEm:6951444,clothEi:.5,iron:1708560,ironEm:5907474,ironEi:.35,core:[2.9,.3,.25],eye:[3.2,1.9,.9],eye2:[2.8,.7,.3],fx:[2.8,.3,.25]}},{wraith:{skin:2754578,skinEm:9050160,skinEi:.55,bone:14731432,boneEm:6957594,boneEi:.35,cloth:3543064,clothEm:8002090,clothEi:.45,iron:1839120,ironEm:4856340,ironEi:.35,core:[1.4,2.6,.7],eye:[2.8,3,1],eye2:[2.2,.8,1.4],fx:[1.2,2.2,.6]},stalker:{skin:2755088,skinEm:10103338,skinEi:.55,bone:14467232,boneEm:6957594,boneEi:.35,cloth:3805204,clothEm:9050656,clothEi:.45,iron:1839120,ironEm:4856340,ironEi:.35,core:[3,.5,.7],eye:[2.6,2.8,.8],eye2:[3,1.2,.5],fx:[2.8,.35,.55]},bulwark:{skin:2756624,skinEm:8006170,skinEi:.5,bone:14205088,boneEm:6957594,boneEi:.35,cloth:3806228,clothEm:8002074,clothEi:.45,iron:1839120,ironEm:5904914,ironEi:.35,core:[2.8,1.2,.5],eye:[3,2.6,.8],eye2:[2.8,.6,.5],fx:[2.8,.9,.5],shieldFace:[2.6,1,.5],shieldEdge:[3,1.8,.7]},boss:{skin:2755598,skinEm:5903376,skinEi:.5,bone:14467232,boneEm:6957594,boneEi:.35,cloth:3805200,clothEm:6953492,clothEi:.45,iron:1839120,ironEm:5904914,ironEi:.35,core:[2.8,1,.35],eye:[2.8,2.6,.8],eye2:[2.8,.6,.6],fx:[2.8,.9,.3]}},{wraith:{skin:723488,skinEm:3812e3,skinEi:.55,bone:12174054,boneEm:4868762,boneEi:.35,cloth:920868,clothEm:2761318,clothEi:.45,iron:1711152,ironEm:3816074,ironEi:.35,core:[.72,.55,2.4],eye:[2,2.2,3.2],eye2:[1.2,.8,2.6],fx:[.8,.5,2.2]},stalker:{skin:723482,skinEm:5909146,skinEi:.5,bone:11186400,boneEm:3816074,boneEi:.3,cloth:1183786,clothEm:3811978,clothEi:.4,iron:1579564,ironEm:3816074,ironEi:.35,core:[2.4,.5,1.7],eye:[2,2.3,3.2],eye2:[2.8,.7,2.3],fx:[2,.45,1.5]},bulwark:{skin:921372,skinEm:4864666,skinEi:.5,bone:11120854,boneEm:3816074,boneEi:.3,cloth:1249838,clothEm:2763386,clothEi:.4,iron:1711152,ironEm:3816074,ironEi:.35,core:[1.9,1.6,3],eye:[2.4,2.3,3.4],eye2:[1.4,1,2.8],fx:[1.8,1.5,2.9],shieldFace:[1.6,1.3,2.6],shieldEdge:[2.4,2.1,3.4]},boss:{skin:656918,skinEm:4852810,skinEi:.5,bone:11581144,boneEm:4868762,boneEi:.3,cloth:1051686,clothEm:3807850,clothEi:.45,iron:1315370,ironEm:3811978,ironEi:.35,core:[2.8,.35,1.7],eye:[2.6,2.2,3.4],eye2:[1.2,.8,2.6],fx:[2.6,.35,1.8]}}],Dm=new rn({color:197128,emissive:656656,emissiveIntensity:.2,metalness:.1,roughness:.95}),pd={};function Jo(n,e){let t=n+":"+e;if(pd[t])return pd[t];let i=$i[n][e],s=Hn(i.cloth,i.clothEm,i.clothEi,.08,.95,!1);s.side=Rn;let r={skin:Hn(i.skin,i.skinEm,i.skinEi,.35,.75),bone:Hn(i.bone,i.boneEm,i.boneEi,.25,.55),cloth:s,iron:Hn(i.iron,i.ironEm,i.ironEi,.85,.4),void:Dm};return pd[t]=r,r}var md={};function dh(){if(md.ready)return md;let n=md,e=(t,i,s,r,o)=>{let a=Hn(t,i,s,r,o);return a.side=Rn,a};return n.paper=Hn(15129796,4865066,.32,0,.95),n.paperWarm=Hn(13482904,3812378,.26,0,.95),n.paperDark=Hn(4864554,1313798,.2,0,.95),n.paperCloth=e(14866108,4865066,.3,0,.95),n.paperClothDim=e(12101768,3812378,.25,0,.95),n.paperClothBurnt=e(4864554,1313798,.2,0,.95),n.red=Hn(11740702,6950408,.55,.15,.6),n.redCloth=e(9313302,4851718,.5,.05,.85),n.redClothDim=e(5902092,2753540,.4,.05,.9),n.black=Hn(986123,1706504,.25,.3,.8),n.blackCloth=e(1183245,1706504,.25,.1,.9),n.wood=Hn(7215634,3803654,.35,.2,.6),n.gold=Hn(13214282,5913104,.5,.85,.35),n.goldDim=Hn(9071152,3810312,.4,.8,.45),n.bronze=Hn(4863264,2758666,.3,.85,.45),n.iron=Hn(1709588,2757648,.25,.85,.5),n.bamboo=Hn(11569746,3811856,.28,.15,.7),n.bambooDim=Hn(8018998,2760204,.25,.15,.75),n.hair=Hn(394501,919046,.2,.1,.8),n.talisman=e(14200896,6965776,.55,.1,.9),n.coin=e(14267484,6965778,.55,.35,.6),n.void=Dm,n.ready=!0,n}function zM(n){if(n===0)return GM();let e=$i[n].wraith,t=Jo(n,"wraith"),i=new Be,s=new Be;i.add(s),s.add(z(O.ico,t.skin,0,1.36,0,.9,1.08,.68,.12,.25,.06)),s.add(z(O.sphere,t.void,0,1.16,.14,.52,.8,.42));for(let M=0;M<2;M++)s.add(z(O.arc,t.bone,0,1.56-M*.24,.02,1.08,.78+M*.04,1,Math.PI/2,0,0));for(let M=0;M<1;M++)s.add(z(O.spike,t.bone,0,1.52-M*.3,-.34-M*.03,.12,.26,.12,-1-M*.1,0,0));let r=z(O.tatter,t.cloth,0,1.72,-.02,.58,1.05,.58,0,.3,.04);s.add(r),s.add(z(O.tatter,t.cloth,0,1.66,.02,.48,.86,.48,0,2.1,-.03));let o=z(O.ico,t.cloth,0,1.88,-.12,.66,.7,.62,.1,0,0);s.add(o);let a=new Be;a.position.set(0,1.82,.05),s.add(a),a.add(z(O.icoHi,t.bone,0,.02,.1,.5,.54,.46,.08,.15,.04)),a.add(z(O.sphere,t.void,-.11,.07,.3,.15,.17,.1)),a.add(z(O.sphere,t.void,.11,.07,.3,.15,.17,.1));let c=Wt(e.eye[0],e.eye[1],e.eye[2],1);a.add(z(O.sphere,c,-.11,.07,.345,.045,.05,.03)),a.add(z(O.sphere,c,.11,.07,.345,.045,.05,.03));let l=new Be;l.position.set(-.06,-.06,.3),a.add(l);let u=new Be;u.position.set(.06,-.06,.3),a.add(u),l.add(z(O.bone,t.bone,-.03,-.2,0,.12,.46,.1,.12,0,.04)),u.add(z(O.bone,t.bone,.03,-.2,0,.12,.46,.1,.12,0,-.04)),l.add(z(O.spike,t.bone,.025,-.13,.02,.055,.13,.055,0,0,-Math.PI/2+.1)),l.add(z(O.spike,t.bone,.02,-.28,.02,.05,.12,.05,0,0,-Math.PI/2+.16)),u.add(z(O.spike,t.bone,-.025,-.13,.02,.055,.13,.055,0,0,Math.PI/2-.1)),u.add(z(O.spike,t.bone,-.02,-.28,.02,.05,.12,.05,0,0,Math.PI/2-.16));let h=[],d=null;if(n===0||n===3)for(let M=0;M<2;M++){let R=z(O.octa,Wt(e.eye[0],e.eye[1],e.eye[2],1),0,2.06,.04,.12,.2,.12);s.add(R),h.push(R)}else n===1?(h.push(z(O.torus,t.iron,0,2.08,0,.36,.36,.36,.18,0,.12)),s.add(h[0]),h.push(z(O.spike,t.bone,.17,2.3,.02,.07,.36,.07,-.1,0,-.32)),s.add(h[1])):(h.push(z(O.ico,t.skin,0,2.1,0,.38,.32,.38,.3,.5,0)),s.add(h[0]),d=Wt(e.eye2[0],e.eye2[1],e.eye2[2],1),h.push(z(O.sphere,d,-.13,2.07,.26,.1,.08,.06)),s.add(h[1]));let p=[];for(let M of[-1,1]){let R=new Be;R.position.set(M*.42,1.58,.06),s.add(R),R.add(z(O.bone,t.skin,M*.09,-.28,.06,.15,.72,.15,.2,0,M*.32)),R.add(z(O.bone,t.skin,M*.24,-.7,.24,.1,.72,.1,.42,0,M*.14));for(let I=0;I<3;I++){let x=(I-1)*.085;R.add(z(O.spike,t.bone,M*(.33+x*.6),-1.14,.5+x,.07,.52,.07,Math.PI-.38,0,M*.06+x*.6))}p.push(R)}let v=[];for(let M=0;M<2;M++){let R=M/2*In+.5,I=z(O.tentacle,t.cloth,Math.cos(R)*.22,.72,Math.sin(R)*.2,.34,.5,.34,Math.cos(R)*.2,R,Math.sin(R)*.2);s.add(I),v.push(I)}let E=Wt(e.core[0],e.core[1],e.core[2],1),m=z(O.octa,E,0,1.32,.26,.34,.46,.24,0,0,.5);s.add(m);let f=Er(e.core[0],e.core[1],e.core[2],1.05,.72);f.position.set(0,1.32,.3),s.add(f);let b=Wt(e.core[0]*.45,e.core[1]*.45,e.core[2]*.45,.75),T=z(O.ring,b,0,.09,0,.8,.8,.8,Math.PI/2,0,0);return s.add(T),{group:i,root:s,stage:n,arms:p,tendrils:v,ring:T,coreMat:E,core:m,coreBase:e.core.slice(),sprite:f,eyeMat:c,eyeMat2:d,eyeBase:e.eye.slice(),eye2Base:e.eye2.slice(),ringMat:b,headG:a,mawL:l,mawR:u,shroud:r,hood:o,decor:h}}var gd={wraith:[.72,.45,2.2],wraithFx:[.8,.5,2.2],stalker:[2.4,.4,.75],stalkerFx:[2.2,.35,.6],bulwark:[2.4,1.2,.35],bulwarkFx:[2.4,1.15,.35],boss:[2.8,.35,1.7],bossFx:[2.6,.35,1.8]};function kM(n){if(n===0)return VM();let e=$i[n].stalker,t=Jo(n,"stalker"),i=new Be,s=new Be;i.add(s),s.add(z(O.ico,t.skin,0,1.2,-.12,.94,.68,1.72,.06,0,0)),s.add(z(O.arc,t.bone,0,1.22,-.16,1.5,.9,1.5,Math.PI/2,0,0));for(let M=0;M<2;M++)s.add(z(O.spike,t.bone,0,1.56-M*.03,-.28-M*.42,.14,.42,.14,-.5-M*.1,0,0));let r=new Be;r.position.set(0,1.58,.6),s.add(r),r.add(z(O.ico,t.skin,0,.04,.1,.8,.58,.86,.18,0,0)),r.add(z(O.ico,t.void,0,.1,.22,.62,.4,.46,.1,0,0));let o=Wt(e.eye[0],e.eye[1],e.eye[2],1),a=Wt(e.eye2[0],e.eye2[1],e.eye2[2],1);r.add(z(O.sphere,o,-.16,.12,.4,.2,.17,.12)),r.add(z(O.sphere,o,.16,.12,.4,.2,.17,.12)),r.add(z(O.sphere,a,-.3,.04,.36,.13,.11,.09)),r.add(z(O.sphere,a,.3,.04,.36,.13,.11,.09)),r.add(z(O.sphere,o,-.1,.27,.33,.08,.07,.06)),r.add(z(O.sphere,a,.13,.29,.3,.07,.06,.05));let c=new Be;c.position.set(-.17,-.1,.32),r.add(c);let l=new Be;l.position.set(.17,-.1,.32),r.add(l),c.add(z(O.spike,t.bone,.03,-.03,.18,.13,.5,.13,Math.PI/2-.15,0,.1)),l.add(z(O.spike,t.bone,-.03,-.03,.18,.13,.5,.13,Math.PI/2-.15,0,-.1));let u=[];for(let M of[-1,1]){let R=new Be;R.position.set(M*.38,1.38,.22),s.add(R),R.add(z(O.bone,t.skin,M*.14,.26,.26,.17,.78,.17,.7,0,-M*.45)),R.add(z(O.blade,t.bone,M*.52,.3,.72,1.45,1.75,1.1,.55,M*.55,M*.55));let I=Wt(e.core[0]*.9,e.core[1]*.9,e.core[2]*.9,1);R.add(z(O.blade,I,M*.52,.3,.8,1.34,1.66,1.05,.55,M*.55,M*.55)),u.push(R)}let h=[],d=[{z:.34,side:-1,ph:0,front:1},{z:.34,side:1,ph:Math.PI,front:1},{z:-.62,side:-1,ph:Math.PI,front:-1},{z:-.62,side:1,ph:0,front:-1}];for(let M of d){let R=new Be;R.position.set(M.side*.34,.98,M.z),s.add(R),R.add(z(O.bone,t.skin,M.side*.26,.14,0,.15,.72,.15,0,0,-M.side*1.02)),R.add(z(O.bone,t.bone,M.side*.76,-.325,0,.085,1.36,.085,0,0,-M.side*(Math.PI-.28))),h.push({pivot:R,side:M.side,ph:M.ph,front:M.front})}let p=new Be;p.position.set(0,1.25,-.9),s.add(p),p.add(z(O.bone,t.skin,0,.12,-.45,.16,1.2,.16,-1.05,0,0)),p.add(z(O.spike,t.bone,0,.46,-.98,.12,.5,.12,-2.35,0,0));let v=[];if(n===0||n===3)for(let M=0;M<2;M++){let R=z(O.octa,Wt(e.eye[0],e.eye[1],e.eye[2],1),0,0,0,.12,.22,.12);s.add(R),v.push(R)}else if(n===1)for(let M=0;M<2;M++){let R=M===0?-1:1,I=z(O.spike,t.bone,R*.24,1.66,-.42-M*.26,.13,.56,.13,-.42,0,R*.2);s.add(I),v.push(I)}else for(let M=0;M<2;M++){let R=M===0?-1:1,I=z(O.ico,t.skin,R*.24,1.5,-.5-M*.28,.34,.32,.4,.2,R*.4,0);s.add(I),v.push(I)}let E=Wt(e.core[0],e.core[1],e.core[2],1),m=z(O.octa,E,0,1.3,.74,.26,.3,.18);s.add(m);let f=Er(e.core[0],e.core[1],e.core[2],.9,.6);f.position.set(0,1.3,.8),s.add(f);let b=Wt(e.core[0]*.4,e.core[1]*.4,e.core[2]*.4,.6),T=z(O.ring,b,0,.09,0,.72,.72,.72,Math.PI/2,0,0);return s.add(T),{group:i,root:s,stage:n,arms:u,legs:h,tailG:p,ring:T,coreMat:E,core:m,coreBase:e.core.slice(),sprite:f,eyeMat:o,eyeMat2:a,eyeBase:e.eye.slice(),eye2Base:e.eye2.slice(),ringMat:b,headG:r,jawL:c,jawR:l,decor:v}}function HM(n){if(n===0)return WM();let e=$i[n].bulwark,t=Jo(n,"bulwark"),i=new Be,s=new Be;i.add(s);for(let M of[-1,1])s.add(z(O.box,t.iron,M*.5,.46,.02,.64,.96,.82,0,0,M*.05));let r=z(O.ico,t.skin,0,1.72,0,1.78,1.5,1.36,.08,.22,.04);s.add(r);for(let M=0;M<2;M++)s.add(z(O.arc,t.bone,0,1.5-M*.26,.2,1.72,1.1+M*.04,1.5,Math.PI/2,0,0));for(let M of[-1,1])s.add(z(O.box,t.iron,M*1.12,2.22,0,.88,.62,.96,.12,.1,M*.22));s.add(z(O.spike,t.bone,1.3,2.82,0,.3,.95,.3,0,0,-.35));let o=new Be;o.position.set(0,2.66,.14),s.add(o),o.add(z(O.ico,t.bone,0,0,0,.44,.54,.44,.05,.2,.03));let a=Wt(e.eye[0],e.eye[1],e.eye[2],1);o.add(z(O.sphere,a,-.11,.03,.2,.09,.07,.06)),o.add(z(O.sphere,a,.11,.03,.2,.09,.07,.06));for(let M=-1;M<=1;M++)o.add(z(O.box,t.iron,M*.22,0,.29,.055,.82,.06,.04,0,0));o.add(z(O.box,t.iron,0,.42,.2,.86,.1,.4,.2,0,0));let c=Wt(e.core[0],e.core[1],e.core[2],1),l=z(O.octa,c,0,1.78,-.88,.72,.86,.5,0,.5,.4);s.add(l);let u=Er(e.core[0],e.core[1],e.core[2],1.35,.65);u.position.set(0,1.78,-.98),s.add(u);for(let M=0;M<2;M++)s.add(z(O.arc,t.bone,0,1.78,-.84,.8,1.8-M*.35,1.6-M*.3,0,Math.PI/2,0));s.add(z(O.spike,t.bone,0,2.5,-.45,.22,.6,.22,-.5,0,0));let h=new Be;h.position.set(1.05,2.02,.12),s.add(h),h.add(z(O.bone,t.skin,.18,-.34,.1,.36,1.15,.36,.16,0,.18)),h.add(z(O.box,t.iron,.28,-.98,.24,.55,.45,.6,.1,0,0));let d=new Be;d.position.set(.3,-1.2,.42),h.add(d),d.add(z(O.cyl,t.iron,0,.1,.3,.09,1.2,.09,Math.PI/2-.2,0,0)),d.add(z(O.box,t.bone,0,.06,1.08,.12,.88,.95,.1,0,0));let p=new Be;p.position.set(-1.05,2,.12),s.add(p),p.add(z(O.bone,t.skin,-.15,-.38,.16,.36,1.15,.36,.28,0,-.16)),p.add(z(O.box,t.iron,-.22,-1,.35,.56,.5,.62,.1,0,0));let v=new Be;v.position.set(-.12,1.58,1.12),s.add(v);let E=Wt(e.shieldFace[0],e.shieldFace[1],e.shieldFace[2],.2);E.side=Rn;let m=Wt(e.shieldEdge[0],e.shieldEdge[1],e.shieldEdge[2],.9);m.side=Rn,v.add(z(O.box,t.iron,0,0,0,1.9,2.5,.16)),v.add(z(O.box,t.bone,0,.72,.085,1.96,.14,.06)),v.add(z(O.box,t.bone,0,-.72,.085,1.96,.14,.06)),v.add(z(O.box,m,0,.05,.1,.1,1.5,.04)),v.add(z(O.box,m,0,.42,.1,.9,.1,.04)),v.add(z(O.octa,m,0,.05,.13,.35,.42,.1));let f=z(O.planeDisc,E,0,0,.115,1.3,1.62,1);v.add(f);let b=z(O.shieldRing,m,0,0,.125,1.32,1.64,1);v.add(b);let T=[];if(n===0||n===3)for(let M=0;M<2;M++){let R=z(O.octa,Wt(e.eye[0],e.eye[1],e.eye[2],1),0,0,0,.2,.34,.2);s.add(R),T.push(R)}else if(n===1){let M=z(O.tatter,t.cloth,-.68,.95,.7,.4,1.15,.4,0,0,.06);s.add(M),T.push(M);let R=z(O.cyl,t.bone,.92,.9,.6,.06,.9,.06,.1,0,.08);s.add(R),T.push(R)}else for(let M=0;M<2;M++){let R=M===0?-1:1,I=z(O.ico,t.skin,R*.68,2.42,-.5,.42,.38,.44,.2,R*.5,.1);s.add(I),T.push(I)}return{group:i,root:s,stage:n,torso:r,headG:o,coreMat:c,core:l,coreBase:e.core.slice(),shieldGroup:v,shieldMat:E,shieldEdgeMat:m,shieldEdge:b,shieldFace:f,shieldFlash:0,sprite:u,eyeMat:a,eyeMat2:null,eyeBase:e.eye.slice(),eye2Base:e.eye2.slice(),ringMat:null,execArm:h,shieldArm:p,cleave:d,decor:T,whip:0,lastRaise:0}}function GM(){let n=$i[0].wraith,e=dh(),t=new Be,i=new Be;t.add(i),i.add(z(O.ico,e.paper,0,1.36,0,.86,1.02,.64,.1,.22,.05)),i.add(z(O.sphere,e.void,0,1.3,.17,.4,.64,.34)),i.add(z(O.spike,e.bamboo,0,1.45,-.3,.1,1.7,.1,.06,0,0));let s=z(O.tatter,e.paperCloth,0,1.72,-.02,.62,1.12,.62,0,.3,.04);i.add(s),i.add(z(O.tatter,e.paperClothBurnt,0,1.66,.02,.5,.88,.5,0,2.1,-.03));let r=z(O.ico,e.blackCloth,0,1.88,-.12,.7,.74,.62,.1,0,0);i.add(r);let o=new Be;o.position.set(0,1.82,.05),i.add(o),o.add(z(O.icoHi,e.paper,0,.02,.12,.5,.56,.46,.06,.14,.04)),o.add(z(O.sphere,e.red,-.17,-.05,.32,.1,.1,.03)),o.add(z(O.sphere,e.red,.17,-.05,.32,.1,.1,.03));let a=Wt(n.eye[0],n.eye[1],n.eye[2],1);o.add(z(O.box,e.black,-.11,.08,.335,.15,.032,.03,0,0,.12)),o.add(z(O.box,e.black,.11,.08,.335,.15,.032,.03,0,0,-.12)),o.add(z(O.sphere,a,-.1,.08,.352,.034,.026,.02)),o.add(z(O.sphere,a,.1,.08,.352,.034,.026,.02));let c=new Be;c.position.set(-.05,-.07,.32),o.add(c);let l=new Be;l.position.set(.05,-.07,.32),o.add(l),o.add(z(O.box,e.black,0,-.22,.3,.09,.5,.06)),c.add(z(O.box,e.red,-.028,-.2,.02,.075,.5,.055,.06,0,.03)),l.add(z(O.box,e.red,.028,-.2,.02,.075,.5,.055,.06,0,-.03)),c.add(z(O.spike,e.paper,.028,-.2,.07,.05,.17,.05,0,0,-Math.PI/2+.12)),l.add(z(O.spike,e.paper,-.028,-.2,.07,.05,.17,.05,0,0,Math.PI/2-.12)),o.add(z(O.box,e.black,0,.36,-.02,.46,.2,.38)),o.add(z(O.box,e.black,-.37,.33,-.04,.36,.05,.16,0,0,.12)),o.add(z(O.box,e.black,.37,.33,-.04,.36,.05,.16,0,0,-.12));let u=[];for(let b of[-1,1]){let T=new Be;T.position.set(b*.42,1.58,.06),i.add(T),T.add(z(O.tatter,e.paperCloth,b*.1,-.62,.08,.26,.86,.26,.1,b*.3,b*.16)),T.add(z(O.ico,e.paper,b*.3,-.86,.3,.15,.19,.15,.2,0,b*.2)),T.add(z(O.spike,e.paperWarm,b*.26,-1.26,.4,.06,.62,.06,Math.PI-.35,0,b*.08)),T.add(z(O.spike,e.paperWarm,b*.38,-1.22,.46,.055,.56,.055,Math.PI-.3,0,b*.28)),u.push(T)}let h=[];for(let b=0;b<2;b++){let T=b/2*In+.5,M=new Be;M.position.set(Math.cos(T)*.22,.82,Math.sin(T)*.2),i.add(M),M.add(z(O.box,e.talisman,0,-.32,0,.17,.66,.025,.06,0,.08)),h.push(M)}let d=Wt(n.core[0],n.core[1],n.core[2],1),p=z(O.octa,d,0,1.32,.26,.34,.46,.24,0,0,.5);i.add(p);let v=Er(n.core[0],n.core[1],n.core[2],1.05,.72);v.position.set(0,1.32,.3),i.add(v);let E=Wt(n.core[0]*.45,n.core[1]*.45,n.core[2]*.45,.75),m=z(O.ring,E,0,.09,0,.8,.8,.8,Math.PI/2,0,0);i.add(m);let f=[];for(let b=0;b<2;b++){let T=z(O.coin,e.coin,0,2.06,.04,.3,.3,.3);i.add(T),f.push(T)}return{group:t,root:i,stage:0,arms:u,tendrils:h,ring:m,coreMat:d,core:p,coreBase:n.core.slice(),sprite:v,eyeMat:a,eyeMat2:null,eyeBase:n.eye.slice(),eye2Base:n.eye2.slice(),ringMat:E,headG:o,mawL:c,mawR:l,shroud:s,hood:r,decor:f}}function VM(){let n=$i[0].stalker,e=dh(),t=new Be,i=new Be;t.add(i),i.add(z(O.ico,e.paper,0,1.2,-.12,.94,.68,1.72,.06,0,0)),i.add(z(O.arc,e.bamboo,0,1.22,-.16,1.5,.9,1.5,Math.PI/2,0,0)),i.add(z(O.spike,e.bamboo,0,1.6,-.3,.13,.46,.13,-.52,0,0));let s=new Be;s.position.set(0,1.58,.6),i.add(s),s.add(z(O.ico,e.paper,0,.04,.1,.78,.56,.86,.16,0,0));let r=Wt(n.eye[0],n.eye[1],n.eye[2],1),o=Wt(n.eye2[0],n.eye2[1],n.eye2[2],1);s.add(z(O.sphere,e.void,-.17,.12,.41,.25,.21,.1)),s.add(z(O.sphere,e.void,.17,.12,.41,.25,.21,.1)),s.add(z(O.sphere,r,-.17,.12,.455,.06,.05,.03)),s.add(z(O.sphere,r,.17,.12,.455,.06,.05,.03)),s.add(z(O.sphere,o,-.33,.03,.34,.13,.11,.08)),s.add(z(O.sphere,o,.33,.03,.34,.13,.11,.08)),s.add(z(O.sphere,r,-.1,.27,.31,.075,.065,.05)),s.add(z(O.sphere,r,.13,.29,.28,.07,.06,.05)),s.add(z(O.box,e.talisman,0,.34,.34,.15,.36,.025,-.25,0,.05));let a=new Be;a.position.set(-.17,-.1,.34),s.add(a);let c=new Be;c.position.set(.17,-.1,.34),s.add(c),a.add(z(O.spike,e.bamboo,.03,-.03,.18,.13,.5,.13,Math.PI/2-.15,0,.1)),c.add(z(O.spike,e.bamboo,-.03,-.03,.18,.13,.5,.13,Math.PI/2-.15,0,-.1));let l=[];for(let T of[-1,1]){let M=new Be;M.position.set(T*.38,1.38,.22),i.add(M),M.add(z(O.bone,e.bamboo,T*.14,.26,.26,.16,.78,.16,.7,0,-T*.45)),M.add(z(O.blade,e.paper,T*.52,.3,.72,1.45,1.75,1.1,.55,T*.55,T*.55)),M.add(z(O.tatter,e.redCloth,T*.36,.42,.52,.24,.92,.24,.2,T*.4,T*.12)),l.push(M)}let u=[],h=[{z:.34,side:-1,ph:0,front:1},{z:.34,side:1,ph:Math.PI,front:1},{z:-.62,side:-1,ph:Math.PI,front:-1},{z:-.62,side:1,ph:0,front:-1}];for(let T of h){let M=new Be;M.position.set(T.side*.34,.98,T.z),i.add(M),M.add(z(O.bone,e.bamboo,T.side*.26,.14,0,.14,.72,.14,0,0,-T.side*1.02)),M.add(z(O.cyl,e.red,T.side*.76,-.325,0,.055,1.36,.055,0,0,-T.side*(Math.PI-.28))),u.push({pivot:M,side:T.side,ph:T.ph,front:T.front})}let d=new Be;d.position.set(0,1.25,-.9),i.add(d),d.add(z(O.bone,e.bamboo,0,.12,-.45,.14,1.2,.14,-1.05,0,0)),d.add(z(O.spike,e.bambooDim,0,.46,-.98,.11,.5,.11,-2.35,0,0));let p=[];for(let T=0;T<2;T++){let M=z(O.box,e.talisman,0,0,0,.2,.6,.025);i.add(M),p.push(M)}let v=Wt(n.core[0],n.core[1],n.core[2],1),E=z(O.octa,v,0,1.3,.74,.26,.3,.18);i.add(E);let m=Er(n.core[0],n.core[1],n.core[2],.9,.6);m.position.set(0,1.3,.8),i.add(m);let f=Wt(n.core[0]*.4,n.core[1]*.4,n.core[2]*.4,.6),b=z(O.ring,f,0,.09,0,.72,.72,.72,Math.PI/2,0,0);return i.add(b),{group:t,root:i,stage:0,arms:l,legs:u,tailG:d,ring:b,coreMat:v,core:E,coreBase:n.core.slice(),sprite:m,eyeMat:r,eyeMat2:o,eyeBase:n.eye.slice(),eye2Base:n.eye2.slice(),ringMat:f,headG:s,jawL:a,jawR:c,decor:p}}function WM(){let n=$i[0].bulwark,e=dh(),t=new Be,i=new Be;t.add(i);for(let M of[-1,1])i.add(z(O.box,e.bronze,M*.5,.46,.02,.68,.98,.86,0,0,M*.05));let s=z(O.ico,e.iron,0,1.72,0,1.78,1.5,1.36,.08,.22,.04);i.add(s),i.add(z(O.arc,e.gold,0,1.5,.2,1.72,1.1,1.5,Math.PI/2,0,0)),i.add(z(O.arc,e.bronze,0,1.22,.2,1.72,1.14,1.5,Math.PI/2,0,0));for(let M of[-1,1])i.add(z(O.box,e.bronze,M*1.14,2.24,0,.9,.62,.98,.12,.1,M*.24));let r=new Be;r.position.set(0,2.66,.14),i.add(r),r.add(z(O.icoHi,e.red,0,0,.04,.5,.6,.42,.05,.2,.03));let o=Wt(n.eye[0],n.eye[1],n.eye[2],1);r.add(z(O.sphere,o,-.11,.04,.22,.085,.06,.05)),r.add(z(O.sphere,o,.11,.04,.22,.085,.06,.05)),r.add(z(O.tatter,e.blackCloth,0,-.22,.12,.24,.62,.24,.18,.4,0)),r.add(z(O.box,e.black,0,.42,0,.56,.32,.5,.06,0,0)),r.add(z(O.box,e.gold,0,.29,.06,.6,.07,.52,.06,0,0)),r.add(z(O.limb,e.red,-.2,.95,-.35,.07,1.2,.07,-.75,0,-.2)),r.add(z(O.limb,e.red,.2,.95,-.35,.07,1.2,.07,-.75,0,.2));let a=Wt(n.core[0],n.core[1],n.core[2],1),c=z(O.octa,a,0,1.78,-.88,.72,.86,.5,0,.5,.4);i.add(c);let l=Er(n.core[0],n.core[1],n.core[2],1.35,.65);l.position.set(0,1.78,-.98),i.add(l);for(let M=0;M<2;M++)i.add(z(O.arc,e.goldDim,0,1.78,-.84,.8,1.8-M*.35,1.6-M*.3,0,Math.PI/2,0));let u=z(O.box,e.redCloth,.92,2.72,-.62,.44,1,.035,.2,.5,.16);i.add(u);let h=new Be;h.position.set(1.05,2.02,.12),i.add(h),h.add(z(O.bone,e.bronze,.18,-.34,.1,.36,1.15,.36,.16,0,.18)),h.add(z(O.box,e.bronze,.28,-.98,.24,.55,.45,.6,.1,0,0));let d=new Be;d.position.set(.3,-1.2,.42),h.add(d),d.add(z(O.cyl,e.black,0,.1,.3,.09,1.2,.09,Math.PI/2-.2,0,0)),d.add(z(O.box,e.gold,0,.06,1.08,.12,.88,.95,.1,0,0));let p=new Be;p.position.set(-1.05,2,.12),i.add(p),p.add(z(O.bone,e.bronze,-.15,-.38,.16,.36,1.15,.36,.28,0,-.16)),p.add(z(O.box,e.bronze,-.22,-1,.35,.56,.5,.62,.1,0,0));let v=new Be;v.position.set(-.12,1.58,1.12),i.add(v);let E=Wt(n.shieldFace[0],n.shieldFace[1],n.shieldFace[2],.2);E.side=Rn;let m=Wt(n.shieldEdge[0],n.shieldEdge[1],n.shieldEdge[2],.9);m.side=Rn,v.add(z(O.box,e.wood,0,0,0,1.9,2.5,.16)),v.add(z(O.box,e.gold,0,.72,.09,1.96,.15,.07)),v.add(z(O.box,e.gold,0,-.72,.09,1.96,.15,.07));let f=z(O.planeDisc,E,0,.05,.095,1.3,1.62,1);v.add(f);let b=z(O.shieldRing,m,0,.05,.11,1.32,1.64,1);v.add(b),v.add(z(O.box,e.gold,0,.05,.12,.66,.7,.05)),v.add(z(O.box,e.black,0,.05,.15,.1,.44,.03)),v.add(z(O.box,e.black,0,.16,.15,.36,.1,.03));let T=[];for(let M=0;M<2;M++){let R=z(O.coin,e.coin,0,0,0,.32,.32,.32);i.add(R),T.push(R)}return{group:t,root:i,stage:0,torso:s,headG:r,coreMat:a,core:c,coreBase:n.core.slice(),shieldGroup:v,shieldMat:E,shieldEdgeMat:m,shieldEdge:b,shieldFace:f,shieldFlash:0,sprite:l,eyeMat:o,eyeMat2:null,eyeBase:n.eye.slice(),eye2Base:n.eye2.slice(),ringMat:null,execArm:h,shieldArm:p,cleave:d,decor:T,banner:u,whip:0,lastRaise:0}}var Nm={wraith:{hp:44,speed:4.5,radius:.62,score:100,melee:9,meleeRange:1.9,meleeCd:.95,color:gd.wraithFx,name:"\u8680\u5F71"},stalker:{hp:64,speed:6.7,radius:.58,score:170,melee:12,meleeRange:1.9,meleeCd:.8,color:gd.stalkerFx,name:"\u88C2\u722A"},bulwark:{hp:230,speed:2.25,radius:1.08,score:350,melee:24,meleeRange:3,meleeCd:1.9,color:gd.bulwarkFx,name:"\u58C1\u5792"}};function vd(n,e,t={}){let i=Nm[n],s=(t.stage|0)===1?1:(t.stage|0)===2?2:(t.stage|0)===3?3:0,r=s,o=n==="wraith"?zM(r):n==="stalker"?kM(r):HM(r);o.group.position.copy(e);let a={type:n,...i,stage:s,stageName:Lm[r],hpMax:i.hp*(t.hpScale??1),hp:i.hp*(t.hpScale??1),group:o.group,root:o.root,parts:o,pos:new D(e.x,0,e.z),vel:new D,yaw:t.yaw??Math.atan2(-e.x,-e.z),desiredYaw:0,state:"normal",stateT:0,attackCd:Mi(.2,.8),pounceCd:Mi(1.2,2.6),shootCd:Mi(1.2,2.6),slamCd:0,spawnT:.45,spawnDur:.45,age:Mi(0,10),phase:Mi(0,In),flash:0,flashDur:.09,dead:!1,dying:!1,removeT:0,remove:!1,shield:n==="bulwark",critMult:1.5,scoreValue:i.score,color:$i[r][n].fx,isAdd:!!t.isAdd,avoidT:0,avoidSign:1,spheres:n==="wraith"?[{oy:1.3,r:.68},{oy:1.74,r:.27,crit:!0}]:n==="stalker"?[{oy:1.26,r:.6,oz:0},{oy:1.66,r:.3,crit:!0,oz:.35}]:[{oy:1.6,r:1.02},{oy:1.78,r:.44,oz:-.9,crit:!0}]};return a.group.rotation.y=a.yaw,a.group.scale.setScalar(.01),a.group.userData.enemy=a,a}var ch=new D;function qM(n,e,t){let i=e.ox??0,s=e.oz??0,r=e.oy??0;if(i===0&&s===0)return t.set(n.group.position.x,n.group.position.y+r,n.group.position.z),t;let o=Math.cos(n.yaw),a=Math.sin(n.yaw);return t.set(n.group.position.x+i*o+s*a,n.group.position.y+r,n.group.position.z-i*a+s*o),t}function Um(n,e,t,i){if(n.dead||n.spawnT>0)return null;let s=null;for(let r of n.spheres){qM(n,r,ch);let o=e.x-ch.x,a=e.y-ch.y,c=e.z-ch.z,l=o*t.x+a*t.y+c*t.z,u=o*o+a*a+c*c-r.r*r.r,h=l*l-u;if(h<0)continue;let d=Math.sqrt(h),p=-l-d;p<0&&(p=-l+d),!(p<0||p>i)&&(!s||p<s.t)&&(s={t:p,crit:!!r.crit,sphere:r,point:null})}return s&&(s.point=new D().copy(e).addScaledVector(t,s.t)),s}function Fm(n,e,t){if(!n.shield||n.type!=="bulwark")return!1;let i=Math.sin(n.yaw),s=Math.cos(n.yaw),r=t.x-n.pos.x,o=t.z-n.pos.z,a=Math.hypot(r,o)||1,c=(r*i+o*s)/a,l=e.x-n.pos.x,u=e.z-n.pos.z,h=Math.hypot(l,u)||1,d=(l*i+u*s)/h;return c>.1&&d>-.15}function Bm(n,e=1){n.flash=Math.max(n.flash,n.flashDur*Math.min(1.4,.7+e*.15))}function _d(n,e,t=!1){if(n.dying||n.dead)return;if(n.dying=!0,n.dead=!0,n.type==="boss"){n.removeT=4.2,n.invuln=999,t||e.onBossDeath?.(n);return}n.removeT=.34;let i=new D(n.group.position.x,n.type==="wraith"?1.25:1.2,n.group.position.z);e.fx&&(e.fx.explosion(i,n.color,{scale:n.type==="bulwark"?1.35:n.type==="stalker"?.9:.72}),e.fx.burst(new D(i.x,.8,i.z),{count:16,color:n.color,speedMin:1,speedMax:6,life:.9,size:.075,gravity:-1.4,drag:1.2,radius:.5,up:1.2}),e.fx.ring(new D(i.x,.05,i.z),n.color,{floor:!0,from:.3,to:3.2,life:.45,intensity:1.1}))}var W3=new D,q3=new D,X3=new D;function Fl(n,e,t,i,s=8){let o=Math.atan2(e-n.pos.x,t-n.pos.z)-n.yaw;for(;o>Math.PI;)o-=In;for(;o<-Math.PI;)o+=In;n.yaw+=o*Math.min(1,i*s)}function XM(n,e,t){let i=Nm[n.type],s=t.playerPos,r=s.x-n.pos.x,o=s.z-n.pos.z,a=Math.hypot(r,o)||.001,c=r/a,l=o/a,u=0;if(n.spawnT>0){n.spawnT-=e;let m=Rs(1-n.spawnT/n.spawnDur,0,1),f=1-Math.pow(1-m,3);n.group.scale.setScalar(.05+f*.95),n.group.position.y=0,Fl(n,s.x,s.z,e,4),n.group.rotation.y=n.yaw,n.yaw,n.parts.root.position.y=(1-m)*-.8,hh(n,e,m);return}n.spawnT<0&&(n.spawnT=0,n.parts.root.position.y=0),n.attackCd-=e,n.age+=e,n.avoidT>0&&(n.avoidT-=e);let h=0,d=0,p=s.x,v=s.z;if(n.type==="wraith"){let m=c,f=l;if(n.avoidT>0){let M=Math.atan2(m,f)+n.avoidSign*1.05;m=Math.sin(M),f=Math.cos(M)}let b=n.speed+(t.wave??1)*.12,T=a>n.radius+1.1?b:0;h=m*T,d=f*T,u=T,a<n.radius+1.25&&n.attackCd<=0&&(n.attackCd=n.meleeCd+Mi(0,.24),n.stateT=.25,t.damagePlayer(i.melee,n.pos,"wraith"),t.sfx?.("enemy_melee",{type:"wraith"}))}else if(n.type==="stalker")if(p=s.x,v=s.z,n.state==="windup")n.stateT-=e,Fl(n,s.x,s.z,e,14),n.stateT<=0&&(n.state="pounce",n.stateT=.42,n.pounceHit=!1,n.vel.set(Math.sin(n.yaw)*19.5,0,Math.cos(n.yaw)*19.5),t.sfx?.("stalker_pounce"));else if(n.state==="pounce")n.stateT-=e,h=n.vel.x,d=n.vel.z,n.vel.multiplyScalar(Math.max(0,1-e*1.4)),!n.pounceHit&&a<1.85&&(n.pounceHit=!0,t.damagePlayer(17,n.pos,"stalker")),n.stateT<=0&&(n.state="recover",n.stateT=.5);else if(n.state==="recover")n.stateT-=e,Fl(n,s.x,s.z,e,6),n.stateT<=0&&(n.state="normal");else if(Fl(n,s.x,s.z,e,10),n.pounceCd-=e,n.pounceCd<=0&&a>4.6&&a<12.5)n.pounceCd=3+Mi(0,1.2),n.state="windup",n.stateT=.42,t.sfx?.("stalker_windup");else{let m=(n.phase>Math.PI?1:-1)*.8,f=c*.75-l*m,b=l*.75+c*m;if(a<3&&(f=c*.25,b=l*.25),n.avoidT>0&&a>3.5){let R=Math.atan2(f,b)+n.avoidSign*1.1;f=Math.sin(R),b=Math.cos(R)}let T=Math.hypot(f,b)||1,M=a>n.radius+1.05?n.speed:0;h=f/T*M,d=b/T*M,u=M,a<n.radius+1.3&&n.attackCd<=0&&(n.attackCd=n.meleeCd+Mi(0,.2),t.damagePlayer(i.melee,n.pos,"stalker"),t.sfx?.("enemy_melee",{type:"stalker"}))}else if(n.type==="bulwark")if(Fl(n,s.x,s.z,e,2.2),n.shootCd-=e,n.slamCd-=e,n.state==="slamWind")n.stateT-=e,n.stateT<=0&&(n.state="normal",a<3.5&&(t.damagePlayer(i.melee,n.pos,"bulwark"),t.sfx?.("enemy_slam")),t.fx?.ring(new D(n.pos.x,.06,n.pos.z),n.color,{floor:!0,from:.6,to:4,life:.45,intensity:1.4}),t.fx?.burst(new D(n.pos.x,.4,n.pos.z),{count:22,color:n.color,speedMin:2,speedMax:8,life:.5,size:.1,gravity:4,drag:2,radius:.6}),t.shake?.(.35));else{if(a<n.radius+1.75&&n.slamCd<=0)n.state="slamWind",n.stateT=.55,n.slamCd=i.meleeCd+.5,t.sfx?.("bulwark_windup");else{let m=a>n.radius+1.3?n.speed:0,f=c,b=l;if(n.avoidT>0){let T=Math.atan2(f,b)+n.avoidSign*.9;f=Math.sin(T),b=Math.cos(T)}h=f*m,d=b*m,u=m,n.shootCd<=0&&a<24&&a>4&&(n.shootCd=3.1+Mi(0,.8),n.state="shoot",n.stateT=.35,n.shootFired=!1)}if(n.state==="shoot"){if(n.stateT-=e,h*=.2,d*=.2,!n.shootFired&&n.stateT<=.12){n.shootFired=!0;let m=new D(n.group.position.x,1.75,n.group.position.z),f=new D(s.x,1.25,s.z).sub(m).normalize();t.fireBolt(m.clone().addScaledVector(f,1.2),f,{speed:9.5,damage:11,color:[2.4,1.1,.35],radius:.3,kind:"bulwark"}),t.sfx?.("enemy_shoot",{type:"bulwark"})}n.stateT<=0&&(n.state="normal")}}if(u>.01&&n.state!=="pounce"||n.state==="pounce"){let m=n.type==="bulwark"?6:11;n.vel.x+=(h-n.vel.x)*Math.min(1,e*m),n.vel.z+=(d-n.vel.z)*Math.min(1,e*m),n.state==="pounce"&&(n.vel.x=h,n.vel.z=d);let f=n.pos.x,b=n.pos.z;n.pos.x+=n.vel.x*e,n.pos.z+=n.vel.z*e,Nl(n.pos,n.radius,t.colliders,Es+2.4)&&(n.avoidT<=0&&n.state!=="pounce"&&Math.hypot(n.pos.x-f,n.pos.z-b)<Math.hypot(n.vel.x,n.vel.z)*e*.45&&(n.avoidT=.7,n.avoidSign=Math.random()<.5?1:-1),n.state==="pounce"&&(n.state="recover",n.stateT=.45,n.vel.multiplyScalar(.1))),n.state!=="pounce"&&Math.hypot(n.pos.x-f,n.pos.z-b)<.002&&(u=0),n.state==="pounce"&&n.vel.set(h,0,d)}else n.vel.x*=Math.max(0,1-e*8),n.vel.z*=Math.max(0,1-e*8);let E=n.radius+.62;if(a<E){let m=(E-a)/a;n.pos.x-=r*m,n.pos.z-=o*m}if(n.type!=="bulwark")if(n.state==="pounce"||n.state==="windup"||n.state==="recover")n.yaw=(n.state==="windup"||n.state==="pounce",n.yaw);else{let f=Math.atan2(u>.3?n.vel.x:c,u>.3?n.vel.z:l)-n.yaw;for(;f>Math.PI;)f-=In;for(;f<-Math.PI;)f+=In;n.yaw+=f*Math.min(1,e*9)}n.group.position.x=n.pos.x,n.group.position.z=n.pos.z,n.group.position.y=0,n.group.rotation.y=n.yaw,Om(n,e,t,u),hh(n,e,1)}function Om(n,e,t,i){let s=n.parts,r=n.age,o=s.stage,a=o===3?0:o,c=n.flash>0?Rs(n.flash/n.flashDur,0,1):0;if(n.type==="wraith"){let l=n.stateT>0?Rs(n.stateT/.25,0,1):0;s.root.position.y=Math.sin(r*3.2+n.phase)*.1+.07,s.root.rotation.x=Math.sin(r*2.2)*.06-l*.28,s.root.rotation.z=Math.sin(r*1.7+n.phase)*.03,s.shroud.rotation.x=-.06-l*.18+Math.sin(r*2.6)*.03;let u=js(r,n.phase+1.7);s.headG.rotation.z=Math.sin(r*.9+n.phase)*.08+u*.1,s.headG.rotation.x=Math.sin(r*1.4)*.05-l*.2,s.headG.rotation.y=Math.sin(r*.7+n.phase)*.16+u*.08;let h=.1+Math.sin(r*2.4)*.05+l*.62+c*.35;s.mawL.rotation.z=-h,s.mawR.rotation.z=h;for(let d=0;d<2;d++){let p=d===0?-1:1,v=s.arms[d];v.rotation.x=Math.sin(r*2.4-.9+d*1.9)*.18-l*1.1-.12,v.rotation.z=p*(.16+Math.sin(r*1.9+d*2.2)*.08+l*.3)}for(let d=0;d<s.tendrils.length;d++){let p=s.tendrils[d];p.rotation.z=Math.sin(r*2.6+d*1.9)*.22+l*.2,p.rotation.x=Math.cos(r*2+d*1.3)*.16-l*.3}if(a===0)for(let d=0;d<s.decor.length;d++){let p=s.decor[d],v=r*1.5+d*Math.PI+n.phase;p.position.set(Math.cos(v)*.42,2.06+Math.sin(r*2.3+d*1.6)*.09,Math.sin(v)*.34+.04),p.rotation.y=v*1.6,p.rotation.x=Math.sin(r*3+d)*.5}else o===1?(s.decor[0].rotation.z=Math.sin(r*1.5)*.06,s.decor[0].rotation.y=Math.sin(r*.8)*.12,s.decor[1].rotation.z=-.32+Math.sin(r*2.1)*.04):(s.decor[0].rotation.z=Math.sin(r*3.1)*.08,s.decor[0].scale.setScalar(.36+Math.sin(r*4.2)*.025));s.ring.rotation.z=r*.8,s.ring.scale.setScalar(.86+Math.sin(r*2.6)*.05),s.eyeBoost=.25+l*.8+c*.6,n.stateT>0&&(n.stateT-=e)}else if(n.type==="stalker"){let l=n.state==="windup"?1:0,u=n.state==="pounce"?1:0,h=n.state==="recover"?1:0;s.root.position.y=Math.sin(r*8+n.phase)*.045*(i>.5?1:.35)+u*.12;let d=l?-.32:u?.42:h?.25:.06;s.root.rotation.x+=(d-s.root.rotation.x)*Math.min(1,e*8),s.root.rotation.z=Math.sin(r*3.2+n.phase)*.02+js(r,n.phase+3.1)*.012;let p=i>.5?1:.18;for(let m=0;m<s.legs.length;m++){let f=s.legs[m],b=r*11+f.ph+(f.front>0?0:.6);f.pivot.rotation.x=Math.sin(b)*.42*p+l*(f.front>0?-.25:.15)-u*.5,f.pivot.rotation.z=f.side*(Math.max(0,Math.sin(b+1.2))*.16*p+u*.22)}for(let m=0;m<2;m++){let f=m===0?-1:1,b=s.arms[m];b.rotation.x=-.25+Math.sin(r*5+m*1.5)*.16-l*.55+u*.85+h*.25,b.rotation.z=f*(.1+l*.35-u*.15)}let v=js(r,n.phase+5.2);s.headG.rotation.z=Math.sin(r*1.1+n.phase)*.06+v*.07,s.headG.rotation.x=Math.sin(r*1.7)*.05+l*.12-u*.2,s.headG.rotation.y=Math.sin(r*2.3+n.phase)*.08+v*.05;let E=.12+Math.sin(r*4.5)*.05+l*.35+u*.45;if(s.jawL.rotation.y=-(.05+E),s.jawR.rotation.y=.05+E,s.tailG.rotation.y=Math.sin(r*3.6+n.phase)*.22,s.tailG.rotation.x=Math.sin(r*2.8)*.1-l*.2+u*.3,a===0)for(let m=0;m<s.decor.length;m++){let f=s.decor[m],b=r*1.3+m*Math.PI+n.phase;f.position.set(Math.cos(b)*.55,1.9+Math.sin(r*2.2+m)*.1,-.3+Math.sin(b)*.45),f.rotation.y=b*2}else if(o===1)for(let m=0;m<s.decor.length;m++)s.decor[m].rotation.z=(m===0?1:-1)*.2+Math.sin(r*2.2+m*1.6)*.05;else for(let m=0;m<s.decor.length;m++)s.decor[m].rotation.z=Math.sin(r*3.6+m*1.7)*.12,s.decor[m].rotation.x=Math.cos(r*3.1+m)*.1;s.ring.rotation.z=-r,s.eyeBoost=l?1.2:u?.8:h?.2:0}else if(n.type==="bulwark"){let l=n.state==="slamWind",u=n.state==="shoot"?1:0,h=l?Rs(1-n.stateT/.55,0,1):0;l?s.lastRaise=h:s.lastRaise>.3&&(s.whip=1,s.lastRaise=0);let d=s.whip||0;s.root.position.y=Math.abs(Math.sin(r*4.2))*.07*(i>.2?1:.2),s.root.rotation.z=Math.sin(r*2.1)*.035,s.torso.rotation.x=.08+h*.22+d*.16,s.execArm.rotation.x=-.1-h*2+d*.9+Math.sin(r*1.6)*.05,s.execArm.rotation.z=-.18-h*.25,s.cleave.rotation.x=-h*.5+d*.45+Math.sin(r*1.9)*.06;let p=js(r,n.phase+7.3);s.headG.rotation.z=Math.sin(r*1.1)*.04+p*.05,s.headG.rotation.x=Math.sin(r*1.4)*.04-h*.15+d*.25,s.headG.rotation.y=Math.sin(r*.8+n.phase)*.1+p*.06;let v=.2+Math.sin(r*2.8)*.04+(s.shieldFlash??0)*.5+h*.2;if(s.shieldMat.opacity=Math.min(.85,v),s.shieldEdgeMat.opacity=Math.min(1,.75+(s.shieldFlash??0)*.4+h*.2),s.shieldGroup.rotation.y=Math.sin(r*1.3)*.12-h*.1,s.shieldGroup.position.y=1.58+Math.sin(r*3.1)*.04+h*.12-d*.15,s.shieldGroup.rotation.z=Math.sin(r*1.7+.5)*.05,s.shieldGroup.rotation.x=-h*.1+d*.18,s.shieldFlash&&(s.shieldFlash=Math.max(0,s.shieldFlash-e*3.2)),s.shieldEdge.rotation.z+=e*.4,s.core.rotation.y+=e*1.6,s.core.position.y=1.78+Math.sin(r*2.7)*.04,s.sprite.material.opacity=.55+Math.sin(r*3.4)*.15,s.whip=Math.max(0,d-e*3.5),a===0)for(let E=0;E<s.decor.length;E++){let m=s.decor[E],f=r*1.1+E*Math.PI+n.phase;m.position.set(Math.cos(f)*.95,2.78+Math.sin(r*2.4+E)*.14,Math.sin(f)*.75),m.rotation.y=f*1.8,m.rotation.x=Math.sin(r*2.9+E)*.4}else if(o===1)s.decor[0].rotation.z=.06+Math.sin(r*1.4+n.phase)*.08+h*.12,s.decor[1].rotation.z=.08+Math.sin(r*1.7)*.12;else for(let E=0;E<s.decor.length;E++)s.decor[E].rotation.z=Math.sin(r*3.2+E*1.5)*.1,s.decor[E].rotation.x=Math.cos(r*2.7+E)*.08;s.banner&&(s.banner.rotation.z=.16+Math.sin(r*2.2)*.07+h*.12),s.eyeBoost=.15+(l?.7:0)+u*.9+c*.3}}function hh(n,e,t){let i=n.parts,s=n.age;i.ringMat&&(i.ringMat.opacity=(.5+Math.sin(s*2.4+n.phase)*.16)*t),i.sprite&&n.type!=="bulwark"&&(i.sprite.material.opacity=(.55+Math.sin(s*3.1+n.phase)*.14)*t);let r=n.flash>0?Rs(n.flash/n.flashDur,0,1):0;if(n.type==="bulwark"&&r>0&&(i.shieldFlash=Math.max(i.shieldFlash||0,r)),i.eyeMat){let o=.85+Math.sin(s*11.3+n.phase)*.12+(Math.sin(s*2.1+n.phase)>.93?.35:0)+(i.eyeBoost||0),a=i.eyeBase;i.eyeMat.color.setRGB(Ji(a[0]*o,3.2,r),Ji(a[1]*o,3.2,r),Ji(a[2]*o,3.2,r))}if(i.eyeMat2){let o=.7+Math.sin(s*7.9+n.phase+2)*.14+(i.eyeBoost||0)*.5,a=i.eye2Base;i.eyeMat2.color.setRGB(Ji(a[0]*o,3.2,r),Ji(a[1]*o,3.2,r),Ji(a[2]*o,3.2,r))}if(n.flash>0&&i.coreMat){n.flash=Math.max(0,n.flash-e);let o=n.flash/n.flashDur,a=i.coreBase;i.coreMat.color.setRGB(Ji(a[0],3.2,o),Ji(a[1],3.2,o),Ji(a[2],3.2,o))}else if(n.flash<=0){if(i.coreMat){let o=i.coreBase;i.coreMat.color.setRGB(o[0],o[1],o[2])}n.flash=0}}var xd=[[null,{core:[3,.45,.2],light:16726554,body:5901322,fx:[3,.4,.22]},{core:[3.2,2.2,.6],light:16756794,body:6961674,fx:[3,2,.5]},{core:[3,2.9,3.2],light:14674175,body:3816026,fx:[2.8,2.6,3]}],[null,{core:[2.9,.3,.25],light:16722474,body:5901328,fx:[2.8,.3,.25]},{core:[3.2,1.1,.3],light:16742948,body:6955528,fx:[3,.9,.25]},{core:[3.5,2.7,2.2],light:16769216,body:8002068,fx:[3.2,1.9,2]}],[null,{core:[2.8,1,.35],light:16742954,body:5903376,fx:[2.8,.9,.3]},{core:[1,2.8,.65],light:7012202,body:1985048,fx:[1,2.6,.6]},{core:[3.3,2.7,.9],light:16770666,body:6961680,fx:[3,2.2,.8]}],[null,{core:[2.8,.35,1.7],light:16727976,body:4852810,fx:[2.6,.35,1.8]},{core:[1.9,.75,3.1],light:9063935,body:2757734,fx:[1.7,.6,2.9]},{core:[3.4,2.9,3.4],light:14674175,body:4860554,fx:[2.9,2.4,3.2]}]];function zm(n){return xd[n.stage]||xd[0]}var YM=["\u50A9\u9762\u591C\u5195","\u7EEF\u6708 CRIMSON MOON","\u4E07\u76EE MYRIAD","\u591C\u5195"];function Md(n,e,t,i,s,r){let o=[];for(let a=0;a<8;a++){let c=e[a%e.length],l=z(t,Wt(c[0],c[1],c[2],1),0,0,0,i,s,r,.3,.4,.2);n.add(l),o.push({mesh:l,angle:a/8*In,radius:3.4+a%3*.35,speed:.55+a%2*.35,y:(a%3-1)*1.1,spin:.7+a*.11})}return o}function fh(n,e){let t=Wt(e.core[0]*.65,e.core[1]*.65,e.core[2]*.65,.55),i=z(O.ring,t,0,-5.35,0,3.3,3.3,3.3,Math.PI/2,0,0);return n.add(i),{floorRing:i,ringMat:t}}function ph(n,e,t,i,s){let r=Wt(e[0],e[1],e[2],1),o=z(O.icoHi,r,0,.15,1.55,1.25,1.35,.95,0,0,.4);n.add(o);let a=Wt(t[0],t[1],t[2],1),c=z(O.octa,a,0,.15,1.95,.55,.7,.45,0,0,.2);n.add(c);let l=Er(e[0],e[1],e[2],s,.78);l.position.set(0,.15,1.8),n.add(l);let u=new Ki(i,210,46,2);return u.position.set(0,.4,2.6),n.add(u),{core:o,coreMat:r,coreInner:c,coreInnerMat:a,sprite:l,light:u}}function KM(){let n=$i[0].boss,e=dh(),t=new Be,i=new Be;t.add(i);let s=Hn(1314830,3804168,.4,.25,.55),r=z(O.icoHi,s,0,-.35,-.15,3.3,3.6,2.9,.22,.35,.1);i.add(r);let o=z(O.icoHi,e.void,0,.2,1.15,1.9,2.1,1,.4,.2,.2);i.add(o);for(let q of[-1,1])i.add(z(O.arc,e.gold,q*1.1,.25,.95,2.2,2.6,1.6,.1,q*.55,q*1.9));let a=ph(i,n.core,[3.4,2,.7],16726554,4.6),c=a.core,l=a.coreMat,u=a.coreInner,h=a.coreInnerMat,d=a.sprite,p=a.light,v=z(O.tatterWide,e.redCloth,0,1.25,0,1.95,3.4,1.95,0,.4,0);i.add(v),i.add(z(O.tatterWide,e.blackCloth,0,1.75,-.05,1.5,3,1.5,0,1.1,0)),i.add(z(O.torus,e.gold,0,-1.5,0,1.65,1.6,1.65,Math.PI/2,0,0)),i.add(z(O.tatter,e.redClothDim,0,.3,1.05,.55,2.4,.2,.1,0,0));let E=new Be;i.add(E);let m=Wt(2.3,1.5,.45,.95),f=Wt(2.6,.5,.2,.8);E.add(z(O.box,e.black,0,2.3,1.4,.92,.5,.92,.04,0,0)),E.add(z(O.box,e.black,0,2.7,1.35,2.95,.14,1.95,.07,0,0)),E.add(z(O.box,e.gold,0,2.4,1.4,1.02,.1,1.02,.04,0,0)),E.add(z(O.box,f,0,2.69,2.34,2.95,.06,.05,.07,0,0));let b=[];for(let q=0;q<12;q++){let Y=q<8,J=Y?-1.05+q*.3:-.66+(q-8)*.44,oe=Y?2.22:.48,ae=Y?.78:.5,ne=new Be;ne.position.set(J,2.66,oe),E.add(ne),ne.add(z(O.cyl,e.black,0,-ae*.5,0,.022,ae,.022)),ne.add(z(O.octa,m,0,-ae-.08,0,.11,.17,.11)),b.push({pivot:ne,ph:q*.7})}let T=Wt(2.2,1.4,.45,.55),M=z(O.torus,T,0,.6,-1.7,4.3,4.3,4.3,.12,.15,.3);i.add(M);let R=new Be;R.position.set(0,1.42,1.72),i.add(R),R.add(z(O.icoHi,e.black,0,0,0,1.5,1.85,.82,.06,.1,0));let I=Wt(n.eye[0],n.eye[1],n.eye[2],1);R.add(z(O.sphere,e.void,-.36,.22,.3,.48,.32,.24)),R.add(z(O.sphere,e.void,.36,.22,.3,.48,.32,.24)),R.add(z(O.sphere,I,-.36,.21,.42,.2,.14,.09)),R.add(z(O.sphere,I,.36,.21,.42,.2,.14,.09)),R.add(z(O.sphere,e.void,0,.64,.3,.24,.3,.16)),R.add(z(O.sphere,I,0,.64,.39,.1,.16,.07)),R.add(z(O.box,e.red,-.38,.42,.34,.56,.1,.07,0,0,.3)),R.add(z(O.box,e.red,.38,.42,.34,.56,.1,.07,0,0,-.3)),R.add(z(O.sphere,e.red,-.46,-.32,.3,.28,.32,.06)),R.add(z(O.sphere,e.red,.46,-.32,.3,.28,.32,.06)),R.add(z(O.box,e.gold,0,-.04,.43,.16,.36,.18)),R.add(z(O.spike,e.gold,-.72,.5,.1,.24,1,.24,0,0,.6)),R.add(z(O.spike,e.gold,.72,.5,.1,.24,1,.24,0,0,-.6)),R.add(z(O.tatter,e.blackCloth,0,-.92,.18,.36,.72,.3,.2,.3,0));let x=new Be;x.position.set(-.09,-.45,.34),R.add(x);let C=new Be;C.position.set(.09,-.45,.34),R.add(C),x.add(z(O.box,e.red,-.08,-.16,0,.5,.42,.24,.1,0,.06)),C.add(z(O.box,e.red,.08,-.16,0,.5,.42,.24,.1,0,-.06)),x.add(z(O.spike,e.gold,.16,.08,.08,.12,.42,.12,0,0,-.15)),C.add(z(O.spike,e.gold,-.16,.08,.08,.12,.42,.12,0,0,.15));let F=[];for(let q of[-1,1]){let Y=new Be;Y.position.set(q*1.25,1,-1),i.add(Y),Y.add(z(O.tatterWide,e.blackCloth,q*.2,.1,-.05,1.55,4.3,.18,0,0,q*1.05)),Y.add(z(O.tatterWide,e.redCloth,q*.18,.25,.04,1.05,3.5,.16,0,0,q*1.05)),Y.add(z(O.bone,e.gold,q*1.35,-.3,.12,.13,3.2,.13,.05,0,-q*1.8)),F.push({pivot:Y,side:q})}let B=[];for(let q of[-1,1]){let Y=new Be;Y.position.set(q*1.72,.45,.5),i.add(Y),Y.add(z(O.tatterWide,e.redCloth,q*.3,-.55,.18,.75,2.2,.75,.08,q*.3,q*.22)),Y.add(z(O.ico,e.paperWarm,q*.6,-2.25,.55,.32,.4,.28,.2,0,q*.2)),q===1&&(Y.add(z(O.cyl,e.black,q*.62,-2.65,.62,.07,1.7,.07,.2,0,.08)),Y.add(z(O.spike,e.black,q*.68,-3.62,.8,.16,.5,.16,Math.PI-.12,0,.06))),B.push(Y)}let X=[];for(let q=0;q<4;q++){let Y=q/4*In+.3,J=z(O.tatterWide,q%2?e.redCloth:e.blackCloth,Math.cos(Y)*1.15,-1.6,Math.sin(Y)*1,.42,2.8,.42,Math.cos(Y)*.3,Y,Math.sin(Y)*.3);i.add(J),X.push(J)}let ie=[];for(let q of[-1,1]){let Y=new Be;Y.position.set(q*2.45,2.15,.55),i.add(Y),Y.add(z(O.octa,e.red,0,-1.35,0,.54,.78,.54)),Y.add(z(O.box,e.gold,0,-.94,0,.44,.1,.44)),Y.add(z(O.octa,l,0,-1.35,0,.34,.5,.34)),ie.push({pivot:Y,ph:q*1.3})}let he=[];for(let q=0;q<8;q++){let Y=q<4?z(O.box,e.talisman,0,0,0,.34,1.05,.05,.3,.4,.2):z(O.coin,e.coin,0,0,0,.6,.6,.6,.3,.4,.2);i.add(Y),he.push({mesh:Y,angle:q/8*In,radius:3.4+q%3*.35,speed:.55+q%2*.35,y:(q%3-1)*1.1,spin:.7+q*.11})}let N=fh(i,n);return{group:t,root:i,stage:0,body:r,bodyMat:s,inner:o,core:c,coreMat:l,coreInner:u,coreInnerMat:h,sprite:d,light:p,crownG:E,crownMat:m,crownMat2:f,halo:M,haloMat:T,spikes:[],wings:F,faceG:R,jawL:x,jawR:C,arms:B,tendrils:X,robe:v,shards:he,floorRing:N.floorRing,ringMat:N.ringMat,accentMats:[I],accentDimMats:[f,T],veils:b,lanterns:ie}}function ZM(){let n=$i[1].boss,e=Jo(1,"boss"),t=new Be,i=new Be;t.add(i);let s=Hn(n.cloth,n.clothEm,n.clothEi,.12,.9),r=z(O.icoHi,s,0,-.55,-.1,2.9,3.3,2.5,.15,.3,.05);i.add(r);let o=z(O.ico,e.void,0,.15,1.25,1.7,1.9,.8,.2,.1,.2);i.add(o);for(let oe=0;oe<6;oe++){let ae=oe/6*In+.26;i.add(z(O.spike,e.bone,Math.cos(ae)*1.35,.15+Math.sin(ae)*1.35,1.4,.17,.62,.17,0,0,ae-Math.PI/2))}let a=ph(i,n.core,[3.4,1.6,1],16722474,4.2),c=a.core,l=a.coreMat,u=a.coreInner,h=a.coreInnerMat,d=a.sprite,p=a.light,v=z(O.tatterWide,e.cloth,0,1.35,0,2.05,3.2,2.05,0,.3,0);i.add(v);let E=z(O.tatterWide,e.cloth,0,1.65,-.35,2.5,3,1.25,-.12,1.1,0);i.add(E);let m=z(O.tatterWide,e.cloth,0,1.05,.86,.5,2.4,.28,.06,0,.03);i.add(m),i.add(z(O.torus,e.bone,0,-.7,0,1.1,.9,1.1,Math.PI/2,0,0)),i.add(z(O.spike,e.cloth,0,2.35,.15,1.15,1.9,1.15,-.1,0,0));let f=new Be;f.position.set(0,1.62,1.15),i.add(f),f.add(z(O.icoHi,e.bone,0,0,0,1.15,1.45,.78,.04,.1,0)),f.add(z(O.sphere,e.void,-.3,.2,.3,.38,.44,.26)),f.add(z(O.sphere,e.void,.3,.2,.3,.38,.44,.26));let b=Wt(n.eye[0],n.eye[1],n.eye[2],1);f.add(z(O.sphere,b,-.3,.19,.4,.13,.15,.08)),f.add(z(O.sphere,b,.3,.19,.4,.13,.15,.08));let T=new Be;T.position.set(-.07,-.22,.36),f.add(T);let M=new Be;M.position.set(.07,-.22,.36),f.add(M),T.add(z(O.bone,e.bone,-.035,-.3,0,.14,.68,.11,.1,0,.05)),M.add(z(O.bone,e.bone,.035,-.3,0,.14,.68,.11,.1,0,-.05));for(let oe=0;oe<2;oe++){let ae=-.22-oe*.22;T.add(z(O.spike,e.bone,.06,ae,.02,.065,.2,.065,0,0,-Math.PI/2+.12)),M.add(z(O.spike,e.bone,-.06,ae,.02,.065,.2,.065,0,0,Math.PI/2-.12))}let R=[];for(let oe of[-1,1]){let ae=new Be;ae.position.set(oe*.55,2.02,.3),i.add(ae),ae.add(z(O.bone,e.bone,oe*.55,.7,-.05,.2,1.9,.2,.1,0,-oe*.55)),ae.add(z(O.bone,e.bone,oe*.95,1.3,0,.14,1.1,.14,.1,0,-oe*.95)),ae.add(z(O.bone,e.bone,oe*.2,1.1,.08,.13,1,.13,.1,0,oe*.25)),ae.add(z(O.bone,e.bone,oe*1.35,1.95,.05,.11,.85,.11,.1,0,-oe*.3)),R.push({pivot:ae,side:oe})}let I=new Be;I.position.set(0,.5,-1.9),i.add(I);let x=Wt(n.core[0]*.7,n.core[1]*.7,n.core[2]*.7,.75);I.add(z(O.torus,x,0,0,0,3.7,3.7,3.7,0,0,0));let C=Hn(1311750,8000528,.55,.1,.9,!1);I.add(z(O.disc,C,0,0,-.06,3.25,3.25,1)),I.rotation.z=.2;let F=[];for(let oe of[-1,1]){let ae=new Be;ae.position.set(oe*1.35,.45,.55),i.add(ae),ae.add(z(O.limb,e.cloth,oe*.45,-.35,.25,.65,1.5,.65,.3,0,oe*.35)),ae.add(z(O.bone,e.bone,oe*1.1,-1.15,.55,.14,1.3,.14,.5,0,oe*.75)),ae.add(z(O.spike,e.bone,oe*1.35,-1.85,.72,.09,.85,.09,Math.PI-.3,0,oe*.35)),ae.add(z(O.spike,e.bone,oe*1.12,-1.85,.9,.08,.75,.08,Math.PI-.15,0,oe*.6)),F.push(ae)}let B=Wt(n.core[0]*.9,n.core[1]*.9,n.core[2]*.9,1),X=new Be;X.position.set(-1.95,-.75,.9),i.add(X),X.add(z(O.cyl,e.iron,0,-.55,0,.035,1.1,.035)),X.add(z(O.octa,e.iron,0,-1.25,0,.42,.55,.42)),X.add(z(O.octa,B,0,-1.25,0,.24,.3,.24));let ie=Er(n.core[0],n.core[1],n.core[2],1.1,.6);ie.position.set(0,-1.25,0),X.add(ie);let he=[{pivot:X,ph:.4}],N=[];for(let oe=0;oe<2;oe++){let ae=oe===0?-1:1,ne=new Be;ne.position.set(ae*.9,-.55,.95-oe*.1),i.add(ne),ne.add(z(O.cyl,e.bone,0,-.7,0,.05,1.4,.05)),ne.add(z(O.octa,e.iron,0,-1.5,0,.2,.28,.2)),N.push(ne)}let q=[];for(let oe=0;oe<4;oe++){let ae=oe/4*In+.4,ne=z(O.tentacle,e.cloth,Math.cos(ae)*.7,-2.4,Math.sin(ae)*.65,1.3,1.5,1.3,Math.cos(ae)*.25,ae,Math.sin(ae)*.25);i.add(ne),q.push(ne)}let Y=Md(i,[[2.8,.35,.25],[3,1.8,.5],[2.4,.2,.15],[3,2.6,1.6]],O.octa,.4,1.1,.4),J=fh(i,n);return{group:t,root:i,stage:1,body:r,bodyMat:s,inner:o,core:c,coreMat:l,coreInner:u,coreInnerMat:h,sprite:d,light:p,robe:v,cape:E,stole:m,faceG:f,jawL:T,jawR:M,antlers:R,moonG:I,moonMat:x,arms:F,censers:he,chains:N,tendrils:q,shards:Y,floorRing:J.floorRing,ringMat:J.ringMat,accentMats:[b,B],accentDimMats:[x],crownMat:null,crownMat2:null}}function JM(){let n=$i[2].boss,e=Jo(2,"boss"),t=new Be,i=new Be;t.add(i);let s=Hn(n.skin,n.skinEm,n.skinEi,.3,.55),r=z(O.icoHi,s,0,-.25,-.1,3.9,4,3.3,.2,.3,.1);i.add(r);let o=[],a=z(O.ico,s,-1.5,1.35,-.1,1.6,1.5,1.5,.4,.2,.3);i.add(a),o.push({mesh:a,base:1.6});let c=z(O.ico,s,1.45,1.2,.1,1.5,1.6,1.4,.2,.7,.2);i.add(c),o.push({mesh:c,base:1.5});let l=z(O.ico,e.void,0,.15,1.2,2.1,2.3,1,0,0,.1);i.add(l);let u=new Be;u.position.set(0,.15,1.78),i.add(u);let h=new Be;h.position.set(0,.15,1.78),i.add(h),u.add(z(O.arc,e.skin,0,0,0,2.9,2.6,2.4,0,0,0)),h.add(z(O.arc,e.skin,0,0,0,2.9,2.6,2.4,0,0,Math.PI));for(let N=0;N<8;N++){let q=N/8*In+.2;i.add(z(O.spike,e.bone,Math.cos(q)*1.3,.15+Math.sin(q)*1.3,1.95,.2,.62,.2,0,0,q+Math.PI/2))}let d=ph(i,n.core,[3.4,2.6,.8],16742954,4.8),p=d.core,v=d.coreMat,E=d.coreInner,m=d.coreInnerMat,f=d.sprite,b=d.light,T=Wt(n.eye[0],n.eye[1],n.eye[2],1),M=Wt(n.eye2[0],n.eye2[1],n.eye2[2],1),R=[],I=[{x:-1.22,y:.86,z:.62,s:.62,m:T},{x:1.22,y:.86,z:.62,s:.62,m:T},{x:-.58,y:1.32,z:.6,s:.46,m:M},{x:.58,y:1.32,z:.6,s:.46,m:M}];for(let N of I){let q=z(O.sphere,N.m,N.x,N.y,N.z,N.s,N.s*.82,N.s*.55);i.add(q);let Y=z(O.box,e.void,N.x,N.y,N.z+N.s*.27,N.s*.15,N.s*.6,.05);i.add(Y),R.push({eye:q,pupil:Y,base:N.s})}for(let N=0;N<8;N++){let q=N/8*In+.39,Y=Math.cos(q)*1.24,J=.15+Math.sin(q)*1.12,oe=z(O.sphere,N%2?T:M,Y,J,1.5,.32,.27,.18);i.add(oe);let ae=z(O.box,e.void,Y,J,1.585,.075,.2,.04);i.add(ae),R.push({eye:oe,pupil:ae,base:.32})}let x=z(O.sphere,T,0,1.55,1.72,.9,.72,.5);i.add(x);let C=z(O.box,e.void,0,1.55,1.99,.14,.56,.06);i.add(C);let F=[];for(let N=0;N<5;N++){let q=N/5*In+.4,Y=new Be;Y.position.set(Math.cos(q)*.9,1.5,Math.sin(q)*.8-.15),i.add(Y);let J=Math.sin(q)*.55,oe=-Math.cos(q)*.55;Y.rotation.set(J,0,oe),Y.add(z(O.tentacleUp,e.skin,0,0,0,1.5,1.5,1.5));let ae=z(O.sphere,N%2?M:T,0,1.66,0,.62,.56,.56);Y.add(ae),F.push({pivot:Y,eye:ae,eyeBase:.62,ph:N*1.3,rx:J,rz:oe})}let B=[];for(let N of[-1,1]){let q=new Be;q.position.set(N*1.7,.55,.4),i.add(q),q.add(z(O.tentacleCurl,e.skin,N*.15,.1,0,2.2,2.4,2.2,.15,N*.9,N*.35)),q.add(z(O.tentacleCurl,e.skin,N*1.15,-.95,.55,1.7,2,1.7,-.3,N*1.3,N*.8)),q.add(z(O.spike,e.bone,N*1.35,-1.25,1.2,.16,.62,.16,-.4,0,N*.2)),q.add(z(O.spike,e.bone,N*1.67,-1.45,1.38,.16,.62,.16,-.2,0,N*.5)),B.push(q)}let X=[];for(let N=0;N<6;N++){let q=N/6*In+.35,Y=z(O.tentacle,e.skin,Math.cos(q)*1,-1.4,Math.sin(q)*.9,2.4,2.2,2.4,Math.cos(q)*.35,q,Math.sin(q)*.35);i.add(Y),X.push(Y)}for(let N=0;N<3;N++)i.add(z(O.spike,e.bone,0,1.5-N*.45,-1.55-N*.08,.28,.9-N*.15,.28,-.9-N*.15,0,0));let ie=Md(i,[[2.6,2.8,.7],[1,2.6,.6],[3,.6,.7],[2.8,1.8,.4]],O.sphere,.55,.42,.42),he=fh(i,n);return{group:t,root:i,stage:2,body:r,bodyMat:s,inner:l,core:p,coreMat:v,coreInner:E,coreInnerMat:m,sprite:f,light:b,mawUpper:u,mawLower:h,bodyEyes:R,crownEye:x,crownPupil:C,eyeStalks:F,arms:B,tentacles:X,tumors:o,shards:ie,floorRing:he.floorRing,ringMat:he.ringMat,accentMats:[T,M],accentDimMats:[],crownMat:null,crownMat2:null}}function $M(){let n=$i[3].boss,e=Jo(3,"boss"),t=new Be,i=new Be;t.add(i);let s=Hn(n.skin,n.skinEm,n.skinEi,.5,.42),r=z(O.icoHi,s,0,-.35,-.15,3.3,3.6,2.9,.22,.35,.1);i.add(r);let o=z(O.icoHi,e.void,0,.2,1.15,1.9,2.1,1,.4,.2,.2);i.add(o);for(let N of[-1,1])i.add(z(O.arc,e.bone,N*1.1,.25,.95,2.2,2.6,1.6,.1,N*.55,N*1.9));let a=ph(i,n.core,[3.2,2.2,3],16727976,4.6),c=a.core,l=a.coreMat,u=a.coreInner,h=a.coreInnerMat,d=a.sprite,p=a.light;i.add(z(O.tatterWide,e.cloth,0,1.95,-.05,1.15,1.35,1.15,0,.8,0));let v=[];for(let N of[-1,1]){let q=new Be;q.position.set(N*1.25,1,-1),i.add(q),q.add(z(O.tatterWide,e.cloth,N*.2,.1,-.05,1.55,4.3,.18,0,0,N*1.05));for(let Y=0;Y<3;Y++)q.add(z(O.bone,e.bone,N*(.95+Y*.55),-.1-Y*.55,.12,.14,2.6+Y*.4,.14,.05,0,-N*(1.75+Y*.12)));v.push({pivot:q,side:N})}let E=new Be;i.add(E);let m=Wt(2.6,.5,1.7,.95),f=Wt(1.6,.8,2.8,.7);E.add(z(O.torus,m,0,2.55,0,2.5,2.5,2.5,Math.PI/2,0,0)),E.add(z(O.torus,f,0,2.85,0,1.95,1.95,1.95,Math.PI/2+.28,.4,0));let b=[];for(let N=0;N<7;N++){let q=N/7*In,Y=2.05,J=z(O.spike,e.bone,Math.cos(q)*Y,3.15+N%2*.15,Math.sin(q)*Y,.46,1.9+N%3*.2,.46,Math.sin(q)*.52,0,-Math.cos(q)*.52);E.add(J),b.push(J)}let T=Wt(1.4,.55,2.4,.55),M=z(O.torus,T,0,.1,-1.6,4.2,4.2,4.2,.12,.15,.3);i.add(M);let R=new Be;R.position.set(0,1.42,1.72),i.add(R),R.add(z(O.icoHi,e.bone,0,0,0,1.25,1.65,.72,.06,.1,0)),R.add(z(O.sphere,e.void,-.32,.2,.3,.42,.48,.28)),R.add(z(O.sphere,e.void,.32,.2,.3,.42,.48,.28));let I=Wt(n.eye[0],n.eye[1],n.eye[2],1);R.add(z(O.sphere,I,-.32,.19,.4,.14,.16,.08)),R.add(z(O.sphere,I,.32,.19,.4,.14,.16,.08)),R.add(z(O.box,e.void,-.34,-.3,.32,.06,.95,.04,0,0,.05)),R.add(z(O.box,e.void,.34,-.3,.32,.06,.95,.04,0,0,-.05));let x=new Be;x.position.set(-.08,-.22,.34),R.add(x);let C=new Be;C.position.set(.08,-.22,.34),R.add(C),x.add(z(O.bone,e.bone,-.04,-.36,0,.16,.82,.12,.1,0,.05)),C.add(z(O.bone,e.bone,.04,-.36,0,.16,.82,.12,.1,0,-.05));for(let N=0;N<2;N++){let q=-.26-N*.26;x.add(z(O.spike,e.bone,.07,q,.02,.075,.22,.075,0,0,-Math.PI/2+.12)),C.add(z(O.spike,e.bone,-.07,q,.02,.075,.22,.075,0,0,Math.PI/2-.12))}let F=[];for(let N of[-1,1]){let q=new Be;q.position.set(N*1.7,.45,.5),i.add(q),q.add(z(O.bone,e.skin,N*.38,-.8,.3,.55,2.1,.55,0,0,Math.PI+N*.36)),q.add(z(O.limb,e.bone,N*1.1,-2,.75,.55,2.3,.4,Math.PI-.35,0,N*.15)),q.add(z(O.spike,e.bone,N*.82,-1.95,.85,.2,1.3,.2,Math.PI-.25,0,N*.25)),q.add(z(O.spike,e.bone,N*1.38,-2,.8,.2,1.3,.2,Math.PI-.25,0,N*.05)),F.push(q)}let B=[];for(let N=0;N<6;N++){let q=N/6*In+.3,Y=z(O.tentacle,e.cloth,Math.cos(q)*1.1,-1.7,Math.sin(q)*1,1.5,1.7,1.5,Math.cos(q)*.3,q,Math.sin(q)*.3);i.add(Y),B.push(Y)}let X=z(O.tatterWide,e.cloth,0,.9,0,1.8,3.2,1.8,0,.4,0);i.add(X);let ie=Md(i,[[2.6,.5,1.9],[.5,1.8,2.8],[2.8,1.7,.5],[2.2,.4,2.8]],O.octa,.42,1.25,.42),he=fh(i,n);return{group:t,root:i,stage:3,body:r,bodyMat:s,inner:o,core:c,coreMat:l,coreInner:u,coreInnerMat:h,sprite:d,light:p,crownG:E,crownMat:m,crownMat2:f,halo:M,haloMat:T,spikes:b,wings:v,faceG:R,jawL:x,jawR:C,arms:F,tendrils:B,robe:X,shards:ie,floorRing:he.floorRing,ringMat:he.ringMat,accentMats:[I],accentDimMats:[f,T]}}function QM(n){return n===1?ZM():n===2?JM():n===3?$M():KM()}function bd(n,e={}){let t=(e.stage|0)===1?1:(e.stage|0)===2?2:(e.stage|0)===3?3:0,i=t,s=QM(i);s.group.position.copy(n);let r=e.hp??4200,o={type:"boss",name:YM[i],stage:t,stageName:Lm[i],hpMax:r,hp:r,group:s.group,root:s.root,parts:s,pos:n.clone(),yaw:0,spawnT:1.4,spawnDur:1.4,age:0,phase:1,flash:0,flashDur:.1,dead:!1,dying:!1,removeT:0,remove:!1,invuln:2.2,shield:!1,critMult:1.35,radius:2.1,color:xd[i][1].fx,scoreValue:5e3,orbitAngle:Math.atan2(n.z,n.x),orbitDir:Math.random()<.5?-1:1,orbitR:15.5,orbitSpeed:.15,volleyT:1.6,radialT:4.5,summonT:7,hazardT:5,beamT:6.5,teleportT:Mi(8,11),anim:0,isBoss:!0,spheres:[{oy:0,r:2.15},{oy:.15,r:.88,oz:1.55,crit:!0}]};return o.group.scale.setScalar(.01),o}function jM(n,e,t){let i=t.playerPos,s=n.parts;if(n.age+=e,n.anim+=e,n.spawnT>0){n.spawnT-=e;let m=Rs(1-n.spawnT/n.spawnDur,0,1),f=1-Math.pow(1-m,3);n.group.scale.setScalar(.12+f*.88),n.group.rotation.y=Math.atan2(i.x-n.pos.x,i.z-n.pos.z),n.yaw=n.group.rotation.y,Zo(n,e,1);return}n.invuln=Math.max(0,n.invuln-e);let r=zm(n),o=n.hp/n.hpMax,a=o<=.33?3:o<=.66?2:1;if(a>n.phase){n.phase=a,n.invuln=1.9,n.volleyT=1.5,n.radialT=2.2,n.summonT=1.2,n.hazardT=1.8,n.beamT=2.4,n.teleportT=3.5;let m=r[n.phase];t.fx?.explosion(n.group.position.clone(),m.fx,{scale:2.4}),t.fx?.ring(n.group.position.clone(),m.fx,{billboard:!0,from:1,to:16,life:.9,intensity:1.6}),t.shake?.(1.1),t.sfx?.("boss_phase",{phase:n.phase}),t.onBossPhase?.(n.phase,n),t.summon?.("wraith",n.phase>=3?3:2)}if(n.orbitSpeed=n.phase===3?.3:n.phase===2?.22:.14,n.orbitR=n.phase===3?12.4:n.phase===2?13.8:15.5,n.orbitAngle+=n.orbitDir*n.orbitSpeed*e,n.teleportT-=e,n.teleportT<=0){n.teleportT=n.phase===3?4.5:6.5,n.orbitDir*=-1,n.orbitAngle+=Mi(.9,1.7)*n.orbitDir;let m=n.group.position.clone();t.fx?.explosion(m,r[n.phase].fx,{scale:1.5}),t.sfx?.("boss_blink")}let c=5.3+Math.sin(n.age*1.1)*.45,l=Math.cos(n.orbitAngle)*n.orbitR,u=Math.sin(n.orbitAngle)*n.orbitR,h=1-Math.exp(-e*1.8);n.pos.x+=(l-n.pos.x)*h,n.pos.z+=(u-n.pos.z)*h,n.pos.y+=(c-n.pos.y)*h,n.group.position.copy(n.pos);let p=Math.atan2(i.x-n.pos.x,i.z-n.pos.z)-n.yaw;for(;p>Math.PI;)p-=In;for(;p<-Math.PI;)p+=In;if(n.yaw+=p*Math.min(1,e*3.2),n.group.rotation.y=n.yaw,n.dead){Zo(n,e,0);return}let v=new D(n.pos.x,n.pos.y+.15,n.pos.z).addScaledVector(new D(Math.sin(n.yaw),0,Math.cos(n.yaw)),2),E=new D(i.x,1.35,i.z);if(n.volleyT-=e,n.volleyT<=0){n.volleyT=n.phase===3?.95:n.phase===2?1.3:1.65;let m=n.phase===3?5:n.phase===2?4:3,f=E.clone().sub(v).normalize();for(let b=0;b<m;b++){let T=(b-(m-1)/2)*.13,M=f.clone().applyAxisAngle(new D(0,1,0),T);t.fireBolt(v.clone(),M,{speed:n.phase===3?15:n.phase===2?13.5:12,damage:n.phase===3?14:n.phase===2?12:10,color:r[n.phase].fx,radius:.34,kind:"boss"})}t.sfx?.("boss_volley",{phase:n.phase}),n.armKick=1}if(n.armKick=Math.max(0,(n.armKick??0)-e*2.5),n.phase>=2&&(n.radialT-=e,n.radialT<=0)){n.radialT=n.phase===3?3.8:5.2;let m=n.phase===3?20:14,f=Mi(0,In),b=r[n.phase].fx;for(let T=0;T<m;T++){let M=f+T/m*In,R=new D(n.pos.x+Math.cos(M)*2.2,1.35+Mi(-.1,.25),n.pos.z+Math.sin(M)*2.2),I=new D(Math.cos(M),0,Math.sin(M));t.fireBolt(R,I,{speed:n.phase===3?7.5:6.2,damage:n.phase===3?11:9,color:b,radius:.3,kind:"boss"})}t.fx?.ring(new D(n.pos.x,1.3,n.pos.z),b,{billboard:!0,from:1,to:9,life:.45,intensity:1.3}),t.sfx?.("boss_ring")}if(n.summonT-=e,n.summonT<=0&&(n.summonT=n.phase===3?8.5:n.phase===2?10.5:13,n.phase===1?t.summon?.("wraith",2):n.phase===2?(t.summon?.("wraith",2),t.summon?.("stalker",1)):(t.summon?.("wraith",2),t.summon?.("stalker",2),t.summon?.("bulwark",1)),t.sfx?.("boss_summon")),n.phase>=2&&(n.hazardT-=e,n.hazardT<=0)){n.hazardT=n.phase===3?3.6:5;let m=n.phase===3?5:3,f=r[n.phase].fx;for(let b=0;b<m;b++){let T=i.x,M=i.z;if(b>0){let R=Mi(0,In),I=Mi(2.5,7.5);T=Rs(i.x+Math.cos(R)*I,-Es+2,Es-2),M=Rs(i.z+Math.sin(R)*I,-Es+2,Es-2)}t.hazard?.(T,M,{radius:2.5,delay:1.05-b*.07,damage:n.phase===3?24:20,color:f})}t.sfx?.("boss_fissure")}if(n.phase>=2&&(n.beamT-=e,n.beamT<=0)){n.beamT=n.phase===3?4.8:7;let m=E.clone().sub(v).normalize(),f=n.phase===3?3:2;for(let b=0;b<f;b++){let T=(b-(f-1)/2)*.24,M=m.clone().applyAxisAngle(new D(0,1,0),T);t.bossBeam?.(v.clone(),M,{damage:n.phase===3?26:22,charge:.72,life:.34,radius:.5,color:r[n.phase].fx,phase:n.phase})}t.sfx?.("boss_beam_charge")}Zo(n,e,1)}function Zo(n,e,t){let i=n.parts,s=n.age,r=n.phase,o=n.armKick??0;i.root.position.y=Math.sin(s*1.25)*.18,i.root.rotation.y=Math.sin(s*.5)*.07,i.core.rotation.y+=e*1.2,i.core.rotation.z+=e*.5,i.coreInner.rotation.y-=e*2,i.coreInner.scale.setScalar(.5+Math.sin(s*5.2)*.07);let a=.86+Math.sin(s*3.2)*.14;if(i.stage===0){i.crownG.rotation.y+=e*(.35+(r-1)*.22),i.crownG.rotation.z=Math.sin(s*.8)*.05,i.halo.rotation.z+=e*.16;for(let l=0;l<i.veils.length;l++){let u=i.veils[l];u.pivot.rotation.x=Math.sin(s*1.7+u.ph)*.1+o*.06,u.pivot.rotation.z=Math.cos(s*1.3+u.ph)*.08}for(let l=0;l<i.lanterns.length;l++){let u=i.lanterns[l];u.pivot.rotation.z=Math.sin(s*1+u.ph)*.16,u.pivot.rotation.x=Math.cos(s*.8+u.ph)*.1}for(let l=0;l<i.wings.length;l++){let u=i.wings[l],h=.25+Math.sin(s*.9+l*.8)*.07-o*.14;u.pivot.rotation.z=u.side*(h+.15),u.pivot.rotation.y=u.side*(.18+Math.sin(s*.7+l)*.05),u.pivot.rotation.x=Math.sin(s*1.1+l*.5)*.06}i.faceG.rotation.z=Math.sin(s*17)*.018+Math.sin(s*2.1)*.02,i.faceG.rotation.y=Math.sin(s*.9)*.08+js(s*.5)*.09,i.faceG.position.y=1.42+Math.sin(s*1.6)*.03;let c=.06+Math.max(0,Math.sin(s*1.3+.6))*.18+o*.3;i.jawL.rotation.z=c,i.jawR.rotation.z=-c,i.jawL.rotation.x=Math.sin(s*3.1)*.03,i.jawR.rotation.x=-Math.sin(s*2.7)*.03;for(let l=0;l<i.tendrils.length;l++){let u=i.tendrils[l];u.rotation.x=Math.sin(s*1.2+l*1.1)*.14,u.rotation.z=Math.cos(s*.9+l*.7)*.14}i.robe.rotation.z=Math.sin(s*.8+.5)*.04,i.robe.rotation.x=Math.sin(s*.6)*.03,i.body.rotation.y=Math.sin(s*.45)*.04,i.body.scale.set(3.3,3.6+Math.sin(s*1.25)*.06,2.9)}else if(i.stage===1){i.moonG.rotation.z+=e*.05,i.moonG.scale.setScalar(1+Math.sin(s*1.7)*.03),i.faceG.rotation.z=Math.sin(s*15)*.02+Math.sin(s*2.3)*.02,i.faceG.rotation.y=Math.sin(s*.75)*.1+js(s*.45)*.1;let c=.08+Math.max(0,Math.sin(s*1.25+.5))*.22+o*.34;i.jawL.rotation.z=c,i.jawR.rotation.z=-c,i.jawL.rotation.x=Math.sin(s*2.9)*.03,i.jawR.rotation.x=-Math.sin(s*2.5)*.03;for(let l=0;l<i.antlers.length;l++){let u=i.antlers[l];u.pivot.rotation.z=Math.sin(s*.7+l*1.6)*.04,u.pivot.rotation.x=Math.sin(s*.9+l)*.03}for(let l=0;l<i.chains.length;l++)i.chains[l].rotation.z=Math.sin(s*1.5+l*1.4)*.22,i.chains[l].rotation.x=Math.sin(s*1.1+l*.6)*.12;for(let l=0;l<i.censers.length;l++){let u=i.censers[l];u.pivot.rotation.z=Math.sin(s*1.3+u.ph)*.3,u.pivot.rotation.x=Math.cos(s*1+u.ph)*.14}for(let l=0;l<i.tendrils.length;l++){let u=i.tendrils[l];u.rotation.x=Math.sin(s*1+l*1.2)*.12,u.rotation.z=Math.cos(s*.85+l*.8)*.12}i.robe.rotation.z=Math.sin(s*.7+.6)*.035,i.robe.rotation.x=Math.sin(s*.55)*.025,i.cape.rotation.z=Math.sin(s*.65+1.2)*.06,i.cape.rotation.x=Math.sin(s*.5+.4)*.04,i.stole.rotation.z=Math.sin(s*.9)*.05,i.body.rotation.y=Math.sin(s*.4)*.04,i.body.scale.set(2.9,3.3+Math.sin(s*1.15)*.06,2.5)}else if(i.stage===2){for(let l=0;l<i.eyeStalks.length;l++){let u=i.eyeStalks[l],h=js(s*.9+u.ph);u.pivot.rotation.x=u.rx+Math.sin(s*1.2+u.ph)*.12+h*.16,u.pivot.rotation.z=u.rz+Math.cos(s*.9+u.ph)*.1,u.eye.scale.setScalar(u.eyeBase*(1+Math.sin(s*2.6+u.ph)*.06))}for(let l=0;l<i.bodyEyes.length;l++){let u=i.bodyEyes[l],h=js(s*1.1+l*1.7);u.eye.scale.set(u.base*(1+h*.12),u.base*.82*(1-h*.1),u.base*.55),u.pupil.position.x=u.eye.position.x+Math.sin(s*.9+l)*.05}i.crownEye.scale.set(.9+Math.sin(s*2.2)*.06,.72+Math.cos(s*1.8)*.05,.5),i.crownPupil.position.x=Math.sin(s*1.3)*.08;let c=.16+Math.max(0,Math.sin(s*1.5))*.12+o*.3;i.mawUpper.rotation.x=-c,i.mawLower.rotation.x=c;for(let l=0;l<i.tumors.length;l++){let u=i.tumors[l];u.mesh.scale.setScalar(u.base*(1+Math.sin(s*1.7+l*2.1)*.06))}for(let l=0;l<i.tentacles.length;l++){let u=i.tentacles[l];u.rotation.x=Math.sin(s*.9+l*.9)*.16,u.rotation.z=Math.cos(s*.8+l*.7)*.16}i.body.rotation.y=Math.sin(s*.4)*.04,i.body.scale.set(3.9,4+Math.sin(s*1.1)*.07,3.3)}else if(i.stage===3){i.crownG.rotation.y+=e*(.35+(r-1)*.22),i.crownG.rotation.z=Math.sin(s*.8)*.05,i.halo.rotation.z+=e*.16;for(let l=0;l<i.wings.length;l++){let u=i.wings[l],h=.25+Math.sin(s*.9+l*.8)*.07-o*.14;u.pivot.rotation.z=u.side*(h+.15),u.pivot.rotation.y=u.side*(.18+Math.sin(s*.7+l)*.05),u.pivot.rotation.x=Math.sin(s*1.1+l*.5)*.06}i.faceG.rotation.z=Math.sin(s*17)*.018+Math.sin(s*2.1)*.02,i.faceG.rotation.y=Math.sin(s*.9)*.08+js(s*.5)*.09,i.faceG.position.y=1.42+Math.sin(s*1.6)*.03;let c=.06+Math.max(0,Math.sin(s*1.3+.6))*.18+o*.3;i.jawL.rotation.z=c,i.jawR.rotation.z=-c,i.jawL.rotation.x=Math.sin(s*3.1)*.03,i.jawR.rotation.x=-Math.sin(s*2.7)*.03;for(let l=0;l<i.tendrils.length;l++){let u=i.tendrils[l];u.rotation.x=Math.sin(s*1.2+l*1.1)*.14,u.rotation.z=Math.cos(s*.9+l*.7)*.14}i.robe.rotation.z=Math.sin(s*.8+.5)*.04,i.robe.rotation.x=Math.sin(s*.6)*.03,i.body.rotation.y=Math.sin(s*.45)*.04,i.body.scale.set(3.3,3.6+Math.sin(s*1.25)*.06,2.9)}if(t){let c=zm(n)[r],l=n.flash>0?n.flash/n.flashDur:0;i.coreMat.color.setRGB(Ji(c.core[0],3.4,l),Ji(c.core[1],3.4,l),Ji(c.core[2],3.4,l)),i.sprite.material.color.setRGB(c.core[0],c.core[1],c.core[2]),i.sprite.material.opacity=.66+Math.sin(s*3.2)*.12,i.light.color.setHex(c.light),i.light.intensity=190*a+o*160,i.bodyMat.emissive.setHex(c.body),i.bodyMat.emissiveIntensity=.45+r*.22+l*1.2,i.crownMat&&i.crownMat.color.setRGB(c.core[0],c.core[1],c.core[2]),i.crownMat2&&i.crownMat2.color.setRGB(c.core[0]*.6,c.core[1]*.6,c.core[2]*.6),i.haloMat&&i.haloMat.color.setRGB(c.core[0]*.5,c.core[1]*.5+.15,c.core[2]*.85),i.moonMat&&i.moonMat.color.setRGB(c.core[0]*.7,c.core[1]*.7,c.core[2]*.7),i.ringMat.color.setRGB(c.core[0]*.65,c.core[1]*.65,c.core[2]*.65),i.ringMat.opacity=.45+Math.sin(s*2.5)*.12;for(let u=0;u<i.accentMats.length;u++){let h=i.accentMats[u];h.userData.baseRGB||(h.userData.baseRGB=[h.color.r,h.color.g,h.color.b]);let d=h.userData.baseRGB,p=(.8+Math.sin(s*3.4+u*1.7)*.2)*(1+l*.5);h.color.setRGB(d[0]*p,d[1]*p,d[2]*p)}for(let u=0;u<i.accentDimMats.length;u++){let h=i.accentDimMats[u];h.userData.baseRGB||(h.userData.baseRGB=[h.color.r,h.color.g,h.color.b]);let d=h.userData.baseRGB,p=(.85+Math.sin(s*1.9+u)*.15)*(1+l*.4);h.color.setRGB(d[0]*p,d[1]*p,d[2]*p)}n.flash>0&&(n.flash=Math.max(0,n.flash-e))}else i.coreMat.color.setRGB(3.4,2.4,2.8),i.coreMat.color.multiplyScalar(.65+Math.random()*.6),i.sprite.material.opacity=.5+Math.random()*.4,i.light.intensity=Math.random()*520,i.root.rotation.z+=e*.25,i.arms[0].rotation.z-=e*.6,i.arms[1].rotation.z+=e*.6,n.group.position.y-=e*.35,n.group.scale.setScalar(Math.max(.25,n.group.scale.x-e*.035));i.arms[0].rotation.z=-.35-Math.sin(s*1.5)*.15-o*.5,i.arms[1].rotation.z=.35+Math.sin(s*1.5)*.15+o*.5,i.arms[0].rotation.x=Math.sin(s*1.1)*.1,i.arms[1].rotation.x=-Math.sin(s*1.1)*.1,i.arms[0].rotation.y=Math.sin(s*.8+.6)*.12,i.arms[1].rotation.y=-Math.sin(s*.8+.6)*.12;for(let c of i.shards)c.angle+=e*c.speed,c.mesh.position.set(Math.cos(c.angle)*c.radius,c.y+Math.sin(s*1.4+c.angle)*.45,Math.sin(c.angle)*c.radius),c.mesh.rotation.x+=e*c.spin,c.mesh.rotation.y+=e*c.spin*.7}var Y3=new D;function km(n,e,t){for(let i of n){if(i.type==="boss"){i.dead?(i.age+=e,i.removeT-=e,Zo(i,e,0),i.removeT<=0&&!i.keepDying&&(i.remove=!0)):jM(i,e,t),i.flash>0&&(i.flash=Math.max(0,i.flash-e));continue}if(i.dead){i.removeT-=e;let s=Rs(i.removeT/.34,0,1);i.group.scale.setScalar(Math.max(.001,s)),i.root.rotation.y+=e*9,i.root.rotation.z+=e*(i.type==="bulwark"?.7:2.4),i.root.rotation.x-=e*.9,i.group.position.y-=e*.6,i.removeT<=0&&(i.remove=!0);continue}XM(i,e,t)}for(let i=0;i<n.length;i++){let s=n[i];if(!(s.dead||s.spawnT>0||s.type==="boss"))for(let r=i+1;r<n.length;r++){let o=n[r];if(o.dead||o.spawnT>0||o.type==="boss")continue;let a=o.pos.x-s.pos.x,c=o.pos.z-s.pos.z,l=s.radius+o.radius,u=a*a+c*c;if(u<l*l&&u>1e-6){let h=Math.sqrt(u),d=(l-h)*.5,p=a/h*d,v=c/h*d,E=o.type==="bulwark"?.2:1,m=s.type==="bulwark"?.2:1;s.pos.x-=p*E,s.pos.z-=v*E,o.pos.x+=p*m,o.pos.z+=v*m,s.group.position.x=s.pos.x,s.group.position.z=s.pos.z,o.group.position.x=o.pos.x,o.group.position.z=o.pos.z}}}}function Im(n,e,t){let i=e-n;for(;i>Math.PI;)i-=In;for(;i<-Math.PI;)i+=In;return n+i*t}function Hm(n,e){let t=Math.min(1,e*14),i=Math.min(1,e*12);for(let s of n)if(!(!s||!s.group)){if(s.netAge!==void 0?s.age=s.netAge:s.age+=e,s.netPhase!==void 0&&(s.phase=s.netPhase),s.netFlash>0?(s.flash=s.netFlash,s.flashDur=.09):s.netFlash!==void 0?s.flash=0:s.flash>0&&(s.flash=Math.max(0,s.flash-e)),s.netState!==void 0&&(s.state=s.netState),s.netStateT!==void 0&&(s.stateT=s.netStateT),s.type==="boss"?(!s.dead&&s.netX!==void 0&&(s.group.position.x+=(s.netX-s.group.position.x)*t,s.netY!==void 0&&(s.group.position.y+=(s.netY-s.group.position.y)*t),s.group.position.z+=(s.netZ-s.group.position.z)*t),s.netYaw!==void 0&&(s.group.rotation.y=Im(s.group.rotation.y,s.netYaw,i),s.yaw=s.group.rotation.y)):s.dead||(s.netX!==void 0&&(s.group.position.x+=(s.netX-s.group.position.x)*t,s.group.position.z+=(s.netZ-s.group.position.z)*t,s.pos.x=s.netX,s.pos.z=s.netZ),s.netY!==void 0?s.group.position.y+=(s.netY-s.group.position.y)*t:s.spawnT<=0&&(s.group.position.y=0),s.netYaw!==void 0&&(s.group.rotation.y=Im(s.group.rotation.y,s.netYaw,i),s.yaw=s.group.rotation.y)),s.spawnT>0){s.spawnT=Math.max(0,s.spawnT-e);let r=Rs(1-s.spawnT/s.spawnDur,0,1),o=1-Math.pow(1-r,3);s.type==="boss"?(s.group.scale.setScalar(.12+o*.88),Zo(s,e,1)):(s.group.scale.setScalar(.05+o*.95),s.parts.root.position.y=(1-r)*-.8,hh(s,e,r));continue}s.type==="boss"?Zo(s,e,s.dead?0:1):(Om(s,e,null,s.netMoving??1),hh(s,e,1))}}var eb="wss://broker.emqx.io:8084/mqtt";var tb={1:"unacceptable protocol version",2:"identifier rejected",3:"server unavailable",4:"bad user name or password",5:"not authorized"},Sd=new TextEncoder,nb=new TextDecoder("utf-8",{fatal:!0}),ib=new TextDecoder("utf-8"),sb=new Uint8Array([192,0]),rb=new Uint8Array([224,0]);function xh(n){let e=0;for(let s of n)e+=s.length;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.length;return t}function ob(n){if(!(n>=0)||n>268435455)throw new Error("MQTT packet too large");let e=[],t=n;do{let i=t%128;t=Math.floor(t/128),t>0&&(i|=128),e.push(i)}while(t>0);return e}function mh(n,e){let t=xh(e);return xh([new Uint8Array([n,...ob(t.length)]),t])}function gh(n){let e=Sd.encode(String(n));if(e.length>65535)throw new Error("MQTT string field too long");return xh([new Uint8Array([e.length>>8,e.length&255]),e])}function Gm(n={}){let e=n.url||eb,t=String(n.clientId??"");if(!t)throw new Error("createMqttClient: opts.clientId is required");let i=Math.max(0,Math.min(65535,Math.floor(n.keepalive??30))),s=Math.max(0,Math.floor(n.connectTimeout??1e4)),r=typeof n.onStatus=="function"?n.onStatus:null,o=typeof n.onMessage=="function"?n.onMessage:null,a=mh(16,[new Uint8Array([0,4,77,81,84,84,4,2,i>>8,i&255]),gh(t)]),c=null,l="idle",u=!1,h=null,d=null,p=null,v=new Uint8Array(0),E=1,m=new Map,f=new Map;function b(Z,le){if(r)try{r(Z,le)}catch{}}function T(Z,le){l=Z,b(Z,le)}function M(){let Z,le;return{promise:new Promise((W,pe)=>{Z=W,le=pe}),resolve:Z,reject:le}}function R(){d!==null&&(clearTimeout(d),d=null),p!==null&&(clearTimeout(p),p=null)}function I(Z){let le=Z instanceof Error?Z:new Error(String(Z)),$=h;h=null,$&&$.reject(le);for(let W of m.values())W.reject(le);m.clear();for(let W of f.values())W.reject(le);f.clear()}function x(Z){try{Z.close()}catch{}}function C(Z){if(!c||c.readyState!==1)return!1;try{return c.send(Z),!0}catch{return!1}}function F(Z,le){Z===c&&(u=!1,R(),v=new Uint8Array(0),l="error",I(new Error(le)),b("error",le))}function B(Z,le){F(Z,le),x(Z)}function X(Z){if(p!==null&&(clearTimeout(p),p=null),i<=0)return;let le=i*1e3*.6,$=()=>{p=null,!(Z!==c||!u)&&(C(sb),p=setTimeout($,le))};p=setTimeout($,le)}function ie(){let Z=E;return E=E>=65535?1:E+1,Z}function he(Z,le,$,W){switch(le){case 2:{if(W.length<2)throw new Error("short CONNACK");let pe=W[1];if(pe!==0){let ye=tb[pe]||"unknown reason";I(new Error("CONNACK refused: "+ye)),F(Z,"CONNACK refused: "+ye+" (code "+pe+")"),x(Z);return}let te=h;if(!te)return;h=null,d!==null&&(clearTimeout(d),d=null),u=!0,X(Z),l="connected",te.resolve(),b("connected");return}case 3:{let pe=$>>1&3;if(W.length<2)throw new Error("short PUBLISH");let ye=2+(W[0]<<8|W[1]);if(ye>W.length)throw new Error("short PUBLISH topic");let ke=ib.decode(W.subarray(2,ye));if(pe>0){if(ye+2>W.length)throw new Error("short PUBLISH packet id");let ot=W[ye]<<8|W[ye+1];ye+=2,C(pe===1?new Uint8Array([64,2,ot>>8,ot&255]):new Uint8Array([80,2,ot>>8,ot&255]))}let nt=W.slice(ye),Gt;try{Gt=nb.decode(nt)}catch{Gt=nt}if(o)try{o(ke,Gt)}catch{}return}case 6:{if(W.length>=2){let pe=W[0]<<8|W[1];C(new Uint8Array([112,2,pe>>8,pe&255]))}return}case 9:{if(W.length<2)throw new Error("short SUBACK");let pe=W[0]<<8|W[1],te=m.get(pe);if(!te)return;m.delete(pe),(W.length>=3?W[2]:0)===128?te.reject(new Error("SUBSCRIBE rejected by broker (0x80)")):te.resolve();return}case 11:{if(W.length<2)return;let pe=W[0]<<8|W[1],te=f.get(pe);te&&(f.delete(pe),te.resolve());return}default:return}}function N(Z){let le=0;for(;!(v.length-le<2);){let $=0,W=1,pe=le+1,te=!1;for(let nt=0;nt<4&&!(pe>=v.length);nt++){let Gt=v[pe++];if($+=(Gt&127)*W,W*=128,(Gt&128)===0){te=!0;break}}if(!te){if(pe-le-1>=4){B(Z,"malformed remaining length");return}break}if(v.length-pe<$)break;let ye=v[le],ke=v.subarray(pe,pe+$);le=pe+$;try{he(Z,ye>>4,ye&15,ke)}catch(nt){B(Z,"bad packet: "+(nt&&nt.message?nt.message:nt));return}if(Z!==c)return}le>0&&(v=v.slice(le))}function q(Z,le){Z!==c||l==="error"||l==="closed"||!le.length||(v=v.length?xh([v,le]):le,N(Z))}function Y(){if(u)return Promise.resolve();if(h)return h.promise;if(c){let W=c;c=null,x(W)}R(),v=new Uint8Array(0),T("connecting");let Z=M();h=Z;let le;try{le=new WebSocket(e,["mqtt"]),le.binaryType="arraybuffer"}catch(W){h=null,l="error";let pe=new Error("websocket create failed: "+(W&&W.message?W.message:W));return b("error",pe.message),Promise.reject(pe)}c=le,le.onopen=()=>{le!==c||l!=="connecting"||(T("open"),!(le!==c||l!=="open")&&(C(a)||(F(le,"failed to send CONNECT"),x(le))))};let $=Promise.resolve();return le.onmessage=W=>{if(le!==c)return;let pe=W.data;$=$.then(async()=>{if(le!==c)return;let te=null;typeof pe=="string"?te=Sd.encode(pe):pe instanceof ArrayBuffer?te=new Uint8Array(pe):ArrayBuffer.isView(pe)?te=new Uint8Array(pe.buffer,pe.byteOffset,pe.byteLength):pe&&typeof pe.arrayBuffer=="function"&&(te=new Uint8Array(await pe.arrayBuffer())),te&&q(le,te)}).catch(te=>{le===c&&B(le,"message handling failed: "+(te&&te.message?te.message:te))})},le.onerror=W=>{if(le!==c)return;let pe=W&&(W.message||W.error&&W.error.message)||"websocket error";F(le,pe),x(le)},le.onclose=W=>{if(le!==c)return;u=!1,R(),v=new Uint8Array(0),c=null;let pe="websocket closed"+(W&&W.code?" (code "+W.code+")":"")+(W&&W.reason?": "+W.reason:"");I(new Error(pe)),l!=="closed"&&(l="closed",b("closed",pe))},s>0&&(d=setTimeout(()=>{d=null,!(le!==c||u||l==="error"||l==="closed")&&(F(le,"connect timeout after "+s+"ms"),x(le))},s)),Z.promise}function J(Z){if(!u||!c)return Promise.reject(new Error("not connected"));if(typeof Z!="string"||!Z.length)return Promise.reject(new Error("subscribe: topic is required"));let le,$=ie();try{le=mh(130,[new Uint8Array([$>>8,$&255]),gh(Z),new Uint8Array([0])])}catch(pe){return Promise.reject(pe)}let W=M();return m.set($,W),C(le)?W.promise:(m.delete($),Promise.reject(new Error("subscribe: send failed")))}function oe(Z){if(!u||!c)return Promise.reject(new Error("not connected"));if(typeof Z!="string"||!Z.length)return Promise.reject(new Error("unsubscribe: topic is required"));let le,$=ie();try{le=mh(162,[new Uint8Array([$>>8,$&255]),gh(Z)])}catch(pe){return Promise.reject(pe)}let W=M();return f.set($,W),C(le)?W.promise:(f.delete($),Promise.reject(new Error("unsubscribe: send failed")))}function ae(Z,le){try{if(!u||typeof Z!="string"||!Z.length)return!1;let $;if(le==null)$=new Uint8Array(0);else if(typeof le=="string")$=Sd.encode(le);else if(le instanceof Uint8Array)$=le;else return!1;return C(mh(48,[gh(Z),$]))}catch{return!1}}function ne(){let Z=c;if(c=null,R(),u=!1,v=new Uint8Array(0),Z){if(Z.readyState===1)try{Z.send(rb)}catch{}x(Z)}I(new Error("disconnected")),l!=="closed"&&(l="closed",b("closed","disconnect"))}return{connect:Y,subscribe:J,unsubscribe:oe,publish:ae,disconnect:ne,get connected(){return u},get status(){return l},get clientId(){return t}}}var ab="dawnbreak/coop/v3/",Vm="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function wd(){let n="";for(let e=0;e<5;e++)n+=Vm[Math.random()*Vm.length|0];return n}function Bl(n){let e=String(n||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5);return e.length===5?e:""}function Wm(n){let e="abcdefghijkmnpqrstuvwxyz23456789",t="";for(let i=0;i<n;i++)t+=e[Math.random()*e.length|0];return t}function Ed(n){n=n||{};let e=n.role==="guest"?"guest":"host",t=Bl(n.room)||wd(),i=String(n.name||(e==="host"?"\u5B88\u591C\u4EBA":"\u540C\u884C\u8005")).slice(0,14),s=ab+t,r=s+(e==="host"?"/g":"/h"),o=s+(e==="host"?"/h":"/g"),a=Wm(8),c=(Y,J)=>{try{n.onStatus&&n.onStatus(Y,J||"")}catch{}},l=Y=>{try{n.onPeer&&n.onPeer(Y,R.peer)}catch{}},u=Y=>{try{n.onMessage&&n.onMessage(Y)}catch{}},h=null,d=!1,p=!1,v=!1,E=null,m=null,f="",b="",T=0,M=0,R={role:e,room:t,name:i,status:"idle",connected:!1,peerConnected:!1,peer:null,error:"",start:N,send:X,close:q,clientId:""};function I(Y){R.status!==Y&&(R.status=Y,c(Y))}function x(Y,J){f=Y,b=J||"\u540C\u884C\u8005",T=Date.now(),R.peer={id:Y,name:b},R.peerConnected||(R.peerConnected=!0,l(!0)),c("paired")}function C(){let Y=R.peerConnected;f="",b="",R.peer=null,R.peerConnected=!1,Y&&l(!1)}function F(){!d||E||(E=setTimeout(()=>{E=null,d&&he()},1800))}function B(Y,J){let oe=null;try{oe=JSON.parse(typeof J=="string"?J:new TextDecoder().decode(J))}catch{return}if(!(!oe||typeof oe!="object"||typeof oe.t!="string"||oe.from===a)){if(oe.t==="host"&&e==="guest"){f||(b=oe.n||b,c("hostSeen"));return}if(oe.t==="join"&&e==="host"){f?f===oe.from&&(T=Date.now(),X({t:"welcome",n:i})):(x(oe.from,oe.n),X({t:"welcome",n:i}));return}if(oe.t==="welcome"&&e==="guest"){f?f===oe.from&&(T=Date.now()):(x(oe.from,oe.n),X({t:"ack",n:i}));return}if(oe.t==="ack"&&e==="host"){T=Date.now();return}if(oe.t==="ping"){oe.from===f&&(T=Date.now(),X({t:"pong"}));return}if(oe.t==="pong"){oe.from===f&&(T=Date.now());return}if(oe.t==="bye"){oe.from===f&&(C(),c("peer-left"));return}if(oe.t==="busy"){c("busy");return}oe.from===f&&(T=Date.now(),u(oe))}}function X(Y){if(!h||!R.connected)return!1;Y.from=a;try{return h.publish(o,JSON.stringify(Y))}catch{return!1}}function ie(){if(!d||!R.connected)return;let Y=Date.now();if(!R.peerConnected){Y-M>900&&(M=Y,X(e==="host"?{t:"host",n:i}:{t:"join",n:i}));return}Y-M>1e3&&(M=Y,X({t:"ping"})),Y-T>6e3&&(C(),c("peer-timeout"))}function he(){if(!d||p||h&&(R.status==="connecting"||R.status==="open"||R.status==="ready"))return;p=!0,R.error="",R.clientId="db"+(e==="host"?"h":"g")+Wm(11),I("connecting");try{h&&h.disconnect()}catch{}let Y=Gm({clientId:R.clientId,keepalive:25,connectTimeout:9e3,onStatus:function(J,oe){Y===h&&(J==="closed"||J==="error"?(R.connected=!1,C(),R.status=J==="error"?"error":"closed",R.error=oe||"",c(R.status),F()):c(J))},onMessage:function(J,oe){Y===h&&B(J,oe)}});h=Y,Y.connect().then(function(){if(Y===h)return Y.subscribe(r).then(function(){Y===h&&(p=!1,R.connected=!0,R.status=e==="host"?"waiting":"joining",M=0,c(R.status))})}).catch(function(J){Y===h&&(p=!1,R.connected=!1,R.error=String(J&&J.message||J||"connect failed"),I("error"),F())})}function N(){d||(d=!0,v=!1,he(),m||(m=setInterval(ie,450)))}function q(Y){d=!1,m&&(clearInterval(m),m=null),E&&(clearTimeout(E),E=null);try{!Y&&h&&R.connected&&f&&X({t:"bye"})}catch{}try{h&&h.disconnect()}catch{}h=null,R.connected=!1,R.peerConnected=!1,R.status="idle",C()}return R}var Pe=n=>document.getElementById(n),wt=(n,e,t)=>Math.min(t,Math.max(e,n)),Rr=(n,e,t)=>n+(e-n)*t,pn=(n,e,t,i)=>Rr(n,e,1-Math.exp(-t*i)),ni=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),eg=n=>n[Math.random()*n.length|0],Gn=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Fd=n=>(n=Math.max(0,Math.floor(n)),String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0")),lb=n=>String(Math.max(0,Math.floor(n))).padStart(6,"0"),so=n=>String(Math.max(0,Math.floor(n))).padStart(2,"0"),_h=`
`,tg="dawnbreak.settings.v1",qt={sens:1.2,master:.8,music:.7,quality:"2k",muted:!1,adsMode:"hold"};try{let n=JSON.parse(localStorage.getItem(tg)||"null");n&&typeof n=="object"&&(Number.isFinite(+n.sens)&&(qt.sens=wt(+n.sens,.3,2.5)),Number.isFinite(+n.master)&&(qt.master=wt(+n.master,0,1)),Number.isFinite(+n.music)&&(qt.music=wt(+n.music,0,1)),(n.quality==="2k"||n.quality==="1080"||n.quality==="auto")&&(qt.quality=n.quality),(n.adsMode==="toggle"||n.adsMode==="hold")&&(qt.adsMode=n.adsMode),qt.muted=!!n.muted)}catch{}function Qo(){try{localStorage.setItem(tg,JSON.stringify(qt))}catch{}}var kl=["2k","1080","auto"],ng={"2k":De.pause.qualityOptions[0],1080:De.pause.qualityOptions[1],auto:De.pause.qualityOptions[2]},cb=["hold","toggle"],ub={hold:De.pause.adsOptions[0],toggle:De.pause.adsOptions[1]},L={loading:Pe("screenLoading"),menu:Pe("screenMenu"),pause:Pe("screenPause"),upgrade:Pe("screenUpgrade"),victory:Pe("screenVictory"),defeat:Pe("screenDefeat"),hud:Pe("hud"),bossCine:Pe("bossCine"),waveEn:Pe("hudWaveEn"),waveTotal:Pe("hudWaveTotal"),waveName:Pe("hudWaveName"),waveSub:Pe("hudWaveSub"),coreLabel:Pe("hudCoreLabel"),corePct:Pe("hudCorePct"),coreFill:Pe("coreFill"),bossBar:Pe("bossBar"),bossCn:Pe("bossCn"),bossEn:Pe("bossEn"),bossPhaseLabel:Pe("bossPhaseLabel"),bossFill:Pe("bossFill"),objective:Pe("hudObjective"),remain:Pe("hudRemain"),score:Pe("hudScore"),time:Pe("hudTime"),chainWrap:Pe("hudChainWrap"),chain:Pe("hudChain"),crosshair:Pe("crosshair"),hitmarker:Pe("hitmarker"),reloadWrap:Pe("reloadWrap"),reloadText:Pe("reloadText"),reloadFill:Pe("reloadFill"),dotSight:Pe("dotSight"),scopeMask:Pe("scopeMask"),indicators:Pe("indicators"),floaters:Pe("floaters"),banner:Pe("banner"),radar:Pe("radar"),shield:Pe("hudShield"),shieldFill:Pe("shieldFill"),health:Pe("hudHealth"),healthFill:Pe("healthFill"),abilityChrono:Pe("abilityChrono"),chronoTxt:Pe("chronoTxt"),abilityDash:Pe("abilityDash"),dashTxt:Pe("dashTxt"),abilitySlide:Pe("abilitySlide"),slideTxt:Pe("slideTxt"),weaponEn:Pe("weaponEn"),weaponName:Pe("weaponName"),weaponLevel:Pe("weaponLevel"),ammoMag:Pe("ammoMag"),ammoHint:Pe("ammoHint"),wslots:Array.from(document.querySelectorAll(".wslot")),vignette:Pe("vignette"),chronoFx:Pe("chronoFx"),flash:Pe("flash"),speedlines:Pe("speedlines"),toast:Pe("toast"),upgradeCards:Pe("upgradeCards"),qualitySeg:Pe("qualitySeg"),adsModeSeg:Pe("adsModeSeg"),renderInfo:Pe("renderInfo"),rngSens:Pe("rngSens"),rngMaster:Pe("rngMaster"),rngMusic:Pe("rngMusic"),rngSensVal:Pe("rngSensVal"),rngMasterVal:Pe("rngMasterVal"),rngMusicVal:Pe("rngMusicVal"),btnSoundMenu:Pe("btnSoundMenu"),btnSoundPause:Pe("btnSoundPause"),btnQualityMenu:Pe("btnQualityMenu"),soundMenuLabel:Pe("soundMenuLabel"),soundPauseLabel:Pe("soundPauseLabel"),qualityMenuLabel:Pe("qualityMenuLabel"),cineWarning:Pe("cineWarning"),cineCn:Pe("cineCn"),cineEn:Pe("cineEn"),cineTitle:Pe("cineTitle"),cineDesc:Pe("cineDesc"),vicKicker:Pe("vicKicker"),vicTitle:Pe("vicTitle"),vicEn:Pe("vicEn"),vicSubtitle:Pe("vicSubtitle"),vicQuote:Pe("vicQuote"),vicCta:Pe("vicCta"),vicCtaSub:Pe("vicCtaSub"),vicStats:Pe("vicStats"),vicRank:Pe("vicRank"),vicRankLabel:Pe("vicRankLabel"),vicRankDesc:Pe("vicRankDesc"),defStats:Pe("defStats"),coopOverlay:Pe("coopOverlay"),coopLobby:Pe("coopLobby"),coopRoom:Pe("coopRoom"),coopWait:Pe("coopWait"),coopLobbyMsg:Pe("coopLobbyMsg"),coopCode:Pe("coopCode"),coopRoomInput:Pe("coopRoomInput"),coopPeerLine:Pe("coopPeerLine"),coopWaitTitle:Pe("coopWaitTitle"),coopWaitSub:Pe("coopWaitSub"),coopDown:Pe("coopDown"),btnCoop:Pe("btnCoop"),btnCoopHost:Pe("btnCoopHost"),btnCoopJoin:Pe("btnCoopJoin"),btnCoopCopy:Pe("btnCoopCopy"),btnCoopStart:Pe("btnCoopStart"),btnCoopBack:Pe("btnCoopBack"),btnCoopLeave:Pe("btnCoopLeave"),upgHint:Pe("upgHint"),upgPickHint:Pe("upgPickHint")};L.coreBlock=L.coreFill?L.coreFill.closest(".hud-core"):null;L.healthBlock=L.healthFill?L.healthFill.closest(".health-block"):null;L.chronoRing=L.abilityChrono?L.abilityChrono.querySelector(".ab-ring"):null;L.dashRing=L.abilityDash?L.abilityDash.querySelector(".ab-ring"):null;L.slideRing=L.abilitySlide?L.abilitySlide.querySelector(".ab-ring"):null;L.radarCtx=L.radar?L.radar.getContext("2d"):null;var tr=Pe("game"),Oi=new th({canvas:tr,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"});Oi.outputColorSpace=zn;Oi.toneMapping=Jr;Oi.toneMappingExposure=.78;Oi.setClearColor(329743,1);var mn=new Hr,mt=new ri(84,Math.max(.01,window.innerWidth/Math.max(1,window.innerHeight)),.05,640);mt.rotation.order="YXZ";mn.add(mt);var Ft=_m(mn,Oi),Jt=Mm(mn,mt),Ps=Sm(Oi),ea=Rm();function hb(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.28,"rgba(255,255,255,0.62)"),t.addColorStop(.62,"rgba(255,255,255,0.16)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=new qi(n);return i.colorSpace=zn,i}var ig=hb(),db=new Wn(2,2,{type:jn,samples:4}),Cr=new rh(Oi,db);Cr.addPass(new oh(mn,mt));var fb=new eo({uniforms:{tDiffuse:{value:null}},vertexShader:["varying vec2 vUv;","void main() {","  vUv = uv;","  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);","}"].join(_h),fragmentShader:["uniform sampler2D tDiffuse;","varying vec2 vUv;","void main() {","  vec3 c = max(texture2D(tDiffuse, vUv).rgb, vec3(0.0));","  float m = max(c.r, max(c.g, c.b));","  float knee = 0.42;","  float cap = 0.78;","  if (m > knee) {","    float mapped = knee + (cap - knee) * (1.0 - exp(-(m - knee) / (cap - knee)));","    c *= mapped / m;","  }","  gl_FragColor = vec4(c, 1.0);","}"].join(_h)});Cr.addPass(fb);var pb=new Yo(new Ie(2,2),.2,.32,.85);Cr.addPass(pb);Cr.addPass(new ah);var jo=new eo({uniforms:{tDiffuse:{value:null},uTime:{value:0},uHurt:{value:0},uChrono:{value:0},uSpeed:{value:0},uRes:{value:new Ie(1,1)}},vertexShader:["varying vec2 vUv;","void main() {","  vUv = uv;","  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);","}"].join(_h),fragmentShader:["uniform sampler2D tDiffuse;","uniform float uTime;","uniform float uHurt;","uniform float uChrono;","uniform float uSpeed;","uniform vec2 uRes;","varying vec2 vUv;","void main() {","  vec2 uv = vUv;","  vec2 c = uv - 0.5;","  float r2 = dot(c, c);","  float aberr = (0.0016 + uSpeed * 0.0045 + uChrono * 0.0015) * (1.0 + r2 * 3.0);","  vec3 col;","  col.r = texture2D(tDiffuse, uv + c * aberr).r;","  col.g = texture2D(tDiffuse, uv).g;","  col.b = texture2D(tDiffuse, uv - c * aberr).b;","  float n = fract(sin(dot(uv * uRes + vec2(uTime * 61.7, uTime * 37.3), vec2(12.9898, 78.233))) * 43758.5453);","  col += (n - 0.5) * 0.022;","  float vig = smoothstep(0.34, 0.95, length(c) * 1.28);","  col *= 1.0 - vig * 0.32;","  float hurtMask = uHurt * smoothstep(0.16, 0.74, length(c) * 1.2);","  col.r = mix(col.r, col.r + 0.45, hurtMask);","  col.gb *= 1.0 - hurtMask * 0.42;","  col = mix(col, col * vec3(0.82, 1.0, 1.16) + vec3(0.0, 0.012, 0.035), uChrono * 0.55);","  gl_FragColor = vec4(col, 1.0);","}"].join(_h)});Cr.addPass(jo);var Ch=1.68,sg=.42,mb=26,gb=8.2,Ih=84,Dd=1e3,on={cyan:[.42,1.8,2.8],amber:[2.8,1.7,.55],orange:[2.8,1.15,.38],violet:[1.7,.6,3.1],wraith:[.75,.45,2.3],stalker:[2.6,.4,.75],bulwark:[2.6,1.25,.4],boss:[2.8,.4,1.9],white:[2.4,2.4,2.6],red:[2.8,.5,.45]};var Xn={pulse:{auto:!0,magSize:36,fireRate:.092,damage:16,pellets:1,spread:.0032,adsSpread:.001,moveSpread:.011,bloomPerShot:.0024,bloomMax:.028,bloomRecover:.075,reload:1.45,range:120,pierceBase:0,recoil:.0058,recoilYaw:.0024,kick:.9,fovAds:64,falloffStart:999,falloffEnd:1e3,minFalloff:1,sfx:"shoot_pulse",color:on.cyan,swap:.26},corona:{auto:!1,magSize:6,fireRate:.68,damage:11,pellets:9,spread:.055,adsSpread:.04,moveSpread:.02,bloomPerShot:.012,bloomMax:.06,bloomRecover:.13,reload:1.9,range:38,pierceBase:0,recoil:.042,recoilYaw:.013,kick:1.4,fovAds:72,falloffStart:8,falloffEnd:22,minFalloff:.28,sfx:"shoot_corona",color:on.orange,swap:.38},rail:{auto:!1,magSize:5,fireRate:.82,damage:150,pellets:1,spread:0,adsSpread:0,moveSpread:.006,bloomPerShot:.006,bloomMax:.02,bloomRecover:.1,reload:2.15,range:200,pierceBase:3,recoil:.058,recoilYaw:.014,kick:1.5,fovAds:42,falloffStart:999,falloffEnd:1e3,minFalloff:1,sfx:"shoot_rail",color:on.violet,swap:.42}},Mh=["overcharge","overspeed","aegis","siphon","chrono","dash","pierce","nova","renewal"],xb={overcharge:34,overspeed:26,aegis:34,siphon:22,chrono:14,dash:14,pierce:12,nova:22,renewal:12},Yn=32,Pr=4,Bd=Yn*Pr,yb=[5200,11e3,26e3,42e3],oa=["I","II","III","IV"];function Ph(n){return xb[n]||0}function qm(n,e){let t=[1,5,11,19][n]||1,i=[.115,.172,.229,.286][n]||.115;return t+i*(e-1)}function vb(n,e){if(e>=Yn)return{boss:!0,bossHp:yb[n]||5200,interval:2,maxAlive:0,hpScale:qm(n,Yn-1),types:{},stage:n,round:e};let t=wt((e-1)/(Yn-2),0,1),i=1+n*.4,s=Math.max(6,Math.round((11+29*t)*i)),r=s*(.2+.06*t),o=s*(.08+.09*t);n===0?(e<4&&(r=0),e<8&&(o=0)):n===1&&e<3&&(o=0),r=Math.round(r),o=Math.round(o);let a=Math.max(3,s-r-o),c={wraith:a};r>0&&(c.stalker=r),o>0&&(c.bulwark=o);let l=Rr(1.05-n*.05,.52-n*.03,t),u=Math.min(26,Math.round(Rr(8+n*2,16+n*4,t)));return{types:c,interval:l,maxAlive:Math.max(4,u),hpScale:qm(n,e),stage:n,round:e,total:a+r+o}}var Od=[];for(let n=0;n<Pr;n++)for(let e=1;e<=Yn;e++)Od.push(vb(n,e));var _b={wraith:on.wraith,stalker:on.stalker,bulwark:on.bulwark,boss:on.boss},Mb={wraith:4,stalker:5.5,bulwark:8},rg=.62,og=.9,bb=13.2,Sb=5.4;function ag(){let n={};for(let e of Mh)n[e]=0;return n}function Xl(n){return{dmgMul:1+.2*n.overcharge,rateMul:1+.08*n.overspeed,reloadMul:1/(1+.06*n.overspeed),maxShield:75+15*n.aegis,shieldRegenMul:1+.15*n.aegis,siphon:2*n.siphon,chronoCd:12*Math.pow(.92,n.chrono),chronoDur:3+.5*n.chrono,dashCd:Math.max(.9,2.6*Math.pow(.9,n.dash)),dashInvuln:Math.min(.6,.28+.03*n.dash),pierce:n.pierce,nova:n.nova,novaRadius:4+.1*n.nova,novaDamage:30*n.nova,renewal:8*n.renewal}}var g={mode:"loading",ready:!1,time:0,worldTime:0,menuT:0,menuFloorPos:new D(0,0,20),waveIndex:-1,waveActive:!1,waveCfg:null,queue:[],spawnT:0,nextWaveT:0,clearPending:!1,clearDelay:0,stageIndex:0,stageClearPending:!1,stageStartScore:0,stageStartKills:0,stageStartElapsed:0,boss:null,bossPhase:1,bossSpawned:!1,bossSpawnT:0,bossCineT:0,enemies:[],upgrades:ag(),stats:null,offered:[],coreHp:Dd,coreMax:Dd,coreFxT:0,score:0,kills:0,shots:0,hits:0,combo:0,comboT:0,maxCombo:0,stageMaxCombo:0,elapsed:0,victoryT:0,deathT:0,deathCause:"",god:!1,shake:0,hurtK:0,chronoK:0,speedK:0,hitSfxT:0,vmVisible:!1,radarAcc:0,_hoverAt:0};g.stats=Xl(g.upgrades);var y={pos:new D(0,0,to),yaw:0,pitch:-.02,y:0,vy:0,onGround:!0,vel:new D,hp:100,maxHp:100,shield:75,maxShield:75,regenDelay:0,wasRecharging:!1,adsK:0,speed:0,bobPhase:0,bobAmp:0,landKick:0,strafeK:0,fovKick:0,swayX:0,swayY:0,current:"pulse",ammo:{pulse:36,corona:6,rail:5},fireCd:0,swapLock:0,reloading:!1,reloadT:0,reloadDur:1,reloadSnd2:!1,recoilPitch:0,recoilYaw:0,bloom:0,spread:.004,dashCd:0,dashCdMax:2.6,dashT:0,dashInvuln:0,dashDir:new D(0,0,-1),slideT:0,slideCd:0,slideK:0,slideDir:new D(0,0,-1),chronoCd:0,chronoCdMax:12,chronoT:0,chronoDur:4,hurt:0,dead:!1,wantAds:!1},it={keys:new Set,fireHeld:!1,firePressed:!1,adsHeld:!1,adsToggle:!1,jumpQueued:!1},ai=[],mi=[],ui=[],sr=[],wb=new qs(.82,1,48),Eb=new Xi(1,36),Tb=new Mn(1,1,1,8,1,!0),Ab=new Yi(.16,0),Rb=new Cn({color:new Ue(1.5,.95,.38),toneMapped:!1}),uA=new D,Cb=new D,hA=new D,dA=new D,Ib=new D(0,1,0),fA=new D,Xm=1,er=1,na=0,bh=0,Sh=0,no=0,Td=0,Ad=0,Rd=0,Qi=0,ji=0,ds=4,Ym="",Gl=!1,$o=!1,Ri=!1,Cd=!1;function Pb(n){n=wt(n|0,1,3999);let e=[[1e3,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],t="";for(let i of e)for(;n>=i[0];)t+=i[1],n-=i[0];return t}function Yt(n,e){try{ea.sfx(n,e||{})}catch{}}function ia(n){try{ea.sting(n)}catch{}}function lt(n){try{typeof ea[n]=="function"&&ea[n].apply(ea,Array.prototype.slice.call(arguments,1))}catch{}}function wh(){lt("setMuted",qt.muted),lt("setMasterVolume",qt.master),lt("setMusicVolume",qt.music)}function Lh(n){return wt(Math.floor(n/Yn),0,Pr-1)}function aa(n){return n%Yn+1}function Dh(n){return De.stages[wt(n,0,Pr-1)]}function zd(n,e){let t=Dh(n).chapters,i=Yn/t.length;return t[Math.max(0,Math.min(t.length-1,Math.floor((e-1)/i)))]}function rr(n){return Dh(n).boss}function Nh(){if(g.waveIndex<0)return 1;let n=aa(g.waveIndex);return g.waveCfg&&g.waveCfg.boss?3:n>=Math.ceil(Yn*.75)||g.stageIndex>=2||g.stageIndex>=1&&n>=Math.ceil(Yn/3)?2:1}function Km(){g.mode==="menu"?(lt("startMusic","menu"),lt("setIntensity",0)):g.mode==="playing"||g.mode==="victoryPending"?(lt("startMusic","combat"),lt("setIntensity",Nh())):g.mode==="victory"&&lt("setIntensity",4)}function Bi(){if(!(Gl||$o)){$o=!0;try{let n=ea.unlock();n&&typeof n.then=="function"?n.then(e=>{$o=!1,Gl=!!e,e&&(wh(),lt("setStage",g.stageIndex),Km())}).catch(()=>{$o=!1}):($o=!1,Gl=!0,wh(),lt("setStage",g.stageIndex),Km())}catch{$o=!1}}}var Lb={stalker_windup:["enemy_shoot",.55,.3],stalker_pounce:["dash",1.35,.45],enemy_slam:["explosion",.6,.3],bulwark_windup:["enemy_shoot_bulwark",.8,.35],boss_blink:["enemy_spawn",.6,.4],boss_volley:["enemy_shoot_boss",1,.6],boss_ring:["enemy_shoot_boss",.7,.5],boss_summon:["enemy_spawn",.8,.55],boss_fissure:["explosion",.55,.45],boss_beam_charge:["boss_laser_warn",1,.85]};function Db(n,e){if(e=e||{},n==="enemy_melee")return;if(n==="enemy_shoot"){Yt(e.type==="bulwark"?"enemy_shoot_bulwark":"enemy_shoot",{volume:.5,pitch:ni(.9,1.1)});return}let t=Lb[n];if(t){Yt(t[0],{volume:t[2],pitch:t[1]});return}Yt(n,{volume:.55,pitch:e.pitch!=null?e.pitch:1})}function yt(n,e){n&&n.textContent!==e&&(n.textContent=e)}function Ol(n,e){let t=wt(e,0,100).toFixed(1)+"%";n&&n._w!==t&&(n._w=t,n.style.width=t)}function Id(n,e,t){if(!n)return;let i=e+t;n._v!==i&&(n._v=i,n.style.setProperty(e,t))}function Pd(n,e,t,i,s){if(!n)return;let r=(e?1:0)+":"+(t?1:0);n._st!==r&&(n._st=r,n.classList.toggle("active",!!e),n.classList.toggle("cooling",!!t)),yt(s,i)}function Nb(){return De.controls.map(n=>'<div class="ctrl"><span class="ctrl-keys">'+Gn(n.keys)+'</span><span class="ctrl-label">'+Gn(n.label)+"</span></div>").join("")}function Ub(){let n=(c,l)=>{let u=Pe(c);u&&(u.textContent=l)};document.title=De.brand.title+" \xB7 "+De.brand.cn+" \u2014 "+De.brand.edition,n("brandTitleInline",De.brand.title),n("menuKicker",De.menu.kicker),n("menuTitle",De.brand.title),n("menuEdition",De.brand.edition),n("menuCn",De.brand.cn),n("menuLatin",De.brand.latin),n("menuTaglineZh",De.menu.taglineZh),n("menuTaglineEn",De.menu.taglineEn),n("menuIntro",De.menu.intro),n("menuCta",De.menu.cta),n("menuCtaSub",De.menu.ctaSub),n("menuHint",De.menu.hint),n("menuBriefTitle",De.menu.briefTitle),n("menuQuote",De.menu.taglineZh),n("menuCredit",De.brand.credit),n("controlsTitle",De.pause.controlsTitle);let e=Pe("menuMeta");e&&(e.innerHTML=De.menu.meta.map(c=>"<span>"+Gn(c)+"</span>").join(""));let t=Pe("menuBrief");t&&(t.innerHTML=De.menu.brief.map(c=>'<div class="brief-item"><span class="b-label">'+Gn(c.label)+'</span><span class="b-text">'+Gn(c.text)+"</span></div>").join(""));let i=Nb(),s=Pe("menuControls");s&&(s.innerHTML=i);let r=Pe("pauseControls");r&&(r.innerHTML=i),n("pauseKicker",De.pause.kicker),n("pauseTitle",De.pause.title),n("pauseSubtitle",De.pause.subtitle),n("pauseSettingsTitle",De.pause.settingsTitle),n("sensLabel",De.pause.sensitivity),n("masterLabel",De.pause.masterVolume),n("musicLabel",De.pause.musicVolume),n("qualityLabel",De.pause.quality),n("pauseResume",De.pause.resume),n("pauseControlsTitle",De.pause.controlsTitle),n("adsModeLabel",De.pause.adsMode);let o=Pe("btnRestartPause");o&&(o.textContent=De.pause.restart),n("btnQuit",De.pause.quit),n("upgKicker",De.upgradeScreen.kicker),n("upgTitle",De.upgradeScreen.title),n("upgSubtitle",De.upgradeScreen.subtitle),n("upgHint",De.upgradeScreen.hint),n("upgPickHint",De.upgradeScreen.pickHint),n("cineWarning",De.boss?De.boss.warning:""),n("cineCn",De.enemies.boss.name),n("cineEn",De.enemies.boss.en),n("cineTitle",De.enemies.boss.title),n("cineDesc",""),n("vicKicker",De.victory.kicker),n("vicTitle",De.victory.title),n("vicEn",De.victory.en),n("vicSubtitle",De.victory.subtitle),n("vicQuote",De.victory.quote),n("vicCta",De.victory.cta),n("vicCtaSub",De.victory.ctaSub),n("vicRankLabel",De.victory.stats.rank),n("defKicker",De.defeat.kicker),n("defTitle",De.defeat.title),n("defEn",De.defeat.en),n("defSubtitle",De.defeat.subtitle),n("defQuote",De.defeat.quote),n("defCta",De.defeat.cta),n("defCtaSub",De.defeat.ctaSub),n("bossCn",De.enemies.boss.name),n("bossEn",De.enemies.boss.en),n("hudWaveTotal","/ "+so(Yn)),n("reloadText",De.hud.reloading);let a=Pe("pauseTip");a&&(a.textContent=eg(De.tips));for(let c of L.wslots){let l=c.dataset.weapon,u=c.querySelector("span"),h=De.weapons[l];u&&h&&(u.textContent=h.name)}}function kd(){if(yt(L.qualityMenuLabel,ng[qt.quality]),!L.qualitySeg)return;let n=L.qualitySeg.querySelectorAll("button");for(let e=0;e<n.length;e++)n[e].classList.toggle("active",n[e].dataset.quality===qt.quality)}function Zm(){if(!L.adsModeSeg)return;let n=L.adsModeSeg.querySelectorAll("button");for(let e=0;e<n.length;e++)n[e].classList.toggle("active",n[e].dataset.ads===qt.adsMode)}function Hd(){let n=qt.muted?De.menu.soundOff:De.menu.soundOn;yt(L.soundMenuLabel,n),yt(L.soundPauseLabel,n);for(let e of[L.btnSoundMenu,L.btnSoundPause]){if(!e)continue;let t=e.querySelector(".dot");t&&t.classList.toggle("muted",qt.muted)}}function Eh(){let n=Math.round(bh*na)+" \xD7 "+Math.round(Sh*na)+" \xB7 "+(no>0?Math.round(no):"--")+" FPS";n!==Ym&&(Ym=n,yt(L.renderInfo,n))}function Fb(){qt.muted=!qt.muted,lt("setMuted",qt.muted),Hd(),Qo()}function Bb(){L.rngSens&&(L.rngSens.value=qt.sens.toFixed(2),L.rngSensVal.textContent=qt.sens.toFixed(2),L.rngSens.addEventListener("input",()=>{qt.sens=wt(+L.rngSens.value,.3,2.5),L.rngSensVal.textContent=qt.sens.toFixed(2),Qo()})),L.rngMaster&&(L.rngMaster.value=String(qt.master),L.rngMasterVal.textContent=String(Math.round(qt.master*100)),L.rngMaster.addEventListener("input",()=>{qt.master=wt(+L.rngMaster.value,0,1),L.rngMasterVal.textContent=String(Math.round(qt.master*100)),lt("setMasterVolume",qt.master),Qo()})),L.rngMusic&&(L.rngMusic.value=String(qt.music),L.rngMusicVal.textContent=String(Math.round(qt.music*100)),L.rngMusic.addEventListener("input",()=>{qt.music=wt(+L.rngMusic.value,0,1),L.rngMusicVal.textContent=String(Math.round(qt.music*100)),lt("setMusicVolume",qt.music),Qo()})),L.qualitySeg&&(L.qualitySeg.innerHTML=kl.map(n=>'<button type="button" data-quality="'+n+'">'+Gn(ng[n])+"</button>").join(""),L.qualitySeg.addEventListener("click",n=>{let e=n.target.closest?n.target.closest("button[data-quality]"):null;e&&Jm(e.dataset.quality)})),L.btnQualityMenu&&L.btnQualityMenu.addEventListener("click",()=>{let n=kl[(kl.indexOf(qt.quality)+1)%kl.length];Jm(n)}),L.adsModeSeg&&(L.adsModeSeg.innerHTML=cb.map(n=>'<button type="button" data-ads="'+n+'">'+Gn(ub[n])+"</button>").join(""),L.adsModeSeg.addEventListener("click",n=>{let e=n.target.closest?n.target.closest("button[data-ads]"):null;e&&(qt.adsMode=e.dataset.ads==="toggle"?"toggle":"hold",qt.adsMode!=="toggle"&&(it.adsToggle=!1),Qo(),Zm())}));for(let n of[L.btnSoundMenu,L.btnSoundPause])n&&n.addEventListener("click",Fb);Hd(),kd(),Zm()}function Ob(){let n=Math.max(1,window.innerWidth);return qt.quality==="1080"?1920/n:qt.quality==="auto"?Math.min(window.devicePixelRatio||1,1.6):2560/n}function ta(n){let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);Xm=Ob();let i=wt(Xm*er,.45,3);if(!n&&Math.abs(i-na)<.004&&e===bh&&t===Sh){Eh();return}na=i,bh=e,Sh=t,Oi.setPixelRatio(i),Oi.setSize(e,t,!1),Cr.setPixelRatio(i),Cr.setSize(e,t),mt.aspect=e/t,mt.updateProjectionMatrix(),Ps.resize(e/t),Jt.setViewport(t,i),jo.uniforms.uRes.value.set(e*i,t*i),Eh()}function Jm(n){kl.indexOf(n)<0||(qt.quality=n,er=1,ds=4,ta(!0),kd(),Qo())}function zb(){if(document.hidden)return;Eh();let n=g.mode;if(n==="paused"||n==="upgrade"||n==="loading"||n==="victory"||n==="defeat"||!g.ready){Qi=0,ji=0;return}if(ds>0){ds--;return}no>0&&no<40?(Qi++,ji=0):no>55?(ji++,Qi=0):(Qi=0,ji=0),Qi>=2&&er>.5?(er=Math.max(.5,er*.88),ta(),ds=3,Qi=0):ji>=8&&er<1&&(er=Math.min(1,er*1.05),ta(),ds=4,ji=0)}function Ci(n){L.hud.classList.toggle("hidden",!n),L.hud.setAttribute("aria-hidden",n?"false":"true"),n||(L.dotSight&&(L.dotSight._on=!1,L.dotSight.classList.remove("on")),L.scopeMask&&(L.scopeMask._on=!1,L.scopeMask.classList.remove("on")))}function li(n){g.vmVisible=!!n,Ps.setVisible(!!n)}function es(){for(let n of[L.menu,L.pause,L.upgrade,L.victory,L.defeat])n&&n.classList.add("hidden")}function sa(n,e,t,i,s,r){let o='<div class="b-kicker">'+Gn(n)+'</div><div class="b-title">'+Gn(e)+'</div><div class="b-en">'+Gn(t)+"</div>";i&&(o+='<div class="b-sub">'+Gn(i)+"</div>"),L.banner.className="banner"+(s?" "+s:""),L.banner.innerHTML=o,L.banner.style.animationDuration=(r||2.8)+"s",L.banner.offsetWidth,L.banner.classList.add("show")}function Si(n,e,t,i){if(g.mode!=="playing"&&g.mode!=="victoryPending")return;let s=document.createElement("div");s.className="floater"+(e?" "+e:""),s.textContent=n;let r=t===void 0?ni(-48,48):t,o=i===void 0?ni(-12,12):i;s.style.marginLeft=r.toFixed(0)+"px",s.style.marginTop=o.toFixed(0)+"px",L.floaters.appendChild(s),setTimeout(()=>{s.parentNode&&s.parentNode.removeChild(s)},1150)}function Gd(n,e){let t=L.hitmarker;t.className="hitmarker"+(n?" crit":"")+(e?" kill":""),t.offsetWidth,t.classList.add("show")}function zi(n){g.shake=Math.min(1.8,g.shake+n)}function Ir(n){L.flash.style.transition="none",L.flash.style.opacity=String(n===void 0?.35:n),requestAnimationFrame(()=>{L.flash.style.transition="opacity 0.38s ease-out",L.flash.style.opacity="0"})}function kb(n){if(!n)return;let e=n.x-y.pos.x,t=n.z-y.pos.z,s=Math.atan2(e,t)-(y.yaw+Math.PI);for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;let r=document.createElement("div");r.className="dmg-ind",r.style.transform="rotate("+s.toFixed(3)+"rad)",r.innerHTML="<i></i>",L.indicators.appendChild(r),setTimeout(()=>{r.parentNode&&r.parentNode.removeChild(r)},900)}var $m=0;function ts(n,e){yt(L.toast,n),L.toast.classList.add("show"),clearTimeout($m),$m=setTimeout(()=>{L.toast.classList.remove("show")},e||2200)}function Hb(){let n=Mh.filter(t=>g.upgrades[t]<Ph(t));for(let t=n.length-1;t>0;t--){let i=Math.random()*(t+1)|0,s=n[t];n[t]=n[i],n[i]=s}let e=n.slice(0,3);if(e.length<3){let t=Mh.filter(i=>e.indexOf(i)<0);for(;e.length<3&&t.length;)e.push(t.shift())}g.offered=e,lg()}function lg(){let n="";for(let e=0;e<g.offered.length;e++){let t=g.offered[e],i=De.upgrades[t],s=g.upgrades[t],r=Ph(t),o=Math.min(r,10),a=Math.min(o,Math.ceil((s+1)/r*o)),c="";for(let l=0;l<o;l++)c+='<span class="pip'+(l<a?" on":"")+'"></span>';n+='<button type="button" class="upg-card" data-key="'+t+'" style="--i:'+e+'">',n+='<span class="upg-index">'+so(e+1)+"</span>",n+='<span class="upg-glyph">'+Gn(i.glyph)+"</span>",n+='<span class="upg-en">'+Gn(i.en)+"</span>",n+='<span class="upg-name">'+Gn(i.name)+"</span>",n+='<span class="upg-desc">'+Gn(i.desc)+"</span>",n+='<span class="upg-level"><span>'+Gn(De.upgradeScreen.level)+'</span><span class="pips">'+c+"</span><span>LV "+(s+1)+" / "+r+"</span></span>",n+='<span class="upg-flavor">\u201C'+Gn(i.flavor)+"\u201D</span>",n+="</button>"}L.upgradeCards.innerHTML=n}var Qm={stage:{S:17e4,A:1e5,B:45e3},final:{S:75e4,A:45e4,B:18e4}};function cg(n,e){let t=Qm[e]||Qm.final;return n>=t.S?"S":n>=t.A?"A":n>=t.B?"B":"C"}function Gb(){let n=g.shots>0?Math.round(g.hits/g.shots*100):0,e=cg(g.score,"final"),t={score:Math.round(g.score).toLocaleString("en-US"),kills:String(g.kills),accuracy:n+"%",time:Fd(g.elapsed),combo:"\xD7"+g.maxCombo},i=["score","kills","accuracy","time","combo"],s="";for(let r of i)s+='<div class="stat"><b>'+Gn(t[r])+"</b><span>"+Gn(De.victory.stats[r])+"</span></div>";L.vicStats.innerHTML=s,yt(L.vicKicker,De.victory.kicker),yt(L.vicTitle,De.victory.title),yt(L.vicEn,De.victory.en),yt(L.vicSubtitle,De.victory.subtitle),yt(L.vicQuote,De.victory.quote),yt(L.vicCta,De.victory.cta),yt(L.vicCtaSub,De.victory.ctaSub),yt(L.vicRank,e),yt(L.vicRankLabel,De.victory.stats.rank),yt(L.vicRankDesc,De.rank[e])}function Vb(){let n=g.shots>0?Math.round(g.hits/g.shots*100):0,e=g.stageIndex,t=Dh(e),i=g.score-g.stageStartScore,s=g.kills-g.stageStartKills,r=g.elapsed-g.stageStartElapsed,o=cg(i,"stage"),a=De.stageClear.stats||De.victory.stats,c={score:Math.round(i).toLocaleString("en-US"),kills:String(s),accuracy:n+"%",time:Fd(r),combo:"\xD7"+g.stageMaxCombo},l=["score","kills","accuracy","time","combo"],u="";for(let h of l)u+='<div class="stat"><b>'+Gn(c[h])+"</b><span>"+Gn(a[h])+"</span></div>";L.vicStats.innerHTML=u,yt(L.vicKicker,"STAGE "+t.roman+" \xB7 "+De.stageClear.kicker),yt(L.vicTitle,De.stageClear.title),yt(L.vicEn,De.stageClear.en),yt(L.vicSubtitle,De.stageClear.subtitle+" "+(t.clearQuote||"")),yt(L.vicQuote,De.rank[o]),yt(L.vicCta,De.stageClear.cta),yt(L.vicCtaSub,De.stageClear.ctaSub),yt(L.vicRank,o),yt(L.vicRankLabel,De.victory.stats.rank),yt(L.vicRankDesc,De.rank[o])}function Wb(){let n=g.shots>0?Math.round(g.hits/g.shots*100):0,e=g.stageIndex,t=Math.max(1,aa(g.waveIndex>=0?g.waveIndex:0)),i={wave:oa[e]+" \xB7 "+so(t)+" / "+Yn,kills:String(g.kills),accuracy:n+"%",score:Math.round(g.score).toLocaleString("en-US")},s="";for(let r of["wave","kills","accuracy","score"])s+='<div class="stat"><b>'+Gn(i[r])+"</b><span>"+Gn(De.defeat.stats[r])+"</span></div>";L.defStats.innerHTML=s}function qb(n){if(sr.length>=16)return;let e=new Be;e.add(new je(Ab,Rb));let t=new wi({map:ig,color:new Ue(1.35,.86,.36),transparent:!0,opacity:.6,blending:fn,depthWrite:!1,toneMapped:!1}),i=new Ei(t);i.scale.setScalar(1.05),e.add(i),e.position.set(n.x,1,n.z),mn.add(e),sr.push({group:e,mat:t,x:n.x,z:n.z,age:0,phase:ni(6.28),life:18})}function Nd(n){let e=sr[n];mn.remove(e.group),e.mat.dispose(),sr.splice(n,1)}function ug(n){for(let e=sr.length-1;e>=0;e--){let t=sr[e];if(t.age+=n,t.age>t.life){Nd(e);continue}let i=y.pos.x-t.x,s=y.pos.z-t.z,r=Math.hypot(i,s)||.001;if(r<3.4){let o=1-r/3.4;t.x+=i/r*(3.2+8*o)*n,t.z+=s/r*(3.2+8*o)*n}if(Math.hypot(y.pos.x-t.x,y.pos.z-t.z)<1.05){qd(12,16),Jt.pickupBurst(new D(t.x,1,t.z),on.amber),Yt("pickup",{volume:.75,pitch:1.05}),Si("\u4F59\u6E29 \xB7 \u751F\u547D +12 \xB7 \u62A4\u76FE +16","info"),Nd(e);continue}t.group.position.set(t.x,.95+Math.sin(t.age*4+t.phase)*.12,t.z),t.group.rotation.y+=n*2.2,t.mat.opacity=.45+.2*Math.sin(t.age*6+t.phase)}}function hg(n,e,t){if(t=t||{},ai.length>140)return;let i=t.color||[2.4,1.1,.4],s=new wi({map:ig,color:new Ue().setRGB(i[0],i[1],i[2]),transparent:!0,opacity:1,blending:fn,depthWrite:!1,toneMapped:!1}),r=new Ei(s),o=t.radius||.3;r.scale.setScalar(o*4.6),r.position.copy(n),mn.add(r),ai.push({id:da(),group:r,mat:s,pos:n.clone(),dir:e.clone().normalize(),speed:t.speed||10,damage:t.damage||10,radius:o,kind:t.kind||"bolt",origin:n.clone(),life:7,age:0})}function Xb(){for(let n of ai)mn.remove(n.group),n.mat.dispose();ai.length=0}function Yb(){for(let n of mi)mn.remove(n.group),n.ringMat.dispose(),n.discMat.dispose();mi.length=0}function Kb(){for(let n of ui)mn.remove(n.mesh),n.mat.dispose();ui.length=0}function la(){Xb(),Yb(),Kb()}function Zb(n){if(n.y<=.05||n.x*n.x+n.z*n.z>(Ln+2)*(Ln+2))return!0;let e=Ft.colliders;for(let t=0;t<e.length;t++){let i=e[t];if(!(n.y>i.h))if(i.kind==="circle"){let s=n.x-i.x,r=n.z-i.z;if(s*s+r*r<i.r*i.r)return!0}else{let s=n.x-i.x,r=n.z-i.z,o=Math.cos(i.rot),a=Math.sin(i.rot),c=s*o-r*a,l=s*a+r*o;if(Math.abs(c)<i.hx&&Math.abs(l)<i.hz)return!0}}return!1}function Jb(n,e){for(let t=ai.length-1;t>=0;t--){let i=ai[t];i.life-=n,i.age+=n,i.pos.addScaledVector(i.dir,i.speed*n);let s=i.pos.x-y.pos.x,r=i.pos.z-y.pos.z,o=e&&s*s+r*r<Math.pow(.56+i.radius*.6,2)&&i.pos.y>y.y+.05&&i.pos.y<y.y+1.95,a=!1;if(e&&ki()&&K.enemyTargetGuest&&K.guest&&!K.guest.dead){let u=K.guest,h=i.pos.x-u.x,d=i.pos.z-u.z;a=h*h+d*d<Math.pow(.56+i.radius*.6,2)&&i.pos.y>u.y+.05&&i.pos.y<u.y+1.95}let c=i.life<=0,l=i.kind==="boss"?on.boss:on.orange;if(a?(Kl(i.damage,i.origin,"bolt"),Jt.hitSpark(i.pos.clone(),i.dir.clone().multiplyScalar(-1),l,1.1),c=!0):o?(ca(i.damage,i.origin,"bolt"),Jt.hitSpark(i.pos.clone(),i.dir.clone().multiplyScalar(-1),l,1.1),c=!0):Zb(i.pos)&&(Jt.hitSpark(i.pos.clone(),Cb.set(-i.dir.x,.3,-i.dir.z).normalize(),l,.7),c=!0),c){mn.remove(i.group),i.mat.dispose(),ai.splice(t,1);continue}i.group.position.copy(i.pos),i.group.scale.setScalar(i.radius*(4.4+Math.sin(i.age*24)*.5))}}function dg(n,e,t){t=t||{};let i=t.radius||2.5,s=t.delay||1,r=t.color||on.violet,o=new Be,a=new Ue().setRGB(r[0],r[1],r[2]),c=new Cn({color:a,transparent:!0,opacity:.6,side:Rn,blending:fn,depthWrite:!1,toneMapped:!1}),l=new Cn({color:a,transparent:!0,opacity:.12,side:Rn,blending:fn,depthWrite:!1,toneMapped:!1}),u=new je(wb,c);u.rotation.x=-Math.PI/2,u.scale.setScalar(i);let h=new je(Eb,l);h.rotation.x=-Math.PI/2,h.scale.setScalar(i),o.add(h),o.add(u),o.position.set(n,.06,e),mn.add(o),mi.push({id:da(),group:o,ringMat:c,discMat:l,x:n,z:e,radius:i,delay:s,damage:t.damage||20,color:r,t:0})}function $b(n,e){for(let t=mi.length-1;t>=0;t--){let i=mi[t];i.t+=n;let s=wt(i.t/i.delay,0,1),r=.5+.5*Math.sin(i.t*26);if(i.ringMat.opacity=.32+s*.5+r*.14,i.discMat.opacity=.05+s*.2,i.group.scale.setScalar(1+(1-s)*.12),i.t>=i.delay){if(Jt.explosion(new D(i.x,.9,i.z),i.color,{scale:1.3}),Jt.ring(new D(i.x,.06,i.z),i.color,{floor:!0,from:.4,to:i.radius*2.1,life:.5,intensity:1.5}),zi(.32),Yt("explosion",{volume:.5,pitch:.75,pan:wt((i.x-y.pos.x)/20,-1,1)}),e){let o=y.pos.x-i.x,a=y.pos.z-i.z;if(o*o+a*a<(i.radius+.25)*(i.radius+.25)&&ca(i.damage,new D(i.x,0,i.z),"hazard"),ki()&&K.enemyTargetGuest&&K.guest&&!K.guest.dead){let c=K.guest,l=c.x-i.x,u=c.z-i.z;l*l+u*u<(i.radius+.25)*(i.radius+.25)&&Kl(i.damage,new D(i.x,0,i.z),"hazard")}}mn.remove(i.group),i.ringMat.dispose(),i.discMat.dispose(),mi.splice(t,1)}}}function fg(n,e,t){t=t||{};let i=t.radius||.5,s=t.charge||.7,r=t.life||.34,o=t.color||on.boss,a=48,c=new Cn({color:new Ue().setRGB(o[0],o[1],o[2]),transparent:!0,opacity:0,blending:fn,depthWrite:!1,side:Rn,toneMapped:!1}),l=new je(Tb,c),u=e.clone().normalize();l.quaternion.setFromUnitVectors(Ib,u),l.position.copy(n).addScaledVector(u,a*.5),l.scale.set(i*.2,a,i*.2),mn.add(l),ui.push({id:da(),mesh:l,mat:c,origin:n.clone(),dir:u,radius:i,charge:s,life:r,damage:t.damage||22,color:o,t:0,fired:!1,len:a})}function Qb(n,e){for(let t=ui.length-1;t>=0;t--){let i=ui[t];i.t+=n;let s=!1;if(i.fired){let r=wt(1-i.t/i.life,0,1),o=i.radius*(.55+.45*r)*(1+Math.sin(i.t*60+i.origin.x)*.08);i.mesh.scale.set(o,i.len,o),i.mat.opacity=Math.pow(r,.6),i.t>=i.life&&(s=!0)}else{let r=wt(i.t/i.charge,0,1),o=i.radius*(.16+.12*r)*(1+.22*Math.sin(i.t*42));if(i.mesh.scale.set(o,i.len,o),i.mat.opacity=.12+r*.4,i.t>=i.charge&&(i.fired=!0,i.t=0,i.mesh.scale.set(i.radius,i.len,i.radius),i.mat.opacity=1,Jt.beam(i.origin.clone(),i.origin.clone().addScaledVector(i.dir,i.len),i.color,{radius:i.radius*.42,life:i.life,intensity:2.2}),Jt.explosion(i.origin.clone(),i.color,{scale:1.6}),zi(.7),Yt("boss_laser",{volume:.85}),Yt("explosion",{volume:.4,pitch:1.2}),e)){let a=new D(y.pos.x,y.y+1.15,y.pos.z),c=new D().subVectors(a,i.origin),l=c.dot(i.dir);if(l>0&&l<i.len&&c.clone().addScaledVector(i.dir,-l).length()<i.radius+.58&&ca(i.damage,i.origin,"beam"),ki()&&K.enemyTargetGuest&&K.guest&&!K.guest.dead){let u=K.guest,h=new D(u.x,u.y+1.15,u.z).sub(i.origin),d=h.dot(i.dir);d>0&&d<i.len&&h.addScaledVector(i.dir,-d).length()<i.radius+.58&&Kl(i.damage,i.origin,"beam")}}}s&&(mn.remove(i.mesh),i.mat.dispose(),ui.splice(t,1))}}function Uh(n,e){Jb(n,e),$b(n,e),Qb(n,e)}var nr=null;function pg(){for(let n of g.enemies)mn.remove(n.group);g.enemies.length=0,g.boss=null,g.bossSpawned=!1,L.bossBar.classList.add("hidden")}function jb(){let n=Ft.spawnPoints,e=0,t=-1;for(let i=0;i<4;i++){let s=Math.random()*n.length|0,r=n[s],o=Math.hypot(r.x-y.pos.x,r.z-y.pos.z);if(o>9)return{p:r,idx:s};o>t&&(t=o,e=s)}return{p:n[e],idx:e}}function Vd(n,e,t){t=t||{};let i=Ft.spawnPoints,s,r;if(t.near)r=Math.random()*i.length|0,s=i[r];else{let l=jb();s=l.p,r=l.idx}let o=new D(s.x,0,s.z),a=Math.atan2(-o.x,-o.z),c=vd(n,o,{hpScale:e,yaw:a,isAdd:!!t.isAdd,stage:g.stageIndex});return mn.add(c.group),c.netId=da(),g.enemies.push(c),Jt.spawnBurst(new D(o.x,0,o.z),_b[n]||on.wraith,n==="bulwark"?1.3:1),typeof Ft.flashPortal=="function"&&Ft.flashPortal(r),Yt("enemy_spawn",{volume:.38,pitch:n==="bulwark"?.7:ni(.9,1.15)}),c}function eS(n,e){let t=g.waveCfg?g.waveCfg.hpScale:1;for(let i=0;i<(e|0);i++){let s=0;for(let r of g.enemies)r.dead||s++;if(s>=22)break;Vd(n,t,{near:!0,isAdd:!0})}}function Wd(){if(g.boss&&!g.boss.dead)return;let n=g.waveCfg&&g.waveCfg.boss?g.waveCfg:Od[g.stageIndex*Yn+(Yn-1)],e=bd(new D(0,5.3,18),{hp:n.bossHp,stage:g.stageIndex});e.keepDying=!1,mn.add(e.group),e.netId=da(),g.enemies.push(e),g.boss=e,g.bossPhase=1,g.bossSpawned=!0,L.bossBar.classList.remove("hidden");let t=rr(g.stageIndex);yt(L.bossCn,t.name),yt(L.bossEn,t.en),Yt("boss_roar",{volume:.9}),zi(.9),Jt.explosion(new D(0,5.3,18),on.boss,{scale:2.2}),Jt.ring(new D(0,.06,18),on.boss,{floor:!0,from:1,to:12,life:.9,intensity:1.5}),Ir(.2)}function qd(n,e){n>0&&(y.hp=Math.min(y.maxHp,y.hp+n)),e>0&&(y.shield=Math.min(y.maxShield,y.shield+e))}function ca(n,e,t){if(g.mode!=="playing"||y.dead||g.god)return;if(y.dashInvuln>0){Si("\u76F8\u4F4D\u95EA\u907F","info");return}let i=Math.max(0,n),s=y.shield>0;if(y.shield>0){let r=Math.min(y.shield,i);y.shield-=r,i-=r}i>0&&(y.hp=Math.max(0,y.hp-i)),y.regenDelay=3.2,y.wasRecharging=!1,y.hurt=Math.min(1.25,y.hurt+(i>0?.62+Math.min(.35,i*.012):.36)),zi(.28+Math.min(.55,i*.018)),e&&kb(e),i>0&&Yt("player_hurt",{volume:.85,pitch:ni(.94,1.06)}),s&&y.shield<=0?(Yt("shield_break",{volume:.85}),Si(De.floaters.shieldBreak,"danger")):s&&i<=0&&Yt("shield_hit",{volume:.5,pitch:ni(.92,1.08)}),y.hp<=0&&vg("player")}function tS(n,e){if(e>4||g.mode!=="playing")return;let t=g.stats.novaRadius,i=g.stats.novaDamage;Jt.explosion(new D(n.x,.9,n.z),on.amber,{scale:1.35}),Jt.ring(new D(n.x,.06,n.z),on.amber,{floor:!0,from:.4,to:t+1.2,life:.45,intensity:1.3}),Yt("nova",{volume:.42,pitch:ni(.94,1.08)});let s=g.enemies.slice();for(let r of s){if(g.mode!=="playing")break;if(r.dead||r.dying)continue;let o=t+(r.radius||0),a=r.pos.x-n.x,c=r.pos.z-n.z;a*a+c*c<=o*o&&Yl(r,i,!1,null,{fromNova:!0,depth:e+1,ignoreInvuln:!0})}}function nS(n,e,t){t=t||0,g.kills+=1,g.combo+=1,g.comboT=4,g.combo>g.maxCombo&&(g.maxCombo=g.combo),g.combo>g.stageMaxCombo&&(g.stageMaxCombo=g.combo);let i=1+Math.min(g.combo,40)*.05,s=Math.max(1,Math.round((n.scoreValue||100)*i*(e?1.25:1)));g.score+=s,Si("+"+s,e?"crit":"kill"),Gd(e,!0),Yt("kill",{volume:.7,pitch:e?1.12:ni(.95,1.05)}),e&&Yt("headshot",{volume:.55}),g.combo>0&&g.combo%5===0&&Yt("combo_up",{volume:.6}),g.stats.siphon>0&&qd(g.stats.siphon,g.stats.siphon),(y.hp<y.maxHp-5||y.shield<y.maxShield-5)&&Math.random()<.12&&qb(n.pos),g.stats.nova>0&&tS(n.pos,t)}function Yl(n,e,t,i,s){if(s=s||{},!n||n.dead||n.dying)return{hit:!1,killed:!1,crit:!1};if(!s.ignoreInvuln&&n.type==="boss"&&n.invuln>0)return i&&!s.quiet&&(Jt.hitSpark(i.point,i.normal,on.boss,.8),Si("\u514D\u75AB","info")),{hit:!0,killed:!1,crit:!1,immune:!0};let r=e,o=!1;return s.fromNova||(t&&(r*=n.critMult||1.5),Fm(n,i?i.point:n.pos,y.pos)&&(o=!0,t=!1,r*=.16)),n.hp-=r,Bm(n,r),i&&!s.quiet&&!s.fromNova&&(Jt.hitSpark(i.point,i.normal,o?on.orange:t?on.amber:n.color||on.cyan,t?1.35:1),g.hitSfxT<=0&&(Yt("hit",{volume:o?.28:.45,pitch:o?.7:t?1.25:ni(.95,1.05)}),g.hitSfxT=.045),o?Si("\u62A4\u76FE\u683C\u6321","info"):t&&Si("\u66B4\u51FB "+Math.round(r),"crit")),n.hp<=0?(_d(n,nr,!1),n.type!=="boss"&&nS(n,!!t&&!o,s.depth||0),{hit:!0,killed:!0,crit:!!t&&!o,blocked:o}):(i&&!s.quiet&&!s.fromNova&&Gd(t&&!o,!1),{hit:!0,killed:!1,crit:!!t,blocked:o})}function mg(n){let e=y.adsK,t=Rr(n.spread,n.adsSpread,e),i=wt(y.speed/6.2,0,1.7),s=n.moveSpread*i*(1-e*.55)+(y.onGround?0:.012);return t+s+y.bloom}function Th(){let n=y.current,e=Xn[n];y.reloading||y.ammo[n]>=e.magSize||g.mode!=="playing"||(y.reloading=!0,y.reloadT=0,y.reloadSnd2=!1,y.reloadDur=e.reload*g.stats.reloadMul,Yt("reload_start",{volume:.65}))}function Xd(){y.reloading=!1,y.reloadT=0}function iS(){let n=y.current;y.reloading=!1,y.reloadT=0,y.ammo[n]=Xn[n].magSize,Yt("reload_done",{volume:.7})}function Vl(n){g.mode!=="playing"||!Xn[n]||n===y.current||y.dead||y.swapLock>.12||(Xd(),y.current=n,y.swapLock=Xn[n].swap,y.bloom=0,Ps.switchTo(n),Yt("swap",{volume:.55,pitch:ni(.95,1.05)}),it.firePressed=!1,bi(0))}function gg(){if(g.mode!=="playing"||y.dead)return;let n=y.current,e=Xn[n];if(y.reloading||y.swapLock>0||y.fireCd>0)return;if(y.ammo[n]<=0){Yt("dry_fire",{volume:.5}),y.fireCd=.22,Th();return}y.ammo[n]-=1,g.shots+=e.pellets,y.fireCd=e.fireRate/g.stats.rateMul;let t=mg(e),i=mt.getWorldDirection(new D),s=new D().crossVectors(i,mt.up).normalize(),r=new D().crossVectors(s,i).normalize(),o=mt.position.clone(),a=o.clone().addScaledVector(s,.19).addScaledVector(r,-.16).addScaledVector(i,.62);Jt.muzzle(a,i,e.color,e.pellets>1?1.25:1),Ps.fire(e.kick,1),Yt(e.sfx,{volume:.8,pitch:ni(.97,1.03)}),zi(n==="pulse"?.025:n==="corona"?.28:.34);for(let l=0;l<e.pellets&&g.mode==="playing";l++){let u=i.clone();if(t>1e-4){let f=Math.random()*Math.PI*2,b=Math.sqrt(Math.random())*t;u.addScaledVector(s,Math.cos(f)*b).addScaledVector(r,Math.sin(f)*b).normalize()}let h=vm(o,u,e.range,Ft.colliders,!0),d=h?h.t:e.range,p=[];for(let f=0;f<g.enemies.length;f++){let b=g.enemies[f];if(b.dead||b.dying||b.spawnT>0)continue;let T=Um(b,o,u,d);T&&T.t>.01&&p.push({e:b,h:T})}p.sort((f,b)=>f.h.t-b.h.t);let v=1+e.pierceBase+(n==="corona"?0:g.stats.pierce),E=h?h.point.clone():o.clone().addScaledVector(u,e.range),m=!1;for(let f=0;f<p.length&&v>0;f++){let b=p[f],T=b.e,M=b.h;if(M.t>d)break;let R=1;M.t>e.falloffStart&&(R=Rr(1,e.minFalloff,wt((M.t-e.falloffStart)/Math.max(.01,e.falloffEnd-e.falloffStart),0,1)));let I={point:M.point.clone(),normal:u.clone().multiplyScalar(-1)},x=cw(T,e.damage*g.stats.dmgMul*R,!!M.crit,I,{},n,R);if(m=!0,v--,E=I.point.clone(),g.mode!=="playing")break}m?g.hits+=1:h&&(Jt.hitSpark(h.point,h.normal,e.color,n==="rail"?2:.85),n==="rail"&&Jt.explosion(h.point,e.color,{scale:.8})),Jt.tracer(a,E,e.color,{life:n==="rail"?.18:.06,intensity:n==="rail"?2.6:1.7}),n==="rail"&&(Jt.beam(a,E,e.color,{radius:.07,life:.3,intensity:2.3,fade:1}),m&&Jt.ring(E,e.color,{billboard:!0,from:.2,to:2.4,life:.3,intensity:1.6}))}let c=1-y.adsK*.28;y.recoilPitch=wt(y.recoilPitch+e.recoil*c,-.02,.2),y.recoilYaw+=ni(-e.recoilYaw,e.recoilYaw)*c,y.bloom=Math.min(e.bloomMax,y.bloom+e.bloomPerShot),y.ammo[n]<=0&&Th(),n==="rail"&&(y.fovKick=5,Ir(.1)),uw(n)}nr={playerPos:y.pos,colliders:Ft.colliders,fx:Jt,sfx:Db,damagePlayer:iw,fireBolt:hg,summon:eS,hazard:dg,bossBeam:fg,shake:zi,onBossPhase:oS,onBossDeath:aS,wave:1};function sS(n){let e=[];for(let i in n)for(let s=0;s<n[i];s++)e.push(i);for(let i=e.length-1;i>0;i--){let s=Math.random()*(i+1)|0,r=e[i];e[i]=e[s],e[s]=r}let t=Math.floor(e.length*.38);for(let i=0;i<t;i++)if(e[i]==="bulwark"){for(let s=e.length-1;s>t;s--)if(e[s]!=="bulwark"){let r=e[i];e[i]=e[s],e[s]=r;break}}return e}function Fh(){let n=Math.max(0,Math.min(Bd-1,g.waveIndex)),e=Lh(n),t=aa(n),i=zd(e,t);yt(L.waveEn,"STAGE "+oa[e]+" \xB7 WAVE "+so(t)),yt(L.waveTotal,"/ "+Yn),yt(L.waveName,i.name),yt(L.waveSub,i.en)}function zl(n,e){let t=Pe(n);t&&(t.textContent=e)}function rS(){let n=rr(g.stageIndex);zl("cineWarning",n.warning),zl("cineCn",n.name),zl("cineEn",n.en),zl("cineTitle",n.title),zl("cineDesc",n.intro),L.bossCine.classList.remove("hidden"),L.bossCine.classList.remove("show"),L.bossCine.offsetWidth,L.bossCine.classList.add("show"),g.bossCineT=2.9}function Is(){L.bossCine.classList.remove("show"),L.bossCine.classList.add("hidden"),g.bossCineT=0}function xg(n){n=wt(n|0,0,Bd-1);let e=Lh(n),t=aa(n),i=Od[n];g.stageIndex!==e&&(g.stageIndex=e,typeof Ft.setStage=="function"&&Ft.setStage(e),lt("setStage",e)),g.waveIndex=n,g.waveCfg=i,g.waveActive=!0,g.clearPending=!1,g.clearDelay=0,g.nextWaveT=0,g.queue=i.boss?[]:sS(i.types),g.spawnT=.3,g.bossSpawned=!1,g.bossSpawnT=1.75,g.bossPhase=1,nr.wave=n+1,Ft.setVictory(!1),L.bossBar.classList.add("hidden"),yt(L.bossPhaseLabel,rr(e).phases[0].split("\uFF1A")[0]),Fh();let s=Dh(e);if(i.boss)g.boss=null,Ft.setBossMode(!0),lt("bossMode",!0),lt("setIntensity",3),ia("boss"),Yt("boss_roar",{volume:.45,pitch:.8}),rS();else if(Ft.setBossMode(!1),ia("waveStart"),Yt("wave_start",{volume:.65}),lt("setIntensity",Nh()),t===1)sa("STAGE "+s.roman+" \xB7 WAVE 01 / "+Yn,s.name,s.en,s.intro,"",3.6);else{let r=zd(e,t),o=t%10===1?r.subtitle:"";sa("STAGE "+oa[e]+" \xB7 WAVE "+so(t)+" / "+Yn,r.name,r.en,o,"",2.6)}}function oS(n,e){g.bossPhase=n;let t=rr(g.stageIndex),s=(t.phases[Math.max(0,Math.min(2,n-1))]||"").split("\uFF1A");yt(L.bossPhaseLabel,s[0]),sa("PHASE "+n+" \xB7 "+t.name,s[0],t.en,s[1]||"","boss",2.6),Si(De.floaters.bossPhase,"info"),Ir(.28),zi(.9),la()}function aS(n){if(g.mode!=="playing")return;n.keepDying=!0,g.mode="victoryPending",g.victoryT=3.7,g.clearPending=!1,g.kills+=1,g.combo+=1,g.comboT=4,g.combo>g.maxCombo&&(g.maxCombo=g.combo),g.combo>g.stageMaxCombo&&(g.stageMaxCombo=g.combo);let e=1+Math.min(g.combo,40)*.05,t=Math.round((n.scoreValue||5e3)*e);if(g.score+=t,it.keys.clear(),it.fireHeld=!1,it.adsHeld=!1,it.adsToggle=!1,it.firePressed=!1,it.jumpQueued=!1,Ri)try{document.exitPointerLock()}catch{}L.bossBar.classList.add("hidden"),L.crosshair.style.display="none",L.reloadWrap.classList.add("hidden"),g.queue.length=0;let i=g.enemies.slice();for(let r of i)r!==n&&!r.dead&&_d(r,nr,!0);la(),Ft.setBossMode(!1),Ft.setVictory(!0),lt("bossMode",!1),lt("setSlowmo",!0),lt("setIntensity",4),ia("victory"),Yt("boss_death",{volume:1}),Yt("victory",{volume:.5});let s=rr(g.stageIndex);sa("BOSS DOWN \xB7 STAGE "+oa[g.stageIndex],s.bannerCn,s.bannerEn,s.death,"boss",3.8),Ir(.5),zi(1.6),Si("+"+t,"crit",0,-30),li(!1)}function lS(){if(g.mode!=="playing"||!g.waveActive)return;g.waveActive=!1,g.waveCfg=null;let n=g.coreHp;g.god||(g.coreHp=Math.min(g.coreMax,g.coreHp+60));let e="\u6838\u5FC3\u5171\u9E23 +"+Math.round(g.coreHp-n);g.stats.renewal>0&&(qd(g.stats.renewal,0),e+=" \xB7 \u65B0\u751F +"+g.stats.renewal),g.clearPending=!0,g.clearDelay=2,la(),ia("waveClear"),Yt("wave_clear",{volume:.75}),Jt.ring(new D(0,.07,0),on.cyan,{floor:!0,from:1.2,to:12,life:.9,intensity:1.3}),Jt.pickupBurst(new D(0,3.2,0),on.amber),sa("STAGE "+oa[Lh(g.waveIndex)]+" \xB7 WAVE "+so(aa(g.waveIndex))+" / "+Yn+" CLEAR",De.floaters.waveClear,"THE NIGHT RETREATS",e,"",2.7),Si(De.floaters.coreResonance,"info"),typeof Ft.flashPortal=="function"&&Ft.flashPortal(0)}function cS(){if(!(!g.waveActive||!g.waveCfg||g.waveCfg.boss)&&!(g.queue.length>0)){for(let n of g.enemies)if(!n.dead)return;lS()}}function yg(){if(!ns()&&g.mode==="playing"){if(g.mode="upgrade",g.clearPending=!1,it.keys.clear(),it.fireHeld=!1,it.adsHeld=!1,it.adsToggle=!1,it.firePressed=!1,it.jumpQueued=!1,Ri)try{document.exitPointerLock()}catch{}Hb(),Ci(!1),li(!1),L.pause.classList.add("hidden"),L.victory.classList.add("hidden"),L.defeat.classList.add("hidden"),L.upgrade.classList.remove("hidden")}}function Yd(n){if(ns()||g.mode!=="upgrade"||g.offered.indexOf(n)<0)return;let e=De.upgrades[n];g.upgrades[n]=Math.min(Ph(n),g.upgrades[n]+1),g.stats=Xl(g.upgrades),y.maxShield=g.stats.maxShield,n==="aegis"?y.shield=Math.min(y.maxShield,y.shield+15):y.shield=Math.min(y.maxShield,y.shield),y.chronoCdMax=g.stats.chronoCd,y.chronoDur=g.stats.chronoDur,y.chronoCd=Math.min(y.chronoCd,y.chronoCdMax),y.dashCdMax=g.stats.dashCd,y.dashCd=Math.min(y.dashCd,y.dashCdMax),Yt("upgrade_pick",{volume:.8}),ia("upgrade"),L.upgrade.classList.add("hidden"),g.mode="playing",g.offered=[],Ci(!0),li(!0),L.crosshair.style.display="",bi(0),Si(e.name+" \xB7 LV "+g.upgrades[n],"info",0,-30),g.nextWaveT=1.25,g.waveActive=!1,ds=2,ro()}function ua(){if(Ri)try{document.exitPointerLock()}catch{}}function vg(n){g.mode==="playing"&&(g.mode="dying",g.deathCause=n||"player",g.deathT=1.7,y.dead=!0,it.keys.clear(),it.fireHeld=!1,it.adsHeld=!1,it.adsToggle=!1,it.firePressed=!1,it.jumpQueued=!1,ua(),lt("setSlowmo",!0),zi(1.1),L.crosshair.style.display="none",L.reloadWrap.classList.add("hidden"),L.vignette.classList.remove("low"),li(!1),n==="core"?(L.coreBlock.classList.remove("danger"),sa("CORE OFFLINE","\u6838\u5FC3\u7184\u706D","THE LIGHT GOES OUT","\u957F\u591C\u541E\u6CA1\u4E86\u6700\u540E\u4E00\u628A\u706B\u3002","boss",2.8),Yt("explosion",{volume:.8,pitch:.6}),Ir(.25)):Ir(.32))}function uS(){g.mode="defeat",Wb(),es(),L.defeat.classList.remove("hidden"),Ci(!1),li(!1),L.crosshair.style.display="",Is(),ha(),Ft.setBossMode(!1),lt("setSlowmo",!1),lt("bossMode",!1),lt("setIntensity",0),lt("stopMusic"),ia("defeat"),L.bossBar.classList.add("hidden"),g.hurtK=.8}function hS(){g.mode="victory",g.stageClearPending=!1,Gb(),es(),L.victory.classList.remove("hidden"),Ci(!1),li(!1),Is(),ha(),lt("setSlowmo",!1),lt("bossMode",!1),lt("setIntensity",4),g.hurtK=0}function dS(){g.mode="victory",g.stageClearPending=!0,Vb(),es(),L.victory.classList.remove("hidden"),Ci(!1),li(!1),Is(),ha(),lt("setSlowmo",!1),lt("bossMode",!1),lt("setIntensity",4),g.hurtK=0}function Kd(){if(g.mode!=="victory"||!g.stageClearPending)return;ki()&&(K.runId+=1);let n=Math.min(Pr-1,g.stageIndex+1);es(),lt("resume"),g.stageIndex=n,g.stageClearPending=!1,typeof Ft.setStage=="function"&&Ft.setStage(n),lt("setStage",n),ha(),g.waveIndex=n*Yn-1,g.waveActive=!1,g.waveCfg=null,g.queue=[],g.spawnT=0,g.nextWaveT=2.2,g.boss=null,g.bossPhase=1,g.bossSpawned=!1,g.bossSpawnT=0,g.clearPending=!1,g.clearDelay=0,g.offered=[],g.victoryT=0,g.deathT=0,g.hurtK=0,g.stageStartScore=g.score,g.stageStartKills=g.kills,g.stageStartElapsed=g.elapsed,g.stageMaxCombo=0,g.coreHp=g.coreMax,g.coreFxT=0,y.hp=y.maxHp,y.shield=y.maxShield,y.regenDelay=0,y.wasRecharging=!1,y.ammo={pulse:Xn.pulse.magSize,corona:Xn.corona.magSize,rail:Xn.rail.magSize},y.pos.set(0,0,to),y.yaw=0,y.pitch=-.02,y.y=0,y.vy=0,y.onGround=!0,y.vel.set(0,0,0),y.dashCd=0,y.dashCdMax=g.stats.dashCd,y.dashT=0,y.dashInvuln=0,y.dashDir.set(0,0,-1),y.slideT=0,y.slideCd=0,y.slideK=0,y.slideDir.set(0,0,-1),y.chronoCd=0,y.chronoCdMax=g.stats.chronoCd,y.chronoDur=g.stats.chronoDur,y.chronoT=0,y.reloading=!1,y.reloadT=0,y.reloadDur=1,y.reloadSnd2=!1,y.fireCd=0,y.swapLock=0,y.recoilPitch=0,y.recoilYaw=0,y.bloom=0,y.spread=.004,y.hurt=0,y.dead=!1,y.wantAds=!1,y.adsK=0,y.fovKick=0,y.speed=0,it.keys.clear(),it.fireHeld=!1,it.adsHeld=!1,it.adsToggle=!1,it.firePressed=!1,it.jumpQueued=!1,mt.fov=Ih,mt.rotation.order="YXZ",mt.rotation.set(0,0,0,"YXZ"),mt.updateProjectionMatrix(),Ft.setBossMode(!1),Ft.setVictory(!1),L.bossBar.classList.add("hidden"),Is(),L.crosshair.style.display="",L.crosshair.className="crosshair",L.banner.className="banner",L.hitmarker.className="hitmarker",L.reloadWrap.classList.add("hidden"),L.vignette.classList.remove("low"),L.vignette.style.setProperty("--hurt","0"),L.flash.style.opacity="0",L.healthBlock.classList.remove("low"),L.coreBlock.classList.remove("danger"),L.chronoFx.classList.remove("on"),L.speedlines.classList.remove("on"),g.mode="playing",Ci(!0),li(!0),lt("setSlowmo",!1),lt("bossMode",!1),lt("startMusic","combat"),lt("setIntensity",Nh()),Gl&&wh(),Bi(),ro(),Fh(),bi(0),ds=4,Qi=0,ji=0}function Zd(){for(let n=sr.length-1;n>=0;n--)Nd(n)}function ha(){pg(),la(),Zd(),L.indicators&&(L.indicators.innerHTML=""),L.floaters&&(L.floaters.innerHTML="")}function _g(){ha(),Ft.state.victory=0,Ft.state.victoryTarget=0,Ft.state.boss=0,Ft.state.bossTarget=0,Ft.state.power=1,Ft.state.powerTarget=1,Ft.setBossMode(!1),Ft.setVictory(!1),g.stageIndex=0,g.stageClearPending=!1,g.stageStartScore=0,g.stageStartKills=0,g.stageStartElapsed=0,typeof Ft.setStage=="function"&&Ft.setStage(0),lt("setStage",0),g.waveIndex=-1,g.waveActive=!1,g.waveCfg=null,g.queue=[],g.spawnT=0,g.nextWaveT=1.7,g.boss=null,g.bossPhase=1,g.bossSpawned=!1,g.bossSpawnT=0,g.clearPending=!1,g.clearDelay=0,g.offered=[],g.coreHp=g.coreMax,g.coreFxT=0,g.score=0,g.kills=0,g.shots=0,g.hits=0,g.combo=0,g.comboT=0,g.maxCombo=0,g.stageMaxCombo=0,g.elapsed=0,g.victoryT=0,g.deathT=0,g.deathCause="",g.god=!1,g.shake=0,g.hurtK=0,g.chronoK=0,g.speedK=0,g.hitSfxT=0,g.radarAcc=0,g.upgrades=ag(),g.stats=Xl(g.upgrades),y.maxHp=100,y.maxShield=g.stats.maxShield,y.pos.set(0,0,to),y.yaw=0,y.pitch=-.02,y.y=0,y.vy=0,y.onGround=!0,y.vel.set(0,0,0),y.hp=100,y.shield=y.maxShield,y.regenDelay=0,y.wasRecharging=!1,y.adsK=0,y.speed=0,y.bobPhase=0,y.bobAmp=0,y.landKick=0,y.strafeK=0,y.fovKick=0,y.swayX=0,y.swayY=0,y.current="pulse",y.ammo={pulse:Xn.pulse.magSize,corona:Xn.corona.magSize,rail:Xn.rail.magSize},y.fireCd=0,y.swapLock=0,y.reloading=!1,y.reloadT=0,y.reloadDur=1,y.reloadSnd2=!1,y.recoilPitch=0,y.recoilYaw=0,y.bloom=0,y.spread=.004,y.dashCd=0,y.dashCdMax=g.stats.dashCd,y.dashT=0,y.dashInvuln=0,y.dashDir.set(0,0,-1),y.chronoCd=0,y.chronoCdMax=g.stats.chronoCd,y.chronoDur=g.stats.chronoDur,y.chronoT=0,y.hurt=0,y.dead=!1,y.wantAds=!1,it.keys.clear(),it.fireHeld=!1,it.adsHeld=!1,it.adsToggle=!1,it.firePressed=!1,it.jumpQueued=!1,mt.fov=Ih,mt.rotation.order="YXZ",mt.rotation.set(0,0,0,"YXZ"),mt.updateProjectionMatrix(),Ps.switchTo("pulse"),L.bossBar.classList.add("hidden"),Is(),L.crosshair.style.display="",L.crosshair.className="crosshair",L.banner.className="banner",L.hitmarker.className="hitmarker",L.reloadWrap.classList.add("hidden"),L.vignette.classList.remove("low"),L.vignette.style.setProperty("--hurt","0"),L.flash.style.opacity="0",L.chronoFx.classList.remove("on"),L.speedlines.classList.remove("on"),L.healthBlock.classList.remove("low"),L.coreBlock.classList.remove("danger"),L._weaponKey=null,L._hurt=0,L._gap=void 0,yt(L.reloadText,De.hud.reloading),yt(L.bossPhaseLabel,rr(0).phases[0].split("\uFF1A")[0]),Fh(),bi(0)}function ro(){if(typeof tr.requestPointerLock!="function"){ts("\u70B9\u51FB\u753B\u9762\u5373\u53EF\u5F00\u59CB");return}try{let n=tr.requestPointerLock();n&&typeof n.catch=="function"&&n.catch(()=>{ts("\u70B9\u51FB\u753B\u9762\u9501\u5B9A\u9F20\u6807",1800)})}catch{ts("\u70B9\u51FB\u753B\u9762\u9501\u5B9A\u9F20\u6807",1800)}}function Ar(n){n=n!==!1,ki()&&(K.runId+=1),es(),lt("resume"),_g(),g.mode="playing",Ci(!0),li(!0),Ps.resize(window.innerWidth/Math.max(1,window.innerHeight)),lt("setSlowmo",!1),lt("bossMode",!1),lt("startMusic","combat"),lt("setIntensity",1),Gl&&wh(),Bi(),n&&ro(),ds=4,Qi=0,ji=0,bi(0)}function Ah(){if(g.mode!=="playing")return;g.mode="paused",it.keys.clear(),it.fireHeld=!1,it.adsHeld=!1,it.adsToggle=!1,it.firePressed=!1,it.jumpQueued=!1,lt("pause"),ua();let n=Pe("pauseTip");n&&(n.textContent=eg(De.tips)),L.pause.classList.remove("hidden"),Qi=0,ji=0,Eh()}function Jd(n){g.mode==="paused"&&(n=n!==!1,L.pause.classList.add("hidden"),g.mode="playing",lt("resume"),it.keys.clear(),it.fireHeld=!1,it.adsHeld=!1,it.adsToggle=!1,it.firePressed=!1,it.jumpQueued=!1,ds=2,Qi=0,ji=0,n&&ro())}function io(){ha(),g.queue=[],g.waveActive=!1,g.waveCfg=null,g.clearPending=!1,g.nextWaveT=0,g.mode="menu",Ft.state.victory=0,Ft.state.victoryTarget=0,Ft.state.boss=0,Ft.state.bossTarget=0,Ft.state.power=1,Ft.state.powerTarget=1,Ft.setBossMode(!1),Ft.setVictory(!1),es(),L.menu.classList.remove("hidden"),Ci(!1),li(!1),L.bossBar.classList.add("hidden"),Is(),L.crosshair.style.display="",L.banner.className="banner",L.indicators.innerHTML="",L.floaters.innerHTML="",L.flash.style.opacity="0",L.chronoFx.classList.remove("on"),L.speedlines.classList.remove("on"),it.keys.clear(),it.fireHeld=!1,it.adsHeld=!1,it.adsToggle=!1,it.firePressed=!1,it.jumpQueued=!1,y.hurt=0,y.dead=!1,g.hurtK=0,g.chronoK=0,g.speedK=0,mt.fov=58,mt.updateProjectionMatrix(),Hd(),kd(),g.menuT=0,ds=3,Qi=0,ji=0}function Wl(){K.active&&ra(),ua(),lt("resume"),lt("setSlowmo",!1),lt("bossMode",!1),lt("setIntensity",0),lt("startMusic","menu"),io()}function Mg(n){if(y.fireCd=Math.max(0,y.fireCd-n),y.swapLock=Math.max(0,y.swapLock-n),y.dashInvuln=Math.max(0,y.dashInvuln-n),y.reloading&&(y.reloadT+=n,!y.reloadSnd2&&y.reloadT>=y.reloadDur*.55&&(y.reloadSnd2=!0,Yt("reload",{volume:.6})),y.reloadT>=y.reloadDur&&iS()),y.regenDelay>0&&(y.regenDelay=Math.max(0,y.regenDelay-n)),ns()||y.regenDelay<=0&&y.shield<y.maxShield&&(y.wasRecharging||(y.wasRecharging=!0,Yt("shield_recharge",{volume:.32})),y.shield=Math.min(y.maxShield,y.shield+16*g.stats.shieldRegenMul*n),y.shield>=y.maxShield&&(y.shield=y.maxShield,y.wasRecharging=!1)),y.dashCd>0){let F=y.dashCd;y.dashCd=Math.max(0,y.dashCd-n),F>0&&y.dashCd===0&&Si(De.floaters.dashReady,"info")}y.slideCd>0&&(y.slideCd=Math.max(0,y.slideCd-n)),y.slideT>0&&(y.slideT=Math.max(0,y.slideT-n),y.onGround||(y.slideT=0)),y.chronoCd>0&&(y.chronoCd=Math.max(0,y.chronoCd-n)),y.chronoT>0&&(y.chronoT-=n,y.chronoT<=0&&(y.chronoT=0,lt("setSlowmo",!1),Yt("chrono_off",{volume:.6}))),y.recoilPitch=pn(y.recoilPitch,0,6.5,n),y.recoilYaw=pn(y.recoilYaw,0,8,n),y.bloom=Math.max(0,y.bloom-Xn[y.current].bloomRecover*n);let e=it.keys,t=0,i=0;(e.has("KeyW")||e.has("ArrowUp"))&&(t+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(t-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(i+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(i-=1);let s=Math.hypot(t,i);s>0&&(t/=s,i/=s);let o=(qt.adsMode==="toggle"?it.adsToggle:it.adsHeld)&&!y.reloading&&y.dashT<=.02&&y.slideT<=0,c=(e.has("ShiftLeft")||e.has("ShiftRight"))&&t>.1&&!o&&y.onGround&&y.dashT<=0&&y.slideT<=0;y.adsK=pn(y.adsK,o?1:0,15,n),y.wantAds=o;let l=Math.sin(y.yaw),u=Math.cos(y.yaw),h=-l*t+u*i,d=-u*t-l*i,p=Math.hypot(h,d);if(p>1e-4&&(h/=p,d/=p),y.dashT>0)y.dashT=Math.max(0,y.dashT-n),y.vel.x=y.dashDir.x*30,y.vel.z=y.dashDir.z*30,y.dashT===0&&(y.vel.x=y.dashDir.x*7.5,y.vel.z=y.dashDir.z*7.5);else if(y.slideT>0){let F=1-y.slideT/rg,B=Rr(bb,Sb,F*F);y.vel.x=pn(y.vel.x,y.slideDir.x*B,3.4,n),y.vel.z=pn(y.vel.z,y.slideDir.z*B,3.4,n)}else{let F=6.3;c?F=9.2:o&&(F=4.3);let B=y.onGround?12:p>.001?3.2:.6;y.vel.x=pn(y.vel.x,h*F,B,n),y.vel.z=pn(y.vel.z,d*F,B,n)}if(y.pos.x+=y.vel.x*n,y.pos.z+=y.vel.z*n,Nl(y.pos,sg,Ft.colliders,Es),y.pos.y=0,y.speed=Math.hypot(y.vel.x,y.vel.z),y.strafeK=pn(y.strafeK,i,8,n),it.jumpQueued&&y.onGround&&y.dashT<=0&&(y.slideT>0&&(y.slideT=0,y.slideCd<.2&&(y.slideCd=.2)),y.vy=gb,y.onGround=!1,Yt("jump",{volume:.45,pitch:ni(.95,1.05)})),it.jumpQueued=!1,(!y.onGround||y.y>0)&&(y.vy-=mb*n,y.y+=y.vy*n,y.y<=0)){let F=Math.abs(y.vy);y.y=0,y.vy=0,y.onGround=!0,y.landKick=Math.min(.13,F*.011),Yt("land",{volume:wt(F/18,.25,.7),pitch:ni(.9,1.05)})}y.landKick=Math.max(0,y.landKick-n*.55);let v=y.onGround?wt(y.speed/6.2,0,1.5):0;y.slideK=pn(y.slideK,y.slideT>0?1:0,14,n),y.bobAmp=pn(y.bobAmp,v*(1-y.adsK*.72)*(1-y.slideK*.8),8,n),y.bobPhase+=n*(6.5+y.speed*.85);let E=Math.abs(Math.sin(y.bobPhase))*.028*y.bobAmp,m=Math.cos(y.bobPhase)*.022*y.bobAmp;g.shake=Math.max(0,g.shake-n*(1.6+g.shake*3.5));let f=g.shake,b=(Math.random()*2-1)*f*.028,T=(Math.random()*2-1)*f*.028,M=(Math.random()*2-1)*f*.04;mt.position.set(y.pos.x+m*.35,y.y+Ch+E-y.landKick-y.slideK*.62,y.pos.z),mt.rotation.order="YXZ";let R=-y.strafeK*.016*wt(y.speed/6,0,1.2)*(1-y.adsK*.6),I=-y.slideK*.05;mt.rotation.set(wt(y.pitch+y.recoilPitch+b,-1.5,1.5),y.yaw+y.recoilYaw+T,R+I+M,"YXZ"),y.fovKick=pn(y.fovKick,0,8,n);let x=Xn[y.current],C=Ih+(c?4.5:0)+y.slideK*3.2;C=Rr(C,x.fovAds,y.adsK)+y.fovKick,Math.abs(C-mt.fov)>.02&&(mt.fov=pn(mt.fov,C,11,n),mt.updateProjectionMatrix()),mt.updateMatrixWorld(),y.spread=mg(x),(it.firePressed||it.fireHeld)&&(x.auto?it.fireHeld:it.firePressed)&&y.swapLock<=0&&!y.reloading&&y.fireCd<=0&&(y.ammo[y.current]>0?gg():(Yt("dry_fire",{volume:.4}),y.fireCd=.22,Th())),it.firePressed=!1,y.swayX=pn(y.swayX,0,11,n),y.swayY=pn(y.swayY,0,11,n),g.speedK=pn(g.speedK,y.dashT>0?1:0,12,n),g.chronoK=pn(g.chronoK,y.chronoT>0?1:0,8,n)}function fS(n,e){let t=wt(Xn[y.current].fovAds/Ih*.92,.3,1),i=.0019*qt.sens*Rr(1,t,y.adsK);n=wt(n,-160,160),e=wt(e,-160,160),y.yaw-=n*i,y.pitch-=e*i,y.pitch=wt(y.pitch,-1.45,1.45),y.swayX=wt(y.swayX+n*.012,-1.5,1.5),y.swayY=wt(y.swayY+e*.012,-1.5,1.5)}function pS(){if(g.mode!=="playing"||y.dead||y.dashCd>0||y.dashT>0)return;let n=it.keys,e=0,t=0;(n.has("KeyW")||n.has("ArrowUp"))&&(e+=1),(n.has("KeyS")||n.has("ArrowDown"))&&(e-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(t+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(t-=1);let i=Math.sin(y.yaw),s=Math.cos(y.yaw),r=-i*e+s*t,o=-s*e-i*t,a=Math.hypot(r,o);a<.01?(r=-i,o=-s):(r/=a,o/=a),y.dashDir.set(r,0,o).normalize(),y.dashT=.17,y.dashCd=y.dashCdMax,y.dashInvuln=g.stats.dashInvuln,y.slideT=0,y.adsK=0,Xd(),Yt("dash",{volume:.75,pitch:ni(.95,1.05)}),Jt.ring(new D(y.pos.x,y.y+1.05,y.pos.z),on.amber,{billboard:!0,from:.3,to:2.4,life:.3,intensity:1.2}),Jt.burst(new D(y.pos.x,y.y+.9,y.pos.z),{count:14,color:on.amber,speedMin:1,speedMax:5,life:.4,size:.08,gravity:.2,drag:2.5,radius:.35}),zi(.15),Si(De.hud.dash,"info",20,20)}function mS(){if(g.mode!=="playing"||y.dead||y.slideT>0||y.slideCd>0||y.dashT>0||!y.onGround)return;let n=it.keys,e=0,t=0;(n.has("KeyW")||n.has("ArrowUp"))&&(e+=1),(n.has("KeyS")||n.has("ArrowDown"))&&(e-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(t+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(t-=1);let i=Math.sin(y.yaw),s=Math.cos(y.yaw),r=-i*e+s*t,o=-s*e-i*t,a=Math.hypot(r,o);a<.01?(r=-i,o=-s):(r/=a,o/=a),y.slideDir.set(r,0,o).normalize(),y.slideT=rg,y.slideCd=og,y.adsK=Math.min(y.adsK,.3),qt.adsMode==="toggle"&&(it.adsToggle=!1),Yt("dash",{volume:.5,pitch:.72});let c=new D(y.pos.x,.14,y.pos.z);Jt.burst(c,{count:10,color:[.55,.62,.68],speedMin:.8,speedMax:3.2,life:.5,size:.09,gravity:.6,drag:2.6,radius:.5,up:.9}),Jt.ring(c.clone().setY(.12),on.cyan,{floor:!0,from:.2,to:1.8,life:.32,intensity:.6}),zi(.06)}function bg(){if(!(g.mode!=="playing"||y.dead||y.chronoCd>0||y.chronoT>0)){if(ns()){if(y.chronoT=y.chronoDur,y.chronoCd=y.chronoCdMax,K.sess&&K.sess.connected)try{K.sess.send({t:"chrono"})}catch{}Yt("chrono_on",{volume:.75}),lt("setSlowmo",!0),Jt.ring(new D(y.pos.x,y.y+1,y.pos.z),on.cyan,{billboard:!0,from:.4,to:4.5,life:.5,intensity:1.5}),Jt.ring(new D(0,.07,0),on.cyan,{floor:!0,from:1.2,to:15,life:.8,intensity:1}),Si(De.floaters.chrono,"info",0,-36),Ir(.1);return}y.chronoT=y.chronoDur,y.chronoCd=y.chronoCdMax,Yt("chrono_on",{volume:.75}),lt("setSlowmo",!0),Jt.ring(new D(y.pos.x,y.y+1,y.pos.z),on.cyan,{billboard:!0,from:.4,to:4.5,life:.5,intensity:1.5}),Jt.ring(new D(0,.07,0),on.cyan,{floor:!0,from:1.2,to:15,life:.8,intensity:1}),Si(De.floaters.chrono,"info",0,-36),Ir(.1)}}function Sg(n){Ps.update(n,{ads:y.wantAds,swayX:wt(y.swayX,-1.6,1.6),swayY:wt(y.swayY,-1.6,1.6),moveSpeed:y.speed,grounded:y.onGround,strafe:y.strafeK,landing:y.landKick*3.2,reloading:y.reloading,reloadK:y.reloading?wt(y.reloadT/Math.max(.01,y.reloadDur),0,1):0})}function gS(n){if(!g.waveActive||!g.waveCfg||g.waveCfg.boss)return;let e=g.waveCfg;if(g.queue.length===0)return;let t=0;for(let i of g.enemies)i.dead||t++;if(g.spawnT-=n,g.spawnT<=0&&t<e.maxAlive){let i=g.queue.shift();Vd(i,e.hpScale),g.spawnT=e.interval*ni(.82,1.15)}g.spawnT<0&&(g.spawnT=0)}function $d(n,e){sw(),nr.wave=g.waveIndex+1,km(g.enemies,n,nr);for(let t=g.enemies.length-1;t>=0;t--){let i=g.enemies[t];i.remove&&(mn.remove(i.group),g.enemies.splice(t,1),i===g.boss&&(g.boss=null))}}function xS(n){let e=0;for(let t of g.enemies)t.dead||t.spawnT>0||(t.type==="boss"?e+=5+(t.phase||1)*3:Math.hypot(t.pos.x,t.pos.z)<5.5&&(e+=Mb[t.type]||4));if(!(e<=0)){if(g.god||(g.coreHp=Math.max(0,g.coreHp-e*n)),g.coreFxT-=n,g.coreFxT<=0){g.coreFxT=.3;let t=ni(Math.PI*2),i=3;Jt.hitSpark(new D(Math.cos(t)*i,ni(1.2,3.8),Math.sin(t)*i),new D(-Math.cos(t),.2,-Math.sin(t)),on.red,.75)}g.coreHp<=0&&g.mode==="playing"&&vg("core")}}function yS(n){if(g.elapsed+=n,g.hitSfxT=Math.max(0,g.hitSfxT-n),g.comboT>0&&(g.comboT-=n,g.comboT<=0&&(g.combo=0,g.comboT=0)),g.bossCineT>0&&(g.bossCineT-=n,g.bossCineT<=0&&L.bossCine.classList.remove("show")),Mg(n),g.mode!=="playing"){bi(n),Hl(n);return}g.waveActive&&g.waveCfg&&g.waveCfg.boss&&!g.bossSpawned&&(g.bossSpawnT-=n,g.bossSpawnT<=0&&Wd()),gS(n),ug(n);let e=y.chronoT>0?.3:1;if($d(n*e,e),g.mode!=="playing"){bi(n),Hl(n);return}if(Uh(n*e,!0),g.mode==="playing"&&xS(n*e),g.mode==="playing"&&cS(),g.mode!=="playing"){bi(n),Hl(n);return}if(!g.waveActive&&g.nextWaveT>0&&(g.nextWaveT-=n,g.nextWaveT<=0&&xg(g.waveIndex+1)),g.clearPending&&(g.clearDelay-=n,g.clearDelay<=0)){g.clearPending=!1,yg(),bi(0);return}let t=wt(g.coreHp/g.coreMax,0,1);g.worldTime+=n,Ft.update(n,g.worldTime,mt,y.pos,{power:.55+.45*t,timeScale:1}),Jt.update(n),Sg(n),bi(n),Hl(n)}function vS(n){g.deathT-=n;let e=.5;g.worldTime+=n*e,g.shake=Math.max(0,g.shake-n*2.2),mt.position.y=pn(mt.position.y,.55,2.6,n),mt.rotation.z=pn(mt.rotation.z,.42,2.4,n),mt.rotation.x=pn(mt.rotation.x,-.22,2.2,n),Ft.update(n*e,g.worldTime,mt,y.pos,{power:.2,timeScale:e}),Jt.update(n*e),$d(n*e,e),Uh(n*e,!1),bi(n),g.deathT<=0&&uS()}function _S(n){g.victoryT-=n;let e=.45;g.worldTime+=n*e,mt.position.y=pn(mt.position.y,y.y+Ch+.85,1.3,n),mt.rotation.z=pn(mt.rotation.z,0,1.5,n),mt.rotation.x=pn(mt.rotation.x,-.08,1.2,n),mt.fov=pn(mt.fov,74,1.2,n),mt.updateProjectionMatrix(),Ft.update(n*e,g.worldTime,mt,y.pos,{power:1,timeScale:e}),Jt.update(n*e),$d(n*e,e),Uh(n*e,!1),bi(n),g.victoryT<=0&&(g.stageIndex<Pr-1?dS():hS())}function MS(n){let e=g.mode==="victory",t=.55;g.worldTime+=n*t,y.hurt=Math.max(0,y.hurt-n*1.5),g.chronoK=pn(g.chronoK,0,4,n),g.speedK=pn(g.speedK,0,4,n),g.hurtK=pn(g.hurtK,wt(y.hurt,0,1)*.9,6,n),Ft.update(n*t,g.worldTime,mt,y.pos,{power:e?1:.25,timeScale:t}),Jt.update(n*t)}function bS(n){g.menuT+=n,g.worldTime+=n;let e=g.menuT,t=Ln*.74+Math.sin(e*.08)*2.4,i=e*.032+.6;mt.position.set(Math.sin(i)*t,6.2+Math.sin(e*.1)*1.4,Math.cos(i)*t),mt.rotation.order="YXZ",mt.lookAt(.4,4.2,0),mt.rotateY(.3),mt.rotateZ(Math.sin(e*.05)*.02),Math.abs(mt.fov-58)>.01&&(mt.fov=58,mt.updateProjectionMatrix()),g.menuFloorPos.set(mt.position.x,0,mt.position.z),Ft.update(n,g.worldTime,mt,g.menuFloorPos,{power:1,timeScale:1}),Jt.update(n)}function bi(n){if(g.waveIndex>=0){let oe=Lh(g.waveIndex),ae=aa(g.waveIndex),ne=zd(oe,ae);yt(L.waveEn,"STAGE "+oa[oe]+" \xB7 WAVE "+so(ae)),yt(L.waveTotal,"/ "+Yn),yt(L.waveName,ne.name),yt(L.waveSub,ne.en)}let e=wt(g.coreHp/g.coreMax*100,0,100);Ol(L.coreFill,e),yt(L.corePct,String(Math.round(e)));let t=e<30;L.coreBlock&&L.coreBlock._danger!==t&&(L.coreBlock._danger=t,L.coreBlock.classList.toggle("danger",t));let i=g.stageIndex===0?"\u957F\u660E\u706F":"\u9ECE\u660E\u6838\u5FC3";yt(L.coreLabel,t?i+" \xB7 \u544A\u6025":g.stageIndex===0?"\u957F\u660E\u706F \xB7 \u5728\u7EBF":De.hud.coreOnline);let s=!!(g.waveCfg&&g.waveCfg.boss),r=L.objective?L.objective.firstChild:null;for(;r&&r.nodeType!==3;)r=r.nextSibling;if(r){let oe=s?"\u51FB\u843D"+rr(g.stageIndex).name:"\u5269\u4F59\u654C\u4EBA ";r.nodeValue!==oe&&(r.nodeValue=oe)}if(L.remain){let oe=g.queue.length;for(let ne of g.enemies)ne.dead||oe++;yt(L.remain,String(oe));let ae=s?"none":"inline";L.remain._disp!==ae&&(L.remain._disp=ae,L.remain.style.display=ae)}yt(L.score,lb(g.score)),yt(L.time,Fd(g.elapsed));let o=1+Math.min(g.combo,40)*.05;yt(L.chain,"\xD7"+o.toFixed(1));let a=o>=1.5;if(L.chainWrap._hot!==a&&(L.chainWrap._hot=a,L.chainWrap.classList.toggle("hot",a)),g.boss){let oe=wt(g.boss.hp/Math.max(1,g.boss.hpMax)*100,0,100);Ol(L.bossFill,oe);let ne=(rr(g.stageIndex).phases[Math.max(0,Math.min(2,(g.boss.phase||1)-1))]||"").split("\uFF1A")[0];yt(L.bossPhaseLabel,ne)}let c=wt(y.shield/Math.max(1,y.maxShield)*100,0,100),l=wt(y.hp/Math.max(1,y.maxHp)*100,0,100);Ol(L.shieldFill,c),yt(L.shield,String(Math.ceil(y.shield))),Ol(L.healthFill,l),yt(L.health,String(Math.ceil(y.hp)));let u=y.hp<=32;L.healthBlock&&L.healthBlock._low!==u&&(L.healthBlock._low=u,L.healthBlock.classList.toggle("low",u),L.vignette.classList.toggle("low",u&&!y.dead));let h=y.current,d=Xn[h],p=De.weapons[h];if(L._weaponKey!==h){L._weaponKey=h,yt(L.weaponEn,p.en),yt(L.weaponName,p.name);for(let oe of L.wslots)oe.classList.toggle("active",oe.dataset.weapon===h)}yt(L.weaponLevel,"MK "+Pb(1+g.upgrades.overcharge));let v=y.ammo[h];yt(L.ammoMag,String(v));let E=v<=Math.max(1,Math.floor(d.magSize*.25));yt(L.ammoHint,y.reloading?"":E?De.hud.lowAmmo:"");let m="ammo-mag"+(E&&!y.reloading?" low":"");L.ammoMag._cls!==m&&(L.ammoMag._cls=m,L.ammoMag.className=m);let f=1-wt(y.chronoCd/Math.max(.01,y.chronoCdMax),0,1),b=1-wt(y.dashCd/Math.max(.01,y.dashCdMax),0,1);Id(L.chronoRing,"--p",f.toFixed(3)),Id(L.dashRing,"--p",b.toFixed(3));let T=y.chronoT>0;Pd(L.abilityChrono,T,!T&&y.chronoCd>0,T?"\u51DD\u6EDE "+y.chronoT.toFixed(1)+"s":y.chronoCd>0?y.chronoCd.toFixed(1)+"s":De.hud.ready,L.chronoTxt);let M=y.dashT>0;Pd(L.abilityDash,M,!M&&y.dashCd>0,M?"\u51B2\u523A":y.dashCd>0?y.dashCd.toFixed(1)+"s":De.hud.ready,L.dashTxt);let R=y.slideCd>0?1-wt(y.slideCd/og,0,1):(y.slideT>0,1);Id(L.slideRing,"--p",R.toFixed(3));let I=y.slideT>0;Pd(L.abilitySlide,I,!I&&y.slideCd>0,I?"\u6ED1\u94F2":y.slideCd>0?y.slideCd.toFixed(1)+"s":De.hud.ready,L.slideTxt);let x=y.reloading&&g.mode==="playing";L.reloadWrap._show!==x&&(L.reloadWrap._show=x,L.reloadWrap.classList.toggle("hidden",!x)),x&&Ol(L.reloadFill,y.reloadT/Math.max(.01,y.reloadDur)*100);let F=g.mode==="playing"&&!y.dead&&y.adsK>.5&&!y.reloading,B=F&&(h==="pulse"||h==="corona"),X=F&&h==="rail";L.dotSight&&L.dotSight._on!==B&&(L.dotSight._on=B,L.dotSight.classList.toggle("on",B)),L.scopeMask&&L.scopeMask._on!==X&&(L.scopeMask._on=X,L.scopeMask.classList.toggle("on",X));let ie="crosshair"+(y.reloading?" ads":"")+(y.adsK>.45?" aim":"")+(h==="rail"?" rail":"")+(B||X?" hide":"");L.crosshair._cls!==ie&&(L.crosshair._cls=ie,L.crosshair.className=ie);let he=window.innerHeight*.5/Math.tan(mt.fov*Math.PI/360),N=wt(3.5+y.spread*he,3.5,52);y.reloading&&(N+=6),(L._gap===void 0||Math.abs(L._gap-N)>.3)&&(L._gap=N,L.crosshair.style.setProperty("--gap",N.toFixed(1)+"px"));let q=wt(y.hurt,0,1.25)*.72;(L._hurt===void 0||Math.abs(L._hurt-q)>.01)&&(L._hurt=q,L.vignette.style.setProperty("--hurt",q.toFixed(2)));let Y=y.chronoT>0;L.chronoFx._on!==Y&&(L.chronoFx._on=Y,L.chronoFx.classList.toggle("on",Y));let J=y.dashT>0;L.speedlines._on!==J&&(L.speedlines._on=J,L.speedlines.classList.toggle("on",J)),y.hurt=Math.max(0,y.hurt-n*1.9),g.hurtK=pn(g.hurtK,wt(y.hurt,0,1)*.9,9,n)}function Hl(n){let e=L.radarCtx;if(!e||(g.radarAcc+=n,g.radarAcc<.033))return;g.radarAcc=0;let t=L.radar.width,i=t/2,s=t/2,r=92;e.clearRect(0,0,t,t),e.save(),e.beginPath(),e.arc(i,s,r,0,Math.PI*2),e.clip(),e.fillStyle="rgba(5,10,20,0.55)",e.fillRect(0,0,t,t),e.strokeStyle="rgba(111,227,255,0.16)",e.lineWidth=1;for(let p of[.33,.66,1])e.beginPath(),e.arc(i,s,r*p,0,Math.PI*2),e.stroke();e.beginPath(),e.moveTo(i-r,s),e.lineTo(i+r,s),e.moveTo(i,s-r),e.lineTo(i,s+r),e.stroke();let o=y.yaw,a=Math.sin(o),c=Math.cos(o),l=r/(Ln+2),u=(p,v)=>{let E=p-y.pos.x,m=v-y.pos.z,f=E*c-m*a,b=-(E*a+m*c);return[i+f*l,s-b*l]},h=u(0,0);e.fillStyle=g.coreHp/g.coreMax<.3?"rgba(255,90,80,0.9)":"rgba(111,227,255,0.9)",e.beginPath(),e.arc(h[0],h[1],4.2,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(111,227,255,0.5)",e.lineWidth=1.2,e.beginPath(),e.arc(h[0],h[1],7,0,Math.PI*2),e.stroke();let d=g.time*1.8%(Math.PI*2);e.strokeStyle="rgba(111,227,255,0.35)",e.lineWidth=1.4,e.beginPath(),e.moveTo(i,s),e.lineTo(i+Math.sin(d)*r,s-Math.cos(d)*r),e.stroke();for(let p of g.enemies){if(p.dead)continue;let v=u(p.pos.x,p.pos.z);if(p.type==="boss")e.fillStyle="rgba(255,90,180,0.95)",e.beginPath(),e.arc(v[0],v[1],6,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255,120,200,0.7)",e.lineWidth=1.5,e.beginPath(),e.arc(v[0],v[1],10,0,Math.PI*2),e.stroke();else{let E=p.type==="wraith"?"rgba(190,140,255,0.95)":p.type==="stalker"?"rgba(255,95,125,0.95)":"rgba(255,160,70,0.95)";e.fillStyle=E,e.beginPath(),e.arc(v[0],v[1],p.type==="bulwark"?3.6:2.6,0,Math.PI*2),e.fill(),p.spawnT>0&&(e.strokeStyle=E,e.lineWidth=1,e.beginPath(),e.arc(v[0],v[1],5.5,0,Math.PI*2),e.stroke())}}for(let p of sr){let v=u(p.x,p.z);e.fillStyle="rgba(255,200,90,0.9)",e.fillRect(v[0]-1.5,v[1]-1.5,3,3)}e.restore(),e.save(),e.translate(i,s),e.fillStyle="#ffd166",e.beginPath(),e.moveTo(0,-8),e.lineTo(5.5,6),e.lineTo(0,3),e.lineTo(-5.5,6),e.closePath(),e.fill(),e.restore(),e.strokeStyle="rgba(111,227,255,0.35)",e.lineWidth=2,e.beginPath(),e.arc(i,s,r,0,Math.PI*2),e.stroke()}function ql(){it.keys.clear(),it.fireHeld=!1,it.firePressed=!1,it.adsHeld=!1,it.adsToggle=!1,it.jumpQueued=!1}function Ld(){let n=document.activeElement;n&&n!==tr&&typeof n.blur=="function"&&n.blur()}function SS(n){let e=n.code;if(ns()){if(e==="KeyL"&&!n.repeat){n.preventDefault(),ra(),io();return}if(e==="Escape"){n.preventDefault(),g.mode==="victory"||g.mode==="defeat"?(ra(),io()):ts("\u7EC4\u961F\u4E2D\u7531\u623F\u4E3B\u63A7\u5236\u6682\u505C \xB7 \u6309 L \u79BB\u5F00\u961F\u4F0D",2200);return}if(g.mode!=="playing"){(e==="Enter"||e==="NumpadEnter"||e==="Space")&&n.preventDefault();return}}if(g.mode==="playing"){if((e==="Space"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Tab"||e==="Enter"||e==="NumpadEnter")&&n.preventDefault(),e==="Escape"){Ah();return}if(n.repeat)return;if(e==="Space"){it.jumpQueued=!0;return}if(e==="KeyR"){Th();return}if(e==="KeyQ"){bg();return}if(e==="KeyV"){pS();return}if(e==="KeyC"){mS();return}if(e==="Digit1"||e==="Numpad1"){Vl("pulse");return}if(e==="Digit2"||e==="Numpad2"){Vl("corona");return}if(e==="Digit3"||e==="Numpad3"){Vl("rail");return}e&&it.keys.add(e);return}if(g.mode==="upgrade"){if(n.repeat)return;let t={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2};if(t[e]!==void 0){n.preventDefault();let i=g.offered[t[e]];i&&Yd(i)}return}if(g.mode==="paused"){e==="Escape"&&(n.preventDefault(),Jd(!0));return}if(g.mode==="victory"||g.mode==="defeat"){if(n.repeat)return;e==="Enter"||e==="NumpadEnter"?(n.preventDefault(),Bi(),g.mode==="victory"&&g.stageClearPending?Kd():Ar(!0)):e==="Escape"&&(n.preventDefault(),Wl());return}}function wS(n){n.code&&it.keys.delete(n.code)}function ES(n){let e=n.target;if(!e||typeof e.closest!="function"||!e.closest("button"))return;let t=performance.now();t-(g._hoverAt||0)<45||(g._hoverAt=t,Yt("ui_hover",{volume:.22}))}function TS(n){let e=n.target;!e||typeof e.closest!="function"||e.closest("button")&&Yt("ui_click",{volume:.4})}function AS(){window.addEventListener("pointerdown",()=>Bi(),!0),window.addEventListener("blur",()=>ql()),document.addEventListener("visibilitychange",()=>{document.hidden&&g.mode==="playing"&&!ns()&&Ah()}),document.addEventListener("mousemove",n=>{Ri&&g.mode==="playing"&&fS(n.movementX||0,n.movementY||0)}),tr.addEventListener("mousedown",n=>{if(g.mode==="playing"){if((n.button===0||n.button===1||n.button===2)&&n.preventDefault(),!Ri){ro();return}n.button===0?(it.fireHeld=!0,it.firePressed=!0):n.button===2&&(qt.adsMode==="toggle"?it.adsToggle=!it.adsToggle:it.adsHeld=!0)}}),document.addEventListener("mouseup",n=>{n.button===0?it.fireHeld=!1:n.button===2&&(it.adsHeld=!1)}),document.addEventListener("contextmenu",n=>{(n.target===tr||Ri)&&n.preventDefault()}),document.addEventListener("auxclick",n=>{(n.target===tr||Ri)&&n.preventDefault()}),document.addEventListener("pointerlockchange",()=>{let n=document.pointerLockElement===tr;if(Ri=n,n){Cd=!0;return}let e=Cd;Cd=!1,ql(),e&&g.mode==="playing"&&g.waveActive&&!ns()&&Ah()}),document.addEventListener("pointerlockerror",()=>{ts("\u70B9\u51FB\u753B\u9762\u9501\u5B9A\u9F20\u6807",1800)}),tr.addEventListener("wheel",n=>{if(g.mode!=="playing"||!Ri||(n.preventDefault(),Math.abs(n.deltaY)<1))return;let e=["pulse","corona","rail"],t=e.indexOf(y.current),i=n.deltaY>0?1:e.length-1;Vl(e[(t+i)%e.length])},{passive:!1}),document.addEventListener("keydown",SS),document.addEventListener("keyup",wS),document.addEventListener("pointerover",ES),document.addEventListener("click",TS)}function RS(){let n=(e,t)=>{let i=Pe(e);i&&i.addEventListener("click",()=>{t(),Ld()})};n("btnStart",()=>{Bi(),Ar(!0)}),n("btnResume",()=>{Bi(),Jd(!0)}),n("btnRestartPause",()=>{Bi(),Ar(!0)}),n("btnQuit",()=>{Wl()}),n("btnVictoryAgain",()=>{Bi(),g.mode==="victory"&&g.stageClearPending?Kd():Ar(!0)}),n("btnVictoryMenu",()=>{Wl()}),n("btnDefeatAgain",()=>{Bi(),Ar(!0)}),n("btnDefeatMenu",()=>{Wl()}),L.upgradeCards&&L.upgradeCards.addEventListener("click",e=>{let t=e.target&&typeof e.target.closest=="function"?e.target.closest(".upg-card"):null;t&&t.dataset&&t.dataset.key&&(Yd(t.dataset.key),Ld())});for(let e of L.wslots)e.addEventListener("click",()=>{g.mode==="playing"&&e.dataset.weapon&&Vl(e.dataset.weapon)});n("btnCoop",()=>{Bi(),tw()}),n("btnCoopHost",()=>{Pg()}),n("btnCoopJoin",()=>{Rh(L.coopRoomInput?L.coopRoomInput.value:"")}),L.coopRoomInput&&L.coopRoomInput.addEventListener("keydown",e=>{(e.code==="Enter"||e.code==="NumpadEnter")&&(e.preventDefault(),e.stopPropagation(),Rh(L.coopRoomInput.value),Ld())}),n("btnCoopCopy",()=>{let e=ew();try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(e).then(()=>ts("\u9080\u8BF7\u94FE\u63A5\u5DF2\u590D\u5236 \xB7 \u53D1\u7ED9\u670B\u53CB\u4E00\u8D77\u5B88\u591C",1800)).catch(()=>ts("\u9080\u8BF7\u94FE\u63A5\uFF1A"+e,3e3));return}}catch{}ts("\u9080\u8BF7\u94FE\u63A5\uFF1A"+e,3e3)}),n("btnCoopStart",()=>{if(ki()){if(!K.sess||!K.sess.peerConnected){ts("\u7B49\u5F85\u961F\u53CB\u52A0\u5165\u540E\u518D\u51FA\u53D1",1600);return}Ud(),Ar(!0)}}),n("btnCoopBack",()=>{K.active&&ra(),io()}),n("btnCoopLeave",()=>{K.active&&ra(),io()})}function CS(){return Ar(!1),g.mode}function IS(){return Wl(),g.mode}function PS(){return Ah(),g.mode}function LS(){return Jd(!1),g.mode}function DS(n){return g.god=n!==!1,g.god}function NS(){let n=0;for(let e of g.enemies)e.dead||n++;return{mode:g.mode,wave:g.waveIndex+1,stage:g.stageIndex,stageClearPending:g.stageClearPending,waveActive:g.waveActive,hp:+y.hp.toFixed(2),shield:+y.shield.toFixed(2),maxShield:y.maxShield,core:+g.coreHp.toFixed(2),score:Math.round(g.score),kills:g.kills,shots:g.shots,hits:g.hits,combo:g.combo,maxCombo:g.maxCombo,elapsed:+g.elapsed.toFixed(2),enemies:g.enemies.length,alive:n,bossHp:g.boss?Math.max(0,+g.boss.hp.toFixed(2)):0,bossAlive:!!(g.boss&&!g.boss.dead),bossPhase:g.bossPhase,upgrades:Object.assign({},g.upgrades),offered:g.offered.slice(),nextWaveT:+g.nextWaveT.toFixed(2),clearPending:g.clearPending,queue:g.queue.length,quality:qt.quality,renderW:Math.round(bh*na),renderH:Math.round(Sh*na),fps:Math.round(no),resMul:+er.toFixed(2),pointerLocked:Ri,player:[y.pos.x,+y.pos.y.toFixed(2),y.pos.z],yaw:y.yaw,pitch:y.pitch,cameraFov:+mt.fov.toFixed(2),vmVisible:g.vmVisible,weapon:y.current,ammo:Object.assign({},y.ammo),adsK:+y.adsK.toFixed(2),adsMode:qt.adsMode,adsToggle:it.adsToggle,dotOn:!!(L.dotSight&&L.dotSight.classList.contains("on")),scopeOn:!!(L.scopeMask&&L.scopeMask.classList.contains("on")),weaponKey:y.current,chronoT:+y.chronoT.toFixed(2),chronoCd:+y.chronoCd.toFixed(2),dashCd:+y.dashCd.toFixed(2),dashT:+y.dashT.toFixed(2),slideT:+y.slideT.toFixed(2),slideCd:+y.slideCd.toFixed(2),coopRole:K.active?K.role:"",coopRoom:K.active?K.room:"",reloading:y.reloading,god:g.god,bossCine:g.bossCineT,victoryT:+g.victoryT.toFixed(2),deathT:+g.deathT.toFixed(2)}}function wg(n){return g.mode!=="playing"?!1:(n=wt(n|0,1,Bd),pg(),la(),Zd(),g.queue.length=0,g.waveActive=!1,g.clearPending=!1,g.nextWaveT=0,g.waveIndex=n-1,xg(n-1),!0)}function US(n,e){if(g.mode!=="playing"||n!=="wraith"&&n!=="stalker"&&n!=="bulwark"&&n!=="boss")return 0;e=wt(e===void 0?1:e|0,1,24);let t=0;for(let i=0;i<e;i++)if(n==="boss"){if(g.boss&&!g.boss.dead)break;Wd(),t++}else Vd(n,g.waveCfg?g.waveCfg.hpScale:1),t++;return t}function Eg(){let n=0,e=g.enemies.slice();for(let t of e)t.dead||t.dying||(Yl(t,1e9,!1,null,{ignoreInvuln:!0,quiet:!0}),n++);return n}function FS(){return g.mode!=="playing"?0:(g.queue.length=0,Eg())}function BS(n){return ca(Math.max(0,+n||0),null,"debug"),+y.hp.toFixed(2)}function OS(){return g.god=!1,y.dashInvuln=0,ca(9999,null,"debug"),g.mode}function zS(){return g.mode!=="playing"||((!g.boss||g.boss.dead)&&Wd(),!g.boss)?!1:(g.boss.invuln=0,Yl(g.boss,1e9,!1,null,{ignoreInvuln:!0,quiet:!0}),!0)}function kS(n,e){if(!(n in g.upgrades))return!1;let t=Ph(n);return e=Math.max(0,Math.min(t,e===void 0?1:e|0)),g.upgrades[n]=Math.min(t,g.upgrades[n]+e),g.stats=Xl(g.upgrades),y.maxShield=g.stats.maxShield,y.shield=Math.min(y.shield,y.maxShield),y.chronoCdMax=g.stats.chronoCd,y.chronoDur=g.stats.chronoDur,y.chronoCd=Math.min(y.chronoCd,y.chronoCdMax),y.dashCdMax=g.stats.dashCd,y.dashCd=Math.min(y.dashCd,y.dashCdMax),bi(0),g.upgrades[n]}function Tg(n,e,t){let i=y.pos.x,s=y.y+Ch,r=y.pos.z,o=n-i,a=e-s,c=t-r,l=Math.hypot(o,c);return y.yaw=Math.atan2(-o,-c),y.pitch=wt(Math.atan2(a,Math.max(1e-4,l)),-1.45,1.45),y.recoilPitch=0,y.recoilYaw=0,mt.position.set(i,s,r),mt.rotation.set(y.pitch,y.yaw,0,"YXZ"),mt.updateMatrixWorld(),{yaw:y.yaw,pitch:y.pitch,dist:Math.hypot(l,a)}}function HS(){let n=null,e=1e9;for(let s of g.enemies){if(s.dead||s.dying)continue;let r=Math.hypot(s.pos.x-y.pos.x,s.pos.z-y.pos.z);r<e&&(e=r,n=s)}if(!n)return null;let t=n.type==="boss"?n.pos.y:n.pos.y+(n.type==="bulwark"?1.6:1.3),i=Tg(n.pos.x,t,n.pos.z);return{type:n.type,x:n.pos.x,y:t,z:n.pos.z,yaw:i.yaw,pitch:i.pitch,dist:i.dist}}function GS(n,e,t){return Tg(+n||0,+e||0,+t||0)}function VS(){if(g.mode!=="playing")return!1;y.fireCd=0,y.swapLock=0,y.reloading&&Xd();let n=y.current;return y.ammo[n]<=0&&(y.ammo[n]=Xn[n].magSize),gg(),{ammo:y.ammo[n],current:n,bloom:+y.bloom.toFixed(4),spread:+y.spread.toFixed(4)}}function WS(n){return g.coreHp=wt(+n||0,0,g.coreMax),bi(0),g.coreHp}function qS(n,e){return y.pos.x=+n||0,y.pos.z=+e||0,Nl(y.pos,sg,Ft.colliders,Es),mt.position.set(y.pos.x,y.y+Ch,y.pos.z),[y.pos.x,y.pos.z]}function XS(){return g.mode!=="playing"?!1:(g.clearPending=!1,yg(),g.mode==="upgrade")}function YS(n){let e=n||g.offered[0];return e?(Yd(e),g.mode==="playing"):!1}function KS(){return{bolts:ai.length,hazards:mi.length,beams:ui.length,pickups:sr.length}}function ZS(n){return g.mode!=="playing"?!1:(n=wt(n|0,0,Pr-1),wg(n*Yn+1)?n:!1)}function JS(){return g.mode!=="victory"||!g.stageClearPending?!1:(Kd(),g.stageIndex)}var Qd={ready:!1,startRun:CS,menu:IS,pause:PS,resume:LS,god:DS,state:NS,setWave:wg,spawn:US,skipWave:FS,killAll:Eg,damagePlayer:BS,lose:OS,win:zS,grant:kS,aim:HS,fire:VS,face:GS,setCore:WS,teleport:qS,openUpgrade:XS,pick:YS,threatCounts:KS,setStage:ZS,nextStage:JS},yh=0;function $S(){jo.uniforms.uTime.value=g.time,jo.uniforms.uHurt.value=g.hurtK,jo.uniforms.uChrono.value=g.chronoK,jo.uniforms.uSpeed.value=g.speedK,Cr.render(0);let n=g.mode==="playing"&&y.current==="rail"&&y.adsK>.42&&!y.reloading;g.vmVisible&&!n&&(Oi.autoClear=!1,Oi.clearDepth(),Oi.render(Ps.scene,Ps.camera),Oi.autoClear=!0)}function Ag(n){requestAnimationFrame(Ag),yh||(yh=n);let e=(n-yh)/1e3;yh=n;let t=e>0&&e<5?e:.016,i=Math.min(.05,t);switch(g.time+=t,Td+=t,Ad++,Rd+=t,Rd>=.5&&(no=Ad/Math.max(.001,Td),Td=0,Ad=0,Rd=0,zb()),g.mode){case"playing":ns()?hw(i):yS(i);break;case"dying":vS(i);break;case"victoryPending":_S(i);break;case"paused":case"upgrade":break;case"victory":case"defeat":ns()||MS(i);break;default:bS(i);break}ki()&&rw(t),$S()}function QS(){Ub(),Bb(),AS(),RS();try{let n=String(location.search).match(/[?&]coop=([A-Za-z0-9]+)/);if(n){let e=Bl(n[1]);e&&(L.coopRoomInput&&(L.coopRoomInput.value=e),Rh(e))}}catch{}ta(!0),io(),window.addEventListener("resize",()=>ta(!0)),window.addEventListener("orientationchange",()=>ta(!0)),g.ready=!0,Qd.ready=!0,requestAnimationFrame(Ag),requestAnimationFrame(()=>{requestAnimationFrame(()=>{setTimeout(()=>{L.loading&&L.loading.classList.add("out"),setTimeout(()=>{L.loading&&L.loading.classList.add("hidden")},800)},380)})})}window.__DAWNBREAK__={ready:!1,version:"deepseek-v4.1-flash-1214",debug:Qd};var K={active:!1,role:"",room:"",name:"\u5B88\u591C\u4EBA",sess:null,status:"",peerName:"",runId:0,lastRunId:-1,modeSig:"",upgSig:"",upgOfferedSig:"",uiState:"none",remote:new Map,threatMap:new Map,guest:{x:0,y:0,z:0,w:0,p:0,wp:"pulse",lastSeen:-99,dead:!1,downT:0,hp:100,shield:75,regenDelay:0},guestAvatar:null,hostAvatar:null,hostX:0,hostY:0,hostZ:0,hostYaw:0,hostSeen:-99,localDead:!1,snapT:0,inT:0,enemyTargetGuest:!1,_guestTarget:new D,bufT:0},jm=0;function da(){return jm+=1,jm}var Nt=n=>Math.round(n*100)/100,Tr=n=>Math.round(n*1e3)/1e3;function ns(){return K.active&&K.role==="guest"}function ki(){return K.active&&K.role==="host"}function Rg(n){let e=new Be,t=new Ue(n[0]*.42,n[1]*.42,n[2]*.42),i=new Ue(n[0],n[1],n[2]),s=new rn({color:t,roughness:.55,metalness:.35,emissive:i,emissiveIntensity:.3}),r=new Cn({color:i,toneMapped:!1}),o=new je(new Ka(.3,.62,6,12),s);o.position.y=.92,e.add(o);let a=new je(new _i(.21,16,12),s);a.position.y=1.66,e.add(a);let c=new je(new Tn(.3,.07,.08),r);c.position.set(0,1.68,-.2),e.add(c);let l=new je(new An(.34,.028,8,28),r);l.rotation.x=Math.PI/2,l.position.y=1.98,e.add(l);let u=new je(new Tn(.12,.14,.78),s);u.position.set(.26,1.24,-.42),e.add(u);let h=new je(new Tn(.06,.06,.14),r);h.position.set(.26,1.24,-.86),e.add(h);let d=new je(new Tn(.34,.46,.16),s);d.position.set(0,1.08,.26),e.add(d);let p=new je(new _i(.09,10,8),r);return p.position.set(0,1.08,.36),e.add(p),e.visible=!1,mn.add(e),e}function jd(n,e,t){L.coopOverlay&&(L.coopOverlay.classList.remove("hidden"),K.uiState=n,L.coopLobby&&L.coopLobby.classList.toggle("hidden",n!=="lobby"),L.coopRoom&&L.coopRoom.classList.toggle("hidden",n!=="room"),L.coopWait&&L.coopWait.classList.toggle("hidden",n!=="wait"),n==="wait"&&(e&&L.coopWaitTitle&&(L.coopWaitTitle.textContent=e),t&&L.coopWaitSub&&(L.coopWaitSub.textContent=t)))}function Ud(){L.coopOverlay&&L.coopOverlay.classList.add("hidden"),K.uiState="none"}function jS(n,e){jd("lobby"),L.coopLobbyMsg&&(L.coopLobbyMsg.textContent=n||"\u672A\u8FDE\u63A5 \xB7 \u521B\u5EFA\u6216\u52A0\u5165\u4E00\u4E2A\u623F\u95F4",L.coopLobbyMsg.classList.toggle("err",!!e))}function Cg(){jd("room"),L.coopCode&&(L.coopCode.textContent=K.room||"-----"),Ig()}function Ig(){let n=!!(K.sess&&K.sess.peerConnected);L.coopPeerLine&&(L.coopPeerLine.textContent=n?"\u961F\u53CB\u5DF2\u5C31\u7EEA \xB7 "+(K.peerName||"\u540C\u884C\u8005"):"\u7B49\u5F85\u961F\u53CB\u52A0\u5165\u2026",L.coopPeerLine.classList.toggle("on",n)),L.btnCoopStart&&(L.btnCoopStart.style.opacity=n?"1":"0.55")}function Cs(n,e){jd("wait",n,e)}function ew(){return String(location.href).split("?")[0].split("#")[0]+"?coop="+(K.room||"")}function tw(){if(K.active){K.role==="host"?Cg():Cs(K.uiState==="wait"?void 0:"\u5DF2\u52A0\u5165\u961F\u4F0D",void 0);return}let n=L.coopRoomInput,e=Bl(n?n.value:"");jS(e?"\u68C0\u6D4B\u5230\u9080\u8BF7\u7801 "+e+" \xB7 \u70B9\u51FB\u52A0\u5165\u6216\u521B\u5EFA\u65B0\u623F\u95F4":"\u672A\u8FDE\u63A5 \xB7 \u521B\u5EFA\u6216\u52A0\u5165\u4E00\u4E2A\u623F\u95F4")}function Pg(){if(K.active)return;Bi(),K.active=!0,K.role="host",K.room=wd(),K.name="\u5B88\u591C\u4EBA",K.peerName="",K.runId=1,K.lastRunId=-1,K.modeSig="",K.upgSig="",K.upgOfferedSig="",K.guest.lastSeen=-99,K.guest.dead=!1,K.guest.downT=0,K.guest.hp=100,K.guest.shield=75,Cg();let n=Ed({role:"host",room:K.room,name:K.name,onStatus:(e,t)=>{n===K.sess&&(K.status=e,Dg(e,t))},onPeer:(e,t)=>{n===K.sess&&Lg(e,t)},onMessage:e=>{n===K.sess&&Ug(e)}});K.sess=n,n.start()}function Rh(n){if(K.active)return;let e=Bl(n);if(!e){ts("\u8BF7\u8F93\u5165 5 \u4F4D\u623F\u95F4\u7801",1800);return}Bi(),K.active=!0,K.role="guest",K.room=e,K.name="\u540C\u884C\u8005",K.peerName="",K.lastRunId=-1,K.modeSig="",K.upgSig="",K.upgOfferedSig="",K.localDead=!1,Cs("\u6B63\u5728\u8FDE\u63A5\u961F\u4F0D\u2026","\u623F\u95F4 "+e+" \xB7 \u6B63\u5728\u6572\u54CD\u957F\u591C\u7684\u95E8");let t=Ed({role:"guest",room:e,name:K.name,onStatus:(i,s)=>{t===K.sess&&(K.status=i,Dg(i,s))},onPeer:(i,s)=>{t===K.sess&&Lg(i,s)},onMessage:i=>{t===K.sess&&Fg(i)}});K.sess=t,t.start()}function Lg(n,e){K.active&&(n?K.peerName=e&&e.name||"\u540C\u884C\u8005":K.peerName="",K.role==="host"?(Ig(),!n&&K.uiState==="room"&&ts("\u961F\u53CB\u79BB\u5F00\u4E86\u623F\u95F4",1800)):n?K.uiState==="wait"&&Cs("\u5DF2\u8FDE\u63A5 \xB7 \u7B49\u5F85\u623F\u4E3B\u5F00\u59CB","\u961F\u53CB\uFF1A"+K.peerName+" \xB7 \u623F\u4E3B\u5F00\u59CB\u540E\u81EA\u52A8\u8FDB\u5165\u6218\u6597"):(g.mode==="playing"&&(ql(),ua(),Ci(!1),li(!1),g.mode="paused",lt("pause")),Cs("\u961F\u4F0D\u5DF2\u65AD\u5F00","\u961F\u53CB\u79BB\u5F00\u4E86\u623F\u95F4 \xB7 \u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u8FD4\u56DE\u4E3B\u83DC\u5355")))}function Dg(n,e){if(K.active&&K.uiState!=="lobby"){if(K.role==="host"){(n==="error"||n==="closed")&&K.uiState==="room"&&ts("\u8FDE\u63A5\u4E2D\u65AD \xB7 \u6B63\u5728\u91CD\u8FDE\u2026",1600);return}K.uiState==="wait"&&(n==="connecting"||n==="error"||n==="closed")&&Cs(K.uiState==="wait"&&g.mode==="menu"?"\u6B63\u5728\u8FDE\u63A5\u961F\u4F0D\u2026":void 0,void 0)}}function ra(){if(K.sess)try{K.sess.close()}catch{}K.sess=null,K.active=!1,K.role="",K.peerName="",K.status="",K.localDead=!1,K.enemyTargetGuest=!1;for(let n of K.remote.values())try{mn.remove(n.group)}catch{}K.remote.clear(),K.guestAvatar&&(mn.remove(K.guestAvatar),K.guestAvatar=null),K.hostAvatar&&(mn.remove(K.hostAvatar),K.hostAvatar=null),nw(),K.lastRunId=-1,K.modeSig="",K.upgSig="",K.upgOfferedSig="",L.coopOverlay&&L.coopOverlay.classList.add("hidden"),L.coopDown&&L.coopDown.classList.add("hidden"),L.upgradeCards&&L.upgradeCards.classList.remove("waiting"),K.uiState="none"}function nw(){for(let n=ai.length-1;n>=0;n--)ai[n].netId&&(mn.remove(ai[n].group),ai[n].mat.dispose(),ai.splice(n,1));for(let n=mi.length-1;n>=0;n--)if(mi[n].netId){let e=mi[n];mn.remove(e.group),e.ringMat.dispose(),e.discMat.dispose(),mi.splice(n,1)}for(let n=ui.length-1;n>=0;n--)ui[n].netId&&(mn.remove(ui[n].mesh),ui[n].mat.dispose(),ui.splice(n,1));K.threatMap.clear()}function Ng(){let n=[];for(let r of g.enemies){r.netId||(r.netId=da());let o=r.type==="boss",a=o?"":r.state||"normal",c=o?0:r.vel?Math.min(1,Math.hypot(r.vel.x,r.vel.z)/2.4):1,l=o?r.pos.y:0;n.push([r.netId,o?"boss":r.type,Nt(r.pos.x),Nt(l),Nt(r.pos.z),Tr(r.group?r.group.rotation.y:0),a,Nt(r.stateT||0),Nt(r.phase||1),Nt(r.spawnT>0?r.spawnT:0),Nt(r.flash||0),Nt(r.age||0),r.dead||r.dying?1:0,Nt(c),o?Math.round(r.hp):0,o?Math.round(r.hpMax):0])}let e=[];for(let r of ai)e.push([r.id||0,Nt(r.pos.x),Nt(r.pos.y),Nt(r.pos.z),Nt(r.radius||.3),r.kind||"bolt"]);let t=[];for(let r of mi)t.push([r.id||0,Nt(r.x),Nt(r.z),Nt(r.radius),Nt(r.delay),Nt(r.t)]);let i=[];for(let r of ui)i.push([r.id||0,Nt(r.origin.x),Nt(r.origin.y),Nt(r.origin.z),Tr(r.dir.x),Tr(r.dir.y),Tr(r.dir.z),Nt(r.radius),Nt(r.charge),Nt(r.life),Nt(r.t),r.fired?1:0]);let s=K.guest;return{t:"state",run:K.runId,mode:g.mode,stage:g.stageIndex,wave:g.waveIndex,co:Math.round(g.coreHp),cm:Math.round(g.coreMax),sc:Math.round(g.score),kl:g.kills,el:Nt(g.elapsed),cb:g.combo,mc:g.maxCombo,wv:g.waveActive?1:0,nx:Nt(Math.max(0,g.nextWaveT)),gs:g.stageClearPending?1:0,up:g.upgrades,of:g.mode==="upgrade"?g.offered:[],ct:Nt(Math.max(0,y.chronoT)),g:{hp:Math.round(s.hp),sh:Math.round(s.shield),mh:100,ms:Math.max(75,Math.round(g.stats.maxShield)),dead:s.dead?1:0,rt:Nt(Math.max(0,s.downT))},p:{x:Nt(y.pos.x),y:Nt(y.y),z:Nt(y.pos.z),yaw:Tr(y.yaw),pitch:Tr(y.pitch)},e:n,b:e,h:t,m:i}}function Ug(n){if(!n||typeof n!="object")return;let e=n.t;if(e==="in"){let t=K.guest;t.x=+n.x||0,t.y=+n.y||0,t.z=+n.z||0,t.w=+n.w||0,t.p=+n.p||0,t.wp=n.wp||"pulse",t.lastSeen=g.time;return}if(e==="shot"){if(g.mode!=="playing"||!n.hits||!n.hits.length)return;let t=Xn[n.w]||Xn.pulse;for(let i=0;i<n.hits.length;i++){let s=n.hits[i],r=null;for(let c of g.enemies)if(c.netId===s.i){r=c;break}if(!r||r.dead||r.dying||r.spawnT>0)continue;let o=new D(+s.x||0,+s.y||0,+s.z||0),a=new D(-(+s.nx||0),-(+s.ny||0),-(+s.nz||0));Yl(r,t.damage*g.stats.dmgMul*(+s.f||1),!!s.c,{point:o,normal:a},{})}return}if(e==="chrono"){g.mode==="playing"&&y.chronoT<=0&&y.chronoCd<=0&&bg();return}if(e==="restart"){(g.mode==="victory"||g.mode==="defeat")&&Ar(!0);return}}function Kl(n,e,t){let i=K.guest;if(!i||i.dead||g.mode!=="playing"||g.god)return;let s=n;if(i.shield>0){let r=Math.min(i.shield,s);i.shield-=r,s-=r}s>0&&(i.hp=Math.max(0,i.hp-s)),i.regenDelay=3.2,i.hp<=0&&(i.dead=!0,i.downT=4,Yt("shield_break",{volume:.5}))}function iw(n,e,t){if(ki()&&K.enemyTargetGuest&&K.guest&&!K.guest.dead){Kl(n,e,t);return}ca(n,e,t)}function sw(){if(!ki()){K.enemyTargetGuest=!1,nr.playerPos=y.pos;return}let n=K.guest,e=!1;if(n&&!n.dead&&g.time-n.lastSeen<2){let t=1e18,i=1e18;for(let s of g.enemies){if(s.dead)continue;let r=s.pos.x-y.pos.x,o=s.pos.z-y.pos.z,a=r*r+o*o;a<t&&(t=a);let c=s.pos.x-n.x,l=s.pos.z-n.z,u=c*c+l*l;u<i&&(i=u)}i<t*.9&&(e=!0)}K.enemyTargetGuest=e,e?(K._guestTarget.set(n.x,n.y,n.z),nr.playerPos=K._guestTarget):nr.playerPos=y.pos}function rw(n){if(!ki())return;let e=K.guest;if(K.sess&&K.sess.peerConnected&&!K.guestAvatar&&(K.guestAvatar=Rg(on.cyan),K.guestAvatar.visible=!1),e.dead?(e.downT-=n,e.downT<=0&&g.mode==="playing"&&(e.dead=!1,e.downT=0,e.hp=100,e.shield=g.stats.maxShield,e.x=0,e.y=0,e.z=to,e.regenDelay=0)):g.mode==="playing"&&(e.regenDelay>0&&(e.regenDelay=Math.max(0,e.regenDelay-n)),e.regenDelay<=0&&e.shield<g.stats.maxShield&&(e.shield=Math.min(g.stats.maxShield,e.shield+16*g.stats.shieldRegenMul*n))),K.guestAvatar){let t=!e.dead&&g.time-e.lastSeen<3&&g.mode==="playing";K.guestAvatar.visible=t,t&&(K.guestAvatar.position.x=pn(K.guestAvatar.position.x,e.x,16,n),K.guestAvatar.position.z=pn(K.guestAvatar.position.z,e.z,16,n),K.guestAvatar.position.y=pn(K.guestAvatar.position.y,e.y,16,n),K.guestAvatar.rotation.y=e.w)}if(K.snapT-=n,K.snapT<=0&&(K.snapT=.15,K.sess&&K.sess.connected&&K.sess.peerConnected))try{K.sess.send(Ng())}catch{}}function Fg(n){!n||typeof n!="object"||n.t==="state"&&Bg(n)}function ow(n){let e=n.e||[],t=new Set,i=[];for(let r=0;r<e.length;r++){let o=e[r],a=o[0],c=o[1];t.add(a);let l=K.remote.get(a);if(!l){if(c==="boss"?l=bd(new D(o[2],o[3]||5.3,o[4]),{hp:o[15]||4e3,stage:g.stageIndex}):(c==="wraith"||c==="stalker"||c==="bulwark")&&(l=vd(c,new D(o[2],0,o[4]),{hpScale:1,yaw:o[5],stage:g.stageIndex})),!l)continue;mn.add(l.group),l.netId=a,l.spawnT=0,l.group.scale.setScalar(1),!l.type||l.type!=="boss"?(l.pos.set(o[2],0,o[4]),l.group.position.set(o[2],0,o[4])):(l.pos.set(o[2],o[3],o[4]),l.group.position.set(o[2],o[3],o[4])),l.group.rotation.y=o[5]||0,K.remote.set(a,l)}if(l.netX=o[2],l.netY=o[3],l.netZ=o[4],l.netYaw=o[5]||0,l.netState=o[6]||"normal",l.netStateT=o[7]||0,l.netPhase=o[8],l.netFlash=o[10]||0,l.netAge=o[11]||0,l.netMoving=o[13],c==="boss")l.hp=o[14],l.hpMax=o[15]||l.hpMax,l.dead=o[12]===1,l.dying=o[12]===1;else{if(o[12]===1){mn.remove(l.group),K.remote.delete(a);continue}l.dead=!1}i.push(l)}for(let[r,o]of K.remote)t.has(r)||(mn.remove(o.group),K.remote.delete(r));g.enemies=i;let s=null;for(let r of i)if(r.type==="boss"){s=r;break}if(g.boss=s,s){L.bossBar.classList.remove("hidden");let r=rr(g.stageIndex);yt(L.bossCn,r.name),yt(L.bossEn,r.en)}else L.bossBar.classList.add("hidden")}function aw(n){let e=g.time,t=n.b||[];for(let r=0;r<t.length;r++){let o=t[r],a=o[0];if(!a)continue;let c="b"+a,l=K.threatMap.get(c);if(l)l.o.pos.set(o[1],o[2],o[3]);else{let u=o[5]||"bolt";hg(new D(o[1],o[2],o[3]),new D(0,0,0),{speed:0,damage:0,radius:o[4],kind:u,color:u==="boss"?on.boss:on.orange});let h=ai[ai.length-1];if(!h)continue;h.netId=a,h.life=999,h.pos.set(o[1],o[2],o[3]),h.group.position.copy(h.pos),l={t:"b",o:h,seen:e},K.threatMap.set(c,l)}l.seen=e}let i=n.h||[];for(let r=0;r<i.length;r++){let o=i[r],a=o[0];if(!a)continue;let c="h"+a,l=K.threatMap.get(c);if(l)l.o.t=o[5];else{dg(o[1],o[2],{radius:o[3],delay:Math.max(.05,o[4]),damage:0,color:on.violet});let u=mi[mi.length-1];if(!u)continue;u.netId=a,u.t=o[5],l={t:"h",o:u,seen:e},K.threatMap.set(c,l)}l.seen=e}let s=n.m||[];for(let r=0;r<s.length;r++){let o=s[r],a=o[0];if(!a)continue;let c="m"+a,l=K.threatMap.get(c);if(l)l.o.t=o[10],l.o.fired=o[11]===1;else{fg(new D(o[1],o[2],o[3]),new D(o[4]||0,o[5]||0,o[6]||1),{radius:o[7],charge:Math.max(.05,o[8]),life:Math.max(.05,o[9]),damage:0,color:on.boss});let u=ui[ui.length-1];if(!u)continue;u.netId=a,u.t=o[10],u.fired=o[11]===1,l={t:"m",o:u,seen:e},K.threatMap.set(c,l)}l.seen=e}for(let[r,o]of K.threatMap)if(!(e-o.seen<.55))if(K.threatMap.delete(r),o.t==="b"){let a=ai.indexOf(o.o);a>=0&&(mn.remove(o.o.group),o.o.mat.dispose(),ai.splice(a,1))}else if(o.t==="h"){let a=mi.indexOf(o.o);a>=0&&(mn.remove(o.o.group),o.o.ringMat.dispose(),o.o.discMat.dispose(),mi.splice(a,1))}else{let a=ui.indexOf(o.o);a>=0&&(mn.remove(o.o.mesh),o.o.mat.dispose(),ui.splice(a,1))}}function lw(n){let e=n.mode,t=String(e)+"|"+(n.gs?1:0),i=t!==K.modeSig;if(K.modeSig=t,e==="playing"||e==="dying"||e==="victoryPending"){g.mode!=="playing"&&(es(),Is(),L.coopDown&&!K.localDead&&L.coopDown.classList.add("hidden"),L.upgradeCards&&L.upgradeCards.classList.remove("waiting"),L.upgHint&&yt(L.upgHint,De.upgradeScreen.hint),L.upgPickHint&&yt(L.upgPickHint,De.upgradeScreen.pickHint),g.mode="playing",Ci(!0),li(!K.localDead),L.crosshair.style.display=K.localDead?"none":"",Ps.resize(window.innerWidth/Math.max(1,window.innerHeight)),lt("resume"),lt("setSlowmo",!1),lt("bossMode",!1),lt("startMusic","combat"),lt("setIntensity",Nh()),Bi(),ds=4,Qi=0,ji=0,!K.localDead&&!Ri&&ro()),K.uiState!=="none"&&Ud(),K.hostAvatar&&(K.hostAvatar.visible=!0);return}if(e==="upgrade"){let s=n.of&&n.of.length?n.of.slice():[],r=s.join(",");(r!==K.upgOfferedSig||g.mode!=="upgrade")&&(K.upgOfferedSig=r,g.offered=s,lg()),g.mode!=="upgrade"&&(ql(),Ri&&ua(),g.mode="upgrade",g.clearPending=!1,es(),L.upgrade.classList.remove("hidden"),L.upgradeCards&&L.upgradeCards.classList.add("waiting"),L.upgHint&&yt(L.upgHint,"\u7B49\u5F85\u623F\u4E3B\u9009\u62E9\u5F3A\u5316\u2026"),L.upgPickHint&&yt(L.upgPickHint,"\u7531\u623F\u4E3B\u51B3\u5B9A\u4E0B\u4E00\u4EFD\u529B\u91CF"),Ci(!1),li(!1),K.hostAvatar&&(K.hostAvatar.visible=!1)),K.uiState!=="none"&&Ud();return}if(i){if(e==="paused"){g.mode="paused",es(),Ci(!1),li(!1),lt("pause"),K.hostAvatar&&(K.hostAvatar.visible=!1),Cs("\u957F\u591C\u6682\u6B47","\u623F\u4E3B\u6682\u505C\u4E86\u6218\u6597 \xB7 \u7B49\u5F85\u7EE7\u7EED");return}if(e==="victory"){g.mode="victory",es(),Is(),Ci(!1),li(!1),lt("resume"),lt("setSlowmo",!1),lt("bossMode",!1),lt("setIntensity",4),lt("stopMusic"),K.hostAvatar&&(K.hostAvatar.visible=!1),n.gs?Cs("\u672C\u5173\u901A\u8FC7 \xB7 \u7B49\u5F85\u623F\u4E3B\u7EE7\u7EED\u2026","\u623F\u4E3B\u7EE7\u7EED\u540E\u5C06\u8FDB\u5165\u4E0B\u4E00\u91CD\u957F\u591C"):Cs("\u7834\u6653\u6210\u529F \xB7 \u611F\u8C22\u5E76\u80A9\u4F5C\u6218","\u56DB\u91CD\u957F\u591C\u5DF2\u5C3D \xB7 \u6309 L \u6216\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u79BB\u5F00\u961F\u4F0D");return}if(e==="defeat"){g.mode="defeat",es(),Is(),Ci(!1),li(!1),lt("resume"),lt("setSlowmo",!1),lt("bossMode",!1),lt("setIntensity",0),lt("stopMusic"),K.hostAvatar&&(K.hostAvatar.visible=!1),Cs("\u957F\u591C\u541E\u6CA1\u4E86\u706F\u706B","\u5B88\u591C\u5931\u8D25 \xB7 \u6309 L \u6216\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u79BB\u5F00\u961F\u4F0D");return}g.mode!=="menu"&&io(),Cs("\u5DF2\u52A0\u5165\u961F\u4F0D \xB7 \u7B49\u5F85\u623F\u4E3B\u5F00\u59CB","\u623F\u4E3B\uFF1A"+(K.peerName||"\u5B88\u591C\u4EBA")+" \xB7 \u623F\u95F4 "+K.room)}}function Bg(n){if(!n||n.t!=="state")return;let e=K.lastRunId!==n.run;e&&(K.lastRunId=n.run,K.remote.clear(),K.threatMap.clear(),_g(),es(),L.coopDown&&L.coopDown.classList.add("hidden"),L.upgradeCards&&L.upgradeCards.classList.remove("waiting"),L.upgHint&&yt(L.upgHint,De.upgradeScreen.hint),L.upgPickHint&&yt(L.upgPickHint,De.upgradeScreen.pickHint),K.localDead=!1,K.upgSig="",K.upgOfferedSig="",K.modeSig="");let t=wt(n.stage|0,0,Pr-1);if(g.stageIndex!==t&&(g.stageIndex=t,typeof Ft.setStage=="function"&&Ft.setStage(t),lt("setStage",t),!e)){for(let o of K.remote.values())mn.remove(o.group);K.remote.clear(),K.threatMap.clear(),la(),Zd(),g.enemies=[],g.boss=null,L.bossBar&&L.bossBar.classList.add("hidden"),Is(),y.pos.set(0,0,to),y.yaw=0,y.pitch=-.02,y.y=0,y.vy=0,y.onGround=!0,y.vel.set(0,0,0),y.ammo={pulse:Xn.pulse.magSize,corona:Xn.corona.magSize,rail:Xn.rail.magSize},y.hp=y.maxHp,y.shield=y.maxShield,y.reloading=!1,y.reloadT=0,y.fireCd=0,y.swapLock=0,y.recoilPitch=0,y.recoilYaw=0,y.bloom=0,y.spread=.004,y.dead=!1,K.localDead=!1,L.coopDown&&L.coopDown.classList.add("hidden")}g.waveIndex=(n.wave===void 0?-1:n.wave)|0,Fh(),g.coreMax=+n.cm||Dd,g.coreHp=wt(+n.co||0,0,g.coreMax),g.score=+n.sc||0,g.kills=n.kl|0,g.elapsed=+n.el||0,g.combo=n.cb|0,g.maxCombo=n.mc|0,g.waveActive=!!n.wv,g.nextWaveT=+n.nx||0,g.stageClearPending=!!n.gs;let i=JSON.stringify(n.up||{});if(i!==K.upgSig){if(K.upgSig=i,n.up)for(let o of Mh)o in n.up&&(g.upgrades[o]=n.up[o]|0);g.stats=Xl(g.upgrades),y.maxShield=g.stats.maxShield,y.chronoCdMax=g.stats.chronoCd,y.chronoDur=g.stats.chronoDur,y.dashCdMax=g.stats.dashCd,y.chronoCd=Math.min(y.chronoCd,y.chronoCdMax),y.dashCd=Math.min(y.dashCd,y.dashCdMax),y.shield=Math.min(y.shield,y.maxShield)}let s=n.g||{};y.hp=wt(+s.hp||0,0,y.maxHp),y.shield=wt(+s.sh||0,0,y.maxShield);let r=!!s.dead;if(L.coopDown){if(r){L.coopDown.classList.remove("hidden");let o="\u4F60\u5DF2\u5012\u4E0B \xB7 "+Math.max(1,Math.ceil(+s.rt||1))+" \u79D2\u540E\u91CD\u65B0\u90E8\u7F72\u2026";L.coopDown.textContent!==o&&(L.coopDown.textContent=o)}else L.coopDown._shown&&L.coopDown.classList.add("hidden");L.coopDown._shown=r}r!==K.localDead&&(K.localDead=r,r?(ql(),L.crosshair.style.display="none",li(!1),Ri&&ua()):(L.crosshair.style.display="",li(g.mode==="playing"),L.coopDown&&L.coopDown.classList.add("hidden"),g.mode==="playing"&&!Ri&&ro())),n.p&&(K.hostAvatar||(K.hostAvatar=Rg(on.amber)),K.hostX=+n.p.x||0,K.hostY=+n.p.y||0,K.hostZ=+n.p.z||0,K.hostYaw=+n.p.yaw||0,K.hostSeen=g.time,K.hostAvatar.position.y=K.hostY),ow(n),aw(n),lw(n)}var vh=[];function cw(n,e,t,i,s,r,o){return ns()?!n||n.dead||n.dying||!n.netId?{hit:!1,killed:!1,crit:!1,blocked:!1}:(vh.push({i:n.netId,c:t?1:0,f:Nt(o),x:Nt(i.point.x),y:Nt(i.point.y),z:Nt(i.point.z),nx:Nt(i.normal.x),ny:Nt(i.normal.y),nz:Nt(i.normal.z)}),Gd(!!t,!1),g.hitSfxT<=0&&(g.hitSfxT=.045,Yt(t?"headshot":"hit",{volume:.55})),{hit:!0,killed:!1,crit:!!t,blocked:!1,pending:!0}):Yl(n,e,t,i,s)}function uw(n){if(ns()){if(vh.length&&K.sess&&K.sess.connected)try{K.sess.send({t:"shot",w:n,hits:vh.slice()})}catch{}vh.length=0}}function hw(n){if(g.hitSfxT=Math.max(0,g.hitSfxT-n),g.comboT=Math.max(0,g.comboT-n),g.bossCineT=Math.max(0,g.bossCineT-n),y.dead=K.localDead,K.localDead||Mg(n),g.mode==="playing"){if(Hm(g.enemies,n),ug(n),Uh(n,!1),Ft.update(n,g.time,mt,y.pos,{power:.55+.45*wt(g.coreHp/Math.max(1,g.coreMax),0,1),timeScale:1}),Jt.update(n),Sg(n),K.hostAvatar){let e=g.time-K.hostSeen<3;K.hostAvatar.visible=e,e&&(K.hostAvatar.position.x=pn(K.hostAvatar.position.x,K.hostX,14,n),K.hostAvatar.position.y=pn(K.hostAvatar.position.y,K.hostY,14,n),K.hostAvatar.position.z=pn(K.hostAvatar.position.z,K.hostZ,14,n),K.hostAvatar.rotation.y=K.hostYaw)}if(K.inT-=n,K.inT<=0&&(K.inT=.1,K.sess&&K.sess.connected))try{K.sess.send({t:"in",x:Nt(y.pos.x),y:Nt(y.y),z:Nt(y.pos.z),w:Tr(y.yaw),p:Tr(y.pitch),wp:y.current})}catch{}bi(n),Hl(n)}}function ir(){return{active:K.active,role:K.role,room:K.room,name:K.name,status:K.status,peerConnected:!!(K.sess&&K.sess.peerConnected),peerName:K.peerName,runId:K.runId,remote:K.remote.size,threats:K.threatMap.size,ui:K.uiState,localDead:K.localDead,enemyTargetGuest:K.enemyTargetGuest,guest:{x:Nt(K.guest.x),y:Nt(K.guest.y),z:Nt(K.guest.z),hp:Math.round(K.guest.hp),shield:Math.round(K.guest.shield),dead:K.guest.dead,downT:Nt(K.guest.downT),lastSeenAge:Nt(g.time-K.guest.lastSeen),weapon:K.guest.wp},host:{x:Nt(K.hostX),y:Nt(K.hostY),z:Nt(K.hostZ),yaw:K.hostYaw}}}function dw(n){n=n||{};let e=K.guest;return"x"in n&&(e.x=+n.x),"y"in n&&(e.y=+n.y),"z"in n&&(e.z=+n.z),"hp"in n&&(e.hp=+n.hp),"shield"in n&&(e.shield=+n.shield),"dead"in n&&(e.dead=!!n.dead),"downT"in n&&(e.downT=+n.downT),"lastSeen"in n&&(e.lastSeen=n.lastSeen?g.time:-99),"wp"in n&&(e.wp=n.wp),ir()}function fw(){return ki()?Ng():null}function pw(n){return n&&n.t==="state"&&Bg(n),ir()}function mw(n){return ki()&&Ug(n),ir()}function gw(n){return ns()&&Fg(n),ir()}function xw(n){return ki()&&Kl(+n||0,null,"debug"),ir()}function yw(){return K.active&&ra(),ir()}Object.assign(Qd,{coop:ir,coopHost:()=>(Pg(),ir()),coopJoin:n=>(Rh(n),ir()),coopLeave:yw,coopSnapshot:fw,coopApply:pw,coopSetGuest:dw,coopHostMsg:mw,coopGuestMsg:gw,coopDamageGuest:xw});QS();})();
