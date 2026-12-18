(()=>{var ff=0,Zu=1,pf=2;var Ko=1,mf=2,Sa=3,nr=0,si=1,Mn=2,Ps=0,Ea=1,un=2,Ju=3,$u=4,gf=5;var Pr=100,xf=101,yf=102,vf=103,_f=104,Mf=200,bf=201,Sf=202,Ef=203,Qu=204,ju=205,Tf=206,wf=207,Af=208,Rf=209,Cf=210,If=211,Pf=212,Lf=213,Df=214,lc=0,cc=1,hc=2,ua=3,uc=4,dc=5,fc=6,pc=7,ed=0,Nf=1,Uf=2,os=0,Zo=1,Jo=2,$o=3,Lr=4,Qo=5,jo=6,el=7;var td=300,Dr=301,Ta=302,ir=303,Xc=304,mc=1e3,es=1001,gc=1002,ni=1003,Ff=1004;var tl=1005;var di=1006,Yc=1007;var Ls=1008;var gi=1009,nd=1010,id=1011,wa=1012,Kc=1013,Yi=1014,Oi=1015,Kn=1016,Zc=1017,Jc=1018,Nr=1020,sd=35902,rd=35899,ad=1021,od=1022,Ki=1023,Ts=1026,Ds=1027,$c=1028,Qc=1029,sr=1030,jc=1031;var eh=1033,nl=33776,il=33777,sl=33778,rl=33779,th=35840,nh=35841,ih=35842,sh=35843,rh=36196,ah=37492,oh=37496,lh=37488,ch=37489,al=37490,hh=37491,uh=37808,dh=37809,fh=37810,ph=37811,mh=37812,gh=37813,xh=37814,yh=37815,vh=37816,_h=37817,Mh=37818,bh=37819,Sh=37820,Eh=37821,Th=36492,wh=36494,Ah=36495,Rh=36283,Ch=36284,ol=36285,Ih=36286;var po=2300,xc=2301,ac=2302,Bu=2303,Ou=2400,zu=2401,ku=2402;var Bf=3200;var Ph=0,Of=1,Ns="",Nn="srgb",mo="srgb-linear",go="linear",hn="srgb";var oc=7680;var zf=519,kf=512,Hf=513,Gf=514,ld=515,Vf=516,Wf=517,cd=518,hd=519,ud=35044,Zi=35048;var dd="300 es",Pi=2e3,da=2001;function Wm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qf(){let n=xo("canvas");return n.style.display="block",n}var T0={},fa=null;function yo(...n){let e="THREE."+n.shift();fa?fa("log",e,...n):console.log(e,...n)}function Xf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function wt(...n){n=Xf(n);let e="THREE."+n.shift();if(fa)fa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Pt(...n){n=Xf(n);let e="THREE."+n.shift();if(fa)fa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function lo(...n){let e=n.join(" ");e in T0||(T0[e]=!0,wt(...n))}function Yf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Kf={[lc]:lc,[hc]:fc,[uc]:uc,[ua]:dc,[cc]:cc,[fc]:hc,[pc]:pc,[dc]:ua},ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],w0=1234567,co=Math.PI/180,pa=180/Math.PI;function Us(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]+"-"+ri[e&255]+ri[e>>8&255]+"-"+ri[e>>16&15|64]+ri[e>>24&255]+"-"+ri[t&63|128]+ri[t>>8&255]+"-"+ri[t>>16&255]+ri[t>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function Kt(n,e,t){return Math.max(e,Math.min(t,n))}function fd(n,e){return(n%e+e)%e}function Xm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ym(n,e,t){return n!==e?(t-n)/(e-n):0}function ho(n,e,t){return(1-t)*n+t*e}function Km(n,e,t,i){return ho(n,e,1-Math.exp(-t*i))}function Zm(n,e=1){return e-Math.abs(fd(n,e*2)-e)}function Jm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $m(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Qm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function jm(n,e){return n+Math.random()*(e-n)}function eg(n){return n*(.5-Math.random())}function tg(n){n!==void 0&&(w0=n);let e=w0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ng(n){return n*co}function ig(n){return n*pa}function sg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function rg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function pd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ag(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*x,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*x,o*c);break;case"ZYZ":n.set(l*x,l*f,o*h,o*c);break;default:wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Lh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(n,e){if(e.constructor===Float32Array)return n;let t=Lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function gd(n,e){if(e.constructor===Float32Array)return n;let t=Lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ls={DEG2RAD:co,RAD2DEG:pa,generateUUID:Us,clamp:Kt,euclideanModulo:fd,mapLinear:Xm,inverseLerp:Ym,lerp:ho,damp:Km,pingpong:Zm,smoothstep:Jm,smootherstep:$m,randInt:Qm,randFloat:jm,randFloatSpread:eg,seededRandom:tg,degToRad:ng,radToDeg:ig,isPowerOfTwo:sg,ceilPowerOfTwo:rg,floorPowerOfTwo:pd,setQuaternionFromProperEuler:ag,normalize:gd,denormalize:md},bd=class bd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Kt(this.x,e.x,t.x),this.y=Kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Kt(this.x,e,t),this.y=Kt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bd.prototype.isVector2=!0;var Ce=bd,is=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],x=r[a+2],E=r[a+3];if(u!==E||l!==d||c!==f||h!==x){let m=l*d+c*f+h*x+u*E;m<0&&(d=-d,f=-f,x=-x,E=-E,m=-m);let p=1-o;if(m<.9995){let S=Math.acos(m),A=Math.sin(S);p=Math.sin(p*S)/A,o=Math.sin(o*S)/A,l=l*p+d*o,c=c*p+f*o,h=h*p+x*o,u=u*p+E*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+x*o,u=u*p+E*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+h*u+l*f-c*d,e[t+1]=l*x+h*d+c*u-o*f,e[t+2]=c*x+h*f+o*d-l*u,e[t+3]=h*x-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sd=class Sd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(A0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(A0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Kt(this.x,e.x,t.x),this.y=Kt(this.y,e.y,t.y),this.z=Kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Kt(this.x,e,t),this.y=Kt(this.y,e,t),this.z=Kt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return du.copy(this).projectOnVector(e),this.sub(du)}reflect(e){return this.sub(du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sd.prototype.isVector3=!0;var D=Sd,du=new D,A0=new is,Ed=class Ed{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],E=s[0],m=s[3],p=s[6],S=s[1],A=s[4],v=s[7],C=s[2],P=s[5],y=s[8];return r[0]=a*E+o*S+l*C,r[3]=a*m+o*A+l*P,r[6]=a*p+o*v+l*y,r[1]=c*E+h*S+u*C,r[4]=c*m+h*A+u*P,r[7]=c*p+h*v+u*y,r[2]=d*E+f*S+x*C,r[5]=d*m+f*A+x*P,r[8]=d*p+f*v+x*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=t*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/x;return e[0]=u*E,e[1]=(s*c-h*i)*E,e[2]=(o*i-s*a)*E,e[3]=d*E,e[4]=(h*t-s*l)*E,e[5]=(s*r-o*t)*E,e[6]=f*E,e[7]=(i*l-c*t)*E,e[8]=(a*t-i*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return lo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fu.makeScale(e,t)),this}rotate(e){return lo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fu.makeRotation(-e)),this}translate(e,t){return lo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ed.prototype.isMatrix3=!0;var Ot=Ed,fu=new Ot,R0=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C0=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function og(){let n={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===hn&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===hn&&(s.r=ha(s.r),s.g=ha(s.g),s.b=ha(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ns?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mo]:{primaries:e,whitePoint:i,transfer:go,toXYZ:R0,fromXYZ:C0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:i,transfer:hn,toXYZ:R0,fromXYZ:C0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var jt=og();function Es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ha(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xr,yc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xr===void 0&&(Xr=xo("canvas")),Xr.width=e.width,Xr.height=e.height;let s=Xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Xr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Es(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Es(t[i]/255)*255):t[i]=Es(t[i]);return{data:t,width:e.width,height:e.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lg=0,ma=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pu(s[a].image)):r.push(pu(s[a]))}else r=pu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function pu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}var cg=0,mu=new D,fi=class n extends ns{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=es,s=es,r=di,a=Ls,o=Ki,l=gi,c=n.DEFAULT_ANISOTROPY,h=Ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Us(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mu).x}get height(){return this.source.getSize(mu).y}get depth(){return this.source.getSize(mu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){wt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mc:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mc:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=td;fi.DEFAULT_ANISOTROPY=1;var Td=class Td{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],E=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-E)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+E)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,v=(f+1)/2,C=(p+1)/2,P=(h+d)/4,y=(u+E)/4,R=(x+m)/4;return A>v&&A>C?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=P/i,r=y/i):v>C?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=P/s,r=R/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=y/r,s=R/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-x)*(m-x)+(u-E)*(u-E)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(u-E)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Kt(this.x,e.x,t.x),this.y=Kt(this.y,e.y,t.y),this.z=Kt(this.z,e.z,t.z),this.w=Kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Kt(this.x,e,t),this.y=Kt(this.y,e,t),this.z=Kt(this.z,e,t),this.w=Kt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Td.prototype.isVector4=!0;var Pn=Td,vc=class extends ns{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pn(0,0,e,t),this.scissorTest=!1,this.viewport=new Pn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ma(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends vc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},vo=class extends fi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _c=class extends fi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qc=class qc{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,x,E,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,x,E,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,x,E,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=E,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),a=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,x=o*h,E=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+x*c,t[5]=d-E*c,t[9]=-o*l,t[2]=E-d*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,x=c*h,E=c*u;t[0]=d+E*o,t[4]=x*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=E+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,x=c*h,E=c*u;t[0]=d-E*o,t[4]=-a*u,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=E-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,x=o*h,E=o*u;t[0]=l*h,t[4]=x*c-f,t[8]=d*c+E,t[1]=l*u,t[5]=E*c+d,t[9]=f*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,x=o*l,E=o*c;t[0]=l*h,t[4]=E-d*u,t[8]=x*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+x,t[10]=d-E*u}else if(e.order==="XZY"){let d=a*l,f=a*c,x=o*l,E=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+E,t[5]=a*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=o*h,t[10]=E*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hg,e,ug)}lookAt(e,t,i){let s=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),qs.crossVectors(i,vi),qs.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),qs.crossVectors(i,vi)),qs.normalize(),Il.crossVectors(vi,qs),s[0]=qs.x,s[4]=Il.x,s[8]=vi.x,s[1]=qs.y,s[5]=Il.y,s[9]=vi.y,s[2]=qs.z,s[6]=Il.z,s[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],E=i[6],m=i[10],p=i[14],S=i[3],A=i[7],v=i[11],C=i[15],P=s[0],y=s[4],R=s[8],z=s[12],G=s[1],W=s[5],$=s[9],he=s[13],N=s[2],q=s[6],Q=s[10],ee=s[14],me=s[3],se=s[7],te=s[11],oe=s[15];return r[0]=a*P+o*G+l*N+c*me,r[4]=a*y+o*W+l*q+c*se,r[8]=a*R+o*$+l*Q+c*te,r[12]=a*z+o*he+l*ee+c*oe,r[1]=h*P+u*G+d*N+f*me,r[5]=h*y+u*W+d*q+f*se,r[9]=h*R+u*$+d*Q+f*te,r[13]=h*z+u*he+d*ee+f*oe,r[2]=x*P+E*G+m*N+p*me,r[6]=x*y+E*W+m*q+p*se,r[10]=x*R+E*$+m*Q+p*te,r[14]=x*z+E*he+m*ee+p*oe,r[3]=S*P+A*G+v*N+C*me,r[7]=S*y+A*W+v*q+C*se,r[11]=S*R+A*$+v*Q+C*te,r[15]=S*z+A*he+v*ee+C*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],E=e[7],m=e[11],p=e[15],S=l*f-c*d,A=o*f-c*u,v=o*d-l*u,C=a*f-c*h,P=a*d-l*h,y=a*u-o*h;return t*(E*S-m*A+p*v)-i*(x*S-m*C+p*P)+s*(x*A-E*C+p*y)-r*(x*v-E*P+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],E=e[13],m=e[14],p=e[15],S=t*o-i*a,A=t*l-s*a,v=t*c-r*a,C=i*l-s*o,P=i*c-r*o,y=s*c-r*l,R=h*E-u*x,z=h*m-d*x,G=h*p-f*x,W=u*m-d*E,$=u*p-f*E,he=d*p-f*m,N=S*he-A*$+v*W+C*G-P*z+y*R;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/N;return e[0]=(o*he-l*$+c*W)*q,e[1]=(s*$-i*he-r*W)*q,e[2]=(E*y-m*P+p*C)*q,e[3]=(d*P-u*y-f*C)*q,e[4]=(l*G-a*he-c*z)*q,e[5]=(t*he-s*G+r*z)*q,e[6]=(m*v-x*y-p*A)*q,e[7]=(h*y-d*v+f*A)*q,e[8]=(a*$-o*G+c*R)*q,e[9]=(i*G-t*$-r*R)*q,e[10]=(x*P-E*v+p*S)*q,e[11]=(u*v-h*P-f*S)*q,e[12]=(o*z-a*W-l*R)*q,e[13]=(t*W-i*z+s*R)*q,e[14]=(E*A-x*C-m*S)*q,e[15]=(h*C-u*A+d*S)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,E=a*h,m=a*u,p=o*u,S=l*c,A=l*h,v=l*u,C=i.x,P=i.y,y=i.z;return s[0]=(1-(E+p))*C,s[1]=(f+v)*C,s[2]=(x-A)*C,s[3]=0,s[4]=(f-v)*P,s[5]=(1-(d+p))*P,s[6]=(m+S)*P,s[7]=0,s[8]=(x+A)*y,s[9]=(m-S)*y,s[10]=(1-(d+E))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Yr.set(s[0],s[1],s[2]).length(),o=Yr.set(s[4],s[5],s[6]).length(),l=Yr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hi.copy(this);let c=1/a,h=1/o,u=1/l;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=u,Hi.elements[9]*=u,Hi.elements[10]*=u,t.setFromRotationMatrix(Hi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Pi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),x,E;if(l)x=r/(a-r),E=a*r/(a-r);else if(o===Pi)x=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(o===da)x=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Pi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),x,E;if(l)x=1/(a-r),E=a/(a-r);else if(o===Pi)x=-2/(a-r),E=-(a+r)/(a-r);else if(o===da)x=-1/(a-r),E=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qc.prototype.isMatrix4=!0;var pn=qc,Yr=new D,Hi=new pn,hg=new D(0,0,0),ug=new D(1,1,1),qs=new D,Il=new D,vi=new D,I0=new pn,P0=new is,oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return I0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(I0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return P0.setFromEuler(this),this.setFromQuaternion(P0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dg=0,L0=new D,Kr=new is,ys=new pn,Pl=new D,$a=new D,fg=new D,pg=new is,D0=new D(1,0,0),N0=new D(0,1,0),U0=new D(0,0,1),F0={type:"added"},mg={type:"removed"},Zr={type:"childadded",child:null},gu={type:"childremoved",child:null},Gn=class n extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new oi,i=new is,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pn},normalMatrix:{value:new Ot}}),this.matrix=new pn,this.matrixWorld=new pn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(D0,e)}rotateY(e){return this.rotateOnAxis(N0,e)}rotateZ(e){return this.rotateOnAxis(U0,e)}translateOnAxis(e,t){return L0.copy(e).applyQuaternion(this.quaternion),this.position.add(L0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(D0,e)}translateY(e){return this.translateOnAxis(N0,e)}translateZ(e){return this.translateOnAxis(U0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pl.copy(e):Pl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt($a,Pl,this.up):ys.lookAt(Pl,$a,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(ys),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(F0),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mg),gu.child=e,this.dispatchEvent(gu),gu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ys.multiply(e.parent.matrixWorld)),e.applyMatrix4(ys),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(F0),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,e,fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gn.DEFAULT_UP=new D(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ke=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let E of e.hand.values()){let m=t.getJointPose(E,i),p=this._getHandJoint(c,E);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xs={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function xu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=jt.workingColorSpace){return this.r=e,this.g=t,this.b=i,jt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=jt.workingColorSpace){if(e=fd(e,1),t=Kt(t,0,1),i=Kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=xu(a,r,e+1/3),this.g=xu(a,r,e),this.b=xu(a,r,e-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(e,t=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&wt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:wt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);wt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let i=Zf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):wt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return jt.workingToColorSpace(ai.copy(this),e),Math.round(Kt(ai.r*255,0,255))*65536+Math.round(Kt(ai.g*255,0,255))*256+Math.round(Kt(ai.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jt.workingColorSpace){jt.workingToColorSpace(ai.copy(this),t);let i=ai.r,s=ai.g,r=ai.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=jt.workingColorSpace){return jt.workingToColorSpace(ai.copy(this),t),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e=Nn){jt.workingToColorSpace(ai.copy(this),e);let t=ai.r,i=ai.g,s=ai.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Xs),this.setHSL(Xs.h+e,Xs.s+t,Xs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xs),e.getHSL(Ll);let i=ho(Xs.h,Ll.h,t),s=ho(Xs.s,Ll.s,t),r=ho(Xs.l,Ll.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Ne;Ne.NAMES=Zf;var Mo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Sr=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gi=new D,vs=new D,yu=new D,_s=new D,Jr=new D,$r=new D,B0=new D,vu=new D,_u=new D,Mu=new D,bu=new Pn,Su=new Pn,Eu=new Pn,Ss=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gi.subVectors(e,t),s.cross(Gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gi.subVectors(s,t),vs.subVectors(i,t),yu.subVectors(e,t);let a=Gi.dot(Gi),o=Gi.dot(vs),l=Gi.dot(yu),c=vs.dot(vs),h=vs.dot(yu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(a,_s.y),l.addScaledVector(o,_s.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return bu.setScalar(0),Su.setScalar(0),Eu.setScalar(0),bu.fromBufferAttribute(e,t),Su.fromBufferAttribute(e,i),Eu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bu,r.x),a.addScaledVector(Su,r.y),a.addScaledVector(Eu,r.z),a}static isFrontFacing(e,t,i,s){return Gi.subVectors(i,t),vs.subVectors(e,t),Gi.cross(vs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Gi.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Jr.subVectors(s,i),$r.subVectors(r,i),vu.subVectors(e,i);let l=Jr.dot(vu),c=$r.dot(vu);if(l<=0&&c<=0)return t.copy(i);_u.subVectors(e,s);let h=Jr.dot(_u),u=$r.dot(_u);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Jr,a);Mu.subVectors(e,r);let f=Jr.dot(Mu),x=$r.dot(Mu);if(x>=0&&f<=x)return t.copy(r);let E=f*c-l*x;if(E<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector($r,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return B0.subVectors(r,s),o=(u-h)/(u-h+(f-x)),t.copy(s).addScaledVector(B0,o);let p=1/(m+E+d);return a=E*p,o=d*p,t.copy(i).addScaledVector(Jr,a).addScaledVector($r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ss=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vi):Vi.fromBufferAttribute(r,a),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dl.copy(i.boundingBox)),Dl.applyMatrix4(e.matrixWorld),this.union(Dl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qa),Nl.subVectors(this.max,Qa),Qr.subVectors(e.a,Qa),jr.subVectors(e.b,Qa),ea.subVectors(e.c,Qa),Ys.subVectors(jr,Qr),Ks.subVectors(ea,jr),vr.subVectors(Qr,ea);let t=[0,-Ys.z,Ys.y,0,-Ks.z,Ks.y,0,-vr.z,vr.y,Ys.z,0,-Ys.x,Ks.z,0,-Ks.x,vr.z,0,-vr.x,-Ys.y,Ys.x,0,-Ks.y,Ks.x,0,-vr.y,vr.x,0];return!Tu(t,Qr,jr,ea,Nl)||(t=[1,0,0,0,1,0,0,0,1],!Tu(t,Qr,jr,ea,Nl))?!1:(Ul.crossVectors(Ys,Ks),t=[Ul.x,Ul.y,Ul.z],Tu(t,Qr,jr,ea,Nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ms=[new D,new D,new D,new D,new D,new D,new D,new D],Vi=new D,Dl=new ss,Qr=new D,jr=new D,ea=new D,Ys=new D,Ks=new D,vr=new D,Qa=new D,Nl=new D,Ul=new D,_r=new D;function Tu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){_r.fromArray(n,r);let o=s.x*Math.abs(_r.x)+s.y*Math.abs(_r.y)+s.z*Math.abs(_r.z),l=e.dot(_r),c=t.dot(_r),h=i.dot(_r);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Vn=new D,Fl=new Ce,xg=0,In=class extends ns{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ud,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=e!==void 0?Lh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fl.fromBufferAttribute(this,t),Fl.applyMatrix3(e),this.setXY(t,Fl.x,Fl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix3(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):md(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gd(e,this.array)}};var bo=class extends In{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var So=class extends In{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ut=class extends In{constructor(e,t,i){super(new Float32Array(e),t,i)}},yg=new ss,ja=new D,wu=new D,rs=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):yg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);let t=ja.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ja,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(wu)),this.expandByPoint(ja.copy(e.center).sub(wu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vg=0,Ii=new pn,Au=new Gn,ta=new D,_i=new ss,eo=new ss,ei=new D,mn=class n extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wm(e)?So:bo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,i){return Ii.makeTranslation(e,t,i),this.applyMatrix4(Ii),this}scale(e,t,i){return Ii.makeScale(e,t,i),this.applyMatrix4(Ii),this}lookAt(e){return Au.lookAt(e),Au.updateMatrix(),this.applyMatrix4(Au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(ei.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(ei),ei.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(ei)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(ei.addVectors(_i.min,eo.min),_i.expandByPoint(ei),ei.addVectors(_i.max,eo.max),_i.expandByPoint(ei)):(_i.expandByPoint(eo.min),_i.expandByPoint(eo.max))}_i.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ei.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ei));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(ta.fromBufferAttribute(e,c),ei.add(ta)),s=Math.max(s,i.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new In(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new D,l[z]=new D;let h=new D,u=new D,d=new D,f=new Ce,x=new Ce,E=new Ce,m=new D,p=new D;function S(z,G,W){c[z]=c[G]=c[W]=1,h.fromBufferAttribute(i,z),u.fromBufferAttribute(i,G),d.fromBufferAttribute(i,W),f.fromBufferAttribute(r,z),x.fromBufferAttribute(r,G),E.fromBufferAttribute(r,W),u.sub(h),d.sub(h),x.sub(f),E.sub(f);let $=1/(x.x*E.y-E.x*x.y);isFinite($)&&(m.copy(u).multiplyScalar(E.y).addScaledVector(d,-x.y).multiplyScalar($),p.copy(d).multiplyScalar(x.x).addScaledVector(u,-E.x).multiplyScalar($),o[z].add(m),o[G].add(m),o[W].add(m),l[z].add(p),l[G].add(p),l[W].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let z=0,G=A.length;z<G;++z){let W=A[z],$=W.start,he=W.count;for(let N=$,q=$+he;N<q;N+=3)S(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new D,C=new D,P=new D,y=new D;function R(z){P.fromBufferAttribute(s,z),y.copy(P);let G=o[z];v.copy(G),v.sub(P.multiplyScalar(P.dot(G))).normalize(),C.crossVectors(y,G);let $=C.dot(l[z])<0?-1:1;a.setXYZW(z,v.x,v.y,v.z,$)}for(let z=0,G=i.count;z<G;++z)c[z]&&R(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),E=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,E),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let E=0,m=l.length;E<m;E++){o.isInterleavedBufferAttribute?f=l[E]*o.data.stride+o.offset:f=l[E]*h;for(let p=0;p<h;p++)d[x++]=c[f++]}return new In(d,h,u)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ud,this.updateRanges=[],this.version=0,this.uuid=Us()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=O0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=O0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function O0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Us()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ui=new D,Eo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Lh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix4(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.applyNormalMatrix(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ui.fromBufferAttribute(this,t),ui.transformDirection(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new In(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):md(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gd(e,this.data.array)}},Ru=new D,_g=new D,Mg=new Ot,Wi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ru.subVectors(i,t).cross(_g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ru),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mg.getNormalMatrix(e),s=this.coplanarPoint(Ru).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bg=0,qi=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Ea,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qu,this.blendDst=ju,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){wt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Wi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mi=class extends qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},na,to=new D,ia=new D,sa=new D,ra=new Ce,no=new Ce,Jf=new pn,Bl=new D,io=new D,Ol=new D,z0=new Ce,Cu=new Ce,k0=new Ce,Li=class extends Gn{constructor(e=new Mi){if(super(),this.isSprite=!0,this.type="Sprite",na===void 0){na=new mn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Mc(t,5);na.setIndex([0,1,2,0,2,3]),na.setAttribute("position",new Eo(i,3,0,!1)),na.setAttribute("uv",new Eo(i,2,3,!1))}this.geometry=na,this.material=e,this.center=new Ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ia.setFromMatrixScale(this.matrixWorld),Jf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ia.multiplyScalar(-sa.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;zl(Bl.set(-.5,-.5,0),sa,a,ia,s,r),zl(io.set(.5,-.5,0),sa,a,ia,s,r),zl(Ol.set(.5,.5,0),sa,a,ia,s,r),z0.set(0,0),Cu.set(1,0),k0.set(1,1);let o=e.ray.intersectTriangle(Bl,io,Ol,!1,to);if(o===null&&(zl(io.set(-.5,.5,0),sa,a,ia,s,r),Cu.set(0,1),o=e.ray.intersectTriangle(Bl,Ol,io,!1,to),o===null))return;let l=e.ray.origin.distanceTo(to);l<e.near||l>e.far||t.push({distance:l,point:to.clone(),uv:Ss.getInterpolation(to,Bl,io,Ol,z0,Cu,k0,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function zl(n,e,t,i,s,r){ra.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(no.x=r*ra.x-s*ra.y,no.y=s*ra.x+r*ra.y):no.copy(ra),n.copy(e),n.x+=no.x,n.y+=no.y,n.applyMatrix4(Jf)}var bs=new D,Iu=new D,kl=new D,Hl=new D,xa=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Iu.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),Hl.copy(this.origin).sub(Iu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(kl),o=Hl.dot(this.direction),l=-Hl.dot(kl),c=Hl.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let E=1/h;u*=E,d*=E,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Iu).addScaledVector(kl,d),f}intersectSphere(e,t){if(e.radius<0)return null;bs.subVectors(e.center,this.origin);let i=bs.dot(this.direction),s=bs.dot(bs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,x=t.x-a.x,E=t.y-a.y,m=t.z-a.z,p=i.x-a.x,S=i.y-a.y,A=i.z-a.z,v=Math.abs(l),C=Math.abs(c),P=Math.abs(h),y,R,z,G,W,$,he,N,q,Q,ee,me;if(v>=C&&v>=P?(z=l,$=u,q=x,me=p,l>=0?(y=c,R=h,G=d,W=f,he=E,N=m,Q=S,ee=A):(y=h,R=c,G=f,W=d,he=m,N=E,Q=A,ee=S)):C>=P?(z=c,$=d,q=E,me=S,c>=0?(y=h,R=l,G=f,W=u,he=m,N=x,Q=A,ee=p):(y=l,R=h,G=u,W=f,he=x,N=m,Q=p,ee=A)):(z=h,$=f,q=m,me=A,h>=0?(y=l,R=c,G=u,W=d,he=x,N=E,Q=p,ee=S):(y=c,R=l,G=d,W=u,he=E,N=x,Q=S,ee=p)),z===0)return null;let se=y/z,te=R/z,oe=1/z,ye=G-se*$,ne=W-te*$,Z=he-se*q,be=N-te*q,re=Q-se*me,xe=ee-te*me,Ve=re*be-xe*Z,st=ye*xe-ne*re,Jt=Z*ne-be*ye;if(s){if(Ve<0||st<0||Jt<0)return null}else if((Ve<0||st<0||Jt<0)&&(Ve>0||st>0||Jt>0))return null;let lt=Ve+st+Jt;if(lt===0)return null;let yt=oe*(Ve*$+st*q+Jt*me);return(lt>0?yt<0:yt>0)?null:this.at(yt/lt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},H0=new pn,Mr=new xa,Gl=new rs,G0=new D,Vl=new D,Wl=new D,ql=new D,Pu=new D,Xl=new D,V0=new D,Yl=new D,nt=class extends Gn{constructor(e=new mn,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Pu.fromBufferAttribute(u,e),a?Xl.addScaledVector(Pu,h):Xl.addScaledVector(Pu.sub(t),h))}t.add(Xl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(r),Mr.copy(e.ray).recast(e.near),!(Gl.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(Gl,G0)===null||Mr.origin.distanceToSquared(G0)>(e.far-e.near)**2))&&(H0.copy(r).invert(),Mr.copy(e.ray).applyMatrix4(H0),!(i.boundingBox!==null&&Mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,E=d.length;x<E;x++){let m=d[x],p=a[m.materialIndex],S=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,C=A;v<C;v+=3){let P=o.getX(v),y=o.getX(v+1),R=o.getX(v+2);s=Kl(this,p,e,i,c,h,u,P,y,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),E=Math.min(o.count,f.start+f.count);for(let m=x,p=E;m<p;m+=3){let S=o.getX(m),A=o.getX(m+1),v=o.getX(m+2);s=Kl(this,a,e,i,c,h,u,S,A,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,E=d.length;x<E;x++){let m=d[x],p=a[m.materialIndex],S=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,C=A;v<C;v+=3){let P=v,y=v+1,R=v+2;s=Kl(this,p,e,i,c,h,u,P,y,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),E=Math.min(l.count,f.start+f.count);for(let m=x,p=E;m<p;m+=3){let S=m,A=m+1,v=m+2;s=Kl(this,a,e,i,c,h,u,S,A,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Sg(n,e,t,i,s,r,a,o){let l;if(e.side===si?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===nr,o),l===null)return null;Yl.copy(o),Yl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Yl);return c<t.near||c>t.far?null:{distance:c,point:Yl.clone(),object:n}}function Kl(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Vl),n.getVertexPosition(l,Wl),n.getVertexPosition(c,ql);let h=Sg(n,e,t,i,Vl,Wl,ql,V0);if(h){let u=new D;Ss.getBarycoord(V0,Vl,Wl,ql,u),s&&(h.uv=Ss.getInterpolatedAttribute(s,o,l,c,u,new Ce)),r&&(h.uv1=Ss.getInterpolatedAttribute(r,o,l,c,u,new Ce)),a&&(h.normal=Ss.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Ss.getNormal(Vl,Wl,ql,d.normal),h.face=d,h.barycoord=u}return h}var To=class extends fi{constructor(e=null,t=1,i=1,s,r,a,o,l,c=ni,h=ni,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wo=class extends In{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},aa=new pn,W0=new pn,Zl=[],q0=new ss,Eg=new pn,so=new nt,ro=new rs,ws=class extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Eg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,aa),q0.copy(e.boundingBox).applyMatrix4(aa),this.boundingBox.union(q0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,aa),ro.copy(e.boundingSphere).applyMatrix4(aa),this.boundingSphere.union(ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(i),e.ray.intersectsSphere(ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,aa),W0.multiplyMatrices(i,aa),so.matrixWorld=W0,so.raycast(e,Zl);for(let a=0,o=Zl.length;a<o;a++){let l=Zl[a];l.instanceId=r,l.object=this,t.push(l)}Zl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new To(new Float32Array(s*this.count),s,this.count,$c,Oi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},br=new rs,Tg=new Ce(.5,.5),Jl=new D,Js=class{constructor(e=new Wi,t=new Wi,i=new Wi,s=new Wi,r=new Wi,a=new Wi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],E=r[9],m=r[10],p=r[11],S=r[12],A=r[13],v=r[14],C=r[15];if(s[0].setComponents(c-a,f-h,p-x,C-S).normalize(),s[1].setComponents(c+a,f+h,p+x,C+S).normalize(),s[2].setComponents(c+o,f+u,p+E,C+A).normalize(),s[3].setComponents(c-o,f-u,p-E,C-A).normalize(),i)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,p-m,C-v).normalize();else if(s[4].setComponents(c-l,f-d,p-m,C-v).normalize(),t===Pi)s[5].setComponents(c+l,f+d,p+m,C+v).normalize();else if(t===da)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=Tg.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Jl.x=s.normal.x>0?e.max.x:e.min.x,Jl.y=s.normal.y>0?e.max.y:e.min.y,Jl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},X0=new pn,bc=class n{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];X0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Js),i[s].setFromProjectionMatrix(X0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Js),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ya=class extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sc=new D,Ec=new D,Y0=new pn,ao=new xa,$l=new rs,Lu=new D,K0=new D,Tc=class extends Gn{constructor(e=new mn,t=new ya){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Sc.fromBufferAttribute(t,s-1),Ec.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Sc.distanceTo(Ec);e.setAttribute("lineDistance",new Ut(i,1))}else wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$l.copy(i.boundingSphere),$l.applyMatrix4(s),$l.radius+=r,e.ray.intersectsSphere($l)===!1)return;Y0.copy(s).invert(),ao.copy(e.ray).applyMatrix4(Y0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let E=f,m=x-1;E<m;E+=c){let p=h.getX(E),S=h.getX(E+1),A=Ql(this,e,ao,l,p,S,E);A&&t.push(A)}if(this.isLineLoop){let E=h.getX(x-1),m=h.getX(f),p=Ql(this,e,ao,l,E,m,x-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let E=f,m=x-1;E<m;E+=c){let p=Ql(this,e,ao,l,E,E+1,E);p&&t.push(p)}if(this.isLineLoop){let E=Ql(this,e,ao,l,x-1,f,x-1);E&&t.push(E)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ql(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Sc.fromBufferAttribute(o,s),Ec.fromBufferAttribute(o,r),t.distanceSqToSegment(Sc,Ec,Lu,K0)>i)return;Lu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Lu);if(!(c<e.near||c>e.far))return{distance:c,point:K0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Z0=new D,J0=new D,Ao=class extends Tc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Z0.fromBufferAttribute(t,s),J0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Z0.distanceTo(J0);e.setAttribute("lineDistance",new Ut(i,1))}else wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wc=class extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$0=new pn,Hu=new xa,jl=new rs,ec=new D,$s=class extends Gn{constructor(e=new mn,t=new wc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jl.copy(i.boundingSphere),jl.applyMatrix4(s),jl.radius+=r,e.ray.intersectsSphere(jl)===!1)return;$0.copy(s).invert(),Hu.copy(e.ray).applyMatrix4($0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,E=f;x<E;x++){let m=c.getX(x);ec.fromBufferAttribute(u,m),Q0(ec,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,E=f;x<E;x++)ec.fromBufferAttribute(u,x),Q0(ec,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Q0(n,e,t,i,s,r,a){let o=Hu.distanceSqToPoint(n);if(o<t){let l=new D;Hu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ro=class extends fi{constructor(e=[],t=Dr,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Di=class extends fi{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var As=class extends fi{constructor(e,t,i=Yi,s,r,a,o=ni,l=ni,c,h=Ts,u=1){if(h!==Ts&&h!==Ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Co=class extends As{constructor(e,t=Yi,i=Dr,s,r,a=ni,o=ni,l,c=Ts){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Io=class extends fi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fn=class n extends mn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2));function x(E,m,p,S,A,v,C,P,y,R,z){let G=v/y,W=C/R,$=v/2,he=C/2,N=P/2,q=y+1,Q=R+1,ee=0,me=0,se=new D;for(let te=0;te<Q;te++){let oe=te*W-he;for(let ye=0;ye<q;ye++){let ne=ye*G-$;se[E]=ne*S,se[m]=oe*A,se[p]=N,c.push(se.x,se.y,se.z),se[E]=0,se[m]=0,se[p]=P>0?1:-1,h.push(se.x,se.y,se.z),u.push(ye/y),u.push(1-te/R),ee+=1}}for(let te=0;te<R;te++)for(let oe=0;oe<y;oe++){let ye=d+oe+q*te,ne=d+oe+q*(te+1),Z=d+(oe+1)+q*(te+1),be=d+(oe+1)+q*te;l.push(ye,ne,be),l.push(ne,Z,be),me+=6}o.addGroup(f,me,z),f+=me,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ni=class n extends mn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new Ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},gn=class n extends mn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,E=[],m=i/2,p=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function S(){let v=new D,C=new D,P=0,y=(t-e)/i;for(let R=0;R<=r;R++){let z=[],G=R/r,W=G*(t-e)+e;for(let $=0;$<=s;$++){let he=$/s,N=he*l+o,q=Math.sin(N),Q=Math.cos(N);C.x=W*q,C.y=-G*i+m,C.z=W*Q,u.push(C.x,C.y,C.z),v.set(q,y,Q).normalize(),d.push(v.x,v.y,v.z),f.push(he,1-G),z.push(x++)}E.push(z)}for(let R=0;R<s;R++)for(let z=0;z<r;z++){let G=E[z][R],W=E[z+1][R],$=E[z+1][R+1],he=E[z][R+1];(e>0||z!==0)&&(h.push(G,W,he),P+=3),(t>0||z!==r-1)&&(h.push(W,$,he),P+=3)}c.addGroup(p,P,0),p+=P}function A(v){let C=x,P=new Ce,y=new D,R=0,z=v===!0?e:t,G=v===!0?1:-1;for(let $=1;$<=s;$++)u.push(0,m*G,0),d.push(0,G,0),f.push(.5,.5),x++;let W=x;for(let $=0;$<=s;$++){let N=$/s*l+o,q=Math.cos(N),Q=Math.sin(N);y.x=z*Q,y.y=m*G,y.z=z*q,u.push(y.x,y.y,y.z),d.push(0,G,0),P.x=q*.5+.5,P.y=Q*.5*G+.5,f.push(P.x,P.y),x++}for(let $=0;$<s;$++){let he=C+$,N=W+$;v===!0?h.push(N,N+1,he):h.push(N+1,N,he),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mi=class n extends gn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Er=class n extends mn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let A=new D,v=new D,C=new D;for(let P=0;P<t.length;P+=3)f(t[P+0],A),f(t[P+1],v),f(t[P+2],C),l(A,v,C,S)}function l(S,A,v,C){let P=C+1,y=[];for(let R=0;R<=P;R++){y[R]=[];let z=S.clone().lerp(v,R/P),G=A.clone().lerp(v,R/P),W=P-R;for(let $=0;$<=W;$++)$===0&&R===P?y[R][$]=z:y[R][$]=z.clone().lerp(G,$/W)}for(let R=0;R<P;R++)for(let z=0;z<2*(P-R)-1;z++){let G=Math.floor(z/2);z%2===0?(d(y[R][G+1]),d(y[R+1][G]),d(y[R][G])):(d(y[R][G+1]),d(y[R+1][G+1]),d(y[R+1][G]))}}function c(S){let A=new D;for(let v=0;v<r.length;v+=3)A.x=r[v+0],A.y=r[v+1],A.z=r[v+2],A.normalize().multiplyScalar(S),r[v+0]=A.x,r[v+1]=A.y,r[v+2]=A.z}function h(){let S=new D;for(let A=0;A<r.length;A+=3){S.x=r[A+0],S.y=r[A+1],S.z=r[A+2];let v=m(S)/2/Math.PI+.5,C=p(S)/Math.PI+.5;a.push(v,1-C)}x(),u()}function u(){for(let S=0;S<a.length;S+=6){let A=a[S+0],v=a[S+2],C=a[S+4],P=Math.max(A,v,C),y=Math.min(A,v,C);P>.9&&y<.1&&(A<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),C<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,A){let v=S*3;A.x=e[v+0],A.y=e[v+1],A.z=e[v+2]}function x(){let S=new D,A=new D,v=new D,C=new D,P=new Ce,y=new Ce,R=new Ce;for(let z=0,G=0;z<r.length;z+=9,G+=6){S.set(r[z+0],r[z+1],r[z+2]),A.set(r[z+3],r[z+4],r[z+5]),v.set(r[z+6],r[z+7],r[z+8]),P.set(a[G+0],a[G+1]),y.set(a[G+2],a[G+3]),R.set(a[G+4],a[G+5]),C.copy(S).add(A).add(v).divideScalar(3);let W=m(C);E(P,G+0,S,W),E(y,G+2,A,W),E(R,G+4,v,W)}}function E(S,A,v,C){C<0&&S.x===1&&(a[A]=S.x-1),v.x===0&&v.z===0&&(a[A]=C/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Po=class n extends Er{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){wt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ce:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new pn;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Kt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},va=class extends bi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ce){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ac=class extends va{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xd(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var j0=new D,ef=new D,Du=new xd,Nu=new xd,Uu=new xd,Rs=class extends bi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ef.subVectors(s[0],s[1]).add(s[0]),c=ef);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(j0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=j0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),E=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);E<1e-4&&(E=1),x<1e-4&&(x=E),m<1e-4&&(m=E),Du.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,E,m),Nu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,E,m),Uu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,E,m)}else this.curveType==="catmullrom"&&(Du.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Nu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Uu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Du.calc(l),Nu.calc(l),Uu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function wg(n,e){let t=1-n;return t*t*e}function Ag(n,e){return 2*(1-n)*n*e}function Rg(n,e){return n*n*e}function uo(n,e,t,i){return wg(n,e)+Ag(n,t)+Rg(n,i)}function Cg(n,e){let t=1-n;return t*t*t*e}function Ig(n,e){let t=1-n;return 3*t*t*n*e}function Pg(n,e){return 3*(1-n)*n*n*e}function Lg(n,e){return n*n*n*e}function fo(n,e,t,i,s){return Cg(n,e)+Ig(n,t)+Pg(n,i)+Lg(n,s)}var Lo=class extends bi{constructor(e=new Ce,t=new Ce,i=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ce){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fo(e,s.x,r.x,a.x,o.x),fo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rc=class extends bi{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(fo(e,s.x,r.x,a.x,o.x),fo(e,s.y,r.y,a.y,o.y),fo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends bi{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cc=class extends bi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends bi{constructor(e=new Ce,t=new Ce,i=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ce){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(uo(e,s.x,r.x,a.x),uo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends bi{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(uo(e,s.x,r.x,a.x),uo(e,s.y,r.y,a.y),uo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(tf(o,l.x,c.x,h.x,u.x),tf(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},Ic=Object.freeze({__proto__:null,ArcCurve:Ac,CatmullRomCurve3:Rs,CubicBezierCurve:Lo,CubicBezierCurve3:Rc,EllipseCurve:va,LineCurve:Do,LineCurve3:Cc,QuadraticBezierCurve:No,QuadraticBezierCurve3:Uo,SplineCurve:Fo}),Pc=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ic[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ic[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Tr=class extends Pc{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Do(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new No(this.currentPoint.clone(),new Ce(e,t),new Ce(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Lo(this.currentPoint.clone(),new Ce(e,t),new Ce(i,s),new Ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Fo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new va(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Si=class extends Tr{constructor(e){super(e),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Tr().fromJSON(s))}return this}};function Dg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=$f(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Og(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=n[d],x=n[d+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Bo(r,a,t,o,l,c,0),a}function $f(n,e,t,i,s){let r;if(s===Zg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=nf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=nf(a/i|0,n[a],n[a+1],r);return r&&_a(r,r.next)&&(zo(r),r=r.next),r}function wr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(_a(t,t.next)||Un(t.prev,t,t.next)===0)){if(zo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Bo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Vg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Ug(n,i,s,r):Ng(n)){e.push(l.i,n.i,c.i),zo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Fg(wr(n),e),Bo(n,e,t,i,s,r,2)):a===2&&Bg(n,e,t,i,s,r):Bo(wr(n),e,t,i,s,r,1);break}}}function Ng(n){let e=n.prev,t=n,i=n.next;if(Un(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&oo(s,o,r,l,a,c,x.x,x.y)&&Un(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Ug(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Un(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),x=Math.min(h,u,d),E=Math.max(o,l,c),m=Math.max(h,u,d),p=Gu(f,x,e,t,i),S=Gu(E,m,e,t,i),A=n.prevZ,v=n.nextZ;for(;A&&A.z>=p&&v&&v.z<=S;){if(A.x>=f&&A.x<=E&&A.y>=x&&A.y<=m&&A!==s&&A!==a&&oo(o,h,l,u,c,d,A.x,A.y)&&Un(A.prev,A,A.next)>=0||(A=A.prevZ,v.x>=f&&v.x<=E&&v.y>=x&&v.y<=m&&v!==s&&v!==a&&oo(o,h,l,u,c,d,v.x,v.y)&&Un(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;A&&A.z>=p;){if(A.x>=f&&A.x<=E&&A.y>=x&&A.y<=m&&A!==s&&A!==a&&oo(o,h,l,u,c,d,A.x,A.y)&&Un(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=E&&v.y>=x&&v.y<=m&&v!==s&&v!==a&&oo(o,h,l,u,c,d,v.x,v.y)&&Un(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Fg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!_a(i,s)&&jf(i,t,t.next,s)&&Oo(i,s)&&Oo(s,i)&&(e.push(i.i,t.i,s.i),zo(t),zo(t.next),t=n=s),t=t.next}while(t!==n);return wr(t)}function Bg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xg(a,o)){let l=ep(a,o);a=wr(a,a.next),l=wr(l,l.next),Bo(a,e,t,i,s,r,0),Bo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Og(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=$f(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(qg(c))}s.sort(zg);for(let r=0;r<s.length;r++)t=kg(s[r],t);return t}function zg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function kg(n,e){let t=Hg(n,e);if(!t)return e;let i=ep(t,n);return wr(i,i.next),wr(t,t.next)}function Hg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(_a(n,t))return t;do{if(_a(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Qf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Oo(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Gg(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Gg(n,e){return Un(n.prev,n,e.prev)<0&&Un(e.next,n,n.next)<0}function Vg(n,e,t,i){let s=n;do s.z===0&&(s.z=Gu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Wg(s)}function Wg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Gu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function qg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Qf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function oo(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Qf(n,e,t,i,s,r,a,o)}function Xg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Yg(n,e)&&(Oo(n,e)&&Oo(e,n)&&Kg(n,e)&&(Un(n.prev,n,e.prev)||Un(n,e.prev,e))||_a(n,e)&&Un(n.prev,n,n.next)>0&&Un(e.prev,e,e.next)>0)}function Un(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function _a(n,e){return n.x===e.x&&n.y===e.y}function jf(n,e,t,i){let s=nc(Un(n,e,t)),r=nc(Un(n,e,i)),a=nc(Un(t,i,n)),o=nc(Un(t,i,e));return!!(s!==r&&a!==o||s===0&&tc(n,t,e)||r===0&&tc(n,i,e)||a===0&&tc(t,n,i)||o===0&&tc(t,e,i))}function tc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function nc(n){return n>0?1:n<0?-1:0}function Yg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&jf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Oo(n,e){return Un(n.prev,n,n.next)<0?Un(n,e,n.next)>=0&&Un(n,n.prev,e)>=0:Un(n,e,n.prev)<0||Un(n,n.next,e)<0}function Kg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ep(n,e){let t=Vu(n.i,n.x,n.y),i=Vu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function nf(n,e,t,i){let s=Vu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function zo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Wu=class{static triangulate(e,t,i=2){return Dg(e,t,i)}},ts=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];sf(e),rf(i,e);let a=e.length;t.forEach(sf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,rf(i,t[l]);let o=Wu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function sf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function rf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Cs=class n extends mn{constructor(e=new Si([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ut(s,3)),this.setAttribute("uv",new Ut(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,E=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Jg,A,v=!1,C,P,y,R;if(p){A=p.getSpacedPoints(h),v=!0,d=!1;let we=p.isCatmullRomCurve3?p.closed:!1;C=p.computeFrenetFrames(h,we),P=new D,y=new D,R=new D}d||(m=0,f=0,x=0,E=0);let z=o.extractPoints(c),G=z.shape,W=z.holes;if(!ts.isClockWise(G)){G=G.reverse();for(let we=0,Ke=W.length;we<Ke;we++){let Be=W[we];ts.isClockWise(Be)&&(W[we]=Be.reverse())}}function he(we){let Be=10000000000000001e-36,Qe=we[0];for(let Fe=1;Fe<=we.length;Fe++){let _t=Fe%we.length,at=we[_t],Dt=at.x-Qe.x,kt=at.y-Qe.y,Xt=Dt*Dt+kt*kt,j=Math.max(Math.abs(at.x),Math.abs(at.y),Math.abs(Qe.x),Math.abs(Qe.y)),_n=Be*j*j;if(Xt<=_n){we.splice(_t,1),Fe--;continue}Qe=at}}he(G),W.forEach(he);let N=W.length,q=G;for(let we=0;we<N;we++){let Ke=W[we];G=G.concat(Ke)}function Q(we,Ke,Be){return Ke||Pt("ExtrudeGeometry: vec does not exist"),we.clone().addScaledVector(Ke,Be)}let ee=G.length;function me(we,Ke,Be){let Qe,Fe,_t,at=we.x-Ke.x,Dt=we.y-Ke.y,kt=Be.x-we.x,Xt=Be.y-we.y,j=at*at+Dt*Dt,_n=at*Xt-Dt*kt;if(Math.abs(_n)>Number.EPSILON){let Tt=Math.sqrt(j),on=Math.sqrt(kt*kt+Xt*Xt),$e=Ke.x-Dt/Tt,ln=Ke.y+at/Tt,gt=Be.x-Xt/on,bt=Be.y+kt/on,B=((gt-$e)*Xt-(bt-ln)*kt)/(at*Xt-Dt*kt);Qe=$e+at*B-we.x,Fe=ln+Dt*B-we.y;let I=Qe*Qe+Fe*Fe;if(I<=2)return new Ce(Qe,Fe);_t=Math.sqrt(I/2)}else{let Tt=!1;at>Number.EPSILON?kt>Number.EPSILON&&(Tt=!0):at<-Number.EPSILON?kt<-Number.EPSILON&&(Tt=!0):Math.sign(Dt)===Math.sign(Xt)&&(Tt=!0),Tt?(Qe=-Dt,Fe=at,_t=Math.sqrt(j)):(Qe=at,Fe=Dt,_t=Math.sqrt(j/2))}return new Ce(Qe/_t,Fe/_t)}let se=[];for(let we=0,Ke=q.length,Be=Ke-1,Qe=we+1;we<Ke;we++,Be++,Qe++)Be===Ke&&(Be=0),Qe===Ke&&(Qe=0),se[we]=me(q[we],q[Be],q[Qe]);let te=[],oe,ye=se.concat();for(let we=0,Ke=N;we<Ke;we++){let Be=W[we];oe=[];for(let Qe=0,Fe=Be.length,_t=Fe-1,at=Qe+1;Qe<Fe;Qe++,_t++,at++)_t===Fe&&(_t=0),at===Fe&&(at=0),oe[Qe]=me(Be[Qe],Be[_t],Be[at]);te.push(oe),ye=ye.concat(oe)}let ne;if(m===0)ne=ts.triangulateShape(q,W);else{let we=[],Ke=[];for(let Be=0;Be<m;Be++){let Qe=Be/m,Fe=f*Math.cos(Qe*Math.PI/2),_t=x*Math.sin(Qe*Math.PI/2)+E;for(let at=0,Dt=q.length;at<Dt;at++){let kt=Q(q[at],se[at],_t);st(kt.x,kt.y,-Fe),Qe===0&&we.push(kt)}for(let at=0,Dt=N;at<Dt;at++){let kt=W[at];oe=te[at];let Xt=[];for(let j=0,_n=kt.length;j<_n;j++){let Tt=Q(kt[j],oe[j],_t);st(Tt.x,Tt.y,-Fe),Qe===0&&Xt.push(Tt)}Qe===0&&Ke.push(Xt)}}ne=ts.triangulateShape(we,Ke)}let Z=ne.length,be=x+E;for(let we=0;we<ee;we++){let Ke=d?Q(G[we],ye[we],be):G[we];v?(y.copy(C.normals[0]).multiplyScalar(Ke.x),P.copy(C.binormals[0]).multiplyScalar(Ke.y),R.copy(A[0]).add(y).add(P),st(R.x,R.y,R.z)):st(Ke.x,Ke.y,0)}for(let we=1;we<=h;we++)for(let Ke=0;Ke<ee;Ke++){let Be=d?Q(G[Ke],ye[Ke],be):G[Ke];v?(y.copy(C.normals[we]).multiplyScalar(Be.x),P.copy(C.binormals[we]).multiplyScalar(Be.y),R.copy(A[we]).add(y).add(P),st(R.x,R.y,R.z)):st(Be.x,Be.y,u/h*we)}for(let we=m-1;we>=0;we--){let Ke=we/m,Be=f*Math.cos(Ke*Math.PI/2),Qe=x*Math.sin(Ke*Math.PI/2)+E;for(let Fe=0,_t=q.length;Fe<_t;Fe++){let at=Q(q[Fe],se[Fe],Qe);st(at.x,at.y,u+Be)}for(let Fe=0,_t=W.length;Fe<_t;Fe++){let at=W[Fe];oe=te[Fe];for(let Dt=0,kt=at.length;Dt<kt;Dt++){let Xt=Q(at[Dt],oe[Dt],Qe);v?st(Xt.x,Xt.y+A[h-1].y,A[h-1].x+Be):st(Xt.x,Xt.y,u+Be)}}}re(),xe();function re(){let we=s.length/3;if(d){let Ke=0,Be=ee*Ke;for(let Qe=0;Qe<Z;Qe++){let Fe=ne[Qe];Jt(Fe[2]+Be,Fe[1]+Be,Fe[0]+Be)}Ke=h+m*2,Be=ee*Ke;for(let Qe=0;Qe<Z;Qe++){let Fe=ne[Qe];Jt(Fe[0]+Be,Fe[1]+Be,Fe[2]+Be)}}else{for(let Ke=0;Ke<Z;Ke++){let Be=ne[Ke];Jt(Be[2],Be[1],Be[0])}for(let Ke=0;Ke<Z;Ke++){let Be=ne[Ke];Jt(Be[0]+ee*h,Be[1]+ee*h,Be[2]+ee*h)}}i.addGroup(we,s.length/3-we,0)}function xe(){let we=s.length/3,Ke=0;Ve(q,Ke),Ke+=q.length;for(let Be=0,Qe=W.length;Be<Qe;Be++){let Fe=W[Be];Ve(Fe,Ke),Ke+=Fe.length}i.addGroup(we,s.length/3-we,1)}function Ve(we,Ke){let Be=we.length;for(;--Be>=0;){let Qe=Be,Fe=Be-1;Fe<0&&(Fe=we.length-1);for(let _t=0,at=h+m*2;_t<at;_t++){let Dt=ee*_t,kt=ee*(_t+1),Xt=Ke+Qe+Dt,j=Ke+Fe+Dt,_n=Ke+Fe+kt,Tt=Ke+Qe+kt;lt(Xt,j,_n,Tt)}}}function st(we,Ke,Be){l.push(we),l.push(Ke),l.push(Be)}function Jt(we,Ke,Be){yt(we),yt(Ke),yt(Be);let Qe=s.length/3,Fe=S.generateTopUV(i,s,Qe-3,Qe-2,Qe-1);Mt(Fe[0]),Mt(Fe[1]),Mt(Fe[2])}function lt(we,Ke,Be,Qe){yt(we),yt(Ke),yt(Qe),yt(Ke),yt(Be),yt(Qe);let Fe=s.length/3,_t=S.generateSideWallUV(i,s,Fe-6,Fe-3,Fe-2,Fe-1);Mt(_t[0]),Mt(_t[1]),Mt(_t[3]),Mt(_t[1]),Mt(_t[2]),Mt(_t[3])}function yt(we){s.push(l[we*3+0]),s.push(l[we*3+1]),s.push(l[we*3+2])}function Mt(we){r.push(we.x),r.push(we.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $g(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ic[s.type]().fromJSON(s)),new n(i,e.options)}},Jg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Ce(r,a),new Ce(o,l),new Ce(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],x=e[s*3+2],E=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ce(a,1-l),new Ce(c,1-u),new Ce(d,1-x),new Ce(E,1-p)]:[new Ce(o,1-l),new Ce(h,1-u),new Ce(f,1-x),new Ce(m,1-p)]}};function $g(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ui=class n extends Er{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ko=class n extends mn{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Kt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new D,d=new Ce,f=new D,x=new D,E=new D,m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,E.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:E.normalize(),l.push(E.x,E.y,E.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=E.x,f.y+=E.y,f.z+=E.z,f.normalize(),l.push(f.x,f.y,f.z),E.copy(x)}for(let S=0;S<=t;S++){let A=i+S*h*s,v=Math.sin(A),C=Math.cos(A);for(let P=0;P<=e.length-1;P++){u.x=e[P].x*v,u.y=e[P].y,u.z=e[P].x*C,a.push(u.x,u.y,u.z),d.x=S/t,d.y=P/(e.length-1),o.push(d.x,d.y);let y=l[3*P+0]*v,R=l[3*P+1],z=l[3*P+0]*C;c.push(y,R,z)}}for(let S=0;S<t;S++)for(let A=0;A<e.length-1;A++){let v=A+S*e.length,C=v,P=v+e.length,y=v+e.length+1,R=v+1;r.push(C,P,R),r.push(y,R,P)}this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("uv",new Ut(o,2)),this.setAttribute("normal",new Ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Xi=class n extends Er{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ar=class n extends mn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],x=[],E=[],m=[];for(let p=0;p<h;p++){let S=p*d-a;for(let A=0;A<c;A++){let v=A*u-r;x.push(v,-S,0),E.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let A=S+c*p,v=S+c*(p+1),C=S+1+c*(p+1),P=S+1+c*p;f.push(A,v,P),f.push(v,C,P)}this.setIndex(f),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(E,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Is=class n extends mn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new D,x=new Ce;for(let E=0;E<=s;E++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let E=0;E<s;E++){let m=E*(i+1);for(let p=0;p<i;p++){let S=p+m,A=S,v=S+i+1,C=S+i+2,P=S+1;o.push(A,v,P),o.push(v,C,P)}}this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ho=class n extends mn{constructor(e=new Si([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(r,3)),this.setAttribute("uv",new Ut(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,x=d.holes;ts.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=x.length;m<p;m++){let S=x[m];ts.isClockWise(S)===!0&&(x[m]=S.reverse())}let E=ts.triangulateShape(f,x);for(let m=0,p=x.length;m<p;m++){let S=x[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){let S=f[m];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let m=0,p=E.length;m<p;m++){let S=E[m],A=S[0]+u,v=S[1]+u,C=S[2]+u;i.push(A,v,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Qg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Qg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Fi=class n extends mn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],x=[],E=[],m=[];for(let p=0;p<=i;p++){let S=[],A=p/i,v=a+A*o,C=e*Math.cos(v),P=Math.sqrt(e*e-C*C),y=0;p===0&&a===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let z=R/t,G=s+z*r;u.x=-P*Math.cos(G),u.y=C,u.z=P*Math.sin(G),x.push(u.x,u.y,u.z),d.copy(u).normalize(),E.push(d.x,d.y,d.z),m.push(z+y,1-A),S.push(c++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){let A=h[p][S+1],v=h[p][S],C=h[p+1][S],P=h[p+1][S+1];(p!==0||a>0)&&f.push(A,v,P),(p!==i-1||l<Math.PI)&&f.push(v,C,P)}this.setIndex(f),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(E,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Go=class n extends Er{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},En=class n extends mn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new D,f=new D,x=new D;for(let E=0;E<=i;E++){let m=a+E/i*o;for(let p=0;p<=s;p++){let S=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(S),f.y=(e+t*Math.cos(m))*Math.sin(S),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),u.push(p/s),u.push(E/i)}}for(let E=1;E<=i;E++)for(let m=1;m<=s;m++){let p=(s+1)*E+m-1,S=(s+1)*(E-1)+m-1,A=(s+1)*(E-1)+m,v=(s+1)*E+m;l.push(p,S,v),l.push(S,A,v)}this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Qs=class n extends mn{constructor(e=new Uo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new Ce,h=new D,u=[],d=[],f=[],x=[];E(),this.setIndex(x),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function E(){for(let A=0;A<t;A++)m(A);m(r===!1?t:0),S(),p()}function m(A){h=e.getPointAt(A/t,h);let v=a.normals[A],C=a.binormals[A];for(let P=0;P<=s;P++){let y=P/s*Math.PI*2,R=Math.sin(y),z=-Math.cos(y);l.x=z*v.x+R*C.x,l.y=z*v.y+R*C.y,l.z=z*v.z+R*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let A=1;A<=t;A++)for(let v=1;v<=s;v++){let C=(s+1)*(A-1)+(v-1),P=(s+1)*A+(v-1),y=(s+1)*A+v,R=(s+1)*(A-1)+v;x.push(C,P,R),x.push(P,y,R)}}function S(){for(let A=0;A<=t;A++)for(let v=0;v<=s;v++)c.x=A/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ic[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(af(s))s.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(af(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function li(n){let e={};for(let t=0;t<n.length;t++){let i=Ur(n[t]);for(let s in i)e[s]=i[s]}return e}function af(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function jg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:jt.workingColorSpace}var Fs={clone:Ur,merge:li},e1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e1,this.fragmentShader=t1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ma=class extends yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rn=class extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Lc=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dc=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ic(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var js=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nc=class extends js{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ou,endingEnd:Ou}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zu:r=e,o=2*t-i;break;case ku:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zu:a=e,l=2*i-t;break;case ku:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),E=x*x,m=E*x,p=-d*m+2*d*E-d*x,S=(1+d)*m+(-1.5-2*d)*E+(-.5+d)*x+1,A=(-1-f)*m+(1.5+f)*E+.5*x,v=f*m-f*E;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+S*a[c+C]+A*a[l+C]+v*a[u+C];return r}},Uc=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Fc=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bc=class extends js{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(i-t)/(s-t),E=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*E+a[l+m]*x;return r}let d=o*2,f=e-1;for(let x=0;x!==o;++x){let E=a[c+x],m=a[l+x],p=f*d+x*2,S=u[p],A=u[p+1],v=e*d+x*2,C=h[v],P=h[v+1],y=i1(i,t,S,C,s);r[x]=tp(y,E,A,P,m)}return r}};function tp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function n1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function i1(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=tp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=n1(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ei=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oa(t,this.TimeBufferType),this.values=oa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:oa(e.times,Array),values:oa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ic(e.settings)&&(i.settings={inTangents:oa(e.settings.inTangents,Array),outTangents:oa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case po:t=this.InterpolantFactoryMethodDiscrete;break;case xc:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break;case Bu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return wt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return xc;case this.InterpolantFactoryMethodSmooth:return ac;case this.InterpolantFactoryMethodBezier:return Bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ic(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ic(this.settings)&&(lf(this.settings.inTangents,e),lf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Pt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&qm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Pt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ac,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let E=t[u+x];if(E!==t[d+x]||E!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ic(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function of(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function lf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=xc;var er=class extends Ei{constructor(e,t,i){super(e,t,i)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=po;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}};Oc.prototype.ValueTypeName="color";var zc=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}};zc.prototype.ValueTypeName="number";var kc=class extends js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)is.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vo=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends Ei{constructor(e,t,i){super(e,t,i)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=po;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}};Hc.prototype.ValueTypeName="vector";var Gc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new Gc,Vc=class{constructor(e){this.manager=e!==void 0?e:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=class extends Gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Wo=class extends Rr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Fu=new pn,cf=new D,hf=new D,qo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new pn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(cf),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Fu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===da||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Fu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sc=new D,rc=new is,ji=new D,Xo=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pn,this.projectionMatrix=new pn,this.projectionMatrixInverse=new pn,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sc,rc,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(sc,rc,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,rc,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zs=new D,uf=new Ce,df=new Ce,ti=class extends Xo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,uf,df),t.subVectors(df,uf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qu=class extends qo{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0}},Bi=class extends Rr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Cr=class extends Xo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xu=class extends qo{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new Xu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ir=class extends Rr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var la=-90,ca=1,ba=class extends Gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(la,ca,e,t);s.layers=this.layers,this.add(s);let r=new ti(la,ca,e,t);r.layers=this.layers,this.add(r);let a=new ti(la,ca,e,t);a.layers=this.layers,this.add(a);let o=new ti(la,ca,e,t);o.layers=this.layers,this.add(o);let l=new ti(la,ca,e,t);l.layers=this.layers,this.add(l);let c=new ti(la,ca,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let E=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=E,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Wc=class extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Yo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=s1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function s1(){this._document.hidden===!1&&this.reset()}var vd="\\[\\]\\.:\\/",r1=new RegExp("["+vd+"]","g"),_d="[^"+vd+"]",a1="[^"+vd.replace("\\.","")+"]",o1=/((?:WC+[\/:])*)/.source.replace("WC",_d),l1=/(WCOD+)?/.source.replace("WCOD",a1),c1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),h1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),u1=new RegExp("^"+o1+l1+c1+h1+"$"),d1=["material","materials","bones","map"],Yu=class{constructor(e,t,i){let s=i||Rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r1,"")}static parseTrackName(e){let t=u1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);d1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rn.Composite=Yu;Rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rn.prototype.GetterByBindingType=[Rn.prototype._getValue_direct,Rn.prototype._getValue_array,Rn.prototype._getValue_arrayElement,Rn.prototype._getValue_toArray];Rn.prototype.SetterByBindingTypeAndVersioning=[[Rn.prototype._setValue_direct,Rn.prototype._setValue_direct_setNeedsUpdate,Rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rn.prototype._setValue_array,Rn.prototype._setValue_array_setNeedsUpdate,Rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rn.prototype._setValue_arrayElement,Rn.prototype._setValue_arrayElement_setNeedsUpdate,Rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rn.prototype._setValue_fromArray,Rn.prototype._setValue_fromArray_setNeedsUpdate,Rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eS=new Float32Array(1);var wd=class wd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};wd.prototype.isMatrix2=!0;var Ku=wd;function Md(n,e,t,i){let s=f1(i);switch(t){case ad:return n*e;case $c:return n*e/s.components*s.byteLength;case Qc:return n*e/s.components*s.byteLength;case sr:return n*e*2/s.components*s.byteLength;case jc:return n*e*2/s.components*s.byteLength;case od:return n*e*3/s.components*s.byteLength;case Ki:return n*e*4/s.components*s.byteLength;case eh:return n*e*4/s.components*s.byteLength;case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sl:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nh:case sh:return Math.max(n,16)*Math.max(e,8)/4;case th:case ih:return Math.max(n,8)*Math.max(e,8)/2;case rh:case ah:case lh:case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oh:case al:case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Th:case wh:case Ah:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Rh:case Ch:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ol:case Ih:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function f1(n){switch(n){case gi:case nd:return{byteLength:1,components:1};case wa:case id:case Kn:return{byteLength:2,components:1};case Zc:case Jc:return{byteLength:2,components:4};case Yi:case Kc:case Oi:return{byteLength:4,components:1};case sd:case rd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ep(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function m1(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],E=u[f];E.start<=x.start+x.count+1?x.count=Math.max(x.count,E.start+E.count-x.start):(++d,u[d]=E)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let E=u[f];n.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var g1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x1=`#ifdef USE_ALPHAHASH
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
#endif`,y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b1=`#ifdef USE_AOMAP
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
#endif`,S1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E1=`#ifdef USE_BATCHING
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
#endif`,T1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C1=`#ifdef USE_IRIDESCENCE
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
#endif`,I1=`#ifdef USE_BUMPMAP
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
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,z1=`#define PI 3.141592653589793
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
} // validated`,k1=`vec3 transformedNormal = objectNormal;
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
#endif`,H1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q1="gl_FragColor = linearToOutputTexel( gl_FragColor );",X1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nx=`#ifdef USE_GRADIENTMAP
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
}`,ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ax=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ox=`#ifdef USE_ENVMAP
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
#endif`,lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dx=`PhysicalMaterial material;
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
#endif`,fx=`uniform sampler2D dfgLUT;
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
}`,px=`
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
#endif`,mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tx=`#if defined( USE_POINTS_UV )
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
#endif`,wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`#ifdef USE_MORPHTARGETS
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
#endif`,Lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ox=`#ifdef USE_NORMALMAP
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
#endif`,zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ey=`float getShadowMask() {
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
}`,ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,my=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gy=`uniform sampler2D t2D;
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`uniform float backgroundBlurriness;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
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
}`,by=`#if DEPTH_PACKING == 3200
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
}`,Sy=`#define DISTANCE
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
}`,Ey=`#define DISTANCE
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Py=`#define LAMBERT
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
}`,Ly=`#define LAMBERT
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
}`,Dy=`#define MATCAP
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
}`,Ny=`#define MATCAP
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
}`,Uy=`#define NORMAL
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
}`,Fy=`#define NORMAL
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
}`,By=`#define PHONG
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
}`,Oy=`#define PHONG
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
}`,zy=`#define STANDARD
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
}`,ky=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Gy=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,qy=`#include <common>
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
}`,Xy=`uniform vec3 color;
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
}`,Yy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:g1,alphahash_pars_fragment:x1,alphamap_fragment:y1,alphamap_pars_fragment:v1,alphatest_fragment:_1,alphatest_pars_fragment:M1,aomap_fragment:b1,aomap_pars_fragment:S1,batching_pars_vertex:E1,batching_vertex:T1,begin_vertex:w1,beginnormal_vertex:A1,bsdfs:R1,iridescence_fragment:C1,bumpmap_pars_fragment:I1,clipping_planes_fragment:P1,clipping_planes_pars_fragment:L1,clipping_planes_pars_vertex:D1,clipping_planes_vertex:N1,color_fragment:U1,color_pars_fragment:F1,color_pars_vertex:B1,color_vertex:O1,common:z1,defaultnormal_vertex:k1,displacementmap_pars_vertex:H1,displacementmap_vertex:G1,emissivemap_fragment:V1,emissivemap_pars_fragment:W1,colorspace_fragment:q1,colorspace_pars_fragment:X1,envmap_fragment:Y1,envmap_common_pars_fragment:K1,envmap_pars_fragment:Z1,envmap_pars_vertex:J1,envmap_physical_pars_fragment:ox,envmap_vertex:$1,fog_vertex:Q1,fog_pars_vertex:j1,fog_fragment:ex,fog_pars_fragment:tx,gradientmap_pars_fragment:nx,lightmap_pars_fragment:ix,lights_lambert_fragment:sx,lights_lambert_pars_fragment:rx,lights_pars_begin:ax,lights_toon_fragment:lx,lights_toon_pars_fragment:cx,lights_phong_fragment:hx,lights_phong_pars_fragment:ux,lights_physical_fragment:dx,lights_physical_pars_fragment:fx,lights_fragment_begin:px,lights_fragment_maps:mx,lights_fragment_end:gx,lightprobes_pars_fragment:xx,logdepthbuf_fragment:yx,logdepthbuf_pars_fragment:vx,logdepthbuf_pars_vertex:_x,logdepthbuf_vertex:Mx,map_fragment:bx,map_pars_fragment:Sx,map_particle_fragment:Ex,map_particle_pars_fragment:Tx,metalnessmap_fragment:wx,metalnessmap_pars_fragment:Ax,morphinstance_vertex:Rx,morphcolor_vertex:Cx,morphnormal_vertex:Ix,morphtarget_pars_vertex:Px,morphtarget_vertex:Lx,normal_fragment_begin:Dx,normal_fragment_maps:Nx,normal_pars_fragment:Ux,normal_pars_vertex:Fx,normal_vertex:Bx,normalmap_pars_fragment:Ox,clearcoat_normal_fragment_begin:zx,clearcoat_normal_fragment_maps:kx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Gx,opaque_fragment:Vx,packing:Wx,premultiplied_alpha_fragment:qx,project_vertex:Xx,dithering_fragment:Yx,dithering_pars_fragment:Kx,roughnessmap_fragment:Zx,roughnessmap_pars_fragment:Jx,shadowmap_pars_fragment:$x,shadowmap_pars_vertex:Qx,shadowmap_vertex:jx,shadowmask_pars_fragment:ey,skinbase_vertex:ty,skinning_pars_vertex:ny,skinning_vertex:iy,skinnormal_vertex:sy,specularmap_fragment:ry,specularmap_pars_fragment:ay,tonemapping_fragment:oy,tonemapping_pars_fragment:ly,transmission_fragment:cy,transmission_pars_fragment:hy,uv_pars_fragment:uy,uv_pars_vertex:dy,uv_vertex:fy,worldpos_vertex:py,background_vert:my,background_frag:gy,backgroundCube_vert:xy,backgroundCube_frag:yy,cube_vert:vy,cube_frag:_y,depth_vert:My,depth_frag:by,distance_vert:Sy,distance_frag:Ey,equirect_vert:Ty,equirect_frag:wy,linedashed_vert:Ay,linedashed_frag:Ry,meshbasic_vert:Cy,meshbasic_frag:Iy,meshlambert_vert:Py,meshlambert_frag:Ly,meshmatcap_vert:Dy,meshmatcap_frag:Ny,meshnormal_vert:Uy,meshnormal_frag:Fy,meshphong_vert:By,meshphong_frag:Oy,meshphysical_vert:zy,meshphysical_frag:ky,meshtoon_vert:Hy,meshtoon_frag:Gy,points_vert:Vy,points_frag:Wy,shadow_vert:qy,shadow_frag:Xy,sprite_vert:Yy,sprite_frag:Ky},it={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},hs={basic:{uniforms:li([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:li([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:li([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:li([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:li([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:li([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:li([it.points,it.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:li([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:li([it.common,it.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:li([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:li([it.sprite,it.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:li([it.common,it.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:li([it.lights,it.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};hs.physical={uniforms:li([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Dh={r:0,b:0,g:0},Zy=new pn,Tp=new Ot;Tp.set(-1,0,0,0,1,0,0,0,1);function Jy(n,e,t,i,s,r){let a=new Ne(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){let v=S.backgroundBlurriness>0;A=e.get(A,v)}return A}function x(S){let A=!1,v=f(S);v===null?m(a,o):v&&v.isColor&&(m(v,1),A=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(S,A){let v=f(A);v&&v.isCubeTexture?(c===void 0&&(c=new nt(new Fn(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Ur(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(A.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tp),c.material.toneMapped=jt.getTransfer(v.colorSpace)!==hn,(h!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new nt(new Ar(2,2),new yn({name:"BackgroundMaterial",uniforms:Ur(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=jt.getTransfer(v.colorSpace)!==hn,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,A){S.getRGB(Dh,yd(n)),t.buffers.color.setClear(Dh.r,Dh.g,Dh.b,A,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,A=1){a.set(S),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:x,addToRenderList:E,dispose:p}}function $y(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(W,$,he,N,q){let Q=!1,ee=u(W,N,he,$);r!==ee&&(r=ee,c(r.object)),Q=f(W,N,he,q),Q&&x(W,N,he,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,v(W,$,he,N),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(W){return n.bindVertexArray(W)}function h(W){return n.deleteVertexArray(W)}function u(W,$,he,N){let q=N.wireframe===!0,Q=i[$.id];Q===void 0&&(Q={},i[$.id]=Q);let ee=W.isInstancedMesh===!0?W.id:0,me=Q[ee];me===void 0&&(me={},Q[ee]=me);let se=me[he.id];se===void 0&&(se={},me[he.id]=se);let te=se[q];return te===void 0&&(te=d(l()),se[q]=te),te}function d(W){let $=[],he=[],N=[];for(let q=0;q<t;q++)$[q]=0,he[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:he,attributeDivisors:N,object:W,attributes:{},index:null}}function f(W,$,he,N){let q=r.attributes,Q=$.attributes,ee=0,me=he.getAttributes();for(let se in me)if(me[se].location>=0){let oe=q[se],ye=Q[se];if(ye===void 0&&(se==="instanceMatrix"&&W.instanceMatrix&&(ye=W.instanceMatrix),se==="instanceColor"&&W.instanceColor&&(ye=W.instanceColor)),oe===void 0||oe.attribute!==ye||ye&&oe.data!==ye.data)return!0;ee++}return r.attributesNum!==ee||r.index!==N}function x(W,$,he,N){let q={},Q=$.attributes,ee=0,me=he.getAttributes();for(let se in me)if(me[se].location>=0){let oe=Q[se];oe===void 0&&(se==="instanceMatrix"&&W.instanceMatrix&&(oe=W.instanceMatrix),se==="instanceColor"&&W.instanceColor&&(oe=W.instanceColor));let ye={};ye.attribute=oe,oe&&oe.data&&(ye.data=oe.data),q[se]=ye,ee++}r.attributes=q,r.attributesNum=ee,r.index=N}function E(){let W=r.newAttributes;for(let $=0,he=W.length;$<he;$++)W[$]=0}function m(W){p(W,0)}function p(W,$){let he=r.newAttributes,N=r.enabledAttributes,q=r.attributeDivisors;he[W]=1,N[W]===0&&(n.enableVertexAttribArray(W),N[W]=1),q[W]!==$&&(n.vertexAttribDivisor(W,$),q[W]=$)}function S(){let W=r.newAttributes,$=r.enabledAttributes;for(let he=0,N=$.length;he<N;he++)$[he]!==W[he]&&(n.disableVertexAttribArray(he),$[he]=0)}function A(W,$,he,N,q,Q,ee){ee===!0?n.vertexAttribIPointer(W,$,he,q,Q):n.vertexAttribPointer(W,$,he,N,q,Q)}function v(W,$,he,N){E();let q=N.attributes,Q=he.getAttributes(),ee=$.defaultAttributeValues;for(let me in Q){let se=Q[me];if(se.location>=0){let te=q[me];if(te===void 0&&(me==="instanceMatrix"&&W.instanceMatrix&&(te=W.instanceMatrix),me==="instanceColor"&&W.instanceColor&&(te=W.instanceColor)),te!==void 0){let oe=te.normalized,ye=te.itemSize,ne=e.get(te);if(ne===void 0)continue;let Z=ne.buffer,be=ne.type,re=ne.bytesPerElement,xe=be===n.INT||be===n.UNSIGNED_INT||te.gpuType===Kc;if(te.isInterleavedBufferAttribute){let Ve=te.data,st=Ve.isInterleavedBuffer===!0?Ve.stride:Ve.itemSize,Jt=te.offset;if(Ve.isInstancedInterleavedBuffer||Ve.isInstancedBufferAttribute){for(let lt=0;lt<se.locationSize;lt++)p(se.location+lt,Ve.meshPerAttribute);W.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let lt=0;lt<se.locationSize;lt++)m(se.location+lt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let lt=0;lt<se.locationSize;lt++)A(se.location+lt,ye/se.locationSize,be,oe,st*re,(Jt+ye/se.locationSize*lt)*re,xe)}else{if(te.isInstancedBufferAttribute){for(let Ve=0;Ve<se.locationSize;Ve++)p(se.location+Ve,te.meshPerAttribute);W.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ve=0;Ve<se.locationSize;Ve++)m(se.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ve=0;Ve<se.locationSize;Ve++)A(se.location+Ve,ye/se.locationSize,be,oe,ye*re,ye/se.locationSize*Ve*re,xe)}}else if(ee!==void 0){let oe=ee[me];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(se.location,oe);break;case 3:n.vertexAttrib3fv(se.location,oe);break;case 4:n.vertexAttrib4fv(se.location,oe);break;default:n.vertexAttrib1fv(se.location,oe)}}}}S()}function C(){z();for(let W in i){let $=i[W];for(let he in $){let N=$[he];for(let q in N){let Q=N[q];for(let ee in Q)h(Q[ee].object),delete Q[ee];delete N[q]}}delete i[W]}}function P(W){if(i[W.id]===void 0)return;let $=i[W.id];for(let he in $){let N=$[he];for(let q in N){let Q=N[q];for(let ee in Q)h(Q[ee].object),delete Q[ee];delete N[q]}}delete i[W.id]}function y(W){for(let $ in i){let he=i[$];for(let N in he){let q=he[N];if(q[W.id]===void 0)continue;let Q=q[W.id];for(let ee in Q)h(Q[ee].object),delete Q[ee];delete q[W.id]}}}function R(W){for(let $ in i){let he=i[$],N=W.isInstancedMesh===!0?W.id:0,q=he[N];if(q!==void 0){for(let Q in q){let ee=q[Q];for(let me in ee)h(ee[me].object),delete ee[me];delete q[Q]}delete he[N],Object.keys(he).length===0&&delete i[$]}}}function z(){G(),a=!0,r!==s&&(r=s,c(r.object))}function G(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:G,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfObject:R,releaseStatesOfProgram:y,initAttributes:E,enableAttribute:m,disableUnusedAttributes:S}}function Qy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Ki&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let R=y===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==gi&&y!==Oi&&!R&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:E,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:v,maxSamples:C,samples:P}}function ev(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Wi,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,E=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,A=S*4,v=p.clippingState||null;l.value=v,v=h(x,d,A,f);for(let C=0;C!==A;++C)v[C]=t[C];p.clippingState=v,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,x){let E=u!==null?u.length:0,m=null;if(E!==0){if(m=l.value,x!==!0||m===null){let p=f+E*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,v=f;A!==E;++A,v+=4)a.copy(u[A]).applyMatrix4(S,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,m}}var hl=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:Ps});r.uniforms.tEquirect.value=t;let a=new nt(s,r),o=t.minFilter;return t.minFilter===Ls&&(t.minFilter=di),new ba(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ip=256,tv=3,nv=20,wp=256,Ap=16,iv=3,sv=new D,rv=new Ne,rr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ba(1,10,null),this._boxMesh=new nt(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=sv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,E=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,E===null&&(e.background=l.getClearColor(rv));let m=new ba(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,e.background=E,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ip,pd(e))}_fromTexture(e,t){e.mapping===Dr||e.mapping===Ta?this._setSize(e.image.length===0?ip:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=sp(e,!1,!1),i=Math.log2(e)-tv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Dr||e.mapping===Ta?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=av(),this._integrationMaterial=ov());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ap);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-iv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(wp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function sp(n,e,t){return new hl(n,{minFilter:Ls,generateMipmaps:e,type:Kn,colorSpace:mo,depthBuffer:t})}function ul(n,e,t){return new yn({name:n,uniforms:e,vertexShader:Wt.cube_vert,fragmentShader:t,side:si,blending:Ps,depthTest:!1,depthWrite:!1})}function av(){return ul("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wp}u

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
	`)}function ov(){return ul("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ap}},`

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
	`)}function lv(){return ul("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nv}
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
	`)}function rp(){return ul("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ap(){return ul("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ir||f===Xc)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let E=new hl(x.height);return E.fromEquirectangularTexture(n,d),e.set(d,E),d.addEventListener("dispose",c),o(E.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===ir||f===Xc,E=f===Dr||f===Ta;if(x||E){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new rr(n)),m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return x&&S&&S.height>0||E&&S&&l(S)?(i===null&&(i=new rr(n)),m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===ir?d.mapping=Dr:f===Xc&&(d.mapping=Ta),d}function l(d){let f=0,x=6;for(let E=0;E<x;E++)d[E]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function hv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&lo("WebGLRenderer: "+i+" extension not supported."),s}}}function uv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let E=r.get(x);E&&(e.remove(E),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,E){return s[E.id]!==void 0||(E.addEventListener("dispose",o),s[E.id]=new WeakRef(E),a.register(E,E.id,E),t.memory.geometries++),E}function h(x){let E=x.attributes;for(let m in E)e.update(E[m],n.ARRAY_BUFFER)}function u(x){let E=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let S=E!==null?E.array.length:m.array.length/3-1,A=m.count>=65535?So:bo,v=new A(Math.ceil(S/3)*6,1),C=v.array;if(E!==null){let y=E.array;p=E.version;for(let R=0,z=0;R<S;R+=3){let G=y[R+0],W=y[R+1],$=y[R+2];C[z++]=G,C[z++]=W,C[z++]=W,C[z++]=$,C[z++]=$,C[z++]=G}}else{p=m.version;for(let y=0,R=0;y<S;y+=3){let z=y+0,G=y+1,W=y+2;C[R++]=z,C[R++]=G,C[R++]=G,C[R++]=W,C[R++]=W,C[R++]=z}}v.version=p;let P=r.get(x);P&&e.remove(P),r.set(x,v)}function d(x){let E=r.get(x);if(E){let m=x.index;m!==null&&E.version<m.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let E=s[x].deref();E!==void 0&&l(E)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function dv(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let E=0;for(let m=0;m<f;m++)E+=d[m];t.update(E,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function pv(n,e,t){let i=new WeakMap,s=new Pn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let z=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;f===!0&&(A=1),x===!0&&(A=2),E===!0&&(A=3);let v=o.attributes.position.count*A,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let P=new Float32Array(v*C*4*u),y=new vo(P,v,C,u);y.type=Oi,y.needsUpdate=!0;let R=A*4;for(let G=0;G<u;G++){let W=m[G],$=p[G],he=S[G],N=v*C*4*G;for(let q=0;q<W.count;q++){let Q=q*R;f===!0&&(s.fromBufferAttribute(W,q),P[N+Q+0]=s.x,P[N+Q+1]=s.y,P[N+Q+2]=s.z,P[N+Q+3]=0),x===!0&&(s.fromBufferAttribute($,q),P[N+Q+4]=s.x,P[N+Q+5]=s.y,P[N+Q+6]=s.z,P[N+Q+7]=0),E===!0&&(s.fromBufferAttribute(he,q),P[N+Q+8]=s.x,P[N+Q+9]=s.y,P[N+Q+10]=s.z,P[N+Q+11]=he.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new Ce(v,C)},i.set(o,d),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let E=0;E<c.length;E++)f+=c[E];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function mv(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var gv={[Zo]:"LINEAR_TONE_MAPPING",[Jo]:"REINHARD_TONE_MAPPING",[$o]:"CINEON_TONE_MAPPING",[Lr]:"ACES_FILMIC_TONE_MAPPING",[jo]:"AGX_TONE_MAPPING",[el]:"NEUTRAL_TONE_MAPPING",[Qo]:"CUSTOM_TONE_MAPPING"};function xv(n,e,t,i,s,r){let a=new Hn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new mn;h.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let u=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(h,u),f=new Cr(-1,1,1,-1,0,1),x=null,E=null,m=!1,p,S=null,A=[],v=!1;this.setSize=function(C,P){a.setSize(C,P),o!==null&&o.setSize(C,P),l!==null&&l.setSize(C,P);for(let y=0;y<A.length;y++){let R=A[y];R.setSize&&R.setSize(C,P)}},this.setEffects=function(C){A=C,v=A.length>0&&A[0].isRenderPass===!0;let P=a.width,y=a.height;A.length>0&&o===null&&(o=new Hn(P,y,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(P,y,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&A.some(z=>z.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new As(P,y),r===!0&&(c.format=Ds,c.type=Nr)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let z=0;z<A.length;z++){let G=A[z];G.setSize&&G.setSize(P,y),R&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(c)}},this.begin=function(C,P){if(m||C.toneMapping===os&&A.length===0)return!1;if(S=P,P!==null){let y=P.width,R=P.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return v===!1&&C.setRenderTarget(a),p=C.toneMapping,C.toneMapping=os,!0},this.hasRenderPass=function(){return v},this.end=function(C,P){C.toneMapping=p,m=!0;let y=a,R=o;for(let z=0;z<A.length;z++){let G=A[z];G.enabled!==!1&&(G.render(C,R,y,P),G.needsSwap!==!1&&(y=R,R=R===o?l:o))}if(x!==C.outputColorSpace||E!==C.toneMapping){x=C.outputColorSpace,E=C.toneMapping,u.defines={},jt.getTransfer(x)===hn&&(u.defines.SRGB_TRANSFER="");let z=gv[E];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,C.setRenderTarget(S),C.render(d,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Rp=new fi,Cp=new As(1,1),Ip=new Co(1),Pp=new vo,Lp=new _c,Dp=new Ro,op=[],lp=[],cp=new Float32Array(16),hp=new Float32Array(9),up=new Float32Array(4);function Ra(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Zn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fh(n,e){let t=lp[e];t===void 0&&(t=new Int32Array(e),lp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;n.uniform2fv(this.addr,e),Jn(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zn(t,e))return;n.uniform3fv(this.addr,e),Jn(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;n.uniform4fv(this.addr,e),Jn(t,e)}}function bv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jn(t,e)}else{if(Zn(t,i))return;up.set(i),n.uniformMatrix2fv(this.addr,!1,up),Jn(t,i)}}function Sv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jn(t,e)}else{if(Zn(t,i))return;hp.set(i),n.uniformMatrix3fv(this.addr,!1,hp),Jn(t,i)}}function Ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jn(t,e)}else{if(Zn(t,i))return;cp.set(i),n.uniformMatrix4fv(this.addr,!1,cp),Jn(t,i)}}function Tv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;n.uniform2iv(this.addr,e),Jn(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zn(t,e))return;n.uniform3iv(this.addr,e),Jn(t,e)}}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;n.uniform4iv(this.addr,e),Jn(t,e)}}function Cv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;n.uniform2uiv(this.addr,e),Jn(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zn(t,e))return;n.uniform3uiv(this.addr,e),Jn(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;n.uniform4uiv(this.addr,e),Jn(t,e)}}function Bh(n){return n.version===0&&(n.compareFunction=hd,n.needsUpdate=!0),n}function Dv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Bh(Cp):r=Rp,t.setTexture2D(e||r,s)}function Nv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Lp,s)}function Uv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Bh(Ip):r=Dp,t.setTextureCube(e||r,s)}function Fv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Pp,s)}function Bv(n){switch(n){case 5126:return yv;case 35664:return vv;case 35665:return _v;case 35666:return Mv;case 35674:return bv;case 35675:return Sv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return wv;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Iv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Fv}}function Ov(n,e){n.uniform1fv(this.addr,e)}function zv(n,e){let t=Ra(e,this.size,2);n.uniform2fv(this.addr,t)}function kv(n,e){let t=Ra(e,this.size,3);n.uniform3fv(this.addr,t)}function Hv(n,e){let t=Ra(e,this.size,4);n.uniform4fv(this.addr,t)}function Gv(n,e){let t=Ra(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Vv(n,e){let t=Ra(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Wv(n,e){let t=Ra(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qv(n,e){n.uniform1iv(this.addr,e)}function Xv(n,e){n.uniform2iv(this.addr,e)}function Yv(n,e){n.uniform3iv(this.addr,e)}function Kv(n,e){n.uniform4iv(this.addr,e)}function Zv(n,e){n.uniform1uiv(this.addr,e)}function Jv(n,e){n.uniform2uiv(this.addr,e)}function $v(n,e){n.uniform3uiv(this.addr,e)}function Qv(n,e){n.uniform4uiv(this.addr,e)}function jv(n,e,t){let i=this.cache,s=e.length,r=Fh(t,s);Zn(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Bh(Cp):a=Rp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function e_(n,e,t){let i=this.cache,s=e.length,r=Fh(t,s);Zn(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lp,r[a])}function t_(n,e,t){let i=this.cache,s=e.length,r=Fh(t,s);Zn(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Bh(Ip):a=Dp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function n_(n,e,t){let i=this.cache,s=e.length,r=Fh(t,s);Zn(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Pp,r[a])}function i_(n){switch(n){case 5126:return Ov;case 35664:return zv;case 35665:return kv;case 35666:return Hv;case 35674:return Gv;case 35675:return Vv;case 35676:return Wv;case 5124:case 35670:return qv;case 35667:case 35671:return Xv;case 35668:case 35672:return Yv;case 35669:case 35673:return Kv;case 5125:return Zv;case 36294:return Jv;case 36295:return $v;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}var Cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Bv(t.type)}},Id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i_(t.type)}},Pd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ad=/(\w+)(\])?(\[|\.)?/g;function dp(n,e){n.seq.push(e),n.map[e.id]=e}function s_(n,e,t){let i=n.name,s=i.length;for(Ad.lastIndex=0;;){let r=Ad.exec(i),a=Ad.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dp(t,c===void 0?new Cd(o,n,e):new Id(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Pd(o),dp(t,u)),t=u}}}var Aa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);s_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function fp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var r_=37297,a_=0;function o_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var pp=new Ot;function l_(n){jt._getMatrix(pp,jt.workingColorSpace,n);let e=`mat3( ${pp.elements.map(t=>t.toFixed(4))} )`;switch(jt.getTransfer(n)){case go:return[e,"LinearTransferOETF"];case hn:return[e,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+o_(n.getShaderSource(e),o)}else return r}function c_(n,e){let t=l_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h_={[Zo]:"Linear",[Jo]:"Reinhard",[$o]:"Cineon",[Lr]:"ACESFilmic",[jo]:"AgX",[el]:"Neutral",[Qo]:"Custom"};function u_(n,e){let t=h_[e];return t===void 0?(wt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nh=new D;function d_(){jt.getLuminanceCoefficients(Nh);let n=Nh.x.toFixed(4),e=Nh.y.toFixed(4),t=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cl).join(`
`)}function p_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function m_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function cl(n){return n!==""}function gp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ld(n){return n.replace(g_,x_)}function x_(n,e){let t=Wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ld(t)}var y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yp(n){return n.replace(y_,v_)}function v_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var __={[Ko]:"SHADOWMAP_TYPE_PCF",[Sa]:"SHADOWMAP_TYPE_VSM"};function M_(n){return __[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b_={[Ta]:"ENVMAP_MODE_REFRACTION"};function S_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":b_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E_={[ed]:"ENVMAP_BLENDING_MULTIPLY",[Nf]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function T_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":E_[n.combine]||"ENVMAP_BLENDING_NONE"}function w_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=M_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=S_(t),u=T_(t),d=f_(t),f=p_(r),x=s.createProgram(),E,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(cl).join(`
`),E.length>0&&(E+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(cl).join(`
`),m.length>0&&(m+=`
`)):(E=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cl).join(`
`),m=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==os?"#define TONE_MAPPING":"",t.toneMapping!==os?Wt.tonemapping_pars_fragment:"",t.toneMapping!==os?u_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,c_("linearToOutputTexel",t.outputColorSpace),d_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cl).join(`
`)),a=Ld(a),a=gp(a,t),a=xp(a,t),o=Ld(o),o=gp(o,t),o=xp(o,t),a=yp(a),o=yp(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,E=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,m=["#define varying in",t.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=p+E+a,A=p+m+o,v=fp(s,s.VERTEX_SHADER,S),C=fp(s,s.FRAGMENT_SHADER,A);s.attachShader(x,v),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(G){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(x)||"",$=s.getShaderInfoLog(v)||"",he=s.getShaderInfoLog(C)||"",N=W.trim(),q=$.trim(),Q=he.trim(),ee=!0,me=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ee=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,v,C);else{let se=mp(s,v,"vertex"),te=mp(s,C,"fragment");Pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+N+`
`+se+`
`+te)}else N!==""?wt("WebGLProgram: Program Info Log:",N):(q===""||Q==="")&&(me=!1);me&&(G.diagnostics={runnable:ee,programLog:N,vertexShader:{log:q,prefix:E},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(v),s.deleteShader(C),y=new Aa(s,x),R=m_(s,x)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let R;this.getAttributes=function(){return R===void 0&&P(this),R};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(x,r_)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=C,this}var A_=0,Dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nd(e),t.set(e,i)),i}},Nd=class{constructor(e){this.id=A_++,this.code=e,this.usedTimes=0}};function R_(n){return n===sr||n===al||n===ol}function C_(n,e,t,i,s,r){let a=new _o,o=new Dd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,R,z,G,W,$){let he=G.fog,N=W.geometry,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?G.environment:null,Q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,ee=e.get(y.envMap||q,Q),me=d[y.type],se=i.precision;y.precision!==null&&(se=i.getMaxPrecision(y.precision),se!==y.precision&&wt("WebGLProgram.getParameters:",y.precision,"not supported, using",se,"instead."));let te=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,oe=te!==void 0?te.length:0,ye=0;N.morphAttributes.position!==void 0&&(ye=1),N.morphAttributes.normal!==void 0&&(ye=2),N.morphAttributes.color!==void 0&&(ye=3);let ne,Z,be,re;if(me){let Le=hs[me];ne=Le.vertexShader,Z=Le.fragmentShader}else{ne=y.vertexShader,Z=y.fragmentShader;let Le=o.getVertexShaderStage(y),cn=o.getFragmentShaderStage(y);o.update(y,Le,cn),be=Le.id,re=cn.id}let xe=n.getRenderTarget(),Ve=n.state.buffers.depth.getReversed(),st=W.isInstancedMesh===!0,Jt=W.isBatchedMesh===!0,lt=!!y.map,yt=!!y.matcap,Mt=!!ee,we=Mt&&ee.isPMREMTexture===!0,Ke=!!y.aoMap,Be=!!y.lightMap,Qe=!!y.bumpMap&&y.wireframe===!1,Fe=!!y.normalMap,_t=!!y.displacementMap,at=!!y.emissiveMap,Dt=!!y.metalnessMap,kt=!!y.roughnessMap,Xt=y.anisotropy>0,j=y.clearcoat>0,_n=y.diffuseRoughness>0,Tt=y.dispersion>0,on=y.retroreflectivity>0,$e=y.iridescence>0,ln=y.sheen>0,gt=y.transmission>0,bt=Xt&&!!y.anisotropyMap,B=j&&!!y.clearcoatMap,I=j&&!!y.clearcoatNormalMap,pe=j&&!!y.clearcoatRoughnessMap,Ae=_n&&!!y.diffuseRoughnessMap,Re=$e&&!!y.iridescenceMap,Ye=$e&&!!y.iridescenceThicknessMap,Xe=ln&&!!y.sheenColorMap,fe=ln&&!!y.sheenRoughnessMap,Se=!!y.specularMap,Je=!!y.specularColorMap,Y=!!y.specularIntensityMap,ve=gt&&!!y.transmissionMap,ae=gt&&!!y.thicknessMap,Ue=!!y.gradientMap,Oe=!!y.alphaMap,qe=y.alphaTest>0,ht=!!y.alphaHash,Rt=!!y.extensions,ze=os;y.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(ze=n.toneMapping);let mt=we?ee.isCompressedCubeTexture?ee.image[0].mipmaps:ee.mipmaps:null,Nt={shaderID:me,shaderType:y.type,shaderName:y.name,vertexShader:ne,fragmentShader:Z,defines:y.defines,customVertexShaderID:be,customFragmentShaderID:re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:se,batching:Jt,batchingColor:Jt&&W._colorsTexture!==null,instancing:st,instancingColor:st&&W.instanceColor!==null,instancingMorph:st&&W.morphTexture!==null,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:lt,matcap:yt,envMap:Mt,envMapMode:Mt&&ee.mapping,envMapPMREM:we,envMapMaxLod:we?mt.length-1:null,envMapSize:we?mt[0].width:null,aoMap:Ke,lightMap:Be,bumpMap:Qe,normalMap:Fe,displacementMap:_t,emissiveMap:at,normalMapObjectSpace:Fe&&y.normalMapType===Of,normalMapTangentSpace:Fe&&y.normalMapType===Ph,packedNormalMap:Fe&&y.normalMapType===Ph&&R_(y.normalMap.format),metalnessMap:Dt,roughnessMap:kt,anisotropy:Xt,anisotropyMap:bt,clearcoat:j,clearcoatMap:B,clearcoatNormalMap:I,clearcoatRoughnessMap:pe,diffuseRoughness:_n,diffuseRoughnessMap:Ae,dispersion:Tt,retroreflection:on,iridescence:$e,iridescenceMap:Re,iridescenceThicknessMap:Ye,sheen:ln,sheenColorMap:Xe,sheenRoughnessMap:fe,specularMap:Se,specularColorMap:Je,specularIntensityMap:Y,transmission:gt,transmissionMap:ve,thicknessMap:ae,gradientMap:Ue,opaque:y.transparent===!1&&y.blending===Ea&&y.alphaToCoverage===!1,alphaMap:Oe,alphaTest:qe,alphaHash:ht,combine:y.combine,mapUv:lt&&f(y.map.channel),aoMapUv:Ke&&f(y.aoMap.channel),lightMapUv:Be&&f(y.lightMap.channel),bumpMapUv:Qe&&f(y.bumpMap.channel),normalMapUv:Fe&&f(y.normalMap.channel),displacementMapUv:_t&&f(y.displacementMap.channel),emissiveMapUv:at&&f(y.emissiveMap.channel),metalnessMapUv:Dt&&f(y.metalnessMap.channel),roughnessMapUv:kt&&f(y.roughnessMap.channel),anisotropyMapUv:bt&&f(y.anisotropyMap.channel),clearcoatMapUv:B&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:I&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:Re&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:fe&&f(y.sheenRoughnessMap.channel),specularMapUv:Se&&f(y.specularMap.channel),specularColorMapUv:Je&&f(y.specularColorMap.channel),specularIntensityMapUv:Y&&f(y.specularIntensityMap.channel),transmissionMapUv:ve&&f(y.transmissionMap.channel),thicknessMapUv:ae&&f(y.thicknessMap.channel),alphaMapUv:Oe&&f(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Fe||Xt),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!N.attributes.uv&&(lt||Oe),fog:!!he,useFog:y.fog===!0,fogExp2:!!he&&he.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&Fe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ve,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ye,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:$.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:ze,decodeVideoTexture:lt&&y.map.isVideoTexture===!0&&jt.getTransfer(y.map.colorSpace)===hn,decodeVideoTextureEmissive:at&&y.emissiveMap.isVideoTexture===!0&&jt.getTransfer(y.emissiveMap.colorSpace)===hn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Mn,flipSided:y.side===si,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Rt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&y.extensions.multiDraw===!0||Jt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function E(y){let R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)R.push(z),R.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(m(R,y),p(R,y),R.push(n.outputColorSpace)),R.push(y.customProgramCacheKey),R.join()}function m(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapPMREM),y.push(R.envMapMaxLod),y.push(R.envMapSize),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.diffuseRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.numSunLights),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numSunLightShadows),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbes),y.push(R.numLightProbeGrids),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function p(y,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function S(y){let R=d[y.type],z;if(R){let G=hs[R];z=Fs.clone(G.uniforms)}else z=y.uniforms;return z}function A(y,R){let z=h.get(R);return z!==void 0?++z.usedTimes:(z=new w_(n,R,y,s),c.push(z),h.set(R,z)),z}function v(y){if(--y.usedTimes===0){let R=c.indexOf(y);c[R]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function C(y){o.remove(y)}function P(){o.dispose()}return{getParameters:x,getProgramCacheKey:E,getUniforms:S,acquireProgram:A,releaseProgram:v,releaseShaderCache:C,programs:c,dispose:P}}function I_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function P_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function _p(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,E,m,p){let S=n[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:E,renderOrder:d.renderOrder,z:m,group:p},n[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=x,S.materialVariant=a(d),S.groupOrder=E,S.renderOrder=d.renderOrder,S.z=m,S.group=p),e++,S}function l(d,f,x,E,m,p,S){S.reversedDepth===!0&&(m=-m);let A=o(d,f,x,E,m,p);x.transmission>0?i.push(A):x.transparent===!0?s.push(A):t.push(A)}function c(d,f,x,E,m,p){let S=o(d,f,x,E,m,p);x.transmission>0?i.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,f){t.length>1&&t.sort(d||P_),i.length>1&&i.sort(f||_p),s.length>1&&s.sort(f||_p)}function u(){for(let d=e,f=n.length;d<f;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function L_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Mp,n.set(i,[a])):s>=r.length?(a=new Mp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function D_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ne};break;case"SpotLight":t={position:new D,direction:new D,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function N_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var U_=0;function F_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function B_(n){let e=new D_,t=N_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let s=new D,r=new pn,a=new pn;function o(c){let h=0,u=0,d=0;for(let $=0;$<9;$++)i.probe[$].set(0,0,0);let f=0,x=0,E=0,m=0,p=0,S=0,A=0,v=0,C=0,P=0,y=0,R=0,z=0,G=0;c.sort(F_);for(let $=0,he=c.length;$<he;$++){let N=c[$],q=N.color,Q=N.intensity,ee=N.distance,me=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===sr?me=N.shadow.map.texture:me=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=q.r*Q,u+=q.g*Q,d+=q.b*Q;else if(N.isLightProbe){for(let se=0;se<9;se++)i.probe[se].addScaledVector(N.sh.coefficients[se],Q);G++}else if(N.isSunLight){let se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let te=N.shadow,oe=t.get(N);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[x]=oe,i.sunShadowMap[x]=me;let ye=te.getViewportCount();for(let ne=0;ne<ye;ne++)i.sunShadowMatrix[E+ne]=te.getMatrix(ne),i.sunShadowCascade[E+ne]=te._cascadeData[ne];E+=ye,x++}i.sun[f]=se,f++}else if(N.isDirectionalLight){let se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let te=N.shadow,oe=t.get(N);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,i.directionalShadow[m]=oe,i.directionalShadowMap[m]=me,i.directionalShadowMatrix[m]=N.shadow.matrix,C++}i.directional[m]=se,m++}else if(N.isSpotLight){let se=e.get(N);se.position.setFromMatrixPosition(N.matrixWorld),se.color.copy(q).multiplyScalar(Q),se.distance=ee,se.coneCos=Math.cos(N.angle),se.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),se.decay=N.decay,i.spot[S]=se;let te=N.shadow;if(N.map&&(i.spotLightMap[R]=N.map,R++,te.updateMatrices(N),N.castShadow&&z++),i.spotLightMatrix[S]=te.matrix,N.castShadow){let oe=t.get(N);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,i.spotShadow[S]=oe,i.spotShadowMap[S]=me,y++}S++}else if(N.isRectAreaLight){let se=e.get(N);se.color.copy(q).multiplyScalar(Q),se.halfWidth.set(N.width*.5,0,0),se.halfHeight.set(0,N.height*.5,0),i.rectArea[A]=se,A++}else if(N.isPointLight){let se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),se.distance=N.distance,se.decay=N.decay,N.castShadow){let te=N.shadow,oe=t.get(N);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,oe.shadowCameraNear=te.camera.near,oe.shadowCameraFar=te.camera.far,i.pointShadow[p]=oe,i.pointShadowMap[p]=me,i.pointShadowMatrix[p]=N.shadow.matrix,P++}i.point[p]=se,p++}else if(N.isHemisphereLight){let se=e.get(N);se.skyColor.copy(N.color).multiplyScalar(Q),se.groundColor.copy(N.groundColor).multiplyScalar(Q),i.hemi[v]=se,v++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let W=i.hash;(W.sunLength!==f||W.directionalLength!==m||W.pointLength!==p||W.spotLength!==S||W.rectAreaLength!==A||W.hemiLength!==v||W.numSunShadows!==x||W.numDirectionalShadows!==C||W.numPointShadows!==P||W.numSpotShadows!==y||W.numSpotMaps!==R||W.numLightProbes!==G)&&(i.sun.length=f,i.directional.length=m,i.spot.length=S,i.rectArea.length=A,i.point.length=p,i.hemi.length=v,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+R-z,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=G,W.sunLength=f,W.directionalLength=m,W.pointLength=p,W.spotLength=S,W.rectAreaLength=A,W.hemiLength=v,W.numSunShadows=x,W.numDirectionalShadows=C,W.numPointShadows=P,W.numSpotShadows=y,W.numSpotMaps=R,W.numLightProbes=G,i.version=U_++)}function l(c,h){let u=0,d=0,f=0,x=0,E=0,m=0,p=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let v=c[S];if(v.isSunLight){let C=i.sun[u];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),d++}else if(v.isSpotLight){let C=i.spot[x];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),x++}else if(v.isRectAreaLight){let C=i.rectArea[E];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),E++}else if(v.isPointLight){let C=i.point[f];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function bp(n){let e=new B_(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function O_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bp(n),e.set(s,[o])):r>=a.length?(o=new bp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k_=`uniform sampler2D shadow_pass;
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
}`,H_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],G_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Sp=new pn,ll=new D,Rd=new D;function V_(n,e,t){let i=new Js,s=new Ce,r=new Ce,a=new Pn,o=new Lc,l=new Dc,c={},h=t.maxTextureSize,u={[nr]:si,[si]:nr,[Mn]:Mn},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:z_,fragmentShader:k_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new mn;x.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new nt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ko;let p=this.type;this.render=function(P,y,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;this.type===mf&&(wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ko);let z=n.getRenderTarget(),G=n.getActiveCubeFace(),W=n.getActiveMipmapLevel(),$=n.state;$.setBlending(Ps),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let he=p!==this.type;he&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(q=>q.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,q=P.length;N<q;N++){let Q=P[N],ee=Q.shadow;if(ee===void 0){wt("WebGLShadowMap:",Q,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);let me=ee.getFrameExtents();s.multiply(me),r.copy(ee.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/me.x),s.x=r.x*me.x,ee.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/me.y),s.y=r.y*me.y,ee.mapSize.y=r.y));let se=n.state.buffers.depth.getReversed();if(ee.camera._reversedDepth=se,ee.map===null||he===!0){if(ee.map!==null&&(ee.map.depthTexture!==null&&(ee.map.depthTexture.dispose(),ee.map.depthTexture=null),ee.map.dispose()),this.type===Sa){if(Q.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ee.map=new Hn(s.x,s.y,{format:sr,type:Kn,minFilter:di,magFilter:di,generateMipmaps:!1}),ee.map.texture.name=Q.name+".shadowMap",ee.map.depthTexture=new As(s.x,s.y,Oi),ee.map.depthTexture.name=Q.name+".shadowMapDepth",ee.map.depthTexture.format=Ts,ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=ni,ee.map.depthTexture.magFilter=ni}else Q.isPointLight?(ee.map=new hl(s.x),ee.map.depthTexture=new Co(s.x,Yi)):(ee.map=new Hn(s.x,s.y),ee.map.depthTexture=new As(s.x,s.y,Yi)),ee.map.depthTexture.name=Q.name+".shadowMap",ee.map.depthTexture.format=Ts,this.type===Ko?(ee.map.depthTexture.compareFunction=se?cd:ld,ee.map.depthTexture.minFilter=di,ee.map.depthTexture.magFilter=di):(ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=ni,ee.map.depthTexture.magFilter=ni);ee.camera.updateProjectionMatrix()}ee.map.isWebGLCubeRenderTarget!==!0&&(ee.map.width!==s.x||ee.map.height!==s.y)&&ee.map.setSize(s.x,s.y);let te=ee.map.isWebGLCubeRenderTarget?6:ee.getViewportCount();Q.isPointLight!==!0&&ee.updateMatrices(Q,R);let oe=(ee.camera.layers.mask&4294967294)!==0?ee.camera.layers:R.layers;for(let ye=0;ye<te;ye++){let ne=ee.getCamera(ye);if(Q.isPointLight){let Z=ee.camera,be=ee.matrix,re=Q.distance||Z.far;re!==Z.far&&(Z.far=re,Z.updateProjectionMatrix()),ll.setFromMatrixPosition(Q.matrixWorld),Z.position.copy(ll),Rd.copy(Z.position),Rd.add(H_[ye]),Z.up.copy(G_[ye]),Z.lookAt(Rd),Z.updateMatrixWorld(),be.makeTranslation(-ll.x,-ll.y,-ll.z),Sp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ee._frustum.setFromProjectionMatrix(Sp,Z.coordinateSystem,Z.reversedDepth)}if(ee.map.isWebGLCubeRenderTarget)n.setRenderTarget(ee.map,ye),n.clear();else{ye===0&&(n.setRenderTarget(ee.map),n.clear());let Z=ee.getViewport(ye);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),$.viewport(a)}i=ee.getFrustum(ye),v(y,R,ne,Q,oe,this.type)}ee.isPointLightShadow!==!0&&this.type===Sa&&S(ee,R),ee.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(z,G,W)};function S(P,y){let R=e.update(E);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null?P.mapPass=new Hn(s.x,s.y,{format:sr,type:Kn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),d.uniforms.shadow_pass.value=P.map.depthTexture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(y,null,R,d,E,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(y,null,R,f,E,null)}function A(P,y,R,z){let G=null,W=R.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(W!==void 0)G=W;else if(G=R.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let $=G.uuid,he=y.uuid,N=c[$];N===void 0&&(N={},c[$]=N);let q=N[he];q===void 0&&(q=G.clone(),N[he]=q,y.addEventListener("dispose",C)),G=q}if(G.visible=y.visible,G.wireframe=y.wireframe,z===Sa?G.side=y.shadowSide!==null?y.shadowSide:y.side:G.side=y.shadowSide!==null?y.shadowSide:u[y.side],G.alphaMap=y.alphaMap,G.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,G.map=y.map,G.clipShadows=y.clipShadows,G.clippingPlanes=y.clippingPlanes,G.clipIntersection=y.clipIntersection,G.displacementMap=y.displacementMap,G.displacementScale=y.displacementScale,G.displacementBias=y.displacementBias,G.wireframeLinewidth=y.wireframeLinewidth,G.linewidth=y.linewidth,R.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let $=n.properties.get(G);$.light=R}return G}function v(P,y,R,z,G,W){if(P.visible===!1)return;if(P.layers.test(G)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&W===Sa)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,P.matrixWorld);let N=e.update(P),q=P.material;if(Array.isArray(q)){let Q=N.groups;for(let ee=0,me=Q.length;ee<me;ee++){let se=Q[ee],te=q[se.materialIndex];if(te&&te.visible){let oe=A(P,te,z,W);P.onBeforeShadow(n,P,y,R,N,oe,se),n.renderBufferDirect(R,null,N,oe,P,se),P.onAfterShadow(n,P,y,R,N,oe,se)}}}else if(q.visible){let Q=A(P,q,z,W);P.onBeforeShadow(n,P,y,R,N,Q,null),n.renderBufferDirect(R,null,N,Q,P,null),P.onAfterShadow(n,P,y,R,N,Q,null)}}let he=P.children;for(let N=0,q=he.length;N<q;N++)v(he[N],y,R,z,G,W)}function C(P){P.target.removeEventListener("dispose",C);for(let R in c){let z=c[R],G=P.target.uuid;G in z&&(z[G].dispose(),delete z[G])}}}function W_(n,e){function t(){let Y=!1,ve=new Pn,ae=null,Ue=new Pn(0,0,0,0);return{setMask:function(Oe){ae!==Oe&&!Y&&(n.colorMask(Oe,Oe,Oe,Oe),ae=Oe)},setLocked:function(Oe){Y=Oe},setClear:function(Oe,qe,ht,Rt,ze){ze===!0&&(Oe*=Rt,qe*=Rt,ht*=Rt),ve.set(Oe,qe,ht,Rt),Ue.equals(ve)===!1&&(n.clearColor(Oe,qe,ht,Rt),Ue.copy(ve))},reset:function(){Y=!1,ae=null,Ue.set(-1,0,0,0)}}}function i(){let Y=!1,ve=!1,ae=null,Ue=null,Oe=null;return{setReversed:function(qe){if(ve!==qe){let ht=e.get("EXT_clip_control");qe?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),ve=qe;let Rt=Oe;Oe=null,this.setClear(Rt)}},getReversed:function(){return ve},setTest:function(qe){qe?Ve(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(qe){ae!==qe&&!Y&&(n.depthMask(qe),ae=qe)},setFunc:function(qe){if(ve&&(qe=Kf[qe]),Ue!==qe){switch(qe){case lc:n.depthFunc(n.NEVER);break;case cc:n.depthFunc(n.ALWAYS);break;case hc:n.depthFunc(n.LESS);break;case ua:n.depthFunc(n.LEQUAL);break;case uc:n.depthFunc(n.EQUAL);break;case dc:n.depthFunc(n.GEQUAL);break;case fc:n.depthFunc(n.GREATER);break;case pc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=qe}},setLocked:function(qe){Y=qe},setClear:function(qe){Oe!==qe&&(Oe=qe,ve&&(qe=1-qe),n.clearDepth(qe))},reset:function(){Y=!1,ae=null,Ue=null,Oe=null,ve=!1}}}function s(){let Y=!1,ve=null,ae=null,Ue=null,Oe=null,qe=null,ht=null,Rt=null,ze=null;return{setTest:function(mt){Y||(mt?Ve(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(mt){ve!==mt&&!Y&&(n.stencilMask(mt),ve=mt)},setFunc:function(mt,Nt,Le){(ae!==mt||Ue!==Nt||Oe!==Le)&&(n.stencilFunc(mt,Nt,Le),ae=mt,Ue=Nt,Oe=Le)},setOp:function(mt,Nt,Le){(qe!==mt||ht!==Nt||Rt!==Le)&&(n.stencilOp(mt,Nt,Le),qe=mt,ht=Nt,Rt=Le)},setLocked:function(mt){Y=mt},setClear:function(mt){ze!==mt&&(n.clearStencil(mt),ze=mt)},reset:function(){Y=!1,ve=null,ae=null,Ue=null,Oe=null,qe=null,ht=null,Rt=null,ze=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],E=null,m=!1,p=null,S=null,A=null,v=null,C=null,P=null,y=null,R=new Ne(0,0,0),z=0,G=!1,W=null,$=null,he=null,N=null,q=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,me=0,se=n.getParameter(n.VERSION);se.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(se)[1]),ee=me>=1):se.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),ee=me>=2);let te=null,oe={},ye=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),Z=new Pn().fromArray(ye),be=new Pn().fromArray(ne);function re(Y,ve,ae,Ue){let Oe=new Uint8Array(4),qe=n.createTexture();n.bindTexture(Y,qe),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ht=0;ht<ae;ht++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(ve,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(ve+ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return qe}let xe={};xe[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ve(n.DEPTH_TEST),a.setFunc(ua),Qe(!1),Fe(Zu),Ve(n.CULL_FACE),Ke(Ps);function Ve(Y){h[Y]!==!0&&(n.enable(Y),h[Y]=!0)}function st(Y){h[Y]!==!1&&(n.disable(Y),h[Y]=!1)}function Jt(Y,ve){return d[Y]!==ve?(n.bindFramebuffer(Y,ve),d[Y]=ve,Y===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ve),Y===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ve),!0):!1}function lt(Y,ve){let ae=x,Ue=!1;if(Y){ae=f.get(ve),ae===void 0&&(ae=[],f.set(ve,ae));let Oe=Y.textures;if(ae.length!==Oe.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let qe=0,ht=Oe.length;qe<ht;qe++)ae[qe]=n.COLOR_ATTACHMENT0+qe;ae.length=Oe.length,Ue=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(ae)}function yt(Y){return E!==Y?(n.useProgram(Y),E=Y,!0):!1}let Mt={[Pr]:n.FUNC_ADD,[xf]:n.FUNC_SUBTRACT,[yf]:n.FUNC_REVERSE_SUBTRACT};Mt[vf]=n.MIN,Mt[_f]=n.MAX;let we={[Mf]:n.ZERO,[bf]:n.ONE,[Sf]:n.SRC_COLOR,[Qu]:n.SRC_ALPHA,[Cf]:n.SRC_ALPHA_SATURATE,[Af]:n.DST_COLOR,[Tf]:n.DST_ALPHA,[Ef]:n.ONE_MINUS_SRC_COLOR,[ju]:n.ONE_MINUS_SRC_ALPHA,[Rf]:n.ONE_MINUS_DST_COLOR,[wf]:n.ONE_MINUS_DST_ALPHA,[If]:n.CONSTANT_COLOR,[Pf]:n.ONE_MINUS_CONSTANT_COLOR,[Lf]:n.CONSTANT_ALPHA,[Df]:n.ONE_MINUS_CONSTANT_ALPHA};function Ke(Y,ve,ae,Ue,Oe,qe,ht,Rt,ze,mt){if(Y===Ps){m===!0&&(st(n.BLEND),m=!1);return}if(m===!1&&(Ve(n.BLEND),m=!0),Y!==gf){if(Y!==p||mt!==G){if((S!==Pr||C!==Pr)&&(n.blendEquation(n.FUNC_ADD),S=Pr,C=Pr),mt)switch(Y){case Ea:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case un:n.blendFunc(n.ONE,n.ONE);break;case Ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $u:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Pt("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case un:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ju:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $u:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",Y);break}A=null,v=null,P=null,y=null,R.set(0,0,0),z=0,p=Y,G=mt}return}Oe=Oe||ve,qe=qe||ae,ht=ht||Ue,(ve!==S||Oe!==C)&&(n.blendEquationSeparate(Mt[ve],Mt[Oe]),S=ve,C=Oe),(ae!==A||Ue!==v||qe!==P||ht!==y)&&(n.blendFuncSeparate(we[ae],we[Ue],we[qe],we[ht]),A=ae,v=Ue,P=qe,y=ht),(Rt.equals(R)===!1||ze!==z)&&(n.blendColor(Rt.r,Rt.g,Rt.b,ze),R.copy(Rt),z=ze),p=Y,G=!1}function Be(Y,ve){Y.side===Mn?st(n.CULL_FACE):Ve(n.CULL_FACE);let ae=Y.side===si;ve&&(ae=!ae),Qe(ae),Y.blending===Ea&&Y.transparent===!1?Ke(Ps):Ke(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ue=Y.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),at(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Ve(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(Y){W!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),W=Y)}function Fe(Y){Y!==ff?(Ve(n.CULL_FACE),Y!==$&&(Y===Zu?n.cullFace(n.BACK):Y===pf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),$=Y}function _t(Y){Y!==he&&(ee&&n.lineWidth(Y),he=Y)}function at(Y,ve,ae){Y?(Ve(n.POLYGON_OFFSET_FILL),(N!==ve||q!==ae)&&(N=ve,q=ae,a.getReversed()&&(ve=-ve,ae=-ae),n.polygonOffset(ve,ae))):st(n.POLYGON_OFFSET_FILL)}function Dt(Y){Y?Ve(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function kt(Y){Y===void 0&&(Y=n.TEXTURE0+Q-1),te!==Y&&(n.activeTexture(Y),te=Y)}function Xt(Y,ve,ae){ae===void 0&&(te===null?ae=n.TEXTURE0+Q-1:ae=te);let Ue=oe[ae];Ue===void 0&&(Ue={type:void 0,texture:void 0},oe[ae]=Ue),(Ue.type!==Y||Ue.texture!==ve)&&(te!==ae&&(n.activeTexture(ae),te=ae),n.bindTexture(Y,ve||xe[Y]),Ue.type=Y,Ue.texture=ve)}function j(){let Y=oe[te];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function _n(){try{n.compressedTexImage2D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function Tt(){try{n.compressedTexImage3D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function on(){try{n.texSubImage2D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function $e(){try{n.texSubImage3D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function ln(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function gt(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function bt(){try{n.texStorage2D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function B(){try{n.texStorage3D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function I(){try{n.texImage2D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function pe(){try{n.texImage3D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function Ae(Y){return u[Y]!==void 0?u[Y]:n.getParameter(Y)}function Re(Y,ve){u[Y]!==ve&&(n.pixelStorei(Y,ve),u[Y]=ve)}function Ye(Y){Z.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),Z.copy(Y))}function Xe(Y){be.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),be.copy(Y))}function fe(Y,ve){let ae=c.get(ve);ae===void 0&&(ae=new WeakMap,c.set(ve,ae));let Ue=ae.get(Y);Ue===void 0&&(Ue=n.getUniformBlockIndex(ve,Y.name),n.uniformBlockBinding(ve,Ue,Ue),ae.set(Y,Ue))}function Se(Y,ve,ae){let Oe=c.get(ve).get(Y);l[Oe]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Oe,ae),l[Oe]=ae)}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},te=null,oe={},d={},l={},f=new WeakMap,x=[],E=null,m=!1,p=null,S=null,A=null,v=null,C=null,P=null,y=null,R=new Ne(0,0,0),z=0,G=!1,W=null,$=null,he=null,N=null,q=null,Z.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ve,disable:st,bindFramebuffer:Jt,drawBuffers:lt,useProgram:yt,setBlending:Ke,setMaterial:Be,setFlipSided:Qe,setCullFace:Fe,setLineWidth:_t,setPolygonOffset:at,setScissorTest:Dt,activeTexture:kt,bindTexture:Xt,unbindTexture:j,compressedTexImage2D:_n,compressedTexImage3D:Tt,texImage2D:I,texImage3D:pe,pixelStorei:Re,getParameter:Ae,updateUBOMapping:fe,uniformBlockBinding:Se,texStorage2D:bt,texStorage3D:B,texSubImage2D:on,texSubImage3D:$e,compressedTexSubImage2D:ln,compressedTexSubImage3D:gt,scissor:Ye,viewport:Xe,reset:Je}}function q_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,E=new FinalizationRegistry(B=>x.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(B,I){return m?new OffscreenCanvas(B,I):xo("canvas")}function S(B,I,pe){let Ae=1,Re=bt(B);if((Re.width>pe||Re.height>pe)&&(Ae=pe/Math.max(Re.width,Re.height)),Ae<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Ye=Math.floor(Ae*Re.width),Xe=Math.floor(Ae*Re.height);d===void 0&&(d=p(Ye,Xe));let fe=I?p(Ye,Xe):d;return fe.width=Ye,fe.height=Xe,fe.getContext("2d").drawImage(B,0,0,Ye,Xe),wt("WebGLRenderer: Texture has been resized from ("+Re.width+"x"+Re.height+") to ("+Ye+"x"+Xe+")."),fe}else return"data"in B&&wt("WebGLRenderer: Image in DataTexture is too big ("+Re.width+"x"+Re.height+")."),B;return B}function A(B){return B.generateMipmaps}function v(B){n.generateMipmap(B)}function C(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(B,I,pe,Ae,Re,Ye=!1){if(B!==null){if(n[B]!==void 0)return n[B];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Xe;Ae&&(Xe=e.get("EXT_texture_norm16"),Xe||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=I;if(I===n.RED&&(pe===n.FLOAT&&(fe=n.R32F),pe===n.HALF_FLOAT&&(fe=n.R16F),pe===n.UNSIGNED_BYTE&&(fe=n.R8),pe===n.UNSIGNED_SHORT&&Xe&&(fe=Xe.R16_EXT),pe===n.SHORT&&Xe&&(fe=Xe.R16_SNORM_EXT)),I===n.RED_INTEGER&&(pe===n.UNSIGNED_BYTE&&(fe=n.R8UI),pe===n.UNSIGNED_SHORT&&(fe=n.R16UI),pe===n.UNSIGNED_INT&&(fe=n.R32UI),pe===n.BYTE&&(fe=n.R8I),pe===n.SHORT&&(fe=n.R16I),pe===n.INT&&(fe=n.R32I)),I===n.RG&&(pe===n.FLOAT&&(fe=n.RG32F),pe===n.HALF_FLOAT&&(fe=n.RG16F),pe===n.UNSIGNED_BYTE&&(fe=n.RG8),pe===n.UNSIGNED_SHORT&&Xe&&(fe=Xe.RG16_EXT),pe===n.SHORT&&Xe&&(fe=Xe.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(pe===n.UNSIGNED_BYTE&&(fe=n.RG8UI),pe===n.UNSIGNED_SHORT&&(fe=n.RG16UI),pe===n.UNSIGNED_INT&&(fe=n.RG32UI),pe===n.BYTE&&(fe=n.RG8I),pe===n.SHORT&&(fe=n.RG16I),pe===n.INT&&(fe=n.RG32I)),I===n.RGB_INTEGER&&(pe===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),pe===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),pe===n.UNSIGNED_INT&&(fe=n.RGB32UI),pe===n.BYTE&&(fe=n.RGB8I),pe===n.SHORT&&(fe=n.RGB16I),pe===n.INT&&(fe=n.RGB32I)),I===n.RGBA_INTEGER&&(pe===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),pe===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),pe===n.UNSIGNED_INT&&(fe=n.RGBA32UI),pe===n.BYTE&&(fe=n.RGBA8I),pe===n.SHORT&&(fe=n.RGBA16I),pe===n.INT&&(fe=n.RGBA32I)),I===n.RGB&&(pe===n.UNSIGNED_SHORT&&Xe&&(fe=Xe.RGB16_EXT),pe===n.SHORT&&Xe&&(fe=Xe.RGB16_SNORM_EXT),pe===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),pe===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),I===n.RGBA){let Se=Ye?go:jt.getTransfer(Re);pe===n.FLOAT&&(fe=n.RGBA32F),pe===n.HALF_FLOAT&&(fe=n.RGBA16F),pe===n.UNSIGNED_BYTE&&(fe=Se===hn?n.SRGB8_ALPHA8:n.RGBA8),pe===n.UNSIGNED_SHORT&&Xe&&(fe=Xe.RGBA16_EXT),pe===n.SHORT&&Xe&&(fe=Xe.RGBA16_SNORM_EXT),pe===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),pe===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function y(B,I){let pe;return B?I===null||I===Yi||I===Nr?pe=n.DEPTH24_STENCIL8:I===Oi?pe=n.DEPTH32F_STENCIL8:I===wa&&(pe=n.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Yi||I===Nr?pe=n.DEPTH_COMPONENT24:I===Oi?pe=n.DEPTH_COMPONENT32F:I===wa&&(pe=n.DEPTH_COMPONENT16),pe}function R(B,I){return A(B)===!0||B.isFramebufferTexture&&B.minFilter!==ni&&B.minFilter!==di?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function z(B){let I=new WeakRef(B);i.get(B).__ref=I,x.add(I),E.register(B,I,I)}function G(B){let I=i.get(B).__ref;I!==void 0&&(x.delete(I),E.unregister(I))}function W(B){he(B.target)}function $(B){N(B.target)}function he(B){B.removeEventListener("dispose",W),G(B),Q(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&u.delete(B)}function N(B){B.removeEventListener("dispose",$),G(B),me(B)}function q(){for(let B of x){let I=B.deref();I!==void 0&&(I.isRenderTarget===!0?N(I):he(I))}x.clear(),u.clear()}function Q(B){let I=i.get(B);if(I.__webglInit===void 0)return;let pe=B.source,Ae=f.get(pe);if(Ae){let Re=Ae[I.__cacheKey];Re.usedTimes--,Re.usedTimes===0&&ee(B),Object.keys(Ae).length===0&&f.delete(pe)}i.remove(B)}function ee(B){let I=i.get(B);n.deleteTexture(I.__webglTexture);let pe=B.source,Ae=f.get(pe);delete Ae[I.__cacheKey],a.memory.textures--}function me(B){let I=i.get(B);I.__depthDisposeCallback&&I.__depthDisposeCallback();let pe=B.depthTexture;if(pe&&pe.renderTarget===B&&he(pe),B.isWebGLCubeRenderTarget)for(let Re=0;Re<6;Re++){if(Array.isArray(I.__webglFramebuffer[Re]))for(let Ye=0;Ye<I.__webglFramebuffer[Re].length;Ye++)n.deleteFramebuffer(I.__webglFramebuffer[Re][Ye]);else n.deleteFramebuffer(I.__webglFramebuffer[Re]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[Re])}else{if(Array.isArray(I.__webglFramebuffer))for(let Re=0;Re<I.__webglFramebuffer.length;Re++)n.deleteFramebuffer(I.__webglFramebuffer[Re]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Re=0;Re<I.__webglColorRenderbuffer.length;Re++)I.__webglColorRenderbuffer[Re]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[Re]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Ae=B.textures;for(let Re=0,Ye=Ae.length;Re<Ye;Re++){let Xe=i.get(Ae[Re]);Xe.__webglTexture&&(n.deleteTexture(Xe.__webglTexture),a.memory.textures--),i.remove(Ae[Re])}i.remove(B)}let se=0;function te(){se=0}function oe(){return se}function ye(B){se=B}function ne(){let B=se;return B>=s.maxTextures&&wt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),se+=1,B}function Z(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.mipmapsAutoUpdate),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function be(B,I){let pe=i.get(B);if(B.isVideoTexture&&ln(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&pe.__version!==B.version){let Ae=B.image;if(Ae===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(pe,B,I);return}}else B.isExternalTexture&&(pe.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture,n.TEXTURE0+I)}function re(B,I){let pe=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&pe.__version!==B.version){Be(pe,B,I);return}else B.isExternalTexture&&(pe.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,pe.__webglTexture,n.TEXTURE0+I)}function xe(B,I){let pe=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&pe.__version!==B.version){Be(pe,B,I);return}t.bindTexture(n.TEXTURE_3D,pe.__webglTexture,n.TEXTURE0+I)}function Ve(B,I){let pe=i.get(B);if(B.version>0&&pe.__version!==B.version){Qe(pe,B,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture,n.TEXTURE0+I)}let st={[mc]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[gc]:n.MIRRORED_REPEAT},Jt={[ni]:n.NEAREST,[Ff]:n.NEAREST_MIPMAP_NEAREST,[tl]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[Yc]:n.LINEAR_MIPMAP_NEAREST,[Ls]:n.LINEAR_MIPMAP_LINEAR},lt={[kf]:n.NEVER,[hd]:n.ALWAYS,[Hf]:n.LESS,[ld]:n.LEQUAL,[Gf]:n.EQUAL,[cd]:n.GEQUAL,[Vf]:n.GREATER,[Wf]:n.NOTEQUAL};function yt(B,I){if(I.type===Oi&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===di||I.magFilter===Yc||I.magFilter===tl||I.magFilter===Ls||I.minFilter===di||I.minFilter===Yc||I.minFilter===tl||I.minFilter===Ls)&&wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,st[I.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,st[I.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,st[I.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,Jt[I.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,Jt[I.minFilter]),I.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,lt[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===ni||I.minFilter!==tl&&I.minFilter!==Ls||I.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Mt(B,I){let pe=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",W),z(I));let Ae=I.source,Re=f.get(Ae);Re===void 0&&(Re={},f.set(Ae,Re));let Ye=Z(I);if(Ye!==B.__cacheKey){Re[Ye]===void 0&&(Re[Ye]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,pe=!0),Re[Ye].usedTimes++;let Xe=Re[B.__cacheKey];Xe!==void 0&&(Re[B.__cacheKey].usedTimes--,Xe.usedTimes===0&&ee(I)),B.__cacheKey=Ye,B.__webglTexture=Re[Ye].texture}return pe}function we(B,I,pe){return Math.floor(Math.floor(B/pe)/I)}function Ke(B,I,pe,Ae){let Ye=B.updateRanges;if(Ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,pe,Ae,I.data);else{Ye.sort((Y,ve)=>Y.start-ve.start);let Xe=0;for(let Y=1;Y<Ye.length;Y++){let ve=Ye[Xe],ae=Ye[Y],Ue=ve.start+ve.count,Oe=we(ae.start,I.width,4),qe=we(ve.start,I.width,4);ae.start<=Ue+1&&Oe===qe&&we(ae.start+ae.count-1,I.width,4)===Oe?ve.count=Math.max(ve.count,ae.start+ae.count-ve.start):(++Xe,Ye[Xe]=ae)}Ye.length=Xe+1;let fe=t.getParameter(n.UNPACK_ROW_LENGTH),Se=t.getParameter(n.UNPACK_SKIP_PIXELS),Je=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let Y=0,ve=Ye.length;Y<ve;Y++){let ae=Ye[Y],Ue=Math.floor(ae.start/4),Oe=Math.ceil(ae.count/4),qe=Ue%I.width,ht=Math.floor(Ue/I.width),Rt=Oe,ze=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ht),t.texSubImage2D(n.TEXTURE_2D,0,qe,ht,Rt,ze,pe,Ae,I.data)}B.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Je)}}function Be(B,I,pe){let Ae=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Ae=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Ae=n.TEXTURE_3D);let Re=Mt(B,I),Ye=I.source;t.bindTexture(Ae,B.__webglTexture,n.TEXTURE0+pe);let Xe=i.get(Ye);if(Ye.version!==Xe.__version||Re===!0){if(t.activeTexture(n.TEXTURE0+pe),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let ze=jt.getPrimaries(jt.workingColorSpace),mt=I.colorSpace===Ns?null:jt.getPrimaries(I.colorSpace),Nt=I.colorSpace===Ns||ze===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let Se=S(I.image,!1,s.maxTextureSize);Se=gt(I,Se);let Je=r.convert(I.format,I.colorSpace),Y=r.convert(I.type),ve=P(I.internalFormat,Je,Y,I.normalized,I.colorSpace,I.isVideoTexture);yt(Ae,I);let ae,Ue=I.mipmaps,Oe=I.isVideoTexture!==!0,qe=Xe.__version===void 0||Re===!0,ht=Ye.dataReady,Rt=R(I,Se);if(I.isDepthTexture)ve=y(I.format===Ds,I.type),qe&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,ve,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,ve,Se.width,Se.height,0,Je,Y,null));else if(I.isDataTexture)if(Ue.length>0){Oe&&qe&&t.texStorage2D(n.TEXTURE_2D,Rt,ve,Ue[0].width,Ue[0].height);for(let ze=0,mt=Ue.length;ze<mt;ze++)ae=Ue[ze],Oe?ht&&t.texSubImage2D(n.TEXTURE_2D,ze,0,0,ae.width,ae.height,Je,Y,ae.data):t.texImage2D(n.TEXTURE_2D,ze,ve,ae.width,ae.height,0,Je,Y,ae.data);I.generateMipmaps=!1}else Oe?(qe&&t.texStorage2D(n.TEXTURE_2D,Rt,ve,Se.width,Se.height),ht&&Ke(I,Se,Je,Y)):t.texImage2D(n.TEXTURE_2D,0,ve,Se.width,Se.height,0,Je,Y,Se.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Oe&&qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,ve,Ue[0].width,Ue[0].height,Se.depth);for(let ze=0,mt=Ue.length;ze<mt;ze++)if(ae=Ue[ze],I.format!==Ki)if(Je!==null)if(Oe){if(ht)if(I.layerUpdates.size>0){let Nt=Md(ae.width,ae.height,I.format,I.type);for(let Le of I.layerUpdates){let cn=ae.data.subarray(Le*Nt/ae.data.BYTES_PER_ELEMENT,(Le+1)*Nt/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ze,0,0,Le,ae.width,ae.height,1,Je,cn)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ze,0,0,0,ae.width,ae.height,Se.depth,Je,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ze,ve,ae.width,ae.height,Se.depth,0,ae.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?ht&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ze,0,0,0,ae.width,ae.height,Se.depth,Je,Y,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ze,ve,ae.width,ae.height,Se.depth,0,Je,Y,ae.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{Oe&&qe&&t.texStorage2D(n.TEXTURE_2D,Rt,ve,Ue[0].width,Ue[0].height);for(let ze=0,mt=Ue.length;ze<mt;ze++)ae=Ue[ze],I.format!==Ki?Je!==null?Oe?ht&&t.compressedTexSubImage2D(n.TEXTURE_2D,ze,0,0,ae.width,ae.height,Je,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,ze,ve,ae.width,ae.height,0,ae.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?ht&&t.texSubImage2D(n.TEXTURE_2D,ze,0,0,ae.width,ae.height,Je,Y,ae.data):t.texImage2D(n.TEXTURE_2D,ze,ve,ae.width,ae.height,0,Je,Y,ae.data)}else if(I.isDataArrayTexture)if(Oe){if(qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,ve,Se.width,Se.height,Se.depth),ht)if(I.layerUpdates.size>0){let ze=Md(Se.width,Se.height,I.format,I.type);for(let mt of I.layerUpdates){let Nt=Se.data.subarray(mt*ze/Se.data.BYTES_PER_ELEMENT,(mt+1)*ze/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,mt,Se.width,Se.height,1,Je,Y,Nt)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Je,Y,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ve,Se.width,Se.height,Se.depth,0,Je,Y,Se.data);else if(I.isData3DTexture)Oe?(qe&&t.texStorage3D(n.TEXTURE_3D,Rt,ve,Se.width,Se.height,Se.depth),ht&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Je,Y,Se.data)):t.texImage3D(n.TEXTURE_3D,0,ve,Se.width,Se.height,Se.depth,0,Je,Y,Se.data);else if(I.isFramebufferTexture){if(qe)if(Oe)t.texStorage2D(n.TEXTURE_2D,Rt,ve,Se.width,Se.height);else{let ze=Se.width,mt=Se.height;for(let Nt=0;Nt<Rt;Nt++)t.texImage2D(n.TEXTURE_2D,Nt,ve,ze,mt,0,Je,Y,null),ze>>=1,mt>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in n){let ze=n.canvas;if(ze.hasAttribute("layoutsubtree")||ze.setAttribute("layoutsubtree","true"),Se.parentNode!==ze){ze.appendChild(Se),u.add(I),ze.onpaint=mt=>{let Nt=mt.changedElements;for(let Le of u)Nt.includes(Le.image)&&(Le.needsUpdate=!0)},ze.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Se);else{let Nt=n.RGBA,Le=n.RGBA,cn=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Nt,Le,cn,Se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Oe&&qe){let ze=bt(Ue[0]);t.texStorage2D(n.TEXTURE_2D,Rt,ve,ze.width,ze.height)}for(let ze=0,mt=Ue.length;ze<mt;ze++)ae=Ue[ze],Oe?ht&&t.texSubImage2D(n.TEXTURE_2D,ze,0,0,Je,Y,ae):t.texImage2D(n.TEXTURE_2D,ze,ve,Je,Y,ae);I.generateMipmaps=!1}else if(Oe){if(qe){let ze=bt(Se);t.texStorage2D(n.TEXTURE_2D,Rt,ve,ze.width,ze.height)}ht&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Je,Y,Se)}else t.texImage2D(n.TEXTURE_2D,0,ve,Je,Y,Se);A(I)&&I.mipmapsAutoUpdate===!0&&v(Ae),Xe.__version=Ye.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function Qe(B,I,pe){if(I.image.length!==6)return;let Ae=Mt(B,I),Re=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+pe);let Ye=i.get(Re);if(Re.version!==Ye.__version||Ae===!0){t.activeTexture(n.TEXTURE0+pe);let Xe=jt.getPrimaries(jt.workingColorSpace),fe=I.colorSpace===Ns?null:jt.getPrimaries(I.colorSpace),Se=I.colorSpace===Ns||Xe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Je=I.isCompressedTexture||I.image[0].isCompressedTexture,Y=I.image[0]&&I.image[0].isDataTexture,ve=[];for(let Le=0;Le<6;Le++)!Je&&!Y?ve[Le]=S(I.image[Le],!0,s.maxCubemapSize):ve[Le]=Y?I.image[Le].image:I.image[Le],ve[Le]=gt(I,ve[Le]);let ae=ve[0],Ue=r.convert(I.format,I.colorSpace),Oe=r.convert(I.type),qe=P(I.internalFormat,Ue,Oe,I.normalized,I.colorSpace),ht=I.isVideoTexture!==!0,Rt=Ye.__version===void 0||Ae===!0,ze=Re.dataReady,mt=R(I,ae);yt(n.TEXTURE_CUBE_MAP,I);let Nt;if(I.isDepthTexture){if(qe=y(I.format===Ds,I.type),Rt)if(ht)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,qe,ae.width,ae.height);else for(let Le=0;Le<6;Le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,qe,ae.width,ae.height,0,Ue,Oe,null)}else if(Je){ht&&Rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,qe,ae.width,ae.height);for(let Le=0;Le<6;Le++){Nt=ve[Le].mipmaps;for(let cn=0;cn<Nt.length;cn++){let Dn=Nt[cn];I.format!==Ki?Ue!==null?ht?ze&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,cn,0,0,Dn.width,Dn.height,Ue,Dn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,cn,qe,Dn.width,Dn.height,0,Dn.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,cn,0,0,Dn.width,Dn.height,Ue,Oe,Dn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,cn,qe,Dn.width,Dn.height,0,Ue,Oe,Dn.data)}}}else{if(Nt=I.mipmaps,ht&&Rt){Nt.length>0&&mt++;let Le=bt(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,qe,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(Y){ht?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ve[Le].width,ve[Le].height,Ue,Oe,ve[Le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,qe,ve[Le].width,ve[Le].height,0,Ue,Oe,ve[Le].data);for(let cn=0;cn<Nt.length;cn++){let Ri=Nt[cn].image[Le].image;ht?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,cn+1,0,0,Ri.width,Ri.height,Ue,Oe,Ri.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,cn+1,qe,Ri.width,Ri.height,0,Ue,Oe,Ri.data)}}else{ht?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Ue,Oe,ve[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,qe,Ue,Oe,ve[Le]);for(let cn=0;cn<Nt.length;cn++){let Dn=Nt[cn];ht?ze&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,cn+1,0,0,Ue,Oe,Dn.image[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,cn+1,qe,Ue,Oe,Dn.image[Le])}}}A(I)&&I.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Ye.__version=Re.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function Fe(B,I,pe,Ae,Re,Ye){let Xe=r.convert(pe.format,pe.colorSpace),fe=r.convert(pe.type),Se=P(pe.internalFormat,Xe,fe,pe.normalized,pe.colorSpace),Je=i.get(I),Y=i.get(pe);if(Y.__renderTarget=I,!Je.__hasExternalTextures){let ve=Math.max(1,I.width>>Ye),ae=Math.max(1,I.height>>Ye);Re===n.TEXTURE_3D||Re===n.TEXTURE_2D_ARRAY?t.texImage3D(Re,Ye,Se,ve,ae,I.depth,0,Xe,fe,null):t.texImage2D(Re,Ye,Se,ve,ae,0,Xe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),$e(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,Re,Y.__webglTexture,0,on(I)):(Re===n.TEXTURE_2D||Re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ae,Re,Y.__webglTexture,Ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(B,I,pe){if(n.bindRenderbuffer(n.RENDERBUFFER,B),I.depthBuffer){let Ae=I.depthTexture,Re=Ae&&Ae.isDepthTexture?Ae.type:null,Ye=y(I.stencilBuffer,Re),Xe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;$e(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,on(I),Ye,I.width,I.height):pe?n.renderbufferStorageMultisample(n.RENDERBUFFER,on(I),Ye,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Ye,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Xe,n.RENDERBUFFER,B)}else{let Ae=I.textures;for(let Re=0;Re<Ae.length;Re++){let Ye=Ae[Re],Xe=r.convert(Ye.format,Ye.colorSpace),fe=r.convert(Ye.type),Se=P(Ye.internalFormat,Xe,fe,Ye.normalized,Ye.colorSpace);$e(I)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,on(I),Se,I.width,I.height):pe?n.renderbufferStorageMultisample(n.RENDERBUFFER,on(I),Se,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Se,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(B,I,pe){let Ae=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Re=i.get(I.depthTexture);Re.__renderTarget=I;let Ye=Ae?I.depthTexture.image[0]:I.depthTexture.image;(!Re.__webglTexture||Ye.width!==I.width||Ye.height!==I.height)&&(Ye.width=I.width,Ye.height=I.height,I.depthTexture.needsUpdate=!0),Ae?Ve(I.depthTexture,0):be(I.depthTexture,0);let Xe=Re.__webglTexture,fe=on(I),Se=Ae?n.TEXTURE_CUBE_MAP_POSITIVE_X+pe:n.TEXTURE_2D,Je=I.depthTexture.format===Ds?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===Ts)$e(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Je,Se,Xe,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,Je,Se,Xe,0);else if(I.depthTexture.format===Ds)$e(I)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Je,Se,Xe,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,Je,Se,Xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(B){let I=i.get(B),pe=B.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==B.depthTexture){let Ae=B.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Ae){let Re=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Ae.removeEventListener("dispose",Re)};Ae.addEventListener("dispose",Re),I.__depthDisposeCallback=Re}I.__boundDepthTexture=Ae}if(B.depthTexture&&!I.__autoAllocateDepthBuffer)if(pe)for(let Ae=0;Ae<6;Ae++)at(I.__webglFramebuffer[Ae],B,Ae);else B.texture.mipmaps.length>0?at(I.__webglFramebuffer[0],B,0):at(I.__webglFramebuffer,B,0);else if(pe){I.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Ae]),I.__webglDepthbuffer[Ae]===void 0)I.__webglDepthbuffer[Ae]=n.createRenderbuffer(),_t(I.__webglDepthbuffer[Ae],B,!1);else{let Re=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ye=I.__webglDepthbuffer[Ae];n.bindRenderbuffer(n.RENDERBUFFER,Ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,Ye)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),_t(I.__webglDepthbuffer,B,!1);else{let Re=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ye=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,Ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(B,I,pe){let Ae=i.get(B);I!==void 0&&Fe(Ae.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),pe!==void 0&&Dt(B)}function Xt(B){let I=B.texture,pe=i.get(B),Ae=i.get(I);B.addEventListener("dispose",$),z(B);let Re=B.textures,Ye=B.isWebGLCubeRenderTarget===!0,Xe=Re.length>1;if(Xe||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture()),Ae.__version=I.version,a.memory.textures++),Ye){pe.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(I.mipmaps.length>0){pe.__webglFramebuffer[fe]=[];for(let Se=0;Se<I.mipmaps.length;Se++)pe.__webglFramebuffer[fe][Se]=n.createFramebuffer()}else pe.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(I.mipmaps.length>0){pe.__webglFramebuffer=[];for(let fe=0;fe<I.mipmaps.length;fe++)pe.__webglFramebuffer[fe]=n.createFramebuffer()}else pe.__webglFramebuffer=n.createFramebuffer();if(Xe)for(let fe=0,Se=Re.length;fe<Se;fe++){let Je=i.get(Re[fe]);Je.__webglTexture===void 0&&(Je.__webglTexture=n.createTexture(),a.memory.textures++)}if(B.samples>0&&$e(B)===!1){pe.__webglMultisampledFramebuffer=n.createFramebuffer(),pe.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer);for(let fe=0;fe<Re.length;fe++){let Se=Re[fe];pe.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let Je=r.convert(Se.format,Se.colorSpace),Y=r.convert(Se.type),ve=P(Se.internalFormat,Je,Y,Se.normalized,Se.colorSpace,B.isXRRenderTarget===!0),ae=on(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,ve,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,pe.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(pe.__webglDepthRenderbuffer=n.createRenderbuffer(),_t(pe.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ye){t.bindTexture(n.TEXTURE_CUBE_MAP,Ae.__webglTexture),yt(n.TEXTURE_CUBE_MAP,I);for(let fe=0;fe<6;fe++)if(I.mipmaps.length>0)for(let Se=0;Se<I.mipmaps.length;Se++)Fe(pe.__webglFramebuffer[fe][Se],B,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se);else Fe(pe.__webglFramebuffer[fe],B,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);A(I)?v(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(Xe){for(let fe=0,Se=Re.length;fe<Se;fe++){let Je=Re[fe],Y=i.get(Je),ve=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ve=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,Y.__webglTexture),yt(ve,Je),Fe(pe.__webglFramebuffer,B,Je,n.COLOR_ATTACHMENT0+fe,ve,0),A(Je)&&v(ve)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(fe=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Ae.__webglTexture),yt(fe,I),I.mipmaps.length>0)for(let Se=0;Se<I.mipmaps.length;Se++)Fe(pe.__webglFramebuffer[Se],B,I,n.COLOR_ATTACHMENT0,fe,Se);else Fe(pe.__webglFramebuffer,B,I,n.COLOR_ATTACHMENT0,fe,0);A(I)?v(fe):I.mipmaps.length>0&&n.texParameteri(fe,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&Dt(B)}function j(B){let I=B.textures;for(let pe=0,Ae=I.length;pe<Ae;pe++){let Re=I[pe];if(A(Re)&&Re.mipmapsAutoUpdate===!0){let Ye=C(B),Xe=i.get(Re).__webglTexture;t.bindTexture(Ye,Xe),v(Ye),t.unbindTexture()}}}let _n=[];function Tt(B){if(B.samples>0){if($e(B)===!1){let I=B.textures,pe=B.width,Ae=B.height,Re=n.COLOR_BUFFER_BIT,Ye=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xe=i.get(B),fe=I.length>1;if(fe)for(let Je=0;Je<I.length;Je++)t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Je,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Je,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Je=0;Je<I.length;Je++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Re|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Re|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Xe.__webglColorRenderbuffer[Je]);let Y=i.get(I[Je]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Y,0)}n.blitFramebuffer(0,0,pe,Ae,0,0,pe,Ae,Re,n.NEAREST),l===!0&&(_n.length=0,_n.push(n.COLOR_ATTACHMENT0+Je),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&_n.push(Ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_n))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Je=0;Je<I.length;Je++){t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Je,n.RENDERBUFFER,Xe.__webglColorRenderbuffer[Je]);let Y=i.get(I[Je]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Je,n.TEXTURE_2D,Y,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let I=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function on(B){return Math.min(s.maxSamples,B.samples)}function $e(B){let I=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ln(B){let I=a.render.frame;h.get(B)!==I&&(h.set(B,I),B.update())}function gt(B,I){let pe=B.colorSpace,Ae=B.format,Re=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||pe!==mo&&pe!==Ns&&(jt.getTransfer(pe)===hn?(Ae!==Ki||Re!==gi)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",pe)),I}function bt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=te,this.getTextureUnits=oe,this.setTextureUnits=ye,this.setTexture2D=be,this.setTexture2DArray=re,this.setTexture3D=xe,this.setTextureCube=Ve,this.rebindTextures=kt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=$e,this.dispose=q}function X_(n,e){function t(i,s=Ns){let r,a=jt.getTransfer(s);if(i===gi)return n.UNSIGNED_BYTE;if(i===Zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nd)return n.BYTE;if(i===id)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===Kc)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===Oi)return n.FLOAT;if(i===Kn)return n.HALF_FLOAT;if(i===ad)return n.ALPHA;if(i===od)return n.RGB;if(i===Ki)return n.RGBA;if(i===Ts)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===$c)return n.RED;if(i===Qc)return n.RED_INTEGER;if(i===sr)return n.RG;if(i===jc)return n.RG_INTEGER;if(i===eh)return n.RGBA_INTEGER;if(i===nl||i===il||i===sl||i===rl)if(a===hn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===th||i===nh||i===ih||i===sh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rh||i===ah||i===oh||i===lh||i===ch||i===al||i===hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rh||i===ah)return a===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oh)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lh)return r.COMPRESSED_R11_EAC;if(i===ch)return r.COMPRESSED_SIGNED_R11_EAC;if(i===al)return r.COMPRESSED_RG11_EAC;if(i===hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===xh||i===yh||i===vh||i===_h||i===Mh||i===bh||i===Sh||i===Eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uh)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fh)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vh)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_h)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Th||i===wh||i===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Th)return a===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Ch||i===ol||i===Ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K_=`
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

}`,Ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yn({vertexShader:Y_,fragmentShader:K_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Ar(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fd=class extends ns{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,E=typeof XRWebGLBinding<"u",m=new Ud,p={},S=t.getContextAttributes(),A=null,v=null,C=[],P=[],y=new Ce,R=null,z=null,G=new ti;G.viewport=new Pn;let W=new ti;W.viewport=new Pn;let $=[G,W],he=new Wc,N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let be=C[Z];return be===void 0&&(be=new ga,C[Z]=be),be.getTargetRaySpace()},this.getControllerGrip=function(Z){let be=C[Z];return be===void 0&&(be=new ga,C[Z]=be),be.getGripSpace()},this.getHand=function(Z){let be=C[Z];return be===void 0&&(be=new ga,C[Z]=be),be.getHandSpace()};function Q(Z){let be=P.indexOf(Z.inputSource);if(be===-1)return;let re=C[be];re!==void 0&&(re.update(Z.inputSource,Z.frame,c||a),re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ee(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",me);for(let Z=0;Z<C.length;Z++){let be=P[Z];be!==null&&(P[Z]=null,C[Z].disconnect(be))}N=null,q=null,m.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(A),f=null,d=null,u=null,s=null,v=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(y.width,y.height,!1),z!==null){let Z=z.camera;Z.fov=z.fov,Z.zoom=z.zoom,Z.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&E&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",me),S.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(y),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,xe=null,Ve=null;S.depth&&(Ve=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=S.stencil?Ds:Ts,xe=S.stencil?Nr:Yi);let st={colorFormat:t.RGBA8,depthFormat:Ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(st),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Hn(d.textureWidth,d.textureHeight,{format:Ki,type:gi,depthTexture:new As(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Hn(f.framebufferWidth,f.framebufferHeight,{format:Ki,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function me(Z){for(let be=0;be<Z.removed.length;be++){let re=Z.removed[be],xe=P.indexOf(re);xe>=0&&(P[xe]=null,C[xe].disconnect(re))}for(let be=0;be<Z.added.length;be++){let re=Z.added[be],xe=P.indexOf(re);if(xe===-1){for(let st=0;st<C.length;st++)if(st>=P.length){P.push(re),xe=st;break}else if(P[st]===null){P[st]=re,xe=st;break}if(xe===-1)break}let Ve=C[xe];Ve&&Ve.connect(re)}}function se(Z,be){be===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(be.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let be=Z.near,re=Z.far;m.texture!==null&&(m.depthNear>0&&(be=m.depthNear),m.depthFar>0&&(re=m.depthFar)),he.near=W.near=G.near=be,he.far=W.far=G.far=re,(N!==he.near||q!==he.far)&&(s.updateRenderState({depthNear:he.near,depthFar:he.far}),N=he.near,q=he.far),he.layers.mask=Z.layers.mask|6,G.layers.mask=he.layers.mask&-5,W.layers.mask=he.layers.mask&-3;let xe=Z.parent,Ve=he.cameras;se(he,xe);for(let st=0;st<Ve.length;st++)se(Ve[st],xe);he.projectionMatrix.copy(G.projectionMatrix),he.projectionMatrixInverse.copy(G.projectionMatrixInverse),z===null&&Z.isPerspectiveCamera&&(z={camera:Z,fov:Z.fov,zoom:Z.zoom}),te(Z,he,xe)};function te(Z,be,re){re===null?Z.matrix.copy(be.matrixWorld):(Z.matrix.copy(re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(be.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(be.projectionMatrix),Z.projectionMatrixInverse.copy(be.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=pa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return he},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(he)},this.getCameraTexture=function(Z){return p[Z]};let oe=null;function ye(Z,be){if(h=be.getViewerPose(c||a),x=be,h!==null){let re=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let xe=!1;re.length!==he.cameras.length&&(he.cameras.length=0,xe=!0);for(let lt=0;lt<re.length;lt++){let yt=re[lt],Mt=null;if(f!==null)Mt=f.getViewport(yt);else{let Ke=u.getViewSubImage(d,yt);Mt=Ke.viewport,lt===0&&(e.setRenderTargetTextures(v,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(v))}let we=$[lt];we===void 0&&(we=new ti,we.layers.enable(lt),we.viewport=new Pn,$[lt]=we),we.matrix.fromArray(yt.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(yt.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),lt===0&&(he.matrix.copy(we.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale)),xe===!0&&he.cameras.push(we)}let Ve=s.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){u=i.getBinding();let lt=u.getDepthInformation(re[0]);lt&&lt.isValid&&lt.texture&&m.init(lt,s.renderState)}if(Ve&&Ve.includes("camera-access")&&E){e.state.unbindTexture(),u=i.getBinding();for(let lt=0;lt<re.length;lt++){let yt=re[lt].camera;if(yt){let Mt=p[yt];Mt||(Mt=new Io,p[yt]=Mt);let we=u.getCameraImage(yt);Mt.sourceTexture=we}}}}for(let re=0;re<C.length;re++){let xe=P[re],Ve=C[re];xe!==null&&Ve!==void 0&&Ve.update(xe,be,c||a)}oe&&oe(Z,be),be.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:be}),x=null}let ne=new Ep;ne.setAnimationLoop(ye),this.setAnimationLoop=function(Z){oe=Z},this.dispose=function(){}}},Z_=new pn,Np=new Ot;Np.set(-1,0,0,0,1,0,0,0,1);function J_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,yd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,A,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),E(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===si&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===si&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),A=S.envMap,v=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(v)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Np),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===si&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function E(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $_(n,e,t,i){let s={},r={};function a(S,A){let v=A.program;i.uniformBlockBinding(S,v,s[S.id])}function o(S,A){let v=s[S.id];v===void 0&&(x(S),v=l(S),s[S.id]=v,S.addEventListener("dispose",m));let C=A.program;i.updateUBOMapping(S,C);let P=e.render.frame;r[S.id]!==P&&(c(S),r[S.id]=P)}function l(S){let A=n.createBuffer(),v=S.__size,C=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,v,C),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],v=S.uniforms,C=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let P=0,y=v.length;P<y;P++){let R=v[P];if(Array.isArray(R))for(let z=0,G=R.length;z<G;z++)h(R[z],P,z,C);else h(R,P,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,A,v,C){if(d(S,A,v,C)===!0){let P=S.__offset,y=S.value;if(Array.isArray(y)){let R=0;for(let z=0;z<y.length;z++){let G=y[z],W=E(G,!0);u(G,S.__data,R),R+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,P,S.__data)}}function u(S,A,v){typeof S=="number"||typeof S=="boolean"?A[v]=S:S.isMatrix3?(A[v]=S.elements[0],A[v+1]=S.elements[1],A[v+2]=S.elements[2],A[v+3]=0,A[v+4]=S.elements[3],A[v+5]=S.elements[4],A[v+6]=S.elements[5],A[v+7]=0,A[v+8]=S.elements[6],A[v+9]=S.elements[7],A[v+10]=S.elements[8],A[v+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-v),v):S.toArray(A,v)}function d(S,A,v,C){let P=S.value,y=A+"_"+v;if(Array.isArray(P)){C[y]===void 0&&(C[y]=[]);let R=C[y],z=!1;for(let G=0;G<P.length;G++)f(P[G],R,G)===!0&&(z=!0);return z}return f(P,C,y)}function f(S,A,v){if(A[v]===void 0)return typeof S=="number"||typeof S=="boolean"?A[v]=S:ArrayBuffer.isView(S)?A[v]=S.slice():A[v]=S.clone(),!0;{let C=A[v];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return A[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function x(S){let A=S.uniforms,v=0,C=16;for(let y=0,R=A.length;y<R;y++){let z=Array.isArray(A[y])?A[y]:[A[y]];for(let G=0,W=z.length;G<W;G++){let $=z[G],he=Array.isArray($.value)?$.value:[$.value],N=Array.isArray(A[y])||Array.isArray($.value),q=v;for(let ee=0,me=he.length;ee<me;ee++){let se=he[ee],te=E(se,N),oe=v%C,ye=oe%te.boundary,ne=oe+ye;v+=ye,ne!==0&&C-ne<te.storage&&(v+=C-ne),ee===0&&(q=v),v+=te.storage}let Q=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new Q((v-q)/Float32Array.BYTES_PER_ELEMENT),$.__offset=q}}let P=v%C;return P>0&&(v+=C-P),S.__size=v,S.__cache={},this}function E(S,A){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(S){let A=S.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var Q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;function j_(){return cs===null&&(cs=new To(Q_,16,16,sr,Kn),cs.name="DFG_LUT",cs.minFilter=di,cs.magFilter=di,cs.wrapS=es,cs.wrapT=es,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var Uh=class{constructor(e={}){let{canvas:t=qf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gi}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let E=f,m=new Set([eh,jc,Qc]),p=new Set([gi,Yi,wa,Nr,Zc,Jc]),S=new Uint32Array(4),A=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},C=null,P=null,y=[],R=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let G=this,W=!1,$=null,he=null,N=null,q=null;this._outputColorSpace=Nn;let Q=0,ee=0,me=null,se=-1,te=null,oe=new Pn,ye=new Pn,ne=null,Z=new Ne(0),be=0,re=t.width,xe=t.height,Ve=1,st=null,Jt=null,lt=new Pn(0,0,re,xe),yt=new Pn(0,0,re,xe),Mt=!1,we=new Js,Ke=new bc,Be=!1,Qe=!1,Fe=new pn,_t=new D,at=new Pn,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Xt(){return me===null?Ve:1}let j=i;function _n(w,O){return t.getContext(w,O)}let Tt,on,$e,ln,gt,bt,B,I,pe,Ae,Re,Ye,Xe,fe,Se,Je,Y,ve,ae,Ue,Oe,qe,ht;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",Nt,!1),t.addEventListener("webglcontextcreationerror",Le,!1),j===null){let O="webgl2";if(j=_n(O,w),j===null)throw _n(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(w){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Nt,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Pt("WebGLRenderer: "+w.message),w}function Rt(){Tt=new hv(j),Tt.init(),Oe=new X_(j,Tt),on=new jy(j,Tt,e,Oe),$e=new W_(j,Tt),on.reversedDepthBuffer&&d&&$e.buffers.depth.setReversed(!0),he=j.createFramebuffer(),N=j.createFramebuffer(),q=j.createFramebuffer(),ln=new fv(j),gt=new I_,bt=new q_(j,Tt,$e,gt,on,Oe,ln),B=new cv(G),I=new m1(j),qe=new $y(j,I),pe=new uv(j,I,ln,qe),Ae=new mv(j,pe,I,qe,ln),ve=new pv(j,on,bt),Se=new ev(gt),Re=new C_(G,B,Tt,on,qe,Se),Ye=new J_(G,gt),Xe=new L_,fe=new O_(Tt),Y=new Jy(G,B,$e,Ae,x,l),Je=new V_(G,Ae,on),ht=new $_(j,ln,on,$e),ae=new Qy(j,Tt,ln),Ue=new dv(j,Tt,ln),ln.programs=Re.programs,G.capabilities=on,G.extensions=Tt,G.properties=gt,G.renderLists=Xe,G.shadowMap=Je,G.state=$e,G.info=ln}E!==gi&&(z=new xv(E,t.width,t.height,o,s,r));let ze=new Fd(G,j);this.xr=ze,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let w=Tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ve},this.setPixelRatio=function(w){w!==void 0&&(Ve=w,this.setSize(re,xe,!1))},this.getSize=function(w){return w.set(re,xe)},this.setSize=function(w,O,X=!0){if(ze.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}re=w,xe=O,t.width=Math.floor(w*Ve),t.height=Math.floor(O*Ve),X===!0&&(t.style.width=w+"px",t.style.height=O+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(re*Ve,xe*Ve).floor()},this.setDrawingBufferSize=function(w,O,X){re=w,xe=O,Ve=X,t.width=Math.floor(w*X),t.height=Math.floor(O*X),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(E===gi){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(oe)},this.getViewport=function(w){return w.copy(lt)},this.setViewport=function(w,O,X,K){w.isVector4?lt.set(w.x,w.y,w.z,w.w):lt.set(w,O,X,K),$e.viewport(oe.copy(lt).multiplyScalar(Xt()).round())},this.getScissor=function(w){return w.copy(yt)},this.setScissor=function(w,O,X,K){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,O,X,K),$e.scissor(ye.copy(yt).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(w){$e.setScissorTest(Mt=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){Jt=w},this.getClearColor=function(w){return w.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,X=!0){let K=0;if(w){let J=!1;if(me!==null){let Ee=me.texture.format;J=m.has(Ee)}if(J){let Ee=me.texture.type,We=p.has(Ee),Ie=Y.getClearColor(),Te=Y.getClearAlpha(),De=Ie.r,He=Ie.g,ut=Ie.b;We?(S[0]=De,S[1]=He,S[2]=ut,S[3]=Te,j.clearBufferuiv(j.COLOR,0,S)):(A[0]=De,A[1]=He,A[2]=ut,A[3]=Te,j.clearBufferiv(j.COLOR,0,A))}else K|=j.COLOR_BUFFER_BIT}O&&(K|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(K|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&j.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),$=w},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Nt,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Y.dispose(),Xe.dispose(),fe.dispose(),bt.dispose(),gt.dispose(),B.dispose(),Ae.dispose(),pe.dispose(),qe.dispose(),ht.dispose(),Re.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",gr),ze.removeEventListener("sessionend",de),F.stop()};function mt(w){w.preventDefault(),yo("WebGLRenderer: Context Lost."),W=!0}function Nt(){yo("WebGLRenderer: Context Restored."),W=!1;let w=ln.autoReset,O=Je.enabled,X=Je.autoUpdate,K=Je.needsUpdate,J=Je.type;Rt(),ln.autoReset=w,Je.enabled=O,Je.autoUpdate=X,Je.needsUpdate=K,Je.type=J}function Le(w){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function cn(w){let O=w.target;O.removeEventListener("dispose",cn),Dn(O)}function Dn(w){Ri(w),gt.remove(w)}function Ri(w){let O=gt.get(w).programs;O!==void 0&&(O.forEach(function(X){Re.releaseProgram(X)}),w.isShaderMaterial&&Re.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,X,K,J,Ee){O===null&&(O=Dt);let We=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ie=ge(w,O,X,K,J);$e.setMaterial(K,We);let Te=X.index,De=1;if(K.wireframe===!0){if(Te=pe.getWireframeAttribute(X),Te===void 0)return;De=2}let He=X.drawRange,ut=X.attributes.position,Ze=He.start*De,je=(He.start+He.count)*De;Ee!==null&&(Ze=Math.max(Ze,Ee.start*De),je=Math.min(je,(Ee.start+Ee.count)*De)),Te!==null?(Ze=Math.max(Ze,0),je=Math.min(je,Te.count)):ut!=null&&(Ze=Math.max(Ze,0),je=Math.min(je,ut.count));let tn=je-Ze;if(tn<0||tn===1/0)return;qe.setup(J,K,Ie,X,Te);let Yt,$t=ae;if(Te!==null&&(Yt=I.get(Te),$t=Ue,$t.setIndex(Yt)),J.isMesh)K.wireframe===!0?($e.setLineWidth(K.wireframeLinewidth*Xt()),$t.setMode(j.LINES)):$t.setMode(j.TRIANGLES);else if(J.isLine){let Sn=K.linewidth;Sn===void 0&&(Sn=1),$e.setLineWidth(Sn*Xt()),J.isLineSegments?$t.setMode(j.LINES):J.isLineLoop?$t.setMode(j.LINE_LOOP):$t.setMode(j.LINE_STRIP)}else J.isPoints?$t.setMode(j.POINTS):J.isSprite&&$t.setMode(j.TRIANGLES);if(J.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))$t.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Sn=J._multiDrawStarts,ot=J._multiDrawCounts,kn=J._multiDrawCount,nn=Te?I.get(Te).bytesPerElement:1,Ct=gt.get(K).currentProgram.getUniforms();for(let ft=0;ft<kn;ft++)Ct.setValue(j,"_gl_DrawID",ft),$t.render(Sn[ft]/nn,ot[ft])}else if(J.isInstancedMesh)$t.renderInstances(Ze,tn,J.count);else if(X.isInstancedBufferGeometry){let Sn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ot=Math.min(X.instanceCount,Sn);$t.renderInstances(Ze,tn,ot)}else $t.render(Ze,tn)};function pr(w,O,X,K){$!==null&&w.isNodeMaterial&&$.setObject(K,w),Be===!0&&Se.setState(w,X,!1),w.transparent===!0&&w.side===Mn&&w.forceSinglePass===!1?(w.side=si,w.needsUpdate=!0,U(w,O,K),w.side=nr,w.needsUpdate=!0,U(w,O,K),w.side=Mn):U(w,O,K)}this.compile=function(w,O,X=null){X===null&&(X=w),$!==null&&$.renderStart(w,O,X),P=fe.get(X),P.init(O),R.push(P),X.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(P.pushLight(J),J.castShadow&&P.pushShadow(J))}),w!==X&&w.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(P.pushLight(J),J.castShadow&&P.pushShadow(J))}),P.setupLights(),$!==null&&$.updateLights(P.state.lightsArray),Qe=this.localClippingEnabled,Be=Se.init(this.clippingPlanes,Qe),Be===!0&&Se.setGlobalState(this.clippingPlanes,O),$!==null&&Je.render(P.state.shadowsArray,X,O);let K=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ee=J.material;if(Ee)if(Array.isArray(Ee))for(let We=0;We<Ee.length;We++){let Ie=Ee[We];pr(Ie,X,O,J),K.add(Ie)}else pr(Ee,X,O,J),K.add(Ee)}),P=R.pop(),$!==null&&$.renderEnd(),K},this.compileAsync=function(w,O,X=null){let K=this.compile(w,O,X);return new Promise(J=>{function Ee(){if(K.forEach(function(We){let Te=gt.get(We).currentProgram;(Te===void 0||Te.isReady())&&K.delete(We)}),K.size===0){J(w);return}setTimeout(Ee,10)}Tt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let mr=null;function Za(w){mr&&mr(w)}function gr(){F.stop()}function de(){F.start()}let F=new Ep;F.setAnimationLoop(Za),typeof self<"u"&&F.setContext(self),this.setAnimationLoop=function(w){mr=w,ze.setAnimationLoop(w),w===null?F.stop():F.start()},ze.addEventListener("sessionstart",gr),ze.addEventListener("sessionend",de),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;$!==null&&$.renderStart(w,O);let X=ze.enabled===!0&&ze.isPresenting===!0,K=z!==null&&(me===null||X)&&z.begin(G,me);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(O),O=ze.getCamera()),w.isScene===!0&&w.onBeforeRender(G,w,O,me),P=fe.get(w,R.length),P.init(O),P.state.textureUnits=bt.getTextureUnits(),R.push(P),Fe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Ke.setFromArrayCamera(O):we.setFromProjectionMatrix(Fe,Pi,O.reversedDepth),Qe=this.localClippingEnabled,Be=Se.init(this.clippingPlanes,Qe),C=Xe.get(w,y.length),C.init(),y.push(C),this.info.render.frame++,ze.enabled===!0&&ze.isPresenting===!0){let We=G.xr.getDepthSensingMesh();We!==null&&ct(We,O,-1/0,G.sortObjects)}ct(w,O,0,G.sortObjects),C.finish(),$!==null&&$.updateLights(P.state.lightsArray),G.sortObjects===!0&&C.sort(st,Jt),kt=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,kt&&Y.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),Be===!0&&Se.beginShadows();let J=P.state.shadowsArray;if(Je.render(J,w,O),Be===!0&&Se.endShadows(),(K&&z.hasRenderPass())===!1){let We=C.opaque,Ie=C.transmissive;if(P.setupLights(),O.isArrayCamera){let Te=O.cameras;if(Ie.length>0)for(let De=0,He=Te.length;De<He;De++){let ut=Te[De];g(We,Ie,w,ut)}kt&&Y.render(w);for(let De=0,He=Te.length;De<He;De++){let ut=Te[De];xt(C,w,ut,ut.viewport)}}else Ie.length>0&&g(We,Ie,w,O),kt&&Y.render(w),xt(C,w,O)}me!==null&&ee===0&&(bt.updateMultisampleRenderTarget(me),bt.updateRenderTargetMipmap(me)),K&&z.end(G),w.isScene===!0&&w.onAfterRender(G,w,O),qe.resetDefaultState(),se=-1,te=null,R.pop(),R.length>0?(P=R[R.length-1],bt.setTextureUnits(P.state.textureUnits),Be===!0&&Se.setGlobalState(G.clippingPlanes,P.state.camera)):P=null,y.pop(),y.length>0?C=y[y.length-1]:C=null,$!==null&&$.renderEnd()};function ct(w,O,X,K){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)P.pushLight(w),w.castShadow&&P.pushShadow(w);else if(w.isSprite){let We=O.isArrayCamera?Ke:we;if(!w.frustumCulled||w.intersectsFrustum(We)){K&&at.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Fe);let Ie=Ae.update(w),Te=w.material;Te.visible&&C.push(w,Ie,Te,X,at.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let We=O.isArrayCamera?Ke:we;if(!w.frustumCulled||w.intersectsFrustum(We)){let Ie=Ae.update(w),Te=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),at.copy(w.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),at.copy(Ie.boundingSphere.center)),at.applyMatrix4(w.matrixWorld).applyMatrix4(Fe)),Array.isArray(Te)){let De=Ie.groups;for(let He=0,ut=De.length;He<ut;He++){let Ze=De[He],je=Te[Ze.materialIndex];je&&je.visible&&C.push(w,Ie,je,X,at.z,Ze,O)}}else Te.visible&&C.push(w,Ie,Te,X,at.z,null,O)}}}let Ee=w.children;for(let We=0,Ie=Ee.length;We<Ie;We++)ct(Ee[We],O,X,K)}function xt(w,O,X,K){let{opaque:J,transmissive:Ee,transparent:We}=w;P.setupLightsView(X),Be===!0&&Se.setGlobalState(G.clippingPlanes,X),K&&$e.viewport(oe.copy(K)),J.length>0&&M(J,O,X),Ee.length>0&&M(Ee,O,X),We.length>0&&M(We,O,X),$e.buffers.depth.setTest(!0),$e.buffers.depth.setMask(!0),$e.buffers.color.setMask(!0),$e.setPolygonOffset(!1)}function g(w,O,X,K){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[K.id]===void 0){let Ze=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[K.id]=new Hn(1,1,{generateMipmaps:!0,type:Ze?Kn:gi,minFilter:Ls,samples:Math.max(4,on.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let Ee=P.state.transmissionRenderTarget[K.id],We=K.viewport||oe;Ee.setSize(We.z*G.transmissionResolutionScale,We.w*G.transmissionResolutionScale);let Ie=G.getRenderTarget(),Te=G.getActiveCubeFace(),De=G.getActiveMipmapLevel();G.setRenderTarget(Ee),G.getClearColor(Z),be=G.getClearAlpha(),be<1&&G.setClearColor(16777215,.5),G.clear(),kt&&Y.render(X);let He=G.toneMapping;G.toneMapping=os;let ut=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),P.setupLightsView(K),Be===!0&&Se.setGlobalState(G.clippingPlanes,K),M(w,X,K),bt.updateMultisampleRenderTarget(Ee),bt.updateRenderTargetMipmap(Ee),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let je=0,tn=O.length;je<tn;je++){let Yt=O[je],{object:$t,geometry:Sn,material:ot,group:kn}=Yt;if(ot.side===Mn&&$t.layers.test(K.layers)){let nn=ot.side;ot.side=si,ot.needsUpdate=!0,b($t,X,K,Sn,ot,kn),ot.side=nn,ot.needsUpdate=!0,Ze=!0}}Ze===!0&&(bt.updateMultisampleRenderTarget(Ee),bt.updateRenderTargetMipmap(Ee))}G.setRenderTarget(Ie,Te,De),G.setClearColor(Z,be),ut!==void 0&&(K.viewport=ut),G.toneMapping=He}function M(w,O,X){let K=O.isScene===!0?O.overrideMaterial:null;for(let J=0,Ee=w.length;J<Ee;J++){let We=w[J],{object:Ie,geometry:Te,group:De}=We,He=We.material;He.allowOverride===!0&&K!==null&&(He=K),Ie.layers.test(X.layers)&&b(Ie,O,X,Te,He,De)}}function b(w,O,X,K,J,Ee){$!==null&&J.isNodeMaterial&&$.setObject(w,J),w.onBeforeRender(G,O,X,K,J,Ee),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(G,O,X,K,w,Ee),J.transparent===!0&&J.side===Mn&&J.forceSinglePass===!1?(J.side=si,J.needsUpdate=!0,G.renderBufferDirect(X,O,K,J,w,Ee),J.side=nr,J.needsUpdate=!0,G.renderBufferDirect(X,O,K,J,w,Ee),J.side=Mn):G.renderBufferDirect(X,O,K,J,w,Ee),w.onAfterRender(G,O,X,K,J,Ee)}function L(w){let O=0;for(let X of w)X.texture!==null&&O++;return O}function U(w,O,X){O.isScene!==!0&&(O=Dt);let K=gt.get(w),J=P.state.lights,Ee=P.state.shadowsArray,We=J.state.version,Ie=Re.getParameters(w,J.state,Ee,O,X,P.state.lightProbeGridArray),Te=Re.getProgramCacheKey(Ie),De=K.programs;K.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,K.fog=O.fog;let He=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;K.envMap=B.get(w.envMap||K.environment,He),K.envMapRotation=K.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,De===void 0&&(w.addEventListener("dispose",cn),De=new Map,K.programs=De,K.programVariants=new Map);let ut=De.get(Te);if(ut!==void 0){if(K.currentProgram===ut&&K.lightsStateVersion===We)return Me(w,Ie),ut}else Ie.uniforms=Re.getUniforms(w),$!==null&&w.isNodeMaterial&&$.build(w,X,Ie),w.onBeforeCompile(Ie,G),ut=Re.acquireProgram(Ie,Te),De.set(Te,ut),K.uniforms=Ie.uniforms;let Ze=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ze.clippingPlanes=Se.uniform),Me(w,Ie),K.needsLights=ue(w),K.lightsStateVersion=We,K.needsLights&&(Ze.ambientLightColor.value=J.state.ambient,Ze.lightProbe.value=J.state.probe,Ze.sunLights.value=J.state.sun,Ze.sunLightShadows.value=J.state.sunShadow,Ze.directionalLights.value=J.state.directional,Ze.directionalLightShadows.value=J.state.directionalShadow,Ze.spotLights.value=J.state.spot,Ze.spotLightShadows.value=J.state.spotShadow,Ze.rectAreaLights.value=J.state.rectArea,Ze.ltc_1.value=J.state.rectAreaLTC1,Ze.ltc_2.value=J.state.rectAreaLTC2,Ze.pointLights.value=J.state.point,Ze.pointLightShadows.value=J.state.pointShadow,Ze.hemisphereLights.value=J.state.hemi,Ze.sunShadowMatrix.value=J.state.sunShadowMatrix,Ze.sunShadowCascade.value=J.state.sunShadowCascade,Ze.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ze.spotLightMatrix.value=J.state.spotLightMatrix,Ze.spotLightMap.value=J.state.spotLightMap,Ze.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=L(P.state.lightProbeGridArray),K.currentProgram=ut,K.uniformsList=null,ut}function ie(w,O,X,K,J){let Ee=gt.get(w),We=Ee.currentProgram.id+","+K+","+J,Ie=Ee.programVariants.get(We);return Ie===void 0?(Ie=U(w,O,X),Ee.programVariants.set(We,Ie)):(Ee.currentProgram=Ie,Ee.uniformsList=null,Ee.outputColorSpace=K,Ee.toneMapping=J),Ie}function le(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Aa.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Me(w,O){let X=gt.get(w);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function ge(w,O,X,K,J){O.isScene!==!0&&(O=Dt),bt.resetTextureUnits();let Ee=O.fog,We=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?O.environment:null,Ie=me===null?G.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:jt.workingColorSpace,Te=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,De=B.get(K.envMap||We,Te),He=K.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ut=!!X.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ze=!!X.morphAttributes.position,je=!!X.morphAttributes.normal,tn=!!X.morphAttributes.color,Yt=os;K.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Yt=G.toneMapping);let $t=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Sn=$t!==void 0?$t.length:0,ot=gt.get(K),kn=P.state.lights;if(Be===!0&&(Qe===!0||w!==te)){let Qt=w===te&&K.id===se;Se.setState(K,w,Qt)}let nn=!1,Ct=!1;K.version===ot.__version?ot.needsLights&&ot.lightsStateVersion!==kn.state.version||J.isBatchedMesh&&ot.batching===!1||!J.isBatchedMesh&&ot.batching===!0||J.isBatchedMesh&&ot.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ot.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ot.instancing===!1||!J.isInstancedMesh&&ot.instancing===!0||J.isSkinnedMesh&&ot.skinning===!1||!J.isSkinnedMesh&&ot.skinning===!0||J.isInstancedMesh&&ot.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ot.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ot.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ot.instancingMorph===!1&&J.morphTexture!==null||ot.envMap!==De||K.fog===!0&&ot.fog!==Ee||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==Se.numPlanes||ot.numIntersection!==Se.numIntersection)||ot.vertexAlphas!==He||ot.vertexTangents!==ut||ot.morphTargets!==Ze||ot.morphNormals!==je||ot.morphColors!==tn||ot.morphTargetsCount!==Sn||ot.numLightProbeGrids!==L(P.state.lightProbeGridArray)?nn=!0:(ot.outputColorSpace!==Ie||ot.toneMapping!==Yt)&&(Ct=!0):(nn=!0,ot.__version=K.version);let ft=ot.currentProgram;(nn===!0||Ct===!0)&&(ft=Ct===!0?ie(K,O,J,Ie,Yt):U(K,O,J),$&&K.isNodeMaterial&&$.onUpdateProgram(K,ft,ot));let en=!1,Ht=!1,xn=!1,It=ft.getUniforms(),fn=ot.uniforms;if($e.useProgram(ft.program)&&(en=!0,Ht=!0,xn=!0),K.id!==se&&(se=K.id,Ht=!0),en||te!==w){$e.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),It.setValue(j,"projectionMatrix",w.projectionMatrix),It.setValue(j,"viewMatrix",w.matrixWorldInverse);let sn=It.map.cameraPosition;sn!==void 0&&sn.setValue(j,_t.setFromMatrixPosition(w.matrixWorld)),on.logarithmicDepthBuffer&&It.setValue(j,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&It.setValue(j,"isOrthographic",w.isOrthographicCamera===!0),te!==w&&(te=w,Ht=!0,xn=!0)}if(ot.needsLights&&(kn.state.sunShadowMap.length>0&&It.setValue(j,"sunShadowMap",kn.state.sunShadowMap,bt),kn.state.directionalShadowMap.length>0&&It.setValue(j,"directionalShadowMap",kn.state.directionalShadowMap,bt),kn.state.spotShadowMap.length>0&&It.setValue(j,"spotShadowMap",kn.state.spotShadowMap,bt),kn.state.pointShadowMap.length>0&&It.setValue(j,"pointShadowMap",kn.state.pointShadowMap,bt)),J.isSkinnedMesh){It.setOptional(j,J,"bindMatrix"),It.setOptional(j,J,"bindMatrixInverse");let Qt=J.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),It.setValue(j,"boneTexture",Qt.boneTexture,bt))}J.isBatchedMesh&&(It.setOptional(j,J,"batchingTexture"),It.setValue(j,"batchingTexture",J._matricesTexture,bt),It.setOptional(j,J,"batchingIdTexture"),It.setValue(j,"batchingIdTexture",J._indirectTexture,bt),It.setOptional(j,J,"batchingColorTexture"),J._colorsTexture!==null&&It.setValue(j,"batchingColorTexture",J._colorsTexture,bt));let wn=X.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&ve.update(J,X,ft),(Ht||ot.receiveShadow!==J.receiveShadow)&&(ot.receiveShadow=J.receiveShadow,It.setValue(j,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&O.environment!==null&&(fn.envMapIntensity.value=O.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=j_()),Ht){if(It.setValue(j,"toneMappingExposure",G.toneMappingExposure),ot.needsLights&&ce(fn,xn),Ee&&K.fog===!0&&Ye.refreshFogUniforms(fn,Ee),Ye.refreshMaterialUniforms(fn,K,Ve,xe,P.state.transmissionRenderTarget[w.id]),ot.needsLights&&ot.numLightProbeGrids>0){let Qt=v,sn=0;for(let An of P.state.lightProbeGridArray)An.texture!==null&&(Qt.textures[sn]=An.texture,Qt.min[sn]=An.boundingBox.min,Qt.max[sn]=An.boundingBox.max,Qt.resolution[sn]=An.resolution,sn++);for(let An in Qt)Qt[An].length=sn;fn.probesSH.value=Qt.textures,fn.probesMin.value=Qt.min,fn.probesMax.value=Qt.max,fn.probesResolution.value=Qt.resolution}Aa.upload(j,le(ot),fn,bt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Aa.upload(j,le(ot),fn,bt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&It.setValue(j,"center",J.center),It.setValue(j,"modelViewMatrix",J.modelViewMatrix),It.setValue(j,"normalMatrix",J.normalMatrix),It.setValue(j,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){let Qt=K.uniformsGroups;for(let sn=0,An=Qt.length;sn<An;sn++){let jn=Qt[sn];ht.update(jn,ft),ht.bind(jn,ft)}}return ft}function ce(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function ue(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(w,O,X){let K=gt.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),gt.get(w.texture).__webglTexture=O,gt.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:X,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let X=gt.get(w);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,X=0){me=w,Q=O,ee=X;let K=null,J=!1,Ee=!1;if(w){let Ie=gt.get(w);if(Ie.__useDefaultFramebuffer!==void 0){$e.bindFramebuffer(j.FRAMEBUFFER,Ie.__webglFramebuffer),oe.copy(w.viewport),ye.copy(w.scissor),ne=w.scissorTest,$e.viewport(oe),$e.scissor(ye),$e.setScissorTest(ne),se=-1;return}else if(Ie.__webglFramebuffer===void 0)bt.setupRenderTarget(w);else if(Ie.__hasExternalTextures)bt.rebindTextures(w,gt.get(w.texture).__webglTexture,gt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let He=w.depthTexture;if(Ie.__boundDepthTexture!==He){if(He!==null&&gt.has(He)&&(w.width!==He.image.width||w.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(w)}}let Te=w.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Ee=!0);let De=gt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(De[O])?K=De[O][X]:K=De[O],J=!0):w.samples>0&&bt.useMultisampledRTT(w)===!1?K=gt.get(w).__webglMultisampledFramebuffer:Array.isArray(De)?K=De[X]:K=De,oe.copy(w.viewport),ye.copy(w.scissor),ne=w.scissorTest}else oe.copy(lt).multiplyScalar(Ve).floor(),ye.copy(yt).multiplyScalar(Ve).floor(),ne=Mt;if(X!==0&&(K=he),$e.bindFramebuffer(j.FRAMEBUFFER,K)&&$e.drawBuffers(w,K),$e.viewport(oe),$e.scissor(ye),$e.setScissorTest(ne),J){let Ie=gt.get(w.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ie.__webglTexture,X)}else if(Ee){let Ie=O;for(let Te=0;Te<w.textures.length;Te++){let De=gt.get(w.textures[Te]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Te,De.__webglTexture,X,Ie)}}else if(w!==null&&X!==0){let Ie=gt.get(w.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ie.__webglTexture,X)}se=-1};function _e(w){let O=gt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=on.textureFormatReadable(w.format),O.__typeReadable=on.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,X,K,J,Ee,We,Ie=0){if(!(w&&w.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&We!==void 0&&(Te=Te[We],Array.isArray(Te)&&(Te=Te[0])),Te){$e.bindFramebuffer(j.FRAMEBUFFER,Te);try{let De=w.textures[Ie],He=De.format,ut=De.type;w.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ie);let Ze=_e(De);if(Ze.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-K&&X>=0&&X<=w.height-J&&j.readPixels(O,X,K,J,Oe.convert(He),Oe.convert(ut),Ee)}finally{let De=me!==null?gt.get(me).__webglFramebuffer:null;$e.bindFramebuffer(j.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(w,O,X,K,J,Ee,We,Ie=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&We!==void 0&&(Te=Te[We],Array.isArray(Te)&&(Te=Te[0])),Te)if(O>=0&&O<=w.width-K&&X>=0&&X<=w.height-J){$e.bindFramebuffer(j.FRAMEBUFFER,Te);let De=w.textures[Ie],He=De.format,ut=De.type;w.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ie);let Ze=_e(De);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,je),j.bufferData(j.PIXEL_PACK_BUFFER,Ee.byteLength,j.STREAM_READ),j.readPixels(O,X,K,J,Oe.convert(He),Oe.convert(ut),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);let tn=me!==null?gt.get(me).__webglFramebuffer:null;$e.bindFramebuffer(j.FRAMEBUFFER,tn);let Yt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Yf(j,Yt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,je),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Ee),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(je),j.deleteSync(Yt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,X=0){let K=Math.pow(2,-X),J=Math.floor(w.image.width*K),Ee=Math.floor(w.image.height*K),We=O!==null?O.x:0,Ie=O!==null?O.y:0;bt.setTexture2D(w,0),j.copyTexSubImage2D(j.TEXTURE_2D,X,0,0,We,Ie,J,Ee),$e.unbindTexture()},this.copyTextureToTexture=function(w,O,X=null,K=null,J=0,Ee=0){let We,Ie,Te,De,He,ut,Ze,je,tn,Yt=w.isCompressedTexture?w.mipmaps[Ee]:w.image;if(X!==null)We=X.max.x-X.min.x,Ie=X.max.y-X.min.y,Te=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,He=X.min.y,ut=X.isBox3?X.min.z:0;else{let It=Math.pow(2,-J);We=Math.floor(Yt.width*It),Ie=Math.floor(Yt.height*It),w.isDataArrayTexture?Te=Yt.depth:w.isData3DTexture?Te=Math.floor(Yt.depth*It):Te=1,De=0,He=0,ut=0}K!==null?(Ze=K.x,je=K.y,tn=K.z):(Ze=0,je=0,tn=0);let $t=Oe.convert(O.format),Sn=Oe.convert(O.type),ot;O.isData3DTexture?(bt.setTexture3D(O,0),ot=j.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(bt.setTexture2DArray(O,0),ot=j.TEXTURE_2D_ARRAY):(bt.setTexture2D(O,0),ot=j.TEXTURE_2D),$e.activeTexture(j.TEXTURE0),$e.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,O.flipY),$e.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),$e.pixelStorei(j.UNPACK_ALIGNMENT,O.unpackAlignment);let kn=$e.getParameter(j.UNPACK_ROW_LENGTH),nn=$e.getParameter(j.UNPACK_IMAGE_HEIGHT),Ct=$e.getParameter(j.UNPACK_SKIP_PIXELS),ft=$e.getParameter(j.UNPACK_SKIP_ROWS),en=$e.getParameter(j.UNPACK_SKIP_IMAGES);$e.pixelStorei(j.UNPACK_ROW_LENGTH,Yt.width),$e.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Yt.height),$e.pixelStorei(j.UNPACK_SKIP_PIXELS,De),$e.pixelStorei(j.UNPACK_SKIP_ROWS,He),$e.pixelStorei(j.UNPACK_SKIP_IMAGES,ut);let Ht=w.isDataArrayTexture||w.isData3DTexture,xn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let It=gt.get(w),fn=gt.get(O),wn=gt.get(It.__renderTarget),Qt=gt.get(fn.__renderTarget);$e.bindFramebuffer(j.READ_FRAMEBUFFER,wn.__webglFramebuffer),$e.bindFramebuffer(j.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let sn=0;sn<Te;sn++)Ht&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,gt.get(w).__webglTexture,J,ut+sn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,gt.get(O).__webglTexture,Ee,tn+sn)),j.blitFramebuffer(De,He,De+We,He+Ie,Ze,je,Ze+We,je+Ie,j.DEPTH_BUFFER_BIT,j.NEAREST);$e.bindFramebuffer(j.READ_FRAMEBUFFER,null),$e.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||gt.has(w)){let It=gt.get(w),fn=gt.get(O);$e.bindFramebuffer(j.READ_FRAMEBUFFER,N),$e.bindFramebuffer(j.DRAW_FRAMEBUFFER,q);for(let wn=0;wn<Te;wn++)Ht?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,It.__webglTexture,J,ut+wn):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,It.__webglTexture,J),xn?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,fn.__webglTexture,Ee,tn+wn):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,fn.__webglTexture,Ee),J!==0?j.blitFramebuffer(De,He,De+We,He+Ie,Ze,je,Ze+We,je+Ie,j.COLOR_BUFFER_BIT,j.NEAREST):xn?j.copyTexSubImage3D(ot,Ee,Ze,je,tn+wn,De,He,We,Ie):j.copyTexSubImage2D(ot,Ee,Ze,je,De,He,We,Ie);$e.bindFramebuffer(j.READ_FRAMEBUFFER,null),$e.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else xn?w.isDataTexture||w.isData3DTexture?j.texSubImage3D(ot,Ee,Ze,je,tn,We,Ie,Te,$t,Sn,Yt.data):O.isCompressedArrayTexture?j.compressedTexSubImage3D(ot,Ee,Ze,je,tn,We,Ie,Te,$t,Yt.data):j.texSubImage3D(ot,Ee,Ze,je,tn,We,Ie,Te,$t,Sn,Yt):w.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Ee,Ze,je,We,Ie,$t,Sn,Yt.data):w.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Ee,Ze,je,Yt.width,Yt.height,$t,Yt.data):j.texSubImage2D(j.TEXTURE_2D,Ee,Ze,je,We,Ie,$t,Sn,Yt);$e.pixelStorei(j.UNPACK_ROW_LENGTH,kn),$e.pixelStorei(j.UNPACK_IMAGE_HEIGHT,nn),$e.pixelStorei(j.UNPACK_SKIP_PIXELS,Ct),$e.pixelStorei(j.UNPACK_SKIP_ROWS,ft),$e.pixelStorei(j.UNPACK_SKIP_IMAGES,en),Ee===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&j.generateMipmap(ot),$e.unbindTexture()},this.initRenderTarget=function(w){gt.get(w).__webglFramebuffer===void 0&&bt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?bt.setTextureCube(w,0):w.isData3DTexture?bt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?bt.setTexture2DArray(w,0):bt.setTexture2D(w,0),$e.unbindTexture()},this.resetState=function(){Q=0,ee=0,me=null,$e.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=jt._getUnpackColorSpace()}};var Ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},eM=new Cr(-1,1,1,-1,0,1),Bd=class extends mn{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}},tM=new Bd,ar=class{constructor(e){this._mesh=new nt(tM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,eM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ia=class extends Ti{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof yn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fs.clone(e.uniforms),this.material=new yn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ar(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var fl=class extends Ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Oh=class extends Ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var zh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ce);this._width=i.width,this._height=i.height,t=new Hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ia(Ca),this.copyPass.material.blending=Ps,this.timer=new Yo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}fl!==void 0&&(a instanceof fl?i=!0:a instanceof Oh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var kh=class extends Ti{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ne}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Up={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Pa=class n extends Ti{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new Ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Hn(r,a,{type:Kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Hn(r,a,{type:Kn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Hn(r,a,{type:Kn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Up;this.highPassUniforms=Fs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ce(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fs.clone(Ca.uniforms),this.blendMaterial=new yn({uniforms:this.copyUniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader,premultipliedAlpha:!0,blending:un,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ne,this._oldClearAlpha=1,this._basic=new Cn,this._fsQuad=new ar(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ce(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new yn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new yn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Pa.BlurDirectionX=new Ce(1,0);Pa.BlurDirectionY=new Ce(0,1);var pl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Hh=class extends Ti{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fs.clone(pl.uniforms),this.material=new Ma({name:pl.name,uniforms:this.uniforms,vertexShader:pl.vertexShader,fragmentShader:pl.fragmentShader}),this._fsQuad=new ar(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===hn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Jo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$o?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Lr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===jo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===el?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Pe={brand:{title:"DAWNBREAK",cn:"\u7834\u6653\u534F\u8BAE",edition:"2K EDITION",latin:"HODIE \xB7 PRIMUM LUMEN",credit:"AEGIS WORKS \xB7 BUILT FROM SCRATCH ON THREE.JS"},menu:{kicker:"\u4E09\u91CD\u957F\u591C \xB7 \u957F\u660E\u706F\u544A\u6025",taglineZh:"\u522B\u7B49\u5929\u4EAE\u3002\u4ECA\u5929\uFF0C\u505A\u7B2C\u4E00\u675F\u5149\u3002",taglineEn:"DON'T WAIT FOR DAWN. BE THE FIRST LIGHT.",intro:"\u9752\u51A5\u5C71\u5DC5\uFF0C\u53E4\u89C2\u53EA\u5269\u4E00\u76CF\u957F\u660E\u706F\u3002\u4F60\u662F\u6700\u540E\u7684\u5B88\u706F\u4EBA\u2014\u2014\u63A8\u5F00\u4E09\u91CD\u957F\u591C\uFF1A\u9752\u51A5\u53E4\u89C2\u3001\u8840\u6708\u5893\u56ED\u3001\u6DF1\u6E0A\u8089\u5DE2\uFF0C\u6BCF\u91CD\u516D\u5341\u8F6E\uFF0C\u65A9\u843D\u4E09\u4F4D\u4E3B\u5BB0\uFF0C\u8BA9\u7B2C\u4E00\u675F\u5149\u91CD\u65B0\u843D\u5728\u4ECA\u5929\u3002",cta:"\u70B9\u71C3\u9ECE\u660E",ctaSub:"IGNITE THE DAWN",meta:["3 \u91CD\u957F\u591C \xB7 180 \u8F6E \xB7 \u6BCF\u5173 60 \u8F6E","3 \u628A\u6B66\u5668 \xB7 \u65F6\u95F4\u51DD\u6EDE \xB7 \u76F8\u4F4D\u51B2\u523A","2K \u539F\u751F \xB7 \u6D4F\u89C8\u5668\u5373\u5F00\u5373\u73A9"],briefTitle:"\u884C\u52A8\u7B80\u62A5",brief:[{label:"\u4EFB\u52A1",text:"\u5B88\u4F4F\u9752\u51A5\u53E4\u89C2\u7684\u957F\u660E\u706F\uFF0C\u95EF\u8FC7\u4E09\u91CD\u957F\u591C\uFF1A\u9752\u51A5\u53E4\u89C2 \u2192 \u8840\u6708\u5893\u56ED \u2192 \u6DF1\u6E0A\u8089\u5DE2\u3002\u6BCF\u5173 60 \u8F6E\uFF0C\u7B2C 60 \u8F6E\u8FCE\u6218\u8BE5\u5173\u4E3B\u5BB0\uFF1B\u4E09\u4F4D\u4E3B\u5BB0\u5012\u4E0B\uFF0C\u5929\u624D\u4F1A\u4EAE\u3002"},{label:"\u88C5\u5907",text:"\u8109\u51B2\u6B65\u67AA\u3001\u65E5\u5195\u9730\u5F39\u3001\u5947\u70B9\u78C1\u8F68\u968F\u65F6\u5207\u6362\uFF1BQ \u65F6\u95F4\u51DD\u6EDE\uFF0CC \u76F8\u4F4D\u51B2\u523A\uFF0C\u90FD\u662F\u4F60\u7684\u5E95\u724C\u3002"},{label:"\u706B\u79CD",text:"\u6BCF\u8F6E\u7ED3\u675F\uFF0C\u4ECE\u4E09\u5F20\u5F3A\u5316\u724C\u4E2D\u62E9\u4E00\u6DFB\u8FDB\u706B\u79CD\uFF1B\u5F3A\u5316\u8DE8\u5173\u7EE7\u627F\u3002\u8FDE\u51FB\u4E0E\u547D\u4E2D\uFF0C\u51B3\u5B9A\u4F60\u4EE5\u4F55\u79CD\u59FF\u6001\u89C1\u5230\u9ECE\u660E\u3002"}],hint:"\u70B9\u51FB\u8FDB\u5165\u540E\u5C06\u9501\u5B9A\u9F20\u6807\u6307\u9488\u2014\u2014\u5EFA\u8BAE\u6234\u4E0A\u8033\u673A\uFF0C\u542C\u89C1\u957F\u660E\u706F\u7684\u4F4E\u9E23\u3002",qualityLabel:"\u753B\u8D28",soundOn:"\u97F3\u6548\u5F00\u542F",soundOff:"\u97F3\u6548\u5173\u95ED"},hud:{wave:"\u6CE2\u6B21",waveEn:"WAVE",score:"\u5F97\u5206",scoreEn:"SCORE",chain:"\u8FDE\u51FB",time:"\u884C\u52A8\u65F6\u957F",shield:"\u62A4\u76FE",health:"\u751F\u547D",reloading:"\u534F\u8BAE\u91CD\u6784\u4E2D",lowAmmo:"\u5F39\u836F\u544A\u6025",chrono:"\u65F6\u95F4\u51DD\u6EDE",dash:"\u76F8\u4F4D\u51B2\u523A",ready:"\u5C31\u7EEA",coreOnline:"\u9ECE\u660E\u6838\u5FC3 \xB7 \u5728\u7EBF",bossLabel:"\u6700\u7EC8\u534F\u8BAE",paused:"\u5DF2\u6682\u505C"},controls:[{keys:"W A S D",label:"\u79FB\u52A8"},{keys:"\u9F20\u6807",label:"\u7784\u51C6"},{keys:"\u5DE6\u952E",label:"\u5F00\u706B"},{keys:"\u53F3\u952E",label:"\u673A\u7784"},{keys:"\u7A7A\u683C",label:"\u8DF3\u8DC3"},{keys:"SHIFT",label:"\u75BE\u8DD1"},{keys:"C",label:"\u76F8\u4F4D\u51B2\u523A"},{keys:"Q",label:"\u65F6\u95F4\u51DD\u6EDE"},{keys:"R",label:"\u88C5\u586B"},{keys:"1 / 2 / 3",label:"\u5207\u6362\u6B66\u5668"},{keys:"ESC",label:"\u6682\u505C"}],weapons:{pulse:{name:"\u8109\u51B2\u6B65\u67AA",en:"PULSE RIFLE",tagline:"\u5168\u81EA\u52A8\u80FD\u91CF\u6B65\u67AA\u3002\u7A33\u5B9A\u3001\u7EF5\u5BC6\uFF0C\u628A\u6D8C\u6765\u7684\u591C\u8272\u4E00\u53D1\u4E00\u53D1\u9489\u56DE\u9ED1\u6697\u3002"},corona:{name:"\u65E5\u5195\u9730\u5F39",en:"CORONA SCATTER",tagline:"\u8FD1\u8DDD\u6563\u5C04\u3002\u9760\u5F97\u8DB3\u591F\u8FD1\uFF0C\u8BA9\u8680\u5F71\u5728\u65E5\u5195\u7684\u6E29\u5EA6\u91CC\u4E00\u8D77\u84B8\u53D1\u3002"},rail:{name:"\u5947\u70B9\u78C1\u8F68",en:"SINGULARITY RAIL",tagline:"\u91CD\u578B\u7A7F\u900F\u78C1\u8F68\u70AE\u3002\u4E00\u7EBF\u6D1E\u7A7F\uFF0C\u56DE\u58F0\u672A\u843D\uFF0C\u957F\u591C\u5DF2\u591A\u4E86\u4E00\u9053\u7F3A\u53E3\u3002"}},enemies:{wraith:{name:"\u8680\u5F71",en:"WRAITH",desc:"\u4E09\u91CD\u591C\u91CC\u5B83\u6709\u4E09\u526F\u9762\u76EE\uFF1A\u9752\u51A5\u53E4\u89C2\u4E2D\uFF0C\u662F\u62AB\u7740\u7EB8\u8863\u3001\u816E\u70B9\u6731\u7802\u7684\u7EB8\u624E\u4EBA\uFF0C\u80F8\u53E3\u7684\u70DB\u706B\u900F\u8FC7\u7EB8\u9AA8\uFF1B\u8840\u6708\u5893\u56ED\u91CC\uFF0C\u662F\u60AC\u7A7A\u6F02\u6765\u7684\u88C2\u9885\u5E72\u5C38\u3002\u6210\u7FA4\u6E38\u8361\uFF0C\u8106\u5F31\u5374\u4E0D\u77E5\u75B2\u5026\u2014\u2014\u522B\u8BA9\u5B83\u4EEC\u628A\u4F60\u56F4\u5728\u4E2D\u592E\u3002"},stalker:{name:"\u88C2\u722A",en:"STALKER",desc:"\u9752\u51A5\u53E4\u89C2\u91CC\uFF0C\u5B83\u662F\u7EB8\u9A6C\u624E\u6210\u7684\u56DB\u8DB3\u5080\u5121\u517D\uFF0C\u7AF9\u9AA8\u5916\u9732\u3001\u7EA2\u7EF3\u7CFB\u53E3\uFF0C\u989D\u524D\u8D34\u7740\u4E00\u5F20\u7B26\uFF1B\u8840\u6708\u4E4B\u4E0B\u624D\u9732\u51FA\u516D\u773C\u4E0E\u9570\u80A2\u3002\u5B83\u9AD8\u901F\u7A81\u8FDB\u3001\u4E13\u6311\u4FA7\u7FFC\u4E0E\u80CC\u540E\u2014\u2014\u542C\u89C1\u5B83\u7684\u6B65\u70B9\u58F0\u65F6\uFF0C\u5B83\u5DF2\u7ECF\u79BB\u4F60\u5F88\u8FD1\u4E86\u3002"},bulwark:{name:"\u58C1\u5792",en:"BULWARK",desc:"\u9752\u51A5\u53E4\u89C2\u4E2D\uFF0C\u5B83\u62AB\u7532\u5982\u95E8\u795E\uFF0C\u5F69\u7ED8\u795E\u9762\uFF0C\u62D6\u7740\u4E00\u9762\u6731\u7EA2\u5DE8\u76FE\uFF0C\u80CC\u540E\u706F\u9F9B\u91CC\u9501\u7740\u4E00\u76CF\u957F\u660E\u706F\uFF1B\u8840\u6708\u4E4B\u4E0B\u624D\u662F\u94C1\u7B3C\u9AA8\u5323\u7684\u5904\u5211\u8005\u3002\u6B63\u9762\u62A4\u76FE\u5927\u5E45\u524A\u51CF\u4F24\u5BB3\u2014\u2014\u7ED5\u5230\u4FA7\u7FFC\u6216\u80CC\u540E\uFF0C\u5B83\u6162\u5F97\u6765\u4E0D\u53CA\u8F6C\u8EAB\u3002"},boss:{name:"\u591C\u5195",en:"NOCTURNE",title:"\u957F\u591C\u4E4B\u738B",desc:"\u62AB\u7740\u7EA2\u9ED1\u50A9\u888D\u3001\u5782\u7740\u5341\u4E8C\u65D2\u5195\u73E0\u7684\u591C\u6E38\u4E4B\u795E\uFF1A\u50A9\u9762\u4E4B\u4E0B\u6CA1\u6709\u8138\uFF0C\u53EA\u6709\u70DB\u706B\u900F\u8FC7\u88C2\u7EB9\u770B\u7740\u4F60\u3002\u5B83\u5728 66% \u4E0E 33% \u5207\u6362\u8D77\u50A9\u3001\u5F00\u9762\u3001\u6536\u9B42\u4E09\u6001\uFF0C\u6BCF\u4E00\u5C42\u90FD\u6BD4\u4E0A\u4E00\u5C42\u66F4\u63A5\u8FD1\u6C38\u591C\u3002"}},stages:[{id:1,roman:"I",name:"\u9752\u51A5\u53E4\u89C2",en:"AZURE ABBEY",subtitle:"\u7B2C\u4E00\u91CD\u591C \xB7 \u957F\u660E\u706F",intro:"\u9752\u51A5\u5C71\u5DC5\uFF0C\u96FE\u9501\u77F3\u9636\u3002\u53E4\u89C2\u91CC\u9053\u58EB\u6563\u5C3D\uFF0C\u53EA\u5269\u90A3\u76CF\u957F\u660E\u706F\u8FD8\u4EAE\u7740\uFF0C\u706F\u6CB9\u5374\u53EA\u591F\u4ECA\u591C\u3002\u4F60\u662F\u6700\u540E\u7684\u5B88\u706F\u4EBA\u2014\u2014\u5B88\u4F4F\u5B83\uFF0C\u8D70\u5B8C\u8FD9\u516D\u5341\u8F6E\u3002",clearQuote:"\u53E4\u89C2\u7684\u949F\u81EA\u5DF1\u54CD\u4E86\u3002\u957F\u660E\u706F\u8FD8\u4EAE\u7740\u2014\u2014\u4F46\u5C71\u95E8\u4E4B\u5916\uFF0C\u8840\u6708\u5DF2\u7ECF\u5347\u8D77\u3002",chapters:[{name:"\u5C71\u95E8",en:"MOUNTAIN GATE",subtitle:"\u5C71\u96FE\u541E\u4E86\u77F3\u9636\uFF0C\u53E4\u89C2\u53EA\u5269\u4E00\u76CF\u957F\u660E\u706F\u3002"},{name:"\u591C\u8BFE",en:"NIGHT VIGIL",subtitle:"\u9053\u58EB\u90FD\u8D70\u4E86\uFF0C\u7ECF\u58F0\u8FD8\u5728\u6BBF\u91CC\u81EA\u5DF1\u5FF5\u3002"},{name:"\u7EB8\u4EBA",en:"PAPER SOULS",subtitle:"\u7EB8\u624E\u7684\u7AE5\u5B50\u62AC\u8D77\u4E86\u8138\u2014\u2014\u5B83\u6570\u8FC7\u4F60\u51E0\u56DE\u3002"},{name:"\u50A9\u9762",en:"NUO MASKS",subtitle:"\u9762\u5177\u540E\u9762\u6CA1\u6709\u8138\uFF0C\u53EA\u6709\u53E6\u4E00\u5F20\u9762\u5177\u3002"},{name:"\u767E\u9B3C",en:"HUNDRED HAUNTS",subtitle:"\u5B50\u65F6\u5F00\u89C2\uFF0C\u767E\u5E74\u672A\u5F52\u7684\u4E1C\u897F\u4E00\u8D77\u56DE\u4E86\u5BB6\u3002"},{name:"\u957F\u660E",en:"THE ETERNAL LAMP",subtitle:"\u706F\u6CB9\u5C06\u5C3D\u3002\u591C\u5195\u62AB\u7740\u5195\u65D2\uFF0C\u4ECE\u4F9B\u53F0\u540E\u8D77\u8EAB\u3002"}],boss:{name:"\u591C\u5195",en:"NOCTURNE",title:"\u957F\u591C\u4E4B\u738B",warning:"\u8B66\u62A5 \xB7 \u957F\u660E\u706F\u5C06\u7184",intro:"\u957F\u660E\u706F\u7684\u706B\u82D7\u5F2F\u5411\u4F9B\u53F0\u3002\u591C\u5195\u6234\u7740\u50A9\u9762\u4E0E\u5341\u4E8C\u65D2\u5195\u73E0\u4ECE\u6697\u5904\u8D77\u8EAB\u2014\u2014\u5B83\u6765\u5439\u7184\u6700\u540E\u4E00\u76CF\u706F\u3002",phases:["\u5F62\u6001\u4E00 \xB7 \u8D77\u50A9\uFF1A\u50A9\u9762\u5F00\u773C\uFF0C\u6BBF\u4E2D\u7EB8\u94B1\u7FFB\u98DE\uFF0C\u957F\u591C\u968F\u4E4B\u8D77\u821E\u3002","\u5F62\u6001\u4E8C \xB7 \u5F00\u9762\uFF1A\u5B83\u63ED\u4E0B\u7B2C\u4E00\u5F20\u9762\u5177\u2014\u2014\u4E0B\u9762\u8FD8\u6709\u5343\u767E\u5F20\u5728\u7B11\u3002","\u5F62\u6001\u4E09 \xB7 \u6536\u9B42\uFF1A\u5195\u65D2\u5782\u4E0B\u5982\u5E18\uFF0C\u5B83\u8981\u6536\u8D70\u89C2\u91CC\u6700\u540E\u4E00\u70B9\u4EBA\u6C14\u3002"],taunts:["\u201C\u706F\u6CB9\u5C3D\u4E86\uFF0C\u5C31\u662F\u5C3D\u4E86\u7684\u3002\u201D","\u201C\u4F60\u5B88\u7684\u8FD9\u76CF\u706F\uFF0C\u7167\u8FC7\u591A\u5C11\u4EE3\u5B88\u706F\u4EBA\uFF1F\u4ED6\u4EEC\u90FD\u5728\u8FD9\u513F\u3002\u201D","\u201C\u9762\u5177\u6234\u4E45\u4E86\uFF0C\u4F60\u8FD8\u8BB0\u5F97\u81EA\u5DF1\u7684\u8138\u4E48\uFF1F\u201D","\u201C\u628A\u706F\u7ED9\u6211\u3002\u6211\u66FF\u4F60\u5439\u7184\uFF0C\u5C31\u4E0D\u5FC5\u6015\u9ED1\u4E86\u3002\u201D"],death:"\u50A9\u9762\u88C2\u6210\u4E24\u534A\uFF0C\u5195\u65D2\u6563\u4F5C\u6EE1\u5730\u7EB8\u94B1\u3002\u957F\u660E\u706F\u9AA4\u4EAE\u2014\u2014\u7B2C\u4E00\u675F\u5149\u843D\u5728\u4F60\u7684\u80A9\u4E0A\u3002",bannerCn:"\u957F\u591C\u5D29\u89E3",bannerEn:"NOCTURNE FALLS"}},{id:2,roman:"II",name:"\u8840\u6708\u5893\u56ED",en:"BLOODMOON NECROPOLIS",subtitle:"\u7B2C\u4E8C\u91CD\u591C \xB7 \u8840\u6708\u53F8\u796D",intro:"\u53E4\u89C2\u4E4B\u5916\u4E0D\u662F\u5929\u7A7A\uFF0C\u662F\u5893\u56ED\u3002\u7B2C\u4E8C\u91CD\u591C\u7528\u8840\u6708\u7167\u660E\uFF0C\u6BCF\u4E00\u5757\u5893\u7891\u4E0A\u90FD\u523B\u7740\u4F60\u7684\u540D\u5B57\u2014\u2014\u5B83\u4EEC\u60F3\u628A\u4F60\u7559\u5728\u8FD9\u91CC\uFF0C\u6210\u4E3A\u5176\u4E2D\u6700\u5B89\u9759\u7684\u4E00\u5757\u3002",clearQuote:"\u8840\u6708\u6C89\u4E86\u4E0B\u53BB\uFF0C\u5893\u56ED\u7B2C\u4E00\u6B21\u5B89\u9759\u5F97\u50CF\u9ECE\u660E\u3002\u4F46\u811A\u4E0B\u7684\u77F3\u677F\u5F00\u59CB\u547C\u5438\u2014\u2014\u7B2C\u4E09\u91CD\u591C\uFF0C\u5728\u66F4\u6DF1\u7684\u5730\u65B9\u7B49\u4F60\u3002",chapters:[{name:"\u5893\u95E8",en:"GRAVEGATE",subtitle:"\u4F60\u63A8\u5F00\u4E86\u7B2C\u4E8C\u91CD\u591C\u7684\u95E8\uFF0C\u5893\u571F\u662F\u6696\u7684\u3002"},{name:"\u9001\u846C",en:"CORONACH",subtitle:"\u9001\u846C\u7684\u949F\u58F0\u4E0D\u4E3A\u6B7B\u8005\u800C\u9E23\uFF0C\u5B83\u5728\u6570\u4F60\u3002"},{name:"\u6398\u5893",en:"EXHUME",subtitle:"\u5B83\u4EEC\u4ECE\u516D\u5C3A\u4E4B\u4E0B\u722C\u51FA\uFF0C\u60F3\u628A\u706B\u5149\u4E5F\u62D6\u8FDB\u53BB\u3002"},{name:"\u633D\u6B4C",en:"ELEGY",subtitle:"\u6708\u4EAE\u5F00\u59CB\u6D41\u8840\uFF0C\u5893\u7891\u4E0A\u7684\u540D\u5B57\u5F00\u59CB\u6539\u5199\u3002"},{name:"\u8840\u6708",en:"BLOODMOON",subtitle:"\u8840\u6708\u5347\u5230\u4E2D\u5929\uFF0C\u5893\u5730\u6BD4\u767D\u663C\u66F4\u4EAE\u3002"},{name:"\u591C\u846C",en:"NIGHTBURIAL",subtitle:"\u949F\u58F0\u505C\u4E86\u3002\u7EEF\u6708\u53F8\u796D\u8D70\u4E0B\u796D\u575B\uFF0C\u6765\u6536\u4F60\u7684\u706B\u3002"}],boss:{name:"\u7EEF\u6708",en:"SANGUINE",title:"\u8840\u6708\u53F8\u796D",warning:"\u8B66\u62A5 \xB7 \u8840\u6708\u5347\u81F3\u4E2D\u5929",intro:"\u796D\u575B\u7684\u949F\u58F0\u505C\u4E86\u3002\u7EEF\u6708\u53F8\u796D\u62AB\u7740\u9E7F\u89D2\u4E0E\u8840\u8272\u957F\u888D\u8D70\u4E0B\u53F0\u9636\u2014\u2014\u5979\u4E3A\u8FD9\u573A\u846C\u793C\uFF0C\u7B49\u4E86\u4F60\u5F88\u4E45\u3002",phases:["\u5F62\u6001\u4E00 \xB7 \u8BF5\u7ECF\uFF1A\u5979\u5FF5\u51FA\u4F60\u7684\u540D\u5B57\uFF0C\u5893\u571F\u968F\u58F0\u88C2\u5F00\u3002","\u5F62\u6001\u4E8C \xB7 \u8840\u796D\uFF1A\u8840\u6708\u5782\u843D\uFF0C\u6574\u7247\u5893\u56ED\u4E0E\u5979\u4E00\u540C\u4F4E\u8BED\u3002","\u5F62\u6001\u4E09 \xB7 \u5B89\u9B42\uFF1A\u5979\u5F20\u5F00\u53CC\u81C2\uFF0C\u8981\u628A\u4F60\u6536\u8FDB\u6700\u540E\u4E00\u573A\u5F25\u6492\u3002"],taunts:["\u201C\u522B\u6015\u3002\u5893\u662F\u6696\u7684\u3002\u201D","\u201C\u4F60\u7684\u540D\u5B57\uFF0C\u6211\u523B\u8FC7\u4E00\u5343\u904D\u3002\u201D","\u201C\u706B\u4F1A\u706D\u7684\u3002\u6708\u4EAE\u4E0D\u4F1A\u3002\u201D","\u201C\u8DEA\u4E0B\u6765\u2014\u2014\u6211\u4E3A\u4F60\u5FF5\u6700\u540E\u4E00\u904D\u5B89\u9B42\u66F2\u3002\u201D"],death:"\u8840\u6708\u788E\u4E86\uFF0C\u50CF\u4E00\u679A\u6C89\u5165\u5730\u5E95\u7684\u65E7\u5FBD\u7AE0\u3002\u5893\u56ED\u5B89\u9759\u4E0B\u6765\u2014\u2014\u7B2C\u4E00\u7F15\u4E0D\u5C5E\u4E8E\u8840\u8272\u7684\u5149\uFF0C\u843D\u5728\u4F60\u7684\u80A9\u4E0A\u3002",bannerCn:"\u8840\u6708\u6C89\u843D",bannerEn:"THE BLOOD MOON SETS"}},{id:3,roman:"III",name:"\u6DF1\u6E0A\u8089\u5DE2",en:"ABYSSAL MAW",subtitle:"\u7B2C\u4E09\u91CD\u591C \xB7 \u4E07\u76EE\u51DD\u89C6",intro:"\u5893\u56ED\u5C3D\u5934\u662F\u4E00\u9053\u6253\u5F00\u7684\u88C2\u53E3\u3002\u7B2C\u4E09\u91CD\u591C\u6CA1\u6709\u5929\u7A7A\uFF0C\u53EA\u6709\u4F1A\u547C\u5438\u7684\u77F3\u58C1\u3001\u60AC\u6302\u7684\u9501\u94FE\uFF0C\u548C\u6570\u4E0D\u6E05\u7684\u773C\u775B\u3002\u5B83\u4ECE\u4F60\u51FA\u751F\u524D\u5C31\u5728\u770B\u7740\u4F60\u2014\u2014\u73B0\u5728\uFF0C\u5B83\u60F3\u628A\u4F60\u7559\u4E0B\u3002",clearQuote:"\u8089\u5DE2\u505C\u6B62\u4E86\u547C\u5438\uFF0C\u6240\u6709\u773C\u775B\u540C\u65F6\u9616\u4E0A\u3002\u4E09\u91CD\u957F\u591C\u5230\u6B64\u4E3A\u6B62\u2014\u2014\u5929\uFF0C\u771F\u7684\u8981\u4EAE\u4E86\u3002",chapters:[{name:"\u88C2\u53E3",en:"THE MAW",subtitle:"\u811A\u4E0B\u7684\u77F3\u677F\u8FD8\u5728\uFF0C\u53EA\u662F\u5DF2\u7ECF\u5F00\u59CB\u547C\u5438\u3002"},{name:"\u5FC3\u8DF3",en:"HEARTBEAT",subtitle:"\u6574\u5EA7\u5DE2\u5728\u6570\u4F60\u7684\u5FC3\u8DF3\uFF0C\u4E00\u4E0B\uFF0C\u4E0D\u591A\u4E0D\u5C11\u3002"},{name:"\u5B75\u5316",en:"HATCHING",subtitle:"\u5899\u58C1\u5728\u4EA7\u5375\uFF0C\u5F71\u5B50\u7834\u58F3\u800C\u51FA\u3002"},{name:"\u7FA4\u76EE",en:"THE WATCHERS",subtitle:"\u4F60\u7EC8\u4E8E\u610F\u8BC6\u5230\uFF0C\u90A3\u4E9B\u4E0D\u662F\u661F\u661F\u3002"},{name:"\u541E\u54BD",en:"SWALLOWED",subtitle:"\u957F\u591C\u628A\u4F60\u542B\u5728\u5634\u91CC\uFF0C\u5B83\u4ECE\u4E0D\u7740\u6025\u3002"},{name:"\u6BCD\u5DE2",en:"THE MOTHER",subtitle:"\u4E07\u76EE\u7741\u5F00\u3002\u5B83\u770B\u4E86\u4F60\u5F88\u4E45\u5F88\u4E45\uFF0C\u4ECE\u4F60\u51FA\u751F\u4E4B\u524D\u3002"}],boss:{name:"\u4E07\u76EE",en:"THE WITNESS",title:"\u4E07\u76EE\u51DD\u89C6\u8005",warning:"\u8B66\u62A5 \xB7 \u6240\u6709\u773C\u775B\u540C\u65F6\u7741\u5F00",intro:"\u6BCD\u5DE2\u7684\u7A79\u9876\u88C2\u5F00\uFF0C\u5343\u4E07\u53EA\u773C\u775B\u540C\u65F6\u8F6C\u5411\u4F60\u3002\u4E07\u76EE\u964D\u4E34\u2014\u2014\u5B83\u4E0D\u662F\u6765\u6740\u4F60\u7684\uFF0C\u5B83\u662F\u6765\u786E\u8BA4\u4F60\u7EC8\u4E8E\u8D70\u5230\u4E86\u8FD9\u91CC\u3002",phases:["\u5F62\u6001\u4E00 \xB7 \u51DD\u89C6\uFF1A\u7B2C\u4E00\u53EA\u773C\u770B\u7A7F\u4F60\u7684\u62A4\u76FE\uFF0C\u7B2C\u4E8C\u53EA\u773C\u5F00\u59CB\u6570\u4F60\u7684\u5FC3\u8DF3\u3002","\u5F62\u6001\u4E8C \xB7 \u6495\u626F\uFF1A\u9501\u94FE\u7F20\u4E0A\u5DE2\u58C1\uFF0C\u5B83\u7684\u6BCF\u4E00\u53EA\u773C\u90FD\u5728\u4E0B\u4EE4\u3002","\u5F62\u6001\u4E09 \xB7 \u7EC8\u4E8E\u770B\u89C1\uFF1A\u6240\u6709\u773C\u775B\u540C\u65F6\u805A\u7126\u4E8E\u4F60\u2014\u2014\u5B83\u7B2C\u4E00\u6B21\uFF0C\u8BA4\u771F\u5730\u770B\u4E00\u4E2A\u4EBA\u3002"],taunts:["\u201C\u6211\u89C1\u8FC7\u6BCF\u4E00\u4E2A\u5929\u4EAE\u4E4B\u524D\u7684\u4EBA\u3002\u201D","\u201C\u4F60\u4EE5\u4E3A\u4F60\u5728\u8D70\u5411\u5149\uFF1F\u201D","\u201C\u522B\u7728\u773C\u2014\u2014\u6211\u8981\u597D\u597D\u770B\u770B\u4F60\u3002\u201D","\u201C\u4F60\u7EC8\u4E8E\u6765\u4E86\u3002\u6211\u7B49\u4F60\uFF0C\u6BD4\u591C\u8FD8\u4E45\u3002\u201D"],death:"\u5343\u4E07\u53EA\u773C\u775B\uFF0C\u4E00\u53EA\u4E00\u53EA\u5730\u9616\u4E0A\u3002\u957F\u591C\u5B89\u9759\u4E86\u2014\u2014\u4F60\u7AD9\u5728\u4E16\u754C\u7684\u88C2\u53E3\u524D\uFF0C\u628A\u6700\u540E\u4E00\u628A\u706B\u4E3E\u8FC7\u5934\u9876\u3002",bannerCn:"\u4E07\u76EE\u9616\u4E0A",bannerEn:"ALL EYES CLOSE"}}],stageClear:{kicker:"STAGE CLEAR \xB7 \u957F\u591C\u9000\u6F6E",title:"\u957F\u591C\u9000\u6F6E",en:"THE NIGHT RECEDES",subtitle:"\u4F60\u6495\u5F00\u4E86\u8FD9\u4E00\u91CD\u591C\u7684\u4E00\u89D2\u3002\u706B\u8FD8\u71C3\u7740\uFF0C\u800C\u9ECE\u660E\uFF0C\u5728\u66F4\u6DF1\u7684\u5730\u65B9\u3002",cta:"\u6DF1\u5165\u4E0B\u4E00\u91CD\u591C",ctaSub:"DESCEND",stats:{score:"\u672C\u5173\u5F97\u5206",kills:"\u672C\u5173\u51C0\u5316",accuracy:"\u547D\u4E2D\u7387",time:"\u672C\u5173\u65F6\u957F",combo:"\u6700\u9AD8\u8FDE\u51FB",rank:"\u6267\u706B\u8005\u8BC4\u7EA7"}},upgrades:{overcharge:{name:"\u8FC7\u8F7D",en:"OVERCHARGE",desc:"\u6BCF\u7EA7\u6B66\u5668\u4F24\u5BB3 +20%",flavor:"\u628A\u5B89\u5168\u9608\u503C\u70E7\u65AD\uFF0C\u5F39\u5323\u91CC\u53EA\u5269\u4E0B\u4E00\u79CD\u6E29\u5EA6\u3002",glyph:"\u2301"},overspeed:{name:"\u8D85\u9891",en:"OVERCLOCK",desc:"\u6BCF\u7EA7\u5C04\u901F +8%\uFF0C\u6362\u5F39\u901F\u5EA6 +6%",flavor:"\u6273\u673A\u8FD8\u6CA1\u5230\u5E95\uFF0C\u67AA\u53E3\u5DF2\u7ECF\u5728\u7B49\u4E0B\u4E00\u53D1\u3002",glyph:"\u27DF"},aegis:{name:"\u795E\u76FE",en:"AEGIS",desc:"\u6BCF\u7EA7\u62A4\u76FE\u4E0A\u9650 +15\uFF0C\u62A4\u76FE\u6062\u590D\u901F\u5EA6 +15%",flavor:"\u957F\u591C\u649E\u4E0A\u6765\uFF0C\u788E\u7684\u662F\u957F\u591C\u3002",glyph:"\u25C8"},siphon:{name:"\u8679\u5438",en:"SIPHON",desc:"\u6BCF\u7EA7\u51FB\u6740\u56DE\u590D 2 \u751F\u547D\u4E0E 2 \u62A4\u76FE",flavor:"\u591C\u8680\u6D88\u6563\u65F6\uFF0C\u628A\u6700\u540E\u4E00\u70B9\u6E29\u5EA6\u7559\u7ED9\u4F60\u3002",glyph:"\u2727"},chrono:{name:"\u51DD\u65F6",en:"STASIS",desc:"\u6BCF\u7EA7\u65F6\u95F4\u51DD\u6EDE\u51B7\u5374 -8%\uFF0C\u6301\u7EED\u65F6\u95F4 +0.5 \u79D2",flavor:"\u4E00\u79D2\u949F\u591F\u957F\u4E86\u2014\u2014\u53EA\u8981\u5B83\u80AF\u4E3A\u4F60\u505C\u4F4F\u3002",glyph:"\u25C7"},dash:{name:"\u76F8\u4F4D",en:"PHASE",desc:"\u6BCF\u7EA7\u76F8\u4F4D\u51B2\u523A\u51B7\u5374 -10%\uFF0C\u65E0\u654C\u65F6\u95F4 +0.03 \u79D2",flavor:"\u4F60\u4E0D\u662F\u5728\u9003\uFF0C\u4F60\u53EA\u662F\u6BD4\u9ED1\u6697\u5148\u5230\u4E86\u4E00\u6B65\u3002",glyph:"\u27C1"},pierce:{name:"\u8D2F\u7A7F",en:"PIERCE",desc:"\u6BCF\u7EA7\u8109\u51B2\u6B65\u67AA\u4E0E\u5947\u70B9\u78C1\u8F68\u989D\u5916\u7A7F\u900F 1 \u4E2A\u76EE\u6807",flavor:"\u4E00\u7EBF\u4E4B\u95F4\uFF0C\u6CA1\u6709\u5148\u540E\uFF0C\u53EA\u6709\u4E00\u4E32\u7184\u706D\u7684\u591C\u3002",glyph:"\u2316"},nova:{name:"\u65B0\u661F",en:"NOVA",desc:"\u6BCF\u7EA7\u51FB\u6740\u89E6\u53D1\u65B0\u661F\uFF1A\u8303\u56F4\u4F24\u5BB3 +30\uFF0C\u534A\u5F84 +0.1 \u7C73",flavor:"\u6BCF\u4E00\u58F0\u7EC8\u7ED3\uFF0C\u90FD\u662F\u4E00\u573A\u5FAE\u578B\u7684\u65E5\u51FA\u3002",glyph:"\u2726"},renewal:{name:"\u65B0\u751F",en:"RENEWAL",desc:"\u6BCF\u7EA7\u6BCF\u8F6E\u7ED3\u675F\u56DE\u590D 8 \u70B9\u751F\u547D",flavor:"\u8F6E\u6B21\u4E4B\u95F4\uFF0C\u628A\u706B\u4ECE\u7070\u70EC\u91CC\u91CD\u65B0\u62E2\u8D77\u6765\u3002",glyph:"\u25B3"}},upgradeScreen:{kicker:"\u706B\u79CD \xB7 \u6DFB\u85AA",title:"\u9009\u62E9\u4F60\u7684\u706B\u79CD",subtitle:"\u4E09\u5F20\u724C\uFF0C\u53D6\u4E00\u5F20\u2014\u2014\u4ECA\u665A\u7684\u706B\uFF0C\u7531\u4F60\u6765\u6DFB\u3002",hint:"\u5F3A\u5316\u7ACB\u5373\u751F\u6548\uFF0C\u672C\u5C40\u5168\u7A0B\u6709\u6548\uFF1B\u6570\u5B57\u952E\u6216\u9F20\u6807\uFF0C\u9009\u4E00\u5F20\u5E26\u8D70\u3002",level:"\u5F3A\u5316\u7B49\u7EA7",pickHint:"\u6309\u4E0B 1 / 2 / 3 \u6216\u70B9\u51FB\u5361\u724C"},pause:{kicker:"\u7A0D\u4F5C\u505C\u987F",title:"\u957F\u591C\u6682\u6B47",subtitle:"\u706B\u79CD\u8FD8\u5728\uFF0C\u8DEF\u8FD8\u5728\u3002\u51C6\u5907\u597D\uFF0C\u5C31\u56DE\u5230\u706B\u7EBF\u3002",resume:"\u56DE\u5230\u706B\u7EBF",restart:"\u91CD\u65B0\u5F00\u59CB",quit:"\u79BB\u5F00\u957F\u591C",settingsTitle:"\u8BBE\u7F6E",sensitivity:"\u9F20\u6807\u7075\u654F\u5EA6",masterVolume:"\u4E3B\u97F3\u91CF",musicVolume:"\u97F3\u4E50\u97F3\u91CF",quality:"\u6E32\u67D3\u753B\u8D28",qualityOptions:["2K \u539F\u751F","1080P","\u81EA\u9002\u5E94"],adsMode:"\u5F00\u955C\u65B9\u5F0F",adsOptions:["\u6309\u4F4F\u53F3\u952E","\u5207\u6362\u5F00\u955C"],controlsTitle:"\u64CD\u4F5C\u6307\u5357"},victory:{kicker:"\u4E09\u91CD\u957F\u591C\u5DF2\u5C3D \xB7 \u7B2C\u4E00\u675F\u5149",title:"\u7834\u6653",en:"DAYBREAK",subtitle:"\u4F60\u8D70\u8FC7\u4E86\u53E4\u89C2\u3001\u5893\u56ED\u4E0E\u8089\u5DE2\uFF0C\u628A\u4E00\u767E\u516B\u5341\u8F6E\u957F\u591C\u70E7\u6210\u4E86\u4E00\u4E2A\u7F3A\u53E3\u3002\u5149\uFF0C\u4ECE\u90A3\u91CC\u6D8C\u4E86\u8FDB\u6765\u3002",quote:"\u4F60\u5B88\u4F4F\u7684\u4E0D\u4EC5\u662F\u9ECE\u660E\uFF0C\u8FD8\u6709\u90A3\u4E2A\u4E00\u63D0\u8D77\u672A\u6765\u5C31\u4F1A\u53D1\u5149\u7684\u81EA\u5DF1\u3002\u5929\u4EAE\u4E86\u2014\u2014\u4ECA\u5929\uFF0C\u624D\u521A\u521A\u5F00\u59CB\u3002",cta:"\u518D\u71C3\u4E00\u5C40",ctaSub:"REKINDLE",stats:{score:"\u603B\u5F97\u5206",kills:"\u51C0\u5316\u6570",accuracy:"\u547D\u4E2D\u7387",time:"\u884C\u52A8\u65F6\u957F",combo:"\u6700\u9AD8\u8FDE\u51FB",rank:"\u6267\u706B\u8005\u8BC4\u7EA7"}},defeat:{kicker:"\u706B\u79CD\u5C1A\u5B58 \xB7 \u957F\u591C\u672A\u592E",title:"\u706B\u79CD\u672A\u7184",en:"STILL BURNING",subtitle:"\u957F\u591C\u8D62\u4E0B\u4E86\u8FD9\u4E00\u8F6E\uFF0C\u4F46\u5B83\u6CA1\u80FD\u62FF\u8D70\u4F60\u624B\u91CC\u7684\u706B\u3002",quote:"\u5012\u4E0B\u53EA\u662F\u4E0B\u4E00\u6B21\u70B9\u706B\u524D\u7684\u4E00\u5C0F\u6BB5\u9ED1\u6697\u3002\u628A\u706B\u4E3E\u5F97\u66F4\u9AD8\u4E00\u70B9\uFF0C\u56DE\u5230\u957F\u591C\u2014\u2014\u4ECA\u5929\u7684\u9ECE\u660E\uFF0C\u8FD8\u6765\u5F97\u53CA\u7531\u4F60\u6765\u70B9\u3002",cta:"\u91CD\u65B0\u70B9\u71C3",ctaSub:"REIGNITE",stats:{wave:"\u62B5\u8FBE\u5173\u5361",kills:"\u51C0\u5316\u6570",accuracy:"\u547D\u4E2D\u7387",score:"\u603B\u5F97\u5206"}},tips:["\u8109\u51B2\u6B65\u67AA\u538B\u5236\u4E2D\u8DDD\u79BB\uFF0C\u65E5\u5195\u9730\u5F39\u4E13\u6CBB\u8D34\u8138\uFF0C\u5947\u70B9\u78C1\u8F68\u8D1F\u8D23\u4E00\u7EBF\u8D2F\u7A7F\u3002","\u58C1\u5792\u7684\u62A4\u76FE\u53EA\u62A4\u6B63\u9762\u2014\u2014\u7ED5\u5230\u4FA7\u7FFC\u6216\u80CC\u540E\uFF0C\u5B83\u6162\u5F97\u6765\u4E0D\u53CA\u8F6C\u8EAB\u3002","\u65F6\u95F4\u51DD\u6EDE\uFF08Q\uFF09\u4E0E\u76F8\u4F4D\u51B2\u523A\uFF08C\uFF09\u662F\u4F60\u7684\u4E24\u5F20\u5E95\u724C\uFF1B\u51B2\u523A\u7684\u65E0\u654C\u65F6\u95F4\uFF0C\u80FD\u5E26\u4F60\u7A7F\u8FC7\u6700\u5BC6\u7684\u706B\u529B\u3002","\u8FDE\u51FB\u8D8A\u957F\uFF0C\u5F97\u5206\u8D8A\u9AD8\u3002\u51C6\u661F\u7A33\u4E00\u70B9\uFF0C\u6BD4\u5F00\u67AA\u5FEB\u4E00\u70B9\u66F4\u503C\u94B1\u3002","\u62A4\u76FE\u4F1A\u81EA\u884C\u6062\u590D\uFF0C\u751F\u547D\u4E0D\u4F1A\uFF1B\u4E2D\u5F39\u540E\u5148\u62C9\u5F00\u8DDD\u79BB\uFF0C\u522B\u7528\u5269\u4E0B\u7684\u8840\u53BB\u6362\u4E00\u4E2A\u8FDE\u6740\u3002","\u6BCF\u8F6E\u7ED3\u675F\uFF0C\u4E09\u9009\u4E00\u5F3A\u5316\u2014\u2014\u6CA1\u6709\u552F\u4E00\u6B63\u786E\u7684\u706B\uFF0C\u53EA\u6709\u4F60\u4ECA\u665A\u60F3\u600E\u4E48\u70E7\u3002"],floaters:{waveClear:"\u957F\u591C\u9000\u53BB\u4E00\u7A0B",coreResonance:"\u6838\u5FC3\u5171\u9E23 +",shieldBreak:"\u62A4\u76FE\u788E\u88C2",chrono:"\u4E07\u7C41\u51DD\u6EDE",bossPhase:"\u4E3B\u5BB0 \xB7 \u8715\u53D8",dashReady:"\u76F8\u4F4D\u5C31\u7EEA"},rank:{S:"\u6267\u706B\u8005 \xB7 \u4F60\u8BA9\u9ECE\u660E\u63D0\u524D\u5230\u6765",A:"\u71C3\u706F\u4EBA \xB7 \u957F\u591C\u4E3A\u4F60\u9000\u8BA9\u4E09\u5206",B:"\u5B88\u706B\u4EBA \xB7 \u706B\u79CD\u672A\u7184\uFF0C\u5C1A\u5F85\u71CE\u539F",C:"\u62B1\u85AA\u8005 \xB7 \u5148\u62A4\u4F4F\u8FD9\u7C07\u706B\uFF0C\u518D\u8C08\u5929\u4EAE"}};var Tn=45,us=Tn-1.9,gl=Tn*.62,dn=Math.PI*2,Fp=ls.clamp,_w=ls.lerp;function ml(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function xl(n,e,t,i=us){let s=!1;for(let r=0;r<2;r++)for(let a of t)if(a.kind==="circle"){let o=n.x-a.x,l=n.z-a.z,c=a.r+e,h=o*o+l*l;if(h<c*c){let u=Math.sqrt(h)||1e-4,d=(c-u)/u;n.x+=o*d,n.z+=l*d,s=!0}}else if(a.kind==="box"){let o=n.x-a.x,l=n.z-a.z,c=Math.cos(a.rot),h=Math.sin(a.rot),u=o*c-l*h,d=o*h+l*c,f=Fp(u,-a.hx,a.hx),x=Fp(d,-a.hz,a.hz),E=u-f,m=d-x,p=E*E+m*m;if(p>e*e)continue;let S=u,A=d;if(p>1e-8){let P=Math.sqrt(p),y=e-P;S+=E/P*y,A+=m/P*y}else{let P=a.hx-Math.abs(u),y=a.hz-Math.abs(d);P<y?S=(u>=0?1:-1)*(a.hx+e):A=(d>=0?1:-1)*(a.hz+e)}let v=S*c+A*h,C=-S*h+A*c;n.x=a.x+v,n.z=a.z+C,s=!0}if(i){let r=Math.hypot(n.x,n.z),a=i-e;r>a&&(n.x*=a/r,n.z*=a/r,s=!0)}return s}function Bp(n,e,t,i,s=!0){let r=null,a=(o,l,c)=>{o>5e-4&&o<t&&(!r||o<r.t)&&(r={t:o,normal:l?l.clone():new D(0,1,0),kind:c,point:null})};if(s&&e.y<-1e-5){let o=-n.y/e.y;o>0&&a(o,new D(0,1,0),"floor")}for(let o of i)if(o.kind==="circle"){let l=n.x-o.x,c=n.z-o.z,h=e.x*e.x+e.z*e.z;if(h<1e-9)continue;let u=2*(l*e.x+c*e.z),d=l*l+c*c-o.r*o.r,f=u*u-4*h*d;if(f<0)continue;let x=Math.sqrt(f),E=(-u-x)/(2*h);if(E<5e-4&&(E=(-u+x)/(2*h)),E<5e-4)continue;let m=n.y+e.y*E;if(m<0||m>o.h||m<.001)continue;let p=n.x+e.x*E-o.x,S=n.z+e.z*E-o.z;a(E,new D(p,0,S).normalize(),"static")}else if(o.kind==="box"){let l=Math.cos(o.rot),c=Math.sin(o.rot),h=n.x-o.x,u=n.z-o.z,d=h*l-u*c,f=h*c+u*l,x=n.y,E=e.x*l-e.z*c,m=e.x*c+e.z*l,p=e.y,S=-1/0,A=1/0,v=-1,C=1,P=[[d,E,-o.hx,o.hx,0],[x,p,0,o.h,1],[f,m,-o.hz,o.hz,2]],y=!1;for(let[W,$,he,N,q]of P){if(Math.abs($)<1e-7){if(W<he||W>N){y=!0;break}continue}let Q=(he-W)/$,ee=(N-W)/$,me=-1;if(Q>ee){let se=Q;Q=ee,ee=se,me=1}if(Q>S&&(S=Q,v=q,C=me),ee<A&&(A=ee),S>A){y=!0;break}}if(y||A<5e-4)continue;let R=S>5e-4?S:A;if(R>=t)continue;let z=v===0?new D(C,0,0):v===1?new D(0,C,0):new D(0,0,C),G=new D(z.x*l+z.z*c,z.y,-z.x*c+z.z*l);a(R,G,"static")}return r&&(r.point=n.clone().addScaledVector(e,r.t)),r}var nM=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position.z = gl_Position.w;
}
`,iM=`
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
  else col = mawSky(dir);
  gl_FragColor = vec4(col, 1.0);
}
`,sM=`
varying vec3 vWorld;
void main() {
  vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,rM=`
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
  float S = ${Tn.toFixed(1)} / 30.0;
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
    col += vec3(0.78, 0.56, 0.26) * (m * 0.62 + cs * 0.42) * goldPulse;
    col += uRuneColor * seal * (0.82 + 0.18 * sin(uTime * 1.2 + a * 2.0));
    float ripple = smoothstep(0.06, 0.0, abs(fract(r * (0.11 / S) + sin(a * 7.0 + uTime * 0.2) * 0.15) - 0.5));
    col += vec3(0.045, 0.060, 0.065) * ripple * smoothstep(18.0 * S, 26.0 * S, r) * 0.35;
  }

  col += glow;
  gl_FragColor = vec4(col, 1.0);
}
`,aM=`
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
`,oM=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,lM=`
varying vec3 vN;
varying vec3 vW;
void main() {
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,cM=`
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
`,hM=`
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
`,uM=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,dM=`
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
`,fM=`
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
`,pM=`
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
`,mM=`
precision highp float;
uniform vec3 uColor;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.0, d); a *= a;
  gl_FragColor = vec4(uColor * (0.8 + vA), a * vA * 0.85);
}
`,gM=[{name:"Ink-Wash Dawn (\u56FD\u98CE\xB7\u58A8\u6708\u5C71\u95E8)",fogColor:726297,fogDensity:.0034,envIntensity:.62,hemiSky:8165544,hemiGround:2365202,hemiIntensity:.8,ambientColor:2701890,ambientIntensity:.55,sunColor:16767142,sunIntensity:2.15,rimColor:5210504,rimIntensity:.95,lightDir:[-.42,.3,-.86],sky:{bodyDir:[-.42,.3,-.86],bodyRadius:.155,bodyCol:[1,.88,.66],bodyGlow:[.85,.6,.32],top:[.006,.01,.017],horizon:[.06,.095,.108],hazeA:[.028,.045,.055],hazeB:[.14,.2,.21],horizonGlow:[.3,.22,.12]},giant:{deep:[.01,.02,.025],mid:[.06,.1,.11],band:[.18,.24,.23],vein:[.1,.15,.15],rim:[.3,.45,.5]},floor:{baseCol:[.01,.012,.013],baseVar:[.016,.019,.02],baseHi:[.022,.026,.027],glowA:[.78,.56,.28],glowB:[.95,.25,.14],glowC:[1,.86,.6],accent:[.9,.42,.18],corePool:[.6,.42,.18],playerGlow:[.4,.3,.18],rimSpill:[.14,.1,.05],rimViolet:[.035,.075,.065],rune:0,runeColor:[1.55,.14,.08],membrane:0},core:{base:16761178,boss:16730674,victory:16770736,crystalColor:3812374,inner:[2.8,2.2,1.15],halo:[[2.9,1.9,.65],[2.6,.65,.35],[.8,1.6,1.5]],shardColor:3023894,shardEmissive:16761178,warmColor:16756832,warmIntensity:34},rim:{base:[2.2,1.45,.55],boss:[2.6,.45,.3],victory:[2.8,2.2,1]},pedestalGold:[3,1.9,.7],rimUnder:[1.6,.6,.25],pylon:{bandA:[2.4,1.6,.55],bandB:[2.4,.6,.25],crystalA:[2.6,1.8,.65],crystalB:[2.6,.75,.3]},cover:{tip:[2.2,1.5,.55],slit:[1.8,1.1,.4],emblem:[2.6,.9,.35]},portalA:[2,.65,.28],portalB:[1.6,1.25,.6],crownEmissive:1708552,crownGlow:[1.1,.8,.35],monoGlowA:[.9,.7,.32],monoGlowB:[1.3,.55,.25],motes:[1,.72,.35]},{name:"Bloodmoon Necropolis",fogColor:1311501,fogDensity:.0052,envIntensity:.78,hemiSky:16738906,hemiGround:1968930,hemiIntensity:.9,ambientColor:3806754,ambientIntensity:.6,sunColor:16734790,sunIntensity:2.15,rimColor:10110719,rimIntensity:1.15,lightDir:[.22,.3,-.93],sky:{bodyDir:[.22,.3,-.93],bodyRadius:.25,bodyCol:[1,.2,.095],bodyGlow:[1.15,.16,.1],top:[.02,.004,.016],horizon:[.25,.022,.048],hazeA:[.48,.045,.07],hazeB:[.5,.06,.08],horizonGlow:[.62,.07,.055]},giant:{deep:[.03,.006,.018],mid:[.26,.05,.085],band:[.1,.02,.1],vein:[.42,.06,.08],rim:[.9,.16,.22]},floor:{baseCol:[.008,.006,.014],baseVar:[.018,.01,.026],baseHi:[.02,.012,.032],glowA:[1,.08,.1],glowB:[.75,.18,1],glowC:[1,.7,.26],accent:[.75,.22,1],corePool:[.55,.12,.14],playerGlow:[.5,.13,.14],rimSpill:[.14,.025,.035],rimViolet:[.11,.03,.16],rune:1,runeColor:[1.35,.1,.08],membrane:0},core:{base:16722486,boss:11816191,victory:16761946,crystalColor:3803922,inner:[3,.55,.65],halo:[[3,.65,.45],[2.2,.35,3],[3,.25,.35]],shardColor:3806752,shardEmissive:16730682,warmColor:16734762,warmIntensity:34},rim:{base:[2.6,.35,.4],boss:[2.2,.4,3],victory:[2.6,1.8,.6]},pedestalGold:[3,.5,.55],rimUnder:[2.4,.25,.3],pylon:{bandA:[2.6,.3,.35],bandB:[1.8,.35,2.9],crystalA:[3,.4,.45],crystalB:[2.2,.45,3]},cover:{tip:[2.6,.35,.4],slit:[2.2,.28,.35],emblem:[2.4,.45,2.8]},portalA:[2.8,.3,.36],portalB:[1.5,.35,3],crownEmissive:2492424,crownGlow:[1.3,.15,.2],monoGlowA:[1.5,.2,.25],monoGlowB:[2.2,.45,.4],motes:[1,.32,.34]},{name:"Abyssal Maw",fogColor:726280,fogDensity:.0058,envIntensity:.82,hemiSky:10931298,hemiGround:1712660,hemiIntensity:.9,ambientColor:2767388,ambientIntensity:.62,sunColor:14082160,sunIntensity:2.05,rimColor:4181914,rimIntensity:1.2,lightDir:[.1,.17,-.98],sky:{bodyDir:[.1,.17,-.98],bodyRadius:.2,bodyCol:[.62,.78,.22],bodyGlow:[.45,.62,.18],top:[.006,.02,.018],horizon:[.13,.17,.055],hazeA:[.17,.3,.1],hazeB:[.4,.48,.1],horizonGlow:[.34,.44,.12]},giant:{deep:[.008,.028,.016],mid:[.12,.22,.07],band:[.24,.18,.03],vein:[.2,.36,.08],rim:[.35,.75,.25]},floor:{baseCol:[.012,.018,.012],baseVar:[.022,.026,.014],baseHi:[.03,.022,.016],glowA:[.32,1,.28],glowB:[1,.55,.15],glowC:[1,.75,.3],accent:[.85,.95,.2],corePool:[.35,.62,.22],playerGlow:[.22,.48,.16],rimSpill:[.07,.1,.03],rimViolet:[.1,.07,.02],rune:0,runeColor:[1.35,.1,.08],membrane:1},core:{base:9305914,boss:16734762,victory:16761946,crystalColor:1849869,inner:[1.6,3,.75],halo:[[2.4,3,.55],[1.4,2.6,.5],[.4,2.4,1.4]],shardColor:1978392,shardEmissive:8257338,warmColor:13172570,warmIntensity:30},rim:{base:[.5,2.4,.55],boss:[2.8,1.4,.25],victory:[2.6,1.8,.6]},pedestalGold:[.65,2.6,.45],rimUnder:[.45,1.9,.35],pylon:{bandA:[.45,2.4,.6],bandB:[2.2,2.2,.4],crystalA:[.55,2.8,.65],crystalB:[2.6,2.3,.45]},cover:{tip:[.5,2.4,.65],slit:[.42,2,.5],emblem:[2.4,2,.35]},portalA:[.55,2.8,.62],portalB:[1.7,2.5,.38],crownEmissive:796168,crownGlow:[.55,1.2,.38],monoGlowA:[.45,1.3,.45],monoGlowB:[1.6,1.5,.35],motes:[.62,.95,.3]}];function Op(n,e){let t=ml(20261218),i=[],s=[],r=[],a=[],o=[],l=[],c=[],h=null,u=null,d=null;n.fog=new Mo(395282,.0032);let f=document.createElement("canvas");f.width=512,f.height=256;let x=f.getContext("2d"),E=x.createLinearGradient(0,0,0,256);E.addColorStop(0,"#04050d"),E.addColorStop(.38,"#101533"),E.addColorStop(.52,"#4a2c54"),E.addColorStop(.56,"#c56b3a"),E.addColorStop(.66,"#17112e"),E.addColorStop(1,"#02030a"),x.fillStyle=E,x.fillRect(0,0,512,256);let m=(de,F,ct,xt)=>{let g=x.createRadialGradient(de,F,0,de,F,ct);g.addColorStop(0,xt),g.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=g,x.fillRect(de-ct,F-ct,ct*2,ct*2)};m(105,140,120,"rgba(255,160,90,0.85)"),m(360,95,100,"rgba(50,190,255,0.55)"),m(430,170,90,"rgba(180,70,255,0.45)");let p=new Di(f);p.mapping=ir,p.colorSpace=Nn;let S=new rr(e),A=S.fromEquirectangular(p);n.environment=A.texture,n.environmentIntensity=.72,p.dispose(),S.dispose();let v=new D(-.55,.065,-.83).normalize(),C=new yn({uniforms:{uTime:{value:0},uSunDir:{value:v},uTheme:{value:0},uBodyDir:{value:new D(.22,.3,-.93).normalize()},uBodyRadius:{value:.25},uBodyCol:{value:new Ne(1,.2,.095)},uBodyGlow:{value:new Ne(1.15,.16,.1)},uSkyTop:{value:new Ne(.02,.004,.016)},uSkyHorizon:{value:new Ne(.25,.022,.048)},uHazeA:{value:new Ne(.48,.045,.07)},uHazeB:{value:new Ne(.5,.06,.08)},uHorizonGlow:{value:new Ne(.62,.07,.055)}},vertexShader:nM,fragmentShader:iM,side:si,depthWrite:!1,depthTest:!1,fog:!1}),P=new nt(new Fi(1,72,48),C);P.frustumCulled=!1,P.renderOrder=-100,n.add(P);let y=new yn({uniforms:{uTime:{value:0},uDeep:{value:new Ne(.012,.03,.085)},uMid:{value:new Ne(.08,.22,.36)},uBand:{value:new Ne(.46,.2,.22)},uVein:{value:new Ne(.05,.2,.24)},uRimCol:{value:new Ne(.2,.48,.95)}},vertexShader:lM,fragmentShader:cM,fog:!1}),R=new nt(new Fi(280,64,48),y);R.position.set(0,-335,-10),R.renderOrder=-90,n.add(R);let z=new Wo(8228351,1839142,.85);n.add(z);let G=new Ir(2240597,.55);n.add(G);let W=new as(16758660,2.3);W.position.copy(v).multiplyScalar(80),n.add(W);let $=new as(4156927,1.15);$.position.set(50,26,60),n.add($);let he=new rn({color:725277,metalness:.92,roughness:.32}),N=new rn({color:1581882,metalness:.85,roughness:.38}),q=new rn({color:2761267,metalness:.8,roughness:.42}),Q=(de,F,ct)=>new Ne(de,F,ct),ee=(de,F,ct,xt={})=>new Cn({color:Q(de,F,ct),...xt}),me=new yn({uniforms:{uTime:{value:0},uPlayer:{value:new D(0,0,gl)},uBoss:{value:0},uVictory:{value:0},uPower:{value:1},uTheme:{value:0},uBaseCol:{value:new Ne(.01,.015,.028)},uBaseVar:{value:new Ne(.014,.022,.04)},uBaseHi:{value:new Ne(.016,.02,.034)},uGlowA:{value:new Ne(.06,.72,1)},uGlowB:{value:new Ne(1,.12,.42)},uGlowC:{value:new Ne(1,.7,.26)},uAccent:{value:new Ne(1,.46,.15)},uCorePool:{value:new Ne(.389,.713,.741)},uPlayerGlow:{value:new Ne(.1,.42,.65)},uRimSpill:{value:new Ne(.045,.065,.11)},uRimViolet:{value:new Ne(.1,.04,.15)},uRuneColor:{value:new Ne(1.35,.1,.08)},uRune:{value:0},uMembrane:{value:0}},vertexShader:sM,fragmentShader:rM,fog:!1}),se=new nt(new Ni(Tn,128),me);se.rotation.x=-Math.PI/2,se.position.y=.005,n.add(se);let te=new nt(new gn(Tn,Tn*.93,2.6,96,1,!1),he);te.position.y=-1.3,n.add(te);let oe=new nt(new mi(Tn*.92,15,64,1,!0),he);oe.rotation.x=Math.PI,oe.position.y=-10.1,n.add(oe);let ye=new nt(new En(Tn+.1,.26,8,160),N);ye.rotation.x=Math.PI/2,ye.position.y=.04,n.add(ye);let ne=new nt(new En(Tn-.12,.055,6,160),ee(.16,1.6,2.4));ne.rotation.x=Math.PI/2,ne.position.y=.1,n.add(ne);let Z=new nt(new En(Tn*.95,.12,6,160),ee(2,.5,.18));Z.rotation.x=Math.PI/2,Z.position.y=-2.55,n.add(Z);for(let de=0;de<24;de++){let F=de/24*dn,ct=new nt(new Fn(.35,3.4,2.6),N);ct.position.set(Math.cos(F)*(Tn-.4),-3.5,Math.sin(F)*(Tn-.4)),ct.rotation.y=-F+Math.PI/2,ct.rotation.z=.25,n.add(ct)}for(let de=0;de<12;de++){let F=de/12*dn,ct=Tn*.902,xt=Math.cos(F)*ct,g=Math.sin(F)*ct,M=new ke;M.position.set(xt,0,g),M.rotation.y=-F;let b=new nt(new gn(1.15,1.45,.7,6),he);b.position.y=.35,M.add(b);let L=new nt(new gn(.3,.82,7.2,4,1),N);L.position.y=4.2,L.rotation.y=Math.PI/4,M.add(L);let U=new nt(new gn(.52,.28,.55,4),he);U.position.y=8,U.rotation.y=Math.PI/4,M.add(U);let ie=de%2===0?ee(.18,1.8,2.6):ee(2.6,1.2,.35);l.push({mat:ie,key:de%2===0?"bandA":"bandB"});for(let ge=0;ge<4;ge++){let ce=new nt(new gn(.7-ge*.11,.74-ge*.11,.055,4),ie);ce.position.y=2.2+ge*1.45,ce.rotation.y=Math.PI/4,M.add(ce)}let le=ee(de%2===0?.28:2.8,de%2===0?1.9:1.35,de%2===0?2.8:.42);l.push({mat:le,key:de%2===0?"crystalA":"crystalB"});let Me=new nt(new Xi(.36,0),le);Me.position.y=9.35,M.add(Me),M.userData={crystal:Me,phase:de*1.3},n.add(M),i.push({obj:Me,kind:"float",baseY:9.35,phase:de*1.3}),a.push({kind:"circle",x:xt,z:g,r:1.05,h:8.5,tag:"pylon"})}let be=[{radius:Tn*.26,offsetDeg:0,count:6,scale:.82},{radius:Tn*.52,offsetDeg:22.5,count:8,scale:1}];for(let de of be)for(let F=0;F<de.count;F++){let xt=(de.offsetDeg+F/de.count*360)*Math.PI/180,g=de.radius,M=Math.cos(xt)*g,b=Math.sin(xt)*g,L=-(xt+Math.PI/2),U=new ke;U.position.set(M,0,b),U.rotation.y=L,U.scale.setScalar(de.scale);let ie=new nt(new Fn(5.4,1.55,.86),N);ie.position.y=.86,U.add(ie);let le=new nt(new Fn(5.9,.22,1.25),he);le.position.y=.11,U.add(le);let Me=new nt(new Fn(5.55,.14,1),q);Me.position.y=1.68,U.add(Me);let ge=ee(.2,1.6,2.3);for(let w of[-2.72,2.72]){let O=new nt(new gn(.22,.4,2.1,4),he);O.position.set(w,1.05,0),O.rotation.y=Math.PI/4,U.add(O);let X=new nt(new Xi(.19,0),ge);X.position.set(w,2.35,0),U.add(X)}let ce=ee(.12,1.2,1.9),ue=ee(2.4,1.15,.35);for(let w of[-1.5,0,1.5]){let O=new nt(new Fn(.62,.62,.92),ce);O.position.set(w,.9,0),U.add(O)}let _e=new nt(new En(.27,.035,6,20),ue);_e.position.set(0,1.28,0),U.add(_e),c.push({mat:ge,key:"tip"},{mat:ce,key:"slit"},{mat:ue,key:"emblem"}),n.add(U),a.push({kind:"box",x:M,z:b,hx:2.85*de.scale,hz:.58*de.scale,h:2.1*de.scale,rot:L,tag:"cover"})}let re=new ke;re.position.set(0,0,0),n.add(re);let xe=new nt(new gn(2.65,3.25,.82,8),he);xe.position.y=.41,xe.rotation.y=Math.PI/8,re.add(xe);let Ve=new nt(new gn(1.95,2.5,.35,8),N);Ve.position.y=.98,Ve.rotation.y=Math.PI/8,re.add(Ve);let st=new nt(new En(2.35,.06,6,64),ee(.25,1.9,2.8));st.rotation.x=Math.PI/2,st.position.y=1.17,re.add(st);let Jt=new nt(new En(2.72,.035,6,64),ee(2.8,1.55,.42));Jt.rotation.x=Math.PI/2,Jt.position.y=.82,re.add(Jt);let lt=new rn({color:732730,emissive:2611711,emissiveIntensity:2.8,metalness:.4,roughness:.15}),yt=new nt(new Xi(1.05,0),lt);yt.scale.set(.78,1.55,.78),yt.position.y=3.45,re.add(yt);let Mt=new nt(new Xi(.48,0),ee(1.6,2.6,3));Mt.scale.set(.8,1.5,.8),Mt.position.y=3.45,re.add(Mt);let we=new ke;we.position.y=3.45,re.add(we);let Ke=[[1.55,.035,.4,0,.2],[1.9,.045,-.6,.5,0],[2.25,.028,.2,-.7,.6]],Be=[ee(2.7,1.65,.5),ee(.3,1.9,2.8),ee(2.4,.55,1.2)];Ke.forEach(([de,F,ct,xt,g],M)=>{let b=new nt(new En(de,F,6,72),Be[M]);b.rotation.set(ct,g,xt),b.userData.baseRot=b.rotation.clone(),we.add(b),i.push({obj:b,kind:"halo",speed:[.35,-.27,.21][M]})});let Qe=new rn({color:1780538,emissive:2873855,emissiveIntensity:1.2,metalness:.8,roughness:.25});for(let de=0;de<5;de++){let F=new nt(new Go(.17,0),de%2?Be[0]:Qe);F.position.set(Math.cos(de*1.256)*1.35,0,Math.sin(de*1.256)*1.35),we.add(F)}let Fe=new nt(new gn(.55,1.25,60,24,1,!0),new yn({uniforms:{uTime:{value:0},uPower:{value:.55},uColor:{value:Q(.25,.9,1.25)}},vertexShader:oM,fragmentShader:aM,transparent:!0,blending:un,depthWrite:!1,side:Mn,fog:!1}));Fe.position.y=30.2,re.add(Fe);let _t=new Bi(4839679,150,Tn*1.6,2);_t.position.set(0,3.6,0),re.add(_t);let at=new Bi(16753226,30,Tn*.7,2);at.position.set(0,1.6,0),re.add(at),a.push({kind:"circle",x:0,z:0,r:2.85,h:5.5,tag:"core"});for(let de=0;de<12;de++){let F=(15+de*30)*Math.PI/180,ct=Tn*.844,xt=Math.cos(F)*ct,g=Math.sin(F)*ct;r.push(new D(xt,0,g));let M=new ke;M.position.set(xt,0,g),M.lookAt(0,0,0);let b=new Ne(2.3,.45,3.2),L=new Cn({color:b.clone(),transparent:!0,opacity:.4,blending:un,depthWrite:!1}),U=new nt(new En(1.42,.075,6,48),L);U.position.y=2.25,M.add(U);let ie=new Cn({color:b.clone().multiplyScalar(.75),transparent:!0,opacity:.3,blending:un,depthWrite:!1}),le=new nt(new En(1.05,.035,6,40),ie);le.position.set(0,2.25,.04),M.add(le);let Me=new yn({uniforms:{uTime:{value:0},uFlash:{value:0},uColor:{value:b.clone()}},vertexShader:uM,fragmentShader:hM,transparent:!0,blending:un,depthWrite:!1,side:Mn,fog:!1}),ge=new nt(new Ni(1.36,40),Me);ge.position.y=2.25,M.add(ge);let ce=new Cn({color:b.clone(),transparent:!0,opacity:.35,blending:un,depthWrite:!1}),ue=new nt(new En(1.5,.04,6,48),ce);ue.rotation.x=Math.PI/2,ue.position.y=.07,M.add(ue);for(let _e of[-1.7,1.7]){let w=new nt(new Fn(.16,2.6,.4),N);w.position.set(_e,1.4,0),M.add(w)}n.add(M),s.push({group:M,ring:U,ring2:le,disc:ge,discMat:Me,ringMat:L,ringMat2:ie,groundRing:ue,groundMat:ce,flash:0,phase:de*.8,alt:de%2})}let Dt=new ke,kt=new rn({color:461846,metalness:.9,roughness:.5,emissive:531494,emissiveIntensity:.6}),Xt=ee(.1,1,1.5),j=[[86,4.5,1.15,0,2.4,34],[97,2,.8,2.4,-5,26],[108,-7.5,1.35,4.2,2,30]];for(let[de,F,ct,xt,g,M]of j){let b=new nt(new En(de,ct,6,96,g*Math.PI/180),kt);b.rotation.x=Math.PI/2,b.rotation.z=0;let L=new ke;L.rotation.y=xt,L.position.y=F,b.rotation.z=0,L.add(b);let U=new nt(new En(de-ct*.65,.06,4,80,g*Math.PI/180),Xt);U.rotation.x=Math.PI/2,L.add(U),U.position.y=.05,Dt.add(L)}n.add(Dt);let _n=new ke;n.add(_n);let Tt=new rn({color:461588,metalness:.82,roughness:.55}),on=ee(.12,1.2,1.7),$e=ee(1.8,.85,.3);for(let de=0;de<16;de++){let F=t()*dn,ct=Tn+22+t()*95,xt=10+t()*46,g=2.2+t()*5,M=-16+(de<9?t()*30:t()*56),b=new ke;b.position.set(Math.cos(F)*ct,M,Math.sin(F)*ct),b.rotation.y=t()*dn,b.rotation.z=(t()-.5)*.35;let L=new nt(new gn(g*.38,g*.72,xt,4,1),Tt);L.rotation.y=Math.PI/4,b.add(L);let U=new nt(new mi(g*.38,xt*.28,4),Tt);if(U.position.y=xt*.64,U.rotation.y=Math.PI/4,b.add(U),de%2===0){let ie=new nt(new Fn(.14,xt*.55,.14),de%4===0?on:$e);ie.position.set(0,-xt*.1,g*.52),b.add(ie)}else{let ie=new nt(new En(g*.55,.1,4,16),on);ie.rotation.x=Math.PI/2,ie.position.y=xt*.18,b.add(ie)}_n.add(b)}for(let de=0;de<28;de++){let F=t()*dn,ct=Tn+3+t()*30,xt=.4+t()*1.6,g=new nt(new Po(xt,0),Tt);g.position.set(Math.cos(F)*ct,-3-t()*12,Math.sin(F)*ct),g.rotation.set(t()*3,t()*3,t()*3),_n.add(g)}let ln=560,gt=new Float32Array(ln*3),bt=new Float32Array(ln);for(let de=0;de<ln;de++){let F=t()*dn,ct=4+Math.sqrt(t())*(Tn*1.2);gt[de*3]=Math.cos(F)*ct,gt[de*3+1]=.3+t()*17,gt[de*3+2]=Math.sin(F)*ct,bt[de]=t()}let B=new mn;B.setAttribute("position",new In(gt,3)),B.setAttribute("aSeed",new In(bt,1));let I=new yn({uniforms:{uTime:{value:0},uColor:{value:new Ne(.35,.85,1)},uPixelRatio:{value:Math.min(e.getPixelRatio(),2)}},vertexShader:`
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
    `,transparent:!0,blending:un,depthWrite:!1,fog:!1}),pe=new $s(B,I);pe.frustumCulled=!1,n.add(pe);let Ae=new Gn,Re=new D(0,1,0),Ye=new D,Xe=new D;function fe(de,F,ct,xt){if(!xt.length)return null;let g=new ws(F,ct,xt.length);for(let M=0;M<xt.length;M++){let b=xt[M];Ae.position.set(b.x||0,b.y||0,b.z||0),Ae.rotation.set(b.rx||0,b.ry||0,b.rz||0);let L=b.s??1;Ae.scale.set(b.sx??L,b.sy??L,b.sz??L),Ae.updateMatrix(),g.setMatrixAt(M,Ae.matrix)}return g.instanceMatrix.needsUpdate=!0,g.frustumCulled=!1,de.add(g),g}function Se(de,F,ct,xt,g,M,b,L){let U=ml(L),ie=new Float32Array(F*3),le=new Float32Array(F);for(let ue=0;ue<F;ue++){let _e=U()*dn,w=ct+Math.sqrt(U())*(xt-ct);ie[ue*3]=Math.cos(_e)*w,ie[ue*3+1]=g+U()*(M-g),ie[ue*3+2]=Math.sin(_e)*w,le[ue]=U()}let Me=new mn;Me.setAttribute("position",new In(ie,3)),Me.setAttribute("aSeed",new In(le,1));let ge=new yn({uniforms:{uTime:{value:0},uColor:{value:new Ne(b[0],b[1],b[2])}},vertexShader:pM,fragmentShader:mM,transparent:!0,blending:un,depthWrite:!1,fog:!1}),ce=new $s(Me,ge);return ce.frustumCulled=!1,de.add(ce),ge}function Je(){let de=new ke;de.visible=!1;let F=ml(453431309),ct=new rn({color:2761780,roughness:.92,metalness:.08,emissive:1574153,emissiveIntensity:.75,flatShading:!0,fog:!1}),xt=new rn({color:1183514,roughness:.9,metalness:.12,emissive:852743,emissiveIntensity:.6,flatShading:!0,fog:!1}),g=new rn({color:1775394,roughness:.5,metalness:.8,emissive:2492432,emissiveIntensity:.5,fog:!1}),M=new rn({color:1445913,roughness:.95,metalness:0,emissive:1180682,emissiveIntensity:.5,fog:!1}),b=new Cn({color:591375,fog:!1}),L=ee(2.8,.85,.3),U=ee(2.6,.3,.22),ie=ee(1.4,.25,.5),le=new Si,Me=.85,ge=2.85;le.moveTo(-Me,0),le.lineTo(-Me,ge-Me),le.absarc(0,ge-Me,Me,Math.PI,0,!0),le.lineTo(Me,0),le.closePath();let ce=new Cs(le,{depth:.38,bevelEnabled:!1,curveSegments:10});ce.translate(0,0,-.19);let ue=[];for(let Ct=0;Ct<84;Ct++){let ft=F()*dn,en=49.5+Math.pow(F(),.8)*17,Ht=.8+F()*.9;ue.push({x:Math.cos(ft)*en,y:-.25,z:Math.sin(ft)*en,ry:-ft-Math.PI/2+(F()-.5)*.7,rx:(F()-.5)*.18,rz:(F()-.5)*.42,sx:Ht*(.85+F()*.3),sy:Ht*(.85+F()*.5),sz:Ht})}fe(de,ce,ct,ue);let _e=new Si;_e.moveTo(-.17,0),_e.lineTo(-.17,1.55),_e.lineTo(-.62,1.55),_e.lineTo(-.62,1.9),_e.lineTo(-.17,1.9),_e.lineTo(-.17,2.65),_e.lineTo(.17,2.65),_e.lineTo(.17,1.9),_e.lineTo(.62,1.9),_e.lineTo(.62,1.55),_e.lineTo(.17,1.55),_e.lineTo(.17,0),_e.closePath();let w=new Cs(_e,{depth:.22,bevelEnabled:!1});w.translate(0,0,-.11);let O=[];for(let Ct=0;Ct<26;Ct++){let ft=F()*dn,en=50.5+F()*16,Ht=1+F()*.8;O.push({x:Math.cos(ft)*en,y:-.25,z:Math.sin(ft)*en,ry:-ft-Math.PI/2+(F()-.5)*.7,rx:(F()-.5)*.2,rz:(F()-.5)*.52,s:Ht})}fe(de,w,xt,O);let X=new Fn(1,1,1);X.translate(0,.5,0);let K=[];for(let Ct=0;Ct<10;Ct++){let ft=F()*dn,en=58+F()*16;K.push({x:Math.cos(ft)*en,y:-.4,z:Math.sin(ft)*en,ry:-ft-Math.PI/2+(F()-.5)*.5,rz:(F()-.5)*.12,sx:4.2+F()*2.2,sy:3.4+F()*1.8,sz:4.2+F()*2})}fe(de,X,xt,K);let J=[];for(let Ct=0;Ct<15;Ct++){let ft=F()*dn,en=53+F()*25,Ht=new D(Math.cos(ft)*en,-.6,Math.sin(ft)*en),xn=5+F()*5,It=F()*dn,fn=.12+F()*.32,wn=new D(Math.sin(fn)*Math.cos(It),1,Math.sin(fn)*Math.sin(It)).normalize(),Qt=(sn,An,jn,Ci,Ws)=>{let xr=sn.clone().addScaledVector(An,jn);if(J.push({a:sn,b:xr,r:Ci}),Ws<=0)return;let Wr=Ws>=2?F()<.6?3:2:F()<.5?2:1;for(let xs=0;xs<Wr;xs++){let Cl=new D(F()-.5,F()*.4,F()-.5).normalize(),yr=An.clone().applyAxisAngle(Cl,.5+F()*.55);yr.y=Math.abs(yr.y)*.8+.28,yr.normalize(),Qt(xr,yr,jn*(.62+F()*.16),Ci*(.62+F()*.12),Ws-1)}};Qt(Ht,wn,xn*.55,.38+F()*.22,3)}let Ee=new gn(.5,1,1,5,1,!0),We=new ws(Ee,M,J.length);for(let Ct=0;Ct<J.length;Ct++){let ft=J[Ct];Xe.subVectors(ft.b,ft.a);let en=Xe.length();Ye.addVectors(ft.a,ft.b).multiplyScalar(.5),Xe.multiplyScalar(1/en),Ae.position.copy(Ye),Ae.quaternion.setFromUnitVectors(Re,Xe),Ae.scale.set(ft.r,en,ft.r),Ae.updateMatrix(),We.setMatrixAt(Ct,Ae.matrix)}We.instanceMatrix.needsUpdate=!0,We.frustumCulled=!1,de.add(We);let Ie=[],Te=66;for(let Ct=0;Ct<Te;Ct++){if(F()<.2)continue;let ft=Ct/Te*dn+(F()-.5)*.02,en=47.6+(F()-.5)*.5,Ht=Math.cos(ft)*en,xn=Math.sin(ft)*en,It=-Math.sin(ft),fn=Math.cos(ft),wn=dn*en/Te*.96,Qt=-ft-Math.PI/2,sn=2.3+F()*.7,An=(F()-.5)*.22;for(let jn of[-.47,.47])Ie.push({x:Ht+It*jn*wn,y:(sn+.6)*.5,z:xn+fn*jn*wn,ry:Qt,rz:An,sx:.24,sy:sn+.6,sz:.24});for(let jn of[-.3,-.1,.1,.3])Ie.push({x:Ht+It*jn*wn,y:sn*.5,z:xn+fn*jn*wn,ry:Qt,rz:An*.5,sx:.11,sy:sn,sz:.11});for(let jn of[sn*.34,sn*.78])Ie.push({x:Ht,y:jn,z:xn,ry:Qt,rz:An*.3,sx:wn,sy:.1,sz:.12})}fe(de,new Fn(1,1,1),g,Ie);let De=new Si,He=3,ut=5.2,Ze=10.4,je=.62;De.moveTo(-He,0),De.lineTo(-He,ut),De.quadraticCurveTo(-He,Ze-1.6,0,Ze),De.quadraticCurveTo(He,Ze-1.6,He,ut),De.lineTo(He,0),De.lineTo(He-je,0),De.lineTo(He-je,ut),De.quadraticCurveTo(He-je,Ze-1.6-je,0,Ze-je),De.quadraticCurveTo(-He+je,Ze-1.6-je,-He+je,ut),De.lineTo(-He+je,0),De.closePath();let tn=new Cs(De,{depth:.7,bevelEnabled:!1,curveSegments:10});tn.translate(0,0,-.35);let Yt=new rn({color:2301228,roughness:.92,metalness:.08,emissive:2229770,emissiveIntensity:.8,flatShading:!0,fog:!1}),$t=[];for(let Ct=0;Ct<14;Ct++){let ft=Ct/14*dn+(F()-.5)*.2,en=62+F()*16,Ht=1+F()*.7;$t.push({x:Math.cos(ft)*en,y:-.5,z:Math.sin(ft)*en,ry:-ft-Math.PI/2+(F()-.5)*.25,rz:(F()-.5)*.1,sx:Ht,sy:Ht*(.9+F()*.25),sz:Ht})}fe(de,tn,Yt,$t);let Sn=(Ct,ft,en)=>{let Ht=new ke,xn=(sn,An,jn,Ci,Ws,xr,Wr)=>{let xs=new nt(new Fn(sn,An,jn),Wr);return xs.position.set(Ci,Ws,xr),Ht.add(xs),xs};xn(20,26,14,0,13,0,b),xn(8,18,20,-14,9,2,b),xn(8,18,20,14,9,2,b),xn(8,46,8,-14,23,-2,b),xn(8,46,8,14,23,-2,b);let It=new mi(6.2,18,4);for(let sn of[-14,14]){let An=new nt(It,b);An.position.set(sn,55,-2),An.rotation.y=Math.PI/4,Ht.add(An)}let fn=new nt(new mi(6.5,16,4),b);fn.position.set(0,34,0),fn.rotation.y=Math.PI/4,Ht.add(fn);let wn=new nt(new Ni(3.4,24),U);wn.position.set(0,17,7.1),Ht.add(wn);let Qt=new nt(new En(3.7,.35,6,24),b);return Qt.position.set(0,17,7.2),Ht.add(Qt),xn(1.6,6.5,.4,-14,30,2.2,ie),xn(1.6,6.5,.4,14,30,2.2,ie),xn(1.6,5,.4,-14,16,2.2,ie),xn(1.6,5,.4,14,16,2.2,ie),xn(3.6,6.5,.4,0,3.4,7.2,ie),Ht.position.set(Math.cos(ft)*Ct,0,Math.sin(ft)*Ct),Ht.rotation.y=-ft-Math.PI/2,Ht.scale.setScalar(en),Ht};de.add(Sn(112,.85,1.25)),de.add(Sn(128,4.15,1.4));let ot=[],kn=[];for(let Ct=0;Ct<30;Ct++){let ft=Ct/30*dn+(F()-.5)*.12,en=48.2+F()*2.4,Ht=Math.cos(ft)*en,xn=Math.sin(ft)*en,It=2.6+F()*.9;ot.push({x:Ht,y:It*.5,z:xn,ry:-ft,sx:.18,sy:It,sz:.18}),kn.push({x:Ht,y:It+.25,z:xn,s:.26+F()*.1,ry:F()*dn})}fe(de,new Fn(1,1,1),g,ot),fe(de,new Xi(1,0),L,kn);let nn=Se(de,130,46.5,86,.6,16,[1,.34,.16],19226);return de.userData.animate=Ct=>{nn.uniforms.uTime.value=Ct;let ft=.74+.26*Math.sin(Ct*5.1)*Math.sin(Ct*1.7+1.2);L.color.setRGB(2.8*ft,.85*ft,.3*ft);let en=.82+.18*Math.sin(Ct*1.3+.5);U.color.setRGB(2.6*en,.3*en,.22*en)},de}function Y(){let de=new ke;de.visible=!1;let F=ml(700757),ct=new rn({color:7035974,roughness:.85,metalness:.05,emissive:2371599,emissiveIntensity:.7,flatShading:!0,fog:!1}),xt=new rn({color:8007208,roughness:.8,metalness:.05,emissive:3411980,emissiveIntensity:.8,flatShading:!0,fog:!1}),g=new rn({color:3818532,roughness:.75,metalness:.08,emissive:1845772,emissiveIntensity:.8,flatShading:!0,fog:!1}),M=new rn({color:2369055,roughness:.45,metalness:.75,emissive:857610,emissiveIntensity:.6,fog:!1}),b=new Rs([new D(0,0,0),new D(.5,5,1),new D(-.4,11,2.6),new D(.3,17,4.8),new D(-.2,22,7.6),new D(.4,25,10.5)]),L=new Qs(b,22,.95,7,!1),U=[],ie=[];for(let Te=0;Te<24;Te++){let De=Te/24*dn+(F()-.5)*.2,He=57+F()*19,ut=.7+F()*.65,Ze={x:Math.cos(De)*He,y:-.8,z:Math.sin(De)*He,ry:-De-Math.PI/2+(F()-.5)*.3,rz:(F()-.5)*.12,sx:ut,sy:ut*(.85+F()*.3),sz:ut};Te%3===0?ie.push(Ze):U.push(Ze)}fe(de,L,ct,U),fe(de,L,xt,ie);let le=new Rs([new D(0,0,0),new D(.6,2.6,.3),new D(-.5,5.4,.9),new D(.7,8.2,.5),new D(.1,10.6,1.5),new D(1.1,12.2,2.6),new D(2.4,12.9,3)]),Me=new Qs(le,26,.62,6,!1),ge=26,ce=new ws(Me,g,ge);ce.instanceMatrix.setUsage(Zi),ce.frustumCulled=!1;let ue=[];for(let Te=0;Te<ge;Te++){let De=Te/ge*dn+(F()-.5)*.18,He=50.5+F()*16;ue.push({x:Math.cos(De)*He,z:Math.sin(De)*He,ry:-De-Math.PI/2+(F()-.5)*.4,s:.75+F()*.9,phase:F()*dn,speed:.5+F()*.6,amp:.05+F()*.08})}de.add(ce);function _e(Te){for(let De=0;De<ue.length;De++){let He=ue[De],ut=Math.sin(Te*He.speed+He.phase)*He.amp,Ze=Math.cos(Te*He.speed*.7+He.phase*1.7)*He.amp*.7;Ae.position.set(He.x,-.8,He.z),Ae.rotation.set(Ze,He.ry,ut),Ae.scale.set(He.s,He.s*1.05,He.s),Ae.updateMatrix(),ce.setMatrixAt(De,Ae.matrix)}ce.instanceMatrix.needsUpdate=!0}_e(0);let w=[];for(let Te=0;Te<13;Te++){let De=F()*dn,He=47.5+F()*14,ut=24+F()*16,Ze=7+F()*16,je=Math.floor(Ze/.82),tn=(F()-.5)*.14,Yt=(F()-.5)*.14;for(let $t=0;$t<je;$t++){let Sn=ut-$t*.82;w.push({x:Math.cos(De)*He+tn*(ut-Sn),y:Sn,z:Math.sin(De)*He+Yt*(ut-Sn),rx:F()*.2-.1,ry:($t%2===0?0:Math.PI/2)+De,rz:F()*.2-.1,s:.85+F()*.3})}}fe(de,new En(.42,.11,5,9),M,w);let O=new Fi(1,32,22),X=[],K=[[.55,100,30,11,[.8,.82,.34],[.42,1,.24]],[1.75,122,36,14,[.76,.8,.3],[.5,1,.2]],[2.95,108,26,10,[.82,.84,.36],[.36,.95,.22]],[4.05,132,40,15,[.78,.8,.32],[.46,1,.26]],[5.3,112,32,12,[.8,.83,.34],[.4,1,.22]]];for(let[Te,De,He,ut,Ze,je]of K){let tn=new yn({uniforms:{uTime:{value:0},uLook:{value:new D(0,0,1)},uBlink:{value:0},uSclera:{value:new Ne(Ze[0],Ze[1],Ze[2])},uIris:{value:new Ne(je[0],je[1],je[2])},uPupil:{value:new Ne(.015,.04,.01)}},vertexShader:dM,fragmentShader:fM}),Yt=new nt(O,tn);Yt.position.set(Math.cos(Te)*De,He,Math.sin(Te)*De),Yt.scale.set(ut,ut*.96,ut),Yt.frustumCulled=!1,de.add(Yt),X.push({mesh:Yt,mat:tn,phase:X.length*1.7+.4})}let J=new D,Ee=new D;function We(Te,De){J.set(De.x,1.7,De.z);for(let He=0;He<X.length;He++){let ut=X[He];Ee.subVectors(J,ut.mesh.position).normalize(),Ee.x+=Math.sin(Te*.7+ut.phase)*.12,Ee.y+=Math.sin(Te*.5+ut.phase*2.1)*.06,Ee.normalize(),ut.mat.uniforms.uLook.value.copy(Ee),ut.mat.uniforms.uTime.value=Te;let Ze=Math.sin(Te*.62+ut.phase),je=Ze>.965?(Ze-.965)/.035:0;je=je*je*(3-2*je),ut.mat.uniforms.uBlink.value=je}}let Ie=Se(de,150,46,92,.8,20,[.62,.95,.3],30634);return de.userData.animate=(Te,De,He)=>{Ie.uniforms.uTime.value=Te,_e(Te),We(Te,He),ct.emissiveIntensity=.62+.22*Math.sin(Te*.8),xt.emissiveIntensity=.72+.28*Math.sin(Te*1.1+1)},de}function ve(){let de=new ke;de.visible=!1;let F=ml(10120961),ct=new rn({color:1779756,roughness:.9,metalness:.08,emissive:660760,emissiveIntensity:.55,flatShading:!0,fog:!1}),xt=new rn({color:2898493,roughness:.88,metalness:.1,emissive:1055774,emissiveIntensity:.5,flatShading:!0,fog:!1}),g=new rn({color:5905426,roughness:.8,metalness:.12,emissive:2754564,emissiveIntensity:.65,flatShading:!0,fog:!1}),M=new rn({color:1121312,roughness:.82,metalness:.18,emissive:463638,emissiveIntensity:.45,flatShading:!0,fog:!1}),b=new rn({color:2890772,roughness:.9,metalness:.05,emissive:1378822,emissiveIntensity:.5,flatShading:!0,fog:!1}),L=new rn({color:2634294,roughness:.95,metalness:.02,emissive:922646,emissiveIntensity:.5,flatShading:!0,fog:!1}),U=new rn({color:4871767,roughness:.9,metalness:.05,emissive:1318174,emissiveIntensity:.45,flatShading:!0,fog:!1}),ie=new rn({color:1522220,roughness:.95,metalness:.02,emissive:662806,emissiveIntensity:.55,flatShading:!0,fog:!1}),le=new rn({color:4020782,roughness:.85,metalness:.02,emissive:1648655,emissiveIntensity:.55,flatShading:!0,fog:!1}),Me=new rn({color:8003344,roughness:.68,metalness:0,emissive:16738848,emissiveIntensity:1.5,flatShading:!0,fog:!1}),ge=ee(2.9,1.85,.72,{fog:!1}),ce=ee(2.5,1.45,.48,{fog:!1}),ue=ee(2.4,1.55,.55,{fog:!1}),_e=ee(1.7,.28,.14,{fog:!1}),w=ee(2.2,.9,.3,{fog:!1}),O=[{a:Math.PI/2,rad:56},{a:Math.PI*1.18,rad:62},{a:Math.PI*1.82,rad:59}],X=(tt,dt,vt)=>{let Bt=Math.cos(tt.a)*tt.rad,Vt=Math.sin(tt.a)*tt.rad,Ft=-tt.a-Math.PI/2,St=Math.cos(Ft)*dt+Math.sin(Ft)*vt,Xn=-Math.sin(Ft)*dt+Math.cos(Ft)*vt;return{x:Bt+St,z:Vt+Xn,ry:Ft}},K=new Si;K.moveTo(-.64,.46),K.quadraticCurveTo(-.5,.38,-.44,.44),K.quadraticCurveTo(-.2,.68,0,.92),K.quadraticCurveTo(.2,.68,.44,.44),K.quadraticCurveTo(.5,.38,.64,.46),K.quadraticCurveTo(.6,.36,.5,.34),K.lineTo(-.5,.34),K.quadraticCurveTo(-.6,.36,-.64,.46),K.closePath();let J=new Cs(K,{depth:1,bevelEnabled:!1,curveSegments:6});J.translate(0,0,-.5);let Ee=[],We=[],Ie=[],Te=[],De=[],He=[],ut=[[-3.2,10.6],[3.2,10.6],[-6.6,8.4],[6.6,8.4]],Ze=[[0,6.3,7.4,.5,.55],[0,9,7.9,.5,.55],[0,10.25,8.7,.34,.6],[-4.95,6.6,4.1,.36,.48],[4.95,6.6,4.1,.36,.48],[-4.95,7.9,4.1,.34,.46],[4.95,7.9,4.1,.34,.46],[0,4.55,13.8,.42,.55]];for(let tt of O){for(let[Vt,Ft]of ut){let St=X(tt,Vt,0);Ee.push({x:St.x,y:Ft/2-.15,z:St.z,ry:St.ry,sx:.62,sy:Ft,sz:.62}),We.push({x:St.x,y:.25,z:St.z,ry:St.ry,sx:1.15,sy:.5,sz:1.15})}for(let[Vt,Ft,St,Xn,hi]of Ze){let Yn=X(tt,Vt,0);Ie.push({x:Yn.x,y:Ft,z:Yn.z,ry:Yn.ry,sx:St,sy:Xn,sz:hi})}let dt=X(tt,0,0);Te.push({x:dt.x,y:9.95,z:dt.z,ry:dt.ry,sx:9.8,sy:2.1,sz:3.2});for(let Vt of[-4.95,4.95]){let Ft=X(tt,Vt,0);Te.push({x:Ft.x,y:7.8,z:Ft.z,ry:Ft.ry,sx:5.2,sy:1.7,sz:2.5})}let vt=X(tt,0,.36);De.push({x:vt.x,y:7.62,z:vt.z,ry:vt.ry,sx:3.1,sy:1.15,sz:.18});let Bt=X(tt,0,.48);He.push({x:Bt.x,y:7.62,z:Bt.z,ry:Bt.ry,sx:2.7,sy:.8,sz:.16})}let je=new Fn(1,1,1);fe(de,je,g,Ee),fe(de,je,ct,We),fe(de,je,b,Ie),fe(de,J,M,Te),fe(de,je,xt,De),fe(de,je,ue,He);let tn=[],Yt=[],$t=[],Sn=[],ot=30;for(let tt=0;tt<ot;tt++){let dt=tt/ot*dn+(F()-.5)*.1,vt=48.6+F()*1.8,Bt=Math.cos(dt)*vt,Vt=Math.sin(dt)*vt,Ft=-dt+(F()-.5)*.2,St=.9+F()*.25;tn.push({x:Bt,y:.16*St,z:Vt,ry:Ft,sx:.95*St,sy:.32*St,sz:.95*St}),tn.push({x:Bt,y:2.52*St,z:Vt,ry:Ft,sx:.7*St,sy:.62*St,sz:.7*St}),Yt.push({x:Bt,y:1.25*St,z:Vt,ry:Ft,sx:.15*St,sy:2*St,sz:.15*St}),$t.push({x:Bt,y:2.52*St,z:Vt,ry:Ft,sx:.74*St,sy:.4*St,sz:.48*St}),Sn.push({x:Bt,y:3.06*St,z:Vt,ry:Ft+Math.PI/4,sx:1.22*St,sy:.55*St,sz:1.22*St})}fe(de,je,xt,tn),fe(de,new gn(.85,1,1,6),ct,Yt),fe(de,je,ge,$t),fe(de,new mi(1,1,4),M,Sn);let kn=[],nn=[],Ct=[],ft=12;for(let tt=0;tt<ft;tt++){let dt=tt/ft*dn+.16,vt=49.2+F()*1.2,Bt=Math.cos(dt)*vt,Vt=Math.sin(dt)*vt,Ft=-dt-Math.PI/2,St=5.4+F()*.9;kn.push({x:Bt,y:St/2,z:Vt,ry:Ft,sx:.16,sy:St,sz:.16}),nn.push({x:Bt,y:St-.18,z:Vt,ry:Ft,sx:1.8,sy:.13,sz:.13});let Xn=-Math.sin(dt),hi=Math.cos(dt);for(let Yn of[-.68,.68])Ct.push({x:Bt+Xn*Yn,y:St-.28,z:Vt+hi*Yn,ry:dt+(F()-.5)*.2,s:.95+F()*.25,phase:F()*dn,speed:.65+F()*.5,amp:.05+F()*.07})}for(let tt of O)for(let dt of[-2.1,2.1]){let vt=X(tt,dt,.25);Ct.push({x:vt.x,y:10.08,z:vt.z,ry:vt.ry,s:1.15+F()*.2,phase:F()*dn,speed:.55+F()*.4,amp:.05+F()*.05})}fe(de,new gn(.7,1,1,6),b,kn),fe(de,je,b,nn);let en=new ko([new Ce(.1,0),new Ce(.14,-.05),new Ce(.3,-.16),new Ce(.42,-.38),new Ce(.4,-.62),new Ce(.26,-.82),new Ce(.1,-.92),new Ce(0,-.95)],12),Ht=new ws(en,Me,Ct.length);Ht.instanceMatrix.setUsage(Zi),Ht.frustumCulled=!1,de.add(Ht);function xn(tt){for(let dt=0;dt<Ct.length;dt++){let vt=Ct[dt],Bt=Math.sin(tt*vt.speed+vt.phase)*vt.amp,Vt=Math.cos(tt*vt.speed*.73+vt.phase*1.7)*vt.amp*.7;Ae.position.set(vt.x,vt.y,vt.z),Ae.rotation.set(Vt,vt.ry,Bt),Ae.scale.set(vt.s,vt.s,vt.s),Ae.updateMatrix(),Ht.setMatrixAt(dt,Ae.matrix)}Ht.instanceMatrix.needsUpdate=!0}xn(0);let It=[],fn=[],wn=(tt,dt,vt,Bt,Vt)=>{let Ft=tt.clone().addScaledVector(dt,vt);if(It.push({a:tt,b:Ft,r:Bt}),Vt<=0){fn.push({x:Ft.x,y:Ft.y+.2,z:Ft.z,s:1.1+F()*.9});return}Vt<=1&&fn.push({x:Ft.x,y:Ft.y+.2,z:Ft.z,s:1.5+F()*1.1});let St=Vt>=2?3:2;for(let Xn=0;Xn<St;Xn++){let hi=new D(F()-.5,F()*.4,F()-.5).normalize(),Yn=dt.clone().applyAxisAngle(hi,.55+F()*.55);Yn.y=Math.abs(Yn.y)*.6+.35,Yn.normalize(),wn(Ft,Yn,vt*(.6+F()*.16),Bt*(.6+F()*.12),Vt-1)}};for(let tt=0;tt<9;tt++){let dt=tt/9*dn+(F()-.5)*.5,vt=55+F()*25,Bt=new D(Math.cos(dt)*vt,-.5,Math.sin(dt)*vt),Vt=5+F()*3,Ft=F()*dn,St=.15+F()*.35,Xn=new D(Math.sin(St)*Math.cos(Ft),1,Math.sin(St)*Math.sin(Ft)).normalize();wn(Bt,Xn,Vt*.42,.36+F()*.16,3)}let Qt=new ws(new gn(.5,1,1,5,1,!0),b,It.length);for(let tt=0;tt<It.length;tt++){let dt=It[tt];Xe.subVectors(dt.b,dt.a);let vt=Xe.length();Ye.addVectors(dt.a,dt.b).multiplyScalar(.5),Xe.multiplyScalar(1/vt),Ae.position.copy(Ye),Ae.quaternion.setFromUnitVectors(Re,Xe),Ae.scale.set(dt.r,vt,dt.r),Ae.updateMatrix(),Qt.setMatrixAt(tt,Ae.matrix)}Qt.instanceMatrix.needsUpdate=!0,Qt.frustumCulled=!1,de.add(Qt);let sn=[];for(let tt of fn)sn.push({x:tt.x,y:tt.y,z:tt.z,ry:F()*dn,sx:tt.s,sy:tt.s*.42,sz:tt.s});fe(de,new Ui(1,0),ie,sn);let An=[],jn=[];for(let tt=0;tt<6;tt++){let dt=tt/6*dn+.4+(F()-.5)*.4,vt=51+F()*13,Bt=Math.cos(dt)*vt,Vt=Math.sin(dt)*vt,Ft=7+Math.floor(F()*4);for(let St=0;St<Ft;St++){let Xn=Bt+(F()-.5)*2.6,hi=Vt+(F()-.5)*2.6,Yn=6.5+F()*3.6;An.push({x:Xn,y:-.4+Yn/2,z:hi,rx:(F()-.5)*.09,ry:F()*dn,rz:(F()-.5)*.09,sx:.055+F()*.035,sy:Yn,sz:.055+F()*.035});for(let qr=0;qr<3;qr++)jn.push({x:Xn+(F()-.5)*.9,y:-.4+Yn*(.72+qr*.11),z:hi+(F()-.5)*.9,ry:F()*dn,rz:(F()-.5)*.4,sx:.45+F()*.3,sy:.1+F()*.06,sz:.85+F()*.45})}}fe(de,new gn(1,1,1,5),le,An),fe(de,new Ui(1,0),le,jn);let Ci=new Si;Ci.moveTo(-.85,0),Ci.lineTo(-.85,2.1),Ci.quadraticCurveTo(-.85,2.65,0,2.85),Ci.quadraticCurveTo(.85,2.65,.85,2.1),Ci.lineTo(.85,0),Ci.closePath();let Ws=new Cs(Ci,{depth:.26,bevelEnabled:!1,curveSegments:6});Ws.translate(0,0,-.13);let xr=[],Wr=[];for(let tt=0;tt<16;tt++){let dt=tt/16*dn+(F()-.5)*.25,vt=51+F()*11,Bt=.9+F()*.6,Vt=Math.cos(dt)*vt,Ft=Math.sin(dt)*vt,St=-dt-Math.PI/2+(F()-.5)*.25;xr.push({x:Vt,y:-.3,z:Ft,ry:St,rz:(F()-.5)*.15,s:Bt}),Wr.push({x:Vt-Math.cos(dt)*.2,y:-.3+1.35*Bt,z:Ft-Math.sin(dt)*.2,ry:St,sx:.3*Bt,sy:1.15*Bt,sz:.08})}fe(de,Ws,xt,xr),fe(de,je,_e,Wr);let xs=[],Cl=[],yr=[],y0=[],v0=[],_0=[],Ja=O[0];for(let tt of[-8.6,8.6]){let dt=X(Ja,tt,2.6);xs.push({x:dt.x,y:.42,z:dt.z,ry:dt.ry,sx:1.55,sy:.84,sz:2.6}),Cl.push({x:dt.x,y:1.42,z:dt.z,ry:dt.ry,sx:.72,sy:.85,sz:1.15});let vt=X(Ja,tt,3.7);yr.push({x:vt.x,y:2.28,z:vt.z,ry:dt.ry,s:.62});let Bt=X(Ja,tt,3.45);y0.push({x:Bt.x,y:2.32,z:Bt.z,ry:dt.ry,s:.68});for(let[Vt,Ft]of[[-.38,3],[.38,3],[-.4,2.1],[.4,2.1]]){let St=X(Ja,tt+Vt,Ft);v0.push({x:St.x,y:.92,z:St.z,ry:dt.ry,sx:.18,sy:.82,sz:.2})}for(let Vt of[-.22,.22]){let Ft=X(Ja,tt+Vt,4.25);_0.push({x:Ft.x,y:2.34,z:Ft.z,ry:dt.ry,s:.075})}}let cu=new Fi(1,10,8);fe(de,je,xt,xs),fe(de,cu,U,Cl),fe(de,cu,U,yr),fe(de,new Ui(1,0),ct,y0),fe(de,je,U,v0),fe(de,cu,w,_0);let Gm=[{a:.72,rad:86,tiers:8,scale:1.15},{a:2.72,rad:96,tiers:7,scale:1.35},{a:4.72,rad:80,tiers:9,scale:1.05}],M0=[],b0=[],S0=[],E0=[];for(let tt of Gm){let dt=Math.cos(tt.a)*tt.rad,vt=Math.sin(tt.a)*tt.rad,Bt=tt.scale,Vt=-.6,Ft=2.6*Bt;for(let St=0;St<tt.tiers;St++){let Xn=Ft*Math.pow(.88,St),hi=2.5*Bt,Yn=1.25*Bt;M0.push({x:dt,y:Vt+hi/2,z:vt,sx:Xn,sy:hi,sz:Xn}),b0.push({x:dt,y:Vt+hi+Yn*.42,z:vt,sx:Xn*1.65,sy:Yn,sz:Xn*1.65});let qr=Xn*.93;for(let hu=0;hu<4;hu++){let uu=hu*Math.PI/2;S0.push({x:dt+Math.sin(uu)*qr,y:Vt+hi*.55,z:vt+Math.cos(uu)*qr,ry:uu,sx:.58*Bt,sy:hi*.45,sz:.16*Bt})}Vt+=hi+Yn*.6}E0.push({x:dt,y:Vt+1.4*Bt,z:vt,sx:.32*Bt,sy:2.8*Bt,sz:.32*Bt})}fe(de,new gn(.86,1,1,8),xt,M0),fe(de,new mi(1,1,8),M,b0),fe(de,je,ce,S0),fe(de,new mi(1,1,6),M,E0);let Vm=Se(de,120,46.5,84,.6,14,[1,.52,.2],39520);return de.userData.animate=tt=>{Vm.uniforms.uTime.value=tt,xn(tt);let dt=.8+.2*Math.sin(tt*4.1)*Math.sin(tt*1.6+.8);ge.color.setRGB(2.9*dt,1.85*dt,.72*dt);let vt=.86+.14*Math.sin(tt*2.3+.6);ce.color.setRGB(2.5*vt,1.45*vt,.48*vt);let Bt=.88+.12*Math.sin(tt*1.1+2);ue.color.setRGB(2.4*Bt,1.55*Bt,.55*Bt),_e.color.setRGB(1.7*(.9+.1*Math.sin(tt*1.7)),.28,.14),w.color.setRGB(2.2*(.8+.2*Math.sin(tt*2+.3)),.9,.3),Me.emissiveIntensity=1.35+.28*Math.sin(tt*3.2+.4)*Math.sin(tt*1.25)},de}h=ve(),u=Je(),d=Y(),n.add(h),n.add(u),n.add(d);let ae={time:0,boss:0,bossTarget:0,victory:0,victoryTarget:0,power:1,powerTarget:1},Ue=new Ne,Oe=new Ne(2611711),qe=new Ne(16725596),ht=new Ne(16761946),Rt=new Ne(.16,1.6,2.4),ze=new Ne(2.4,.5,.85),mt=new Ne(2.6,1.8,.6),Nt=[new Ne(2.3,.45,3.2),new Ne(2.3,.45,3.2)],Le=(de,F)=>de.setRGB(F[0],F[1],F[2]);function cn(){let de=ae.boss>.01||ae.victory>.01;for(let F of s)Ue.copy(Nt[F.alt]),ae.boss>.01&&Ue.setRGB(1.6+1.2*ae.boss,.25,.9+.8*ae.boss),ae.victory>.01&&Ue.setRGB(1.6,1.1,.5),F.ringMat.color.copy(Ue),F.groundMat.color.copy(Ue),F.ringMat2.color.copy(Ue),de||F.ringMat2.color.multiplyScalar(.75),F.discMat.uniforms.uColor.value.copy(Ue)}function Dn(de){de=de===1?1:de===2?2:0;let F=gM[de];gr.stage=de,n.fog.color.setHex(F.fogColor),n.fog.density=F.fogDensity,n.environmentIntensity!==void 0&&(n.environmentIntensity=F.envIntensity),z.color.setHex(F.hemiSky),z.groundColor.setHex(F.hemiGround),z.intensity=F.hemiIntensity,G.color.setHex(F.ambientColor),G.intensity=F.ambientIntensity,W.color.setHex(F.sunColor),W.intensity=F.sunIntensity,v.set(F.lightDir[0],F.lightDir[1],F.lightDir[2]).normalize(),W.position.copy(v).multiplyScalar(80),$.color.setHex(F.rimColor),$.intensity=F.rimIntensity;let ct=C.uniforms;ct.uTheme.value=de,ct.uBodyDir.value.set(F.sky.bodyDir[0],F.sky.bodyDir[1],F.sky.bodyDir[2]).normalize(),ct.uBodyRadius.value=F.sky.bodyRadius,Le(ct.uBodyCol.value,F.sky.bodyCol),Le(ct.uBodyGlow.value,F.sky.bodyGlow),Le(ct.uSkyTop.value,F.sky.top),Le(ct.uSkyHorizon.value,F.sky.horizon),Le(ct.uHazeA.value,F.sky.hazeA),Le(ct.uHazeB.value,F.sky.hazeB),Le(ct.uHorizonGlow.value,F.sky.horizonGlow);let xt=y.uniforms;Le(xt.uDeep.value,F.giant.deep),Le(xt.uMid.value,F.giant.mid),Le(xt.uBand.value,F.giant.band),Le(xt.uVein.value,F.giant.vein),Le(xt.uRimCol.value,F.giant.rim);let g=me.uniforms;g.uTheme.value=de,Le(g.uBaseCol.value,F.floor.baseCol),Le(g.uBaseVar.value,F.floor.baseVar),Le(g.uBaseHi.value,F.floor.baseHi),Le(g.uGlowA.value,F.floor.glowA),Le(g.uGlowB.value,F.floor.glowB),Le(g.uGlowC.value,F.floor.glowC),Le(g.uAccent.value,F.floor.accent),Le(g.uCorePool.value,F.floor.corePool),Le(g.uPlayerGlow.value,F.floor.playerGlow),Le(g.uRimSpill.value,F.floor.rimSpill),Le(g.uRimViolet.value,F.floor.rimViolet),Le(g.uRuneColor.value,F.floor.runeColor),g.uRune.value=F.floor.rune,g.uMembrane.value=F.floor.membrane,Oe.setHex(F.core.base),qe.setHex(F.core.boss),ht.setHex(F.core.victory),lt.color.setHex(F.core.crystalColor),lt.emissive.copy(Oe).lerp(ht,ae.victory).lerp(qe,ae.boss*.55),Le(Mt.material.color,F.core.inner);for(let b=0;b<Be.length;b++)Le(Be[b].color,F.core.halo[b]);Qe.color.setHex(F.core.shardColor),Qe.emissive.setHex(F.core.shardEmissive),at.color.setHex(F.core.warmColor),at.intensity=F.core.warmIntensity,_t.color.copy(Oe).lerp(ht,ae.victory).lerp(qe,ae.boss*.5),Fe.material.uniforms.uColor.value.copy(Oe).lerp(ht,ae.victory).lerp(qe,ae.boss*.45).multiplyScalar(1.15),Rt.setRGB(F.rim.base[0],F.rim.base[1],F.rim.base[2]),ze.setRGB(F.rim.boss[0],F.rim.boss[1],F.rim.boss[2]),mt.setRGB(F.rim.victory[0],F.rim.victory[1],F.rim.victory[2]),Jt.material.color.setRGB(F.pedestalGold[0],F.pedestalGold[1],F.pedestalGold[2]),Z.material.color.setRGB(F.rimUnder[0],F.rimUnder[1],F.rimUnder[2]),Ue.copy(Rt).lerp(ze,ae.boss).lerp(mt,ae.victory),ne.material.color.copy(Ue),st.material.color.copy(Ue);for(let b of l)Le(b.mat.color,F.pylon[b.key]);for(let b of c)Le(b.mat.color,F.cover[b.key]);kt.emissive.setHex(F.crownEmissive),Le(Xt.color,F.crownGlow),Le(on.color,F.monoGlowA),Le($e.color,F.monoGlowB),Le(I.uniforms.uColor.value,F.motes),Le(Nt[0],F.portalA),Le(Nt[1],F.portalB),cn(),h.visible=de===0,u.visible=de===1,d.visible=de===2;let M=de!==0;R.visible=M,Dt.visible=M,_n.visible=M}function Ri(de){let F=s[de%s.length];F&&(F.flash=1)}function pr(de){ae.bossTarget=de?1:0}function mr(de){ae.victoryTarget=de?1:0}function Za(de,F,ct,xt,g={}){ae.time=F,ae.boss+=(ae.bossTarget-ae.boss)*Math.min(1,de*1.6),ae.victory+=(ae.victoryTarget-ae.victory)*Math.min(1,de*2.2),g.power!==void 0&&(ae.power+=(g.power-ae.power)*Math.min(1,de*2.5));let M=.86+.14*Math.sin(F*2.1);P.position.copy(ct.position),C.uniforms.uTime.value=F,y.uniforms.uTime.value=F,me.uniforms.uTime.value=F*(g.timeScale??1),me.uniforms.uPlayer.value.copy(xt),me.uniforms.uBoss.value=ae.boss,me.uniforms.uVictory.value=ae.victory,me.uniforms.uPower.value=ae.power,I.uniforms.uTime.value=F,Ue.copy(Rt).lerp(ze,ae.boss).lerp(mt,ae.victory),ne.material.color.copy(Ue),ne.material.color.multiplyScalar(M),st.material.color.copy(Rt).lerp(ze,ae.boss).lerp(mt,ae.victory),yt.rotation.y+=de*(.45+ae.boss*.7),yt.position.y=3.45+Math.sin(F*1.25)*.13,Mt.rotation.y-=de*.8,Mt.position.y=yt.position.y,we.position.y=yt.position.y,we.rotation.y+=de*.35;for(let L of i)L.kind==="halo"?L.obj.rotation.z+=de*L.speed:L.kind==="float"&&(L.obj.position.y=L.baseY+Math.sin(F*1.1+L.phase)*.22,L.obj.rotation.y+=de*.6);let b=ae.boss*.55+ae.victory*(1-ae.boss*.55);lt.emissive.copy(Oe).lerp(ht,ae.victory).lerp(qe,ae.boss*.55),lt.emissiveIntensity=(2.8+ae.victory*3.5)*M*(.75+.25*ae.power),_t.color.copy(Oe).lerp(ht,ae.victory).lerp(qe,ae.boss*.5),_t.intensity=(110+ae.victory*100)*M*(.7+.3*ae.power),Fe.material.uniforms.uTime.value=F,Fe.material.uniforms.uPower.value=(.5+ae.victory*1.9)*(.65+.35*ae.power),Fe.material.uniforms.uColor.value.copy(Oe).lerp(ht,ae.victory).lerp(qe,ae.boss*.45).multiplyScalar(1.15),Fe.scale.x=Fe.scale.z=1+ae.victory*.7;for(let L of s){L.flash=Math.max(0,L.flash-de*.85),L.ring.rotation.z+=de*(.25+L.flash*3.5),L.ring2.rotation.z-=de*(.5+L.flash*4.5);let U=.3+.08*Math.sin(F*1.7+L.phase);L.ringMat.opacity=U+L.flash*.55,L.ringMat2.opacity=U*.8+L.flash*.5,L.groundMat.opacity=U*.8+L.flash*.5;let ie=1+L.flash*.22;L.ring.scale.setScalar(ie),L.disc.scale.setScalar(1+L.flash*.12),L.discMat.uniforms.uTime.value=F,L.discMat.uniforms.uFlash.value=L.flash,Ue.copy(Nt[L.alt]),ae.boss>.01&&Ue.setRGB(1.6+1.2*ae.boss,.25,.9+.8*ae.boss),ae.victory>.01&&Ue.setRGB(1.6,1.1,.5),L.ringMat.color.copy(Ue),L.ringMat2.color.copy(Ue),L.groundMat.color.copy(Ue),ae.boss<=.01&&ae.victory<=.01&&L.ringMat2.color.multiplyScalar(.75),L.discMat.uniforms.uColor.value.copy(Ue)}Dt.rotation.y+=de*.008,_n.rotation.y+=de*.0025,h.visible&&h.userData.animate&&h.userData.animate(F,de,xt),u.visible&&u.userData.animate&&u.userData.animate(F,de,xt),d.visible&&d.userData.animate&&d.userData.animate(F,de,xt)}let gr={sky:P,giant:R,floor:se,coreGroup:re,coreCrystal:yt,coreHalo:we,coreLight:_t,coreBeam:Fe,portals:s,spawnPoints:r,colliders:a,sunDir:v,flashPortal:Ri,setBossMode:pr,setVictory:mr,update:Za,setStage:Dn,stage:0,state:ae};return Dn(0),gr}var wi=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n);var xM=new D(0,1,0);function ds(n,e=1){return Array.isArray(n)?[n[0]*e,n[1]*e,n[2]*e]:n&&n.isColor?[n.r*e,n.g*e,n.b*e]:[e,e,e]}function zp(n,e){let i=new Float32Array(10800),s=new Float32Array(3600*3),r=new Float32Array(3600),a=new Float32Array(3600),o=[],l=new mn;l.setAttribute("position",new In(i,3).setUsage(Zi)),l.setAttribute("aColor",new In(s,3).setUsage(Zi)),l.setAttribute("aSize",new In(r,1).setUsage(Zi)),l.setAttribute("aAlpha",new In(a,1).setUsage(Zi)),l.setDrawRange(0,0);let c=new yn({uniforms:{uScale:{value:1100}},vertexShader:`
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
    `,transparent:!0,blending:un,depthWrite:!1,depthTest:!0,fog:!1}),h=new $s(l,c);h.frustumCulled=!1,h.renderOrder=40,n.add(h);function u(te,oe,ye,ne,Z,be,re,xe,Ve,st=0,Jt=0,lt=0,yt=!1){if(o.length>=3600)return;let Mt={x:te,y:oe,z:ye,vx:ne,vy:Z,vz:be,life:re,maxLife:re,size:xe,r:Ve[0],g:Ve[1],b:Ve[2],gravity:st,drag:Jt,grow:lt,floor:yt};o.push(Mt)}function d(te,oe={}){let ye=oe.count??14,ne=ds(oe.color??[.4,.9,1.6],oe.intensity??1),Z=oe.speedMin??1.5,be=oe.speedMax??7.5,re=oe.life??.55,xe=oe.size??.11,Ve=oe.gravity??2.2,st=oe.drag??1.6,Jt=oe.grow??-.08,lt=oe.radius??.05,yt=oe.dir||null,Mt=oe.cone??0,we=oe.up??0;for(let Ke=0;Ke<ye;Ke++){let Be=wi(-1,1),Qe=wi(-1,1),Fe=wi(-1,1),_t=Math.hypot(Be,Qe,Fe)||1;if(Be/=_t,Qe/=_t,Fe/=_t,yt){Be=yt.x+Be*Mt,Qe=yt.y+Qe*Mt,Fe=yt.z+Fe*Mt;let kt=Math.hypot(Be,Qe,Fe)||1;Be/=kt,Qe/=kt,Fe/=kt}let at=wi(Z,be),Dt=wi(.82,1.22);u(te.x+wi(-lt,lt),te.y+wi(-lt,lt),te.z+wi(-lt,lt),Be*at+wi(-1,1)*(oe.jitter??.7),Qe*at+we+wi(-1,1)*(oe.jitter??.7),Fe*at+wi(-1,1)*(oe.jitter??.7),re*wi(.55,1.15),xe*wi(.6,1.35),[ne[0]*Dt,ne[1]*Dt,ne[2]*Dt],Ve,st,Jt,oe.floor??!1)}}let f=220,x=new Float32Array(f*6),E=new Float32Array(f*6),m=[],p=new mn;p.setAttribute("position",new In(x,3).setUsage(Zi)),p.setAttribute("color",new In(E,3).setUsage(Zi)),p.setDrawRange(0,0);let S=new ya({vertexColors:!0,transparent:!0,opacity:1,blending:un,depthWrite:!1,depthTest:!1,fog:!1}),A=new Ao(p,S);A.frustumCulled=!1,A.renderOrder=60,n.add(A);function v(te,oe,ye,ne={}){m.length>=f&&m.shift();let Z=ds(ye,ne.intensity??1.9);m.push({x1:te.x,y1:te.y,z1:te.z,x2:oe.x,y2:oe.y,z2:oe.z,r:Z[0],g:Z[1],b:Z[2],life:ne.life??.065,maxLife:ne.life??.065})}let C=new gn(1,1,1,6,1,!0),P=[];for(let te=0;te<28;te++){let oe=new Cn({color:16777215,transparent:!0,opacity:1,blending:un,depthWrite:!1,fog:!1}),ye=new nt(C,oe);ye.visible=!1,ye.frustumCulled=!1,ye.renderOrder=50,n.add(ye),P.push({mesh:ye,mat:oe,life:0,maxLife:1,intensity:1,radius:.05})}function y(te,oe,ye,ne={}){let Z=ne.radius??.05,be=ne.life??.12,re=ds(ye,ne.intensity??1.8),xe=P.find(Jt=>Jt.life<=0)||P[0],Ve=new D().subVectors(oe,te),st=Ve.length();st<.001||(Ve.multiplyScalar(1/st),xe.mesh.position.copy(te).addScaledVector(Ve,st*.5),xe.mesh.quaternion.setFromUnitVectors(xM,Ve),xe.mesh.scale.set(Z,st,Z),xe.mesh.visible=!0,xe.mat.color.setRGB(re[0],re[1],re[2]),xe.mat.opacity=1,xe.life=be,xe.maxLife=be,xe.intensity=ne.fade??1,xe.radius=Z)}let R=new Is(.8,1,72),z=[];for(let te=0;te<22;te++){let oe=new Cn({color:16777215,transparent:!0,opacity:0,side:Mn,blending:un,depthWrite:!1,fog:!1}),ye=new nt(R,oe);ye.visible=!1,ye.frustumCulled=!1,ye.renderOrder=45,n.add(ye),z.push({mesh:ye,mat:oe,life:0,maxLife:1,from:.2,to:5,intensity:1,billboard:!1})}function G(te,oe,ye={}){if(ye.billboard&&!e)return;let ne=z.find(re=>re.life<=0)||z[0],Z=ds(oe,ye.intensity??1.4);ne.mesh.position.copy(te),ye.floor&&(ne.mesh.position.y+=ye.yOffset??.04),ne.mesh.visible=!0,ne.mat.color.setRGB(Z[0],Z[1],Z[2]),ne.mat.opacity=1,ye.billboard?(ne.mesh.quaternion.copy(e.quaternion),ne.billboard=!0):(ne.mesh.rotation.set(-Math.PI/2,0,0),ne.billboard=!1);let be=ye.from??.3;ne.mesh.scale.setScalar(be),ne.life=ye.life??.45,ne.maxLife=ye.life??.45,ne.from=be,ne.to=ye.to??4.5,ne.intensity=ye.fade??1,ne.ease=ye.ease??3}let W=[];for(let te=0;te<4;te++){let oe=new Bi(16777215,0,16,2);oe.userData.life=0,oe.userData.maxLife=1,oe.userData.base=0,n.add(oe),W.push(oe)}function $(te,oe,ye=30,ne=14,Z=.12){let be=W.find(xe=>xe.userData.life<=0)||W[0];be.position.copy(te);let re=Array.isArray(oe)?new Ne(oe[0],oe[1],oe[2]):oe;be.color.copy(re),be.distance=ne,be.intensity=ye,be.userData.base=ye,be.userData.life=Z,be.userData.maxLife=Z}function he(te,oe,ye,ne=1){let Z=ds(ye,1.5),be=oe?oe.clone().normalize():new D(0,1,0);d(te,{count:Math.round(7*ne),color:Z,speedMin:1.5,speedMax:6.5,life:.34,size:.085,dir:be,cone:.9,gravity:7,drag:2.5,grow:-.12,radius:.04}),d(te,{count:Math.round(3*ne),color:[2.2,1.7,1.2],speedMin:.4,speedMax:2.2,life:.22,size:.13,dir:be,cone:.7,gravity:0,drag:3,grow:.1,radius:.02}),G(te,Z,{billboard:!0,from:.08,to:.55*ne,life:.22,intensity:.8})}function N(te,oe,ye={}){let ne=ye.scale??1,Z=ds(oe,1.7);$(te,Array.isArray(oe)?new Ne(oe[0],oe[1],oe[2]):oe,85*ne,22*ne,.26),d(te,{count:Math.round(24*ne),color:Z,speedMin:2.5,speedMax:11*ne,life:.62,size:.15*ne,gravity:3.5,drag:2.2,grow:-.14,radius:.35,up:.5}),d(te,{count:Math.round(10*ne),color:[2.6,2,1.4],speedMin:1,speedMax:5.5*ne,life:.34,size:.19*ne,gravity:1.2,drag:3,grow:.15,radius:.25}),d(te,{count:Math.round(14*ne),color:ds(oe,1.1),speedMin:.4,speedMax:2.4,life:1.15,size:.075*ne,gravity:-.6,drag:.8,radius:.4,up:1.1}),G(te,Z,{billboard:!0,from:.3*ne,to:3.6*ne,life:.4,intensity:1.3}),G(new D(te.x,.04,te.z),Z,{floor:!0,from:.5*ne,to:5.2*ne,life:.55,intensity:1.1})}function q(te,oe,ye,ne=1){let Z=ds(ye,2.2);$(te,Array.isArray(ye)?new Ne(ye[0],ye[1],ye[2]):ye,28*ne,12,.07),d(te,{count:Math.round(6*ne),color:Z,speedMin:5,speedMax:16,life:.16,size:.075,dir:oe,cone:.32,gravity:.5,drag:3.5,grow:-.2,radius:.02,intensity:1.1})}function Q(te,oe,ye=1){let ne=ds(oe,1.5);G(new D(te.x,.05,te.z),ne,{floor:!0,from:.2,to:2.8*ye,life:.6,intensity:1}),d(new D(te.x,1,te.z),{count:Math.round(14*ye),color:ne,speedMin:1.2,speedMax:5.5,life:.7,size:.1,gravity:-1.4,drag:1.5,radius:.8,up:1.8}),y(new D(te.x,.1,te.z),new D(te.x,7,te.z),ne,{radius:.07,life:.35,intensity:1.2})}function ee(te,oe){let ye=ds(oe,1.6);d(te,{count:18,color:ye,speedMin:1.2,speedMax:4.5,life:.55,size:.11,gravity:-1.6,drag:2,radius:.2,up:1.2}),G(te,ye,{billboard:!0,from:.1,to:1.6,life:.32,intensity:1.2})}function me(te){for(let ne=o.length-1;ne>=0;ne--){let Z=o[ne];if(Z.life-=te,Z.life<=0){o[ne]=o[o.length-1],o.pop();continue}let be=1/(1+Z.drag*te);Z.vx*=be,Z.vz*=be,Z.vy=Z.vy*be+Z.gravity*te,Z.x+=Z.vx*te,Z.y+=Z.vy*te,Z.z+=Z.vz*te,Z.floor&&Z.y<.04&&(Z.y=.04,Z.vy=Math.abs(Z.vy)*.32,Z.vx*=.65,Z.vz*=.65),Z.size=Math.max(.005,Z.size+Z.grow*te)}let oe=Math.min(o.length,3600);for(let ne=0;ne<oe;ne++){let Z=o[ne],be=Z.life/Z.maxLife;i[ne*3]=Z.x,i[ne*3+1]=Z.y,i[ne*3+2]=Z.z,s[ne*3]=Z.r,s[ne*3+1]=Z.g,s[ne*3+2]=Z.b,r[ne]=Z.size,a[ne]=Math.min(1,be*2.2)*Math.min(1,be*1.8+.15)}l.setDrawRange(0,oe),oe>0&&(l.attributes.position.needsUpdate=!0,l.attributes.aColor.needsUpdate=!0,l.attributes.aSize.needsUpdate=!0,l.attributes.aAlpha.needsUpdate=!0);for(let ne=m.length-1;ne>=0;ne--)m[ne].life-=te,m[ne].life<=0&&(m[ne]=m[m.length-1],m.pop());let ye=Math.min(m.length,f);for(let ne=0;ne<ye;ne++){let Z=m[ne],be=Math.max(0,Z.life/Z.maxLife);x[ne*6]=Z.x1,x[ne*6+1]=Z.y1,x[ne*6+2]=Z.z1,x[ne*6+3]=Z.x2,x[ne*6+4]=Z.y2,x[ne*6+5]=Z.z2,E[ne*6]=Z.r*be,E[ne*6+1]=Z.g*be,E[ne*6+2]=Z.b*be,E[ne*6+3]=Z.r*be,E[ne*6+4]=Z.g*be,E[ne*6+5]=Z.b*be}p.setDrawRange(0,ye*2),ye>0&&(p.attributes.position.needsUpdate=!0,p.attributes.color.needsUpdate=!0);for(let ne of P){if(ne.life<=0)continue;if(ne.life-=te,ne.life<=0){ne.mesh.visible=!1;continue}let Z=ne.life/ne.maxLife;ne.mat.opacity=Math.pow(Z,.7)*ne.intensity;let be=.65+.35*Z;ne.mesh.scale.x=ne.mesh.scale.z=ne.radius*be}for(let ne of z){if(ne.life<=0)continue;if(ne.life-=te,ne.life<=0){ne.mesh.visible=!1;continue}let Z=1-ne.life/ne.maxLife,be=1-Math.pow(1-Z,ne.ease);ne.mesh.scale.setScalar(ne.from+(ne.to-ne.from)*be),ne.mat.opacity=Math.pow(1-Z,1.5)*ne.intensity,ne.billboard&&ne.mesh.quaternion.copy(e.quaternion)}for(let ne of W){if(ne.userData.life<=0){ne.intensity!==0&&(ne.intensity=0);continue}ne.userData.life-=te;let Z=Math.max(0,ne.userData.life/ne.userData.maxLife);ne.intensity=ne.userData.base*Z*Z}}function se(te,oe){c.uniforms.uScale.value=te*Math.min(oe,2)*.62}return{update:me,setViewport:se,burst:d,tracer:v,beam:y,ring:G,flashLight:$,hitSpark:he,explosion:N,muzzle:q,spawnBurst:Q,pickupBurst:ee,particles:o,tracers:m}}var yM=Math.PI*2,La=ls.lerp,kp=ls.clamp;function vM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.9)"),t.addColorStop(.45,"rgba(255,255,255,0.3)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.globalCompositeOperation="lighter",e.fillStyle="rgba(255,255,255,0.75)",e.beginPath(),e.moveTo(64,4),e.lineTo(69,58),e.lineTo(124,64),e.lineTo(69,70),e.lineTo(64,124),e.lineTo(59,70),e.lineTo(4,64),e.lineTo(59,58),e.closePath(),e.fill();let i=new Di(n);return i.colorSpace=Nn,i}function _M(){let n=document.createElement("canvas");n.width=256,n.height=128;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#05060e"),t.addColorStop(.42,"#171a3a"),t.addColorStop(.55,"#5a2a4a"),t.addColorStop(.62,"#d0783c"),t.addColorStop(.75,"#1a1236"),t.addColorStop(1,"#03040a"),e.fillStyle=t,e.fillRect(0,0,256,128);let i=(r,a,o,l)=>{let c=e.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,l),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(r-o,a-o,o*2,o*2)};i(60,82,56,"rgba(255,170,100,0.9)"),i(185,48,62,"rgba(70,190,255,0.6)"),i(228,96,50,"rgba(190,80,255,0.4)");let s=new Di(n);return s.mapping=ir,s.colorSpace=Nn,s}function or(n,e,t,i=0,s=0){return new rn({color:n,metalness:e,roughness:t,emissive:i,emissiveIntensity:s})}function Gh(n,e,t,i=1){return new Cn({color:new Ne(n,e,t),transparent:i<1,opacity:i,toneMapped:!1,fog:!1})}function rt(n,e,t=0,i=0,s=0,r=1,a=1,o=1,l=0,c=0,h=0){let u=new nt(n,e);return u.position.set(t,i,s),u.scale.set(r,a,o),u.rotation.set(l,c,h),u}function Hp(n){let e=new Sr,t=new ti(55,1,.01,20);e.add(t);let i=new ke;e.add(i);let s=new rr(n),r=_M();e.environment=s.fromEquirectangular(r).texture,e.environmentIntensity=.85,r.dispose(),s.dispose(),e.add(new Ir(9676031,.55));let a=new as(16762010,2.6);a.position.set(-1.2,1.8,1.4),e.add(a);let o=new as(5209599,1.8);o.position.set(1.4,.5,.8),e.add(o);let l=new as(16731530,1.3);l.position.set(.2,.6,-1.6),e.add(l);let c=new Bi(16777215,0,4,2);c.position.set(.08,.08,-.75),t.add(c);let h=vM(),u={dark:or(658711,.88,.3,197900,.35),mid:or(1778231,.78,.36,395538,.4),light:or(3884128,.7,.32,658454,.3),rubber:or(526864,.15,.85),brass:or(11897402,.9,.3),cyan:Gh(.25,1.9,2.8),cyanSoft:or(532522,.5,.3,2611711,2.4),orange:Gh(2.8,1.15,.35),orangeSoft:or(2758152,.5,.35,16742938,2.3),violet:Gh(1.5,.55,3),violetSoft:or(1444394,.5,.3,10114559,2.4),gold:Gh(2.6,1.7,.6),glass:new Cn({color:new Ne(.35,1.6,2.2),transparent:!0,opacity:.28,blending:un,depthWrite:!1,side:Mn,toneMapped:!1})},d={box:new Fn(1,1,1),cyl:new gn(1,1,1,12),cyl8:new gn(1,1,1,8),torus:new En(1,.08,8,32),sphere:new Fi(1,16,12),plane:new Ar(1,1)};function f(){let y=new ke;y.add(rt(d.box,u.dark,0,0,.02,.105,.13,.44)),y.add(rt(d.box,u.mid,0,.085,0,.075,.045,.5)),y.add(rt(d.box,u.mid,0,-.02,-.19,.095,.09,.16)),y.add(rt(d.cyl,u.dark,0,.022,-.36,.07,.32,.07,Math.PI/2)),y.add(rt(d.cyl,u.light,0,.022,-.55,.042,.16,.042,Math.PI/2)),y.add(rt(d.cyl,u.mid,0,.022,-.615,.085,.07,.085,Math.PI/2)),y.add(rt(d.cyl,u.cyan,0,.022,-.654,.062,.012,.062,Math.PI/2)),y.add(rt(d.box,u.cyan,-.055,.025,0,.012,.028,.3)),y.add(rt(d.box,u.cyan,.055,.025,0,.012,.028,.3)),y.add(rt(d.box,u.cyan,0,.112,-.08,.02,.012,.22)),y.add(rt(d.box,u.mid,-.055,.025,.24,.03,.07,.08)),y.add(rt(d.box,u.rubber,.02,-.15,.05,.06,.22,.12,-.16)),y.add(rt(d.box,u.cyan,.02,-.15,.112,.032,.16,.012,-.16)),y.add(rt(d.box,u.rubber,0,-.135,.2,.055,.17,.08,-.36)),y.add(rt(d.torus,u.mid,0,-.075,.14,.045,.035,.05,0,0,0)),y.add(rt(d.box,u.mid,0,-.015,.32,.06,.1,.24)),y.add(rt(d.box,u.dark,0,-.035,.44,.075,.16,.035)),y.add(rt(d.box,u.mid,0,-.065,-.28,.06,.055,.22)),y.add(rt(d.box,u.rubber,0,-.105,-.22,.045,.09,.06,.3)),y.add(rt(d.box,u.dark,-.04,.15,.02,.015,.075,.1)),y.add(rt(d.box,u.dark,.04,.15,.02,.015,.075,.1)),y.add(rt(d.box,u.dark,0,.192,.02,.095,.016,.1)),y.add(rt(d.plane,u.glass,0,.155,.022,.066,.06,1)),y.add(rt(d.plane,u.cyan,0,.155,.024,.012,.012,1));let R=new Li(new Mi({map:h,color:new Ne(.5,1.8,2.8),transparent:!0,opacity:0,blending:un,depthWrite:!1,depthTest:!1,toneMapped:!1}));return R.position.set(0,.022,-.69),y.add(R),{key:"pulse",group:y,flash:R,flashColor:7332863,flashSize:.34,kick:.5,basePos:new D(.27,-.235,-.56),baseRot:new oi(.015,-.055,-.015),adsPos:new D(0,-.185,-.44),adsRot:new oi(0,0,0),muzzle:new D(0,.022,-.69)}}function x(){let y=new ke;y.add(rt(d.box,u.dark,0,0,.03,.135,.145,.42)),y.add(rt(d.box,u.mid,0,.03,-.2,.125,.125,.26)),y.add(rt(d.cyl8,u.light,-.037,.035,-.42,.062,.52,.062,Math.PI/2)),y.add(rt(d.cyl8,u.light,.037,.035,-.42,.062,.52,.062,Math.PI/2)),y.add(rt(d.cyl8,u.dark,-.037,.035,-.68,.075,.06,.075,Math.PI/2)),y.add(rt(d.cyl8,u.dark,.037,.035,-.68,.075,.06,.075,Math.PI/2)),y.add(rt(d.box,u.orange,-.068,.035,-.24,.012,.02,.34)),y.add(rt(d.box,u.orange,.068,.035,-.24,.012,.02,.34)),y.add(rt(d.box,u.rubber,0,-.055,-.25,.13,.085,.22));for(let z=0;z<4;z++)y.add(rt(d.box,u.mid,0,-.055,-.32+z*.046,.14,.06,.018));y.add(rt(d.box,u.mid,0,.105,-.26,.08,.025,.36));for(let z=0;z<5;z++)y.add(rt(d.box,u.orange,0,.121,-.15-z*.062,.05,.012,.022));y.add(rt(d.box,u.mid,0,.08,.06,.1,.05,.26));for(let z=0;z<4;z++)y.add(rt(d.cyl,u.brass,-.085,.01,-.02+z*.036,.022,.075,.022)),y.add(rt(d.cyl,u.orange,-.085,-.028+z*0,-.02+z*.036,.018,.018,.018,0,0,0));y.add(rt(d.box,u.rubber,0,-.14,.2,.06,.18,.085,-.38)),y.add(rt(d.box,u.mid,0,-.06,.32,.085,.13,.3,.08)),y.add(rt(d.box,u.rubber,0,-.085,.475,.1,.19,.04,.08)),y.add(rt(d.box,u.orange,0,.02,.42,.02,.035,.12)),y.add(rt(d.sphere,u.orange,0,.13,-.52,.014,.014,.014)),y.add(rt(d.box,u.dark,0,.12,-.42,.02,.035,.05));let R=new Li(new Mi({map:h,color:new Ne(3,1.35,.45),transparent:!0,opacity:0,blending:un,depthWrite:!1,depthTest:!1,toneMapped:!1}));return R.position.set(0,.035,-.73),y.add(R),{key:"corona",group:y,flash:R,flashColor:16753226,flashSize:.55,kick:1.25,basePos:new D(.29,-.265,-.53),baseRot:new oi(.02,-.065,-.01),adsPos:new D(0,-.2,-.42),adsRot:new oi(0,0,0),muzzle:new D(0,.035,-.73)}}function E(){let y=new ke;y.add(rt(d.box,u.dark,0,0,.04,.095,.125,.52)),y.add(rt(d.box,u.mid,0,.075,.02,.075,.05,.46)),y.add(rt(d.box,u.dark,0,.02,-.44,.06,.07,.56));for(let z=0;z<5;z++){let G=-.24-z*.1;y.add(rt(d.torus,z%2?u.violet:u.cyan,0,.022,G,.058-z*.004,.058-z*.004,.09))}y.add(rt(d.box,u.mid,-.045,.025,-.78,.026,.04,.26)),y.add(rt(d.box,u.mid,.045,.025,-.78,.026,.04,.26)),y.add(rt(d.box,u.violet,-.045,.05,-.76,.012,.012,.22)),y.add(rt(d.box,u.violet,.045,.05,-.76,.012,.012,.22)),y.add(rt(d.sphere,u.gold,0,.025,-.92,.026,.026,.026));for(let z of[-1,1])y.add(rt(d.cyl,u.mid,z*.072,.035,-.12,.042,.2,.042,Math.PI/2)),y.add(rt(d.cyl,u.violet,z*.072,.035,-.12,.048,.025,.048,Math.PI/2)),y.add(rt(d.cyl,u.cyan,z*.072,.035,-.022,.048,.014,.048,Math.PI/2)),y.add(rt(d.box,u.violet,z*.051,.03,.06,.012,.022,.28));y.add(rt(d.cyl,u.dark,0,.15,0,.045,.22,.045,Math.PI/2)),y.add(rt(d.cyl,u.light,0,.15,-.115,.055,.035,.055,Math.PI/2)),y.add(rt(d.cyl,u.light,0,.15,.115,.055,.035,.055,Math.PI/2)),y.add(rt(d.plane,u.glass,0,.15,-.137,.07,.07,1)),y.add(rt(d.box,u.dark,-.035,.115,.04,.022,.05,.03)),y.add(rt(d.box,u.dark,.035,.115,.04,.022,.05,.03)),y.add(rt(d.box,u.rubber,.02,-.13,.06,.065,.18,.13,-.1)),y.add(rt(d.box,u.violet,.02,-.13,.128,.03,.13,.012,-.1)),y.add(rt(d.box,u.rubber,0,-.14,.22,.055,.17,.08,-.36)),y.add(rt(d.box,u.mid,0,-.01,.36,.06,.11,.28)),y.add(rt(d.box,u.rubber,0,-.04,.5,.08,.17,.04)),y.add(rt(d.box,u.cyan,0,.05,.36,.015,.015,.22));let R=new Li(new Mi({map:h,color:new Ne(2,1.1,3.2),transparent:!0,opacity:0,blending:un,depthWrite:!1,depthTest:!1,toneMapped:!1}));return R.position.set(0,.025,-.94),y.add(R),{key:"rail",group:y,flash:R,flashColor:11893759,flashSize:.5,kick:1.4,basePos:new D(.26,-.235,-.5),baseRot:new oi(.012,-.05,-.01),adsPos:new D(0,-.155,-.34),adsRot:new oi(0,0,0),muzzle:new D(0,.025,-.94)}}let m={pulse:f(),corona:x(),rail:E()};for(let y of Object.values(m))y.group.visible=!1,i.add(y.group);let p={current:"pulse",recoil:0,flashT:0,switchT:0,ads:0,swayX:0,swayY:0,bobPhase:0,bobAmp:0,landing:0,reloading:!1,reloadK:0,time:0,moveSpeed:0};m.pulse.group.visible=!0;function S(y){if(!(!m[y]||p.current===y)){p.current=y,p.switchT=.3,p.recoil=0,p.flashT=0;for(let[R,z]of Object.entries(m))z.group.visible=R===y}}function A(y=1,R=1){let z=m[p.current];p.recoil=Math.min(1.6,p.recoil+.75*y*z.kick+.2),p.flashT=.06,z.flash.material.opacity=1,z.flash.material.rotation=Math.random()*yM,c.color.setHex(z.flashColor),c.intensity=7*R}function v(y,R){p.time+=y;let z=m[p.current],G=R.ads?1:0;p.ads+=(G-p.ads)*Math.min(1,y*12),p.swayX+=((R.swayX??0)-p.swayX)*Math.min(1,y*10),p.swayY+=((R.swayY??0)-p.swayY)*Math.min(1,y*10),p.moveSpeed+=((R.moveSpeed??0)-p.moveSpeed)*Math.min(1,y*8),p.landing=Math.max(0,(p.landing??0)-y*4.5),R.landing&&(p.landing=Math.max(p.landing,R.landing)),p.recoil*=Math.exp(-y*13),p.flashT=Math.max(0,p.flashT-y),p.switchT=Math.max(0,p.switchT-y),p.reloading=!!R.reloading,p.reloadK=R.reloadK??0,c.intensity*=Math.exp(-y*26);let W=kp(p.moveSpeed/7,0,1.5);p.bobPhase+=y*(4.6+p.moveSpeed*.85);let $=(R.grounded?W:.25*W)*(1-p.ads*.78);p.bobAmp+=($-p.bobAmp)*Math.min(1,y*8);let he=Math.sin(p.bobPhase)*.014*p.bobAmp,N=Math.abs(Math.cos(p.bobPhase))*.012*p.bobAmp,q=Math.sin(p.time*1.3)*.0022*(1-p.ads*.6),Q=p.ads,ee=p.switchT>0?Math.pow(p.switchT/.3,1.6):0,me=p.reloading?Math.sin(Math.PI*kp(p.reloadK,0,1)):0,se=p.recoil,te=La(z.basePos.x,z.adsPos.x,Q)+he-p.swayX*.055*(1-Q*.7)-me*.035+ee*.05,oe=La(z.basePos.y,z.adsPos.y,Q)+N+q-me*.17-ee*.3-p.landing*.035+se*.012*z.kick,ye=La(z.basePos.z,z.adsPos.z,Q)+se*.055*z.kick;i.position.set(te,oe,ye);let ne=La(z.baseRot.x,z.adsRot.x,Q)+p.swayY*.035*(1-Q*.6)+me*.3-ee*.35-se*.055*z.kick+Math.abs(Math.cos(p.bobPhase))*.008*p.bobAmp,Z=La(z.baseRot.y,z.adsRot.y,Q)+p.swayX*.06*(1-Q*.6)+me*.16+ee*.2,be=La(z.baseRot.z,z.adsRot.z,Q)+Math.sin(p.bobPhase)*.012*p.bobAmp+me*.42+ee*.28+(R.strafe??0)*.025;i.rotation.set(ne,Z,be,"YXZ");let re=z.flash;if(p.flashT>0){let xe=p.flashT/.06;re.material.opacity=Math.min(1,xe*1.6);let Ve=z.flashSize*(.55+(1-xe)*.8+Math.random()*.18);re.scale.set(Ve*1.05,Ve*1.05,1)}else re.material.opacity=0,re.scale.set(.001,.001,1)}function C(y){i.visible=y}function P(y){t.aspect=y,t.updateProjectionMatrix()}return{scene:e,camera:t,switchTo:S,fire:A,update:v,setVisible:C,resize:P,state:p,models:m}}var yl=.12096774193548387,lr=yl*16,MM=25,bM=.12,Gp=yl*3,Od=.36,SM=.5,EM=.9,TM=.62,Vp=680,wM=1.18,Bs=(n,e,t)=>n<e?e:n>t?t:n,vn=n=>440*Math.pow(2,(n-69)/12),Wn={Dm:{root:38,pad:[50,57,62,65,69],arp:[62,65,69,74,77,81],boss:[63,68]},Bb:{root:34,pad:[46,53,58,62,65,69],arp:[58,62,65,70,74,77],boss:[59,64]},F:{root:41,pad:[53,60,65,69,72,76],arp:[65,69,72,77,81,84]},C:{root:36,pad:[48,55,60,64,67,72],arp:[60,64,67,72,76,79]},Gm:{root:43,pad:[43,50,55,58,62,65],arp:[55,58,62,67,70,74],boss:[56,61]},A:{root:33,pad:[45,52,57,61,64,69],arp:[57,61,64,69,73,76],boss:[58,63]},G:{root:43,pad:[43,50,55,59,62,67],arp:[67,71,74,79,83,86]},Am:{root:45,pad:[45,52,57,60,64,69],arp:[57,60,64,69,72,76]}},Wp=[[Wn.Dm,Wn.Bb,Wn.F,Wn.C],[Wn.Dm,Wn.Bb,Wn.F,Wn.C],[Wn.Dm,Wn.Bb,Wn.F,Wn.C],[Wn.Dm,Wn.Bb,Wn.Gm,Wn.A],[Wn.F,Wn.C,Wn.G,Wn.Am]],AM=[null,[0,null,0,null,0,null,12,null,0,null,0,null,0,null,12,null],[0,0,12,0,0,0,12,0,0,0,12,0,0,12,0,12],[0,0,0,12,0,0,12,0,0,0,0,12,0,12,13,12],[0,null,0,null,0,null,7,null,0,null,0,null,0,null,12,null]],RM=[null,{hi:720,lo:170,q:3,vol:.42},{hi:1500,lo:190,q:5,vol:.46},{hi:2e3,lo:170,q:7,vol:.48},{hi:1100,lo:220,q:3,vol:.42}],CM=[[0,null,null,null,2,null,null,null,4,null,null,null,3,null,null,null],[0,null,2,null,4,null,null,null,0,null,2,null,4,null,3,null],[0,1,2,3,4,3,2,1,0,1,2,3,4,5,4,3],[0,2,1,3,2,4,3,2,0,2,1,3,5,4,3,2],[0,2,4,5,4,2,3,1,0,2,4,5,4,3,2,1]],IM={hi:2100,lo:900,q:1.2,vol:.15,dec:.34,w1:"triangle",w2:"sine",send:.8,pan:.35},PM=[null,{hi:2600,lo:850,q:2,vol:.14,dec:.22,w1:"triangle",w2:"sawtooth",send:.55,pan:.28},{hi:3300,lo:720,q:2.4,vol:.115,dec:.17,w1:"sawtooth",w2:"square",send:.5,pan:.3},{hi:2400,lo:480,q:3.2,vol:.12,dec:.15,w1:"square",w2:"sawtooth",send:.45,pan:.36},{hi:4200,lo:1e3,q:1.5,vol:.12,dec:.22,w1:"triangle",w2:"sawtooth",send:.55,pan:.28}],LM=[null,[0,8],[0,4,8,12],[0,4,7,8,12,14],[0,8]],DM=[null,[12],[4,12],[4,12],[4,12]],NM=[1,.82,.88,.84,1],UM=[.85,.82,.92,.98,.8],FM=[1,.82,.9,.9,1],BM=[.55,.55,.85,1,.62],qn={D:{root:38,pad:[50,57,62,65,69],arp:[62,65,69,74,77,81]},C:{root:36,pad:[48,55,60,62,67,72],arp:[60,62,67,72,74,79]},F:{root:41,pad:[53,57,60,65,69,72],arp:[65,69,72,77,81,84]},G:{root:43,pad:[43,50,55,62,67,69],arp:[67,69,74,79,81,86]},A:{root:45,pad:[45,50,57,60,62,67],arp:[57,60,62,67,69,74]}},qp=[[qn.D,qn.F,qn.D,qn.C],[qn.D,qn.C,qn.F,qn.G],[qn.D,qn.C,qn.F,qn.G],[qn.D,qn.F,qn.G,qn.A],[qn.F,qn.C,qn.G,qn.F]],OM=[null,[0,null,0,null,0,null,12,null,0,null,0,null,0,null,7,null],[0,0,12,0,0,0,12,0,0,0,12,0,0,12,0,12],[0,0,0,12,0,0,12,0,0,0,0,12,0,12,13,12],[0,null,0,null,0,null,7,null,0,null,0,null,0,null,12,null]],zM=[[0,null,null,null,null,null,3,null,null,null,4,null,2,null,null,null],[0,null,2,null,4,null,null,null,0,null,2,null,4,null,3,null],[0,1,2,3,4,3,2,1,0,1,2,3,4,5,4,3],[0,2,1,3,2,4,3,2,0,2,1,3,5,4,3,2],[0,2,4,5,4,2,3,1,0,2,4,5,4,3,2,1]],kM=[[],[[6,3,4],[14,2,2]],[[2,3,3],[8,4,2],[12,2,3]],[[1,4,2],[3,3,2],[9,5,2],[11,4,2],[15,3,2]],[[0,2,3],[4,3,2],[8,4,3],[12,3,2]]],HM=[null,[0,8],[0,4,8,12],[0,4,7,8,12,14],[0,8]],GM=[null,[12],[4,12],[4,12],[4,12]],fs=[{dec:1.8,hi:2400,lo:600,q:1,vol:.13,send:.9,pan:.4,ratio:2,index:1.4,bright:.07},{dec:.5,hi:2800,lo:700,q:1.2,vol:.14,send:.6,pan:.3,ratio:2,index:2.2,bright:.05},{dec:.32,hi:3600,lo:900,q:1.4,vol:.13,send:.5,pan:.3,ratio:2,index:2.8,bright:.035},{dec:.25,hi:3200,lo:650,q:1.8,vol:.14,send:.45,pan:.36,ratio:2,index:3.2,bright:.03},{dec:.42,hi:4200,lo:1e3,q:1.2,vol:.14,send:.6,pan:.28,ratio:2,index:2.4,bright:.04}];function Xp(){let n=null,e=null,t=null,i=null,s=null,r=null,a=null,o=null,l=null,c=null,h=null,u=null,d=null,f=null,x=null,E=null,m=null,p=null,S=null,A=null,v=null,C=null,P=null,y=null,R=.8,z=.9,G=!1,W=!1,$=!1,he=0,N=0,q=!0,Q=!1,ee=null,me=0,se=0,te=null,oe=null,ye=new Set;function ne(g,M,b){try{let L=n.currentTime;g.cancelScheduledValues(L),g.setTargetAtTime(M,L,Math.max(.005,b))}catch{}}function Z(g,M,b){try{for(let U=0;U<g.length;U++)try{g[U].stop(b)}catch{}let L=g[g.length-1];if(!L)return;L.onended=function(){for(let U=0;U<g.length;U++)try{g[U].disconnect()}catch{}for(let U=0;U<M.length;U++)try{M[U].disconnect()}catch{}}}catch{}}function be(g,M,b){try{for(let ie=0;ie<g.length;ie++)ye.add(g[ie]);Z(g,M,b);let L=g[g.length-1];if(!L)return;let U=L.onended;L.onended=function(ie){for(let le=0;le<g.length;le++)try{ye.delete(g[le])}catch{}if(U)try{U.call(this,ie)}catch{}}}catch{}}function re(g,M){let b=g+.1;try{let L=n;if(!L)return b;let U=Math.max(.008,M.dur==null?.2:M.dur),ie=Math.max(.001,M.att==null?.004:M.att),le=Math.max(0,M.hold||0),Me=Math.max(2e-4,M.vol==null?.2:M.vol),ge=Math.max(8,M.f0==null?440:M.f0);b=g+ie+le+U;let ce=[],ue=[],_e=L.createOscillator();if(_e.type=M.type||"sine",_e.frequency.setValueAtTime(ge,g),M.f1){let X=Math.max(.005,M.glide==null?ie+le+U:M.glide);_e.frequency.exponentialRampToValueAtTime(Math.max(8,M.f1),g+X)}M.detune&&_e.detune.setValueAtTime(M.detune,g);let w=_e;if(M.filter){let X=L.createBiquadFilter();X.type=M.filter.type||"lowpass",X.frequency.setValueAtTime(Math.max(20,M.filter.freq||1200),g),M.filter.to&&X.frequency.exponentialRampToValueAtTime(Math.max(20,M.filter.to),b),X.Q.value=M.filter.q==null?.8:M.filter.q,w.connect(X),w=X,ue.push(X)}if(M.drive&&y){let X=L.createWaveShaper();X.curve=y,X.oversample="2x",w.connect(X),w=X,ue.push(X)}let O=L.createGain();if(O.gain.setValueAtTime(1e-4,g),O.gain.linearRampToValueAtTime(Me,g+ie),le>0&&O.gain.setValueAtTime(Me,g+ie+le),O.gain.exponentialRampToValueAtTime(1e-4,b),w.connect(O),O.connect(M.dest),ue.push(O),M.trem){let X=L.createOscillator();X.type="sine",X.frequency.value=Math.max(.5,M.trem.rate||20);let K=L.createGain();K.gain.value=Math.min(M.trem.depth==null?Me*.4:M.trem.depth,Me*.85),X.connect(K),K.connect(O.gain),ue.push(K),X.start(g),ce.push(X)}_e.start(g),ce.push(_e),M.music?be(ce,ue,b+.04):Z(ce,ue,b+.04)}catch{}return b}function xe(g,M){let b=g+.1;try{let L=n;if(!L||!P)return b;let U=Math.max(.008,M.dur==null?.2:M.dur),ie=Math.max(.001,M.att==null?.002:M.att),le=Math.max(0,M.hold||0),Me=Math.max(2e-4,M.vol==null?.2:M.vol);b=g+ie+le+U;let ge=L.createBufferSource();ge.buffer=P,ge.loop=!0,M.rate&&(ge.playbackRate.value=M.rate);let ce=ge,ue=[];if(M.hp){let w=L.createBiquadFilter();w.type="highpass",w.frequency.setValueAtTime(Math.max(20,M.hp),g),w.Q.value=M.hpQ||.7,ce.connect(w),ce=w,ue.push(w)}if(M.type&&M.freq){let w=L.createBiquadFilter();w.type=M.type,w.frequency.setValueAtTime(Math.max(20,M.freq),g),M.freqTo&&w.frequency.exponentialRampToValueAtTime(Math.max(20,M.freqTo),b),w.Q.value=M.q==null?M.type==="bandpass"?1:.7:M.q,ce.connect(w),ce=w,ue.push(w)}let _e=L.createGain();_e.gain.setValueAtTime(1e-4,g),M.attackExp?_e.gain.exponentialRampToValueAtTime(Me,g+ie):_e.gain.linearRampToValueAtTime(Me,g+ie),le>0&&_e.gain.setValueAtTime(Me,g+ie+le),_e.gain.exponentialRampToValueAtTime(1e-4,b),ce.connect(_e),_e.connect(M.dest),ue.push(_e),ge.start(g,Math.random()*1.2),M.music?be([ge],ue,b+.04):Z([ge],ue,b+.04)}catch{}return b}function Ve(g){let M=n.sampleRate||44100,b=Math.max(1,Math.floor(M*g)),L=n.createBuffer(1,b,M),U=L.getChannelData(0);for(let ie=0;ie<b;ie++)U[ie]=Math.random()*2-1;return L}function st(g,M){let b=n.sampleRate||44100,L=Math.max(1,Math.floor(b*g)),U=n.createBuffer(2,L,b),ie=Math.floor(b*.012);for(let le=0;le<2;le++){let Me=U.getChannelData(le),ge=0;for(let ce=0;ce<L;ce++){let ue=Math.random()*2-1;if(ge+=.32*(ue-ge),ce<ie){Me[ce]=0;continue}Me[ce]=ge*Math.pow(1-ce/L,M)}}return U}function Jt(){let M=new Float32Array(512);for(let b=0;b<512;b++){let L=b/511*2-1;M[b]=Math.tanh(3*L)}return M}function lt(){let g=n;s=g.createGain(),s.gain.value=1,i=g.createDynamicsCompressor(),i.threshold.value=-14,i.knee.value=18,i.ratio.value=6,i.attack.value=.003,i.release.value=.2,e=g.createGain(),e.gain.value=1e-4,t=g.createGain(),t.gain.value=W?1e-4:1,s.connect(i),i.connect(e),e.connect(t),t.connect(g.destination),r=g.createGain(),r.gain.value=EM,r.connect(s),a=g.createGain(),a.gain.value=1,o=g.createGain(),o.gain.value=1,l=g.createBiquadFilter(),l.type="lowpass",l.frequency.value=$?Vp:18e3,l.Q.value=$?1.8:.6,c=g.createGain(),c.gain.value=1e-4,a.connect(o),o.connect(l),l.connect(c),c.connect(s),h=g.createGain(),h.gain.value=1,h.connect(a),u=g.createGain(),u.gain.value=1,u.connect(a),d=g.createGain(),d.gain.value=1,d.connect(a),f=g.createGain(),f.gain.value=1,f.connect(a),x=g.createGain(),x.gain.value=1,E=g.createConvolver(),E.buffer=st(2.2,2.4),m=g.createGain(),m.gain.value=.55,x.connect(E),E.connect(m),m.connect(a),p=g.createDelay(1.5),p.delayTime.value=Gp,S=g.createBiquadFilter(),S.type="lowpass",S.frequency.value=2600,S.Q.value=.6,A=g.createGain(),A.gain.value=Od,v=g.createGain(),v.gain.value=.34,p.connect(S),S.connect(A),A.connect(p),p.connect(v),v.connect(a),C=g.createGain(),C.gain.value=.5,C.connect(p),P=Ve(2),y=Jt()}function yt(g,M,b){try{let L=n,U=lr,le=g+U+.55,Me=b===3?760:b===4?1500:b===0?950:1150,ge=L.createBiquadFilter();ge.type="lowpass",ge.Q.value=.8,ge.frequency.setValueAtTime(Me*1.7,g),ge.frequency.exponentialRampToValueAtTime(Me*.8,le);let ce=L.createGain(),ue=ce.gain,_e=b===0?.65:.35;ue.setValueAtTime(1e-4,g),ue.linearRampToValueAtTime(1,g+_e),ue.linearRampToValueAtTime(.8,g+_e+.6),ue.setValueAtTime(.8,g+U),ue.exponentialRampToValueAtTime(1e-4,le),ge.connect(ce),ce.connect(h);let w=L.createGain();w.gain.value=b===0?.7:.5,ce.connect(w),w.connect(x);let O=[],X=[ge,ce,w],K=M.pad,J=.045*(b===0?1.08:1);for(let Ee=0;Ee<K.length;Ee++){let We=vn(K[Ee]);for(let Ie=0;Ie<2;Ie++){let Te=L.createOscillator();Te.type="sawtooth",Te.frequency.setValueAtTime(We,g),Te.detune.setValueAtTime(Ie===0?-6-Ee%3:6+Ee%3,g);let De=L.createGain();De.gain.value=J,Te.connect(De),De.connect(ge),Te.start(g),O.push(Te),X.push(De)}}if(b===3&&M.boss)for(let Ee=0;Ee<M.boss.length;Ee++){let We=L.createOscillator();We.type="sawtooth",We.frequency.setValueAtTime(vn(M.boss[Ee]),g);let Ie=L.createGain();Ie.gain.value=.022,We.connect(Ie),Ie.connect(ge),We.start(g),O.push(We),X.push(Ie)}be(O,X,le+.06)}catch{}}function Mt(g,M,b,L){try{let U=n,ie=vn(M),le=U.createBiquadFilter();le.type="lowpass",le.frequency.value=170,le.Q.value=.6;let Me=U.createGain();Me.gain.setValueAtTime(1e-4,g),Me.gain.linearRampToValueAtTime(.26*L,g+.06),Me.gain.setValueAtTime(.26*L,g+b),Me.gain.exponentialRampToValueAtTime(1e-4,g+b+.2),le.connect(Me),Me.connect(u);let ge=U.createOscillator();ge.type="sine",ge.frequency.setValueAtTime(ie,g);let ce=U.createOscillator();ce.type="triangle",ce.frequency.setValueAtTime(ie,g),ce.detune.setValueAtTime(4,g);let ue=U.createGain();ue.gain.value=.4,ge.connect(le),ce.connect(ue),ue.connect(le),ge.start(g),ce.start(g),be([ge,ce],[le,Me,ue],g+b+.26)}catch{}}function we(g,M,b,L){try{let U=n,ie=RM[b];if(!ie)return;let le=vn(M),Me=yl*(b===3?.74:.84),ge=g+Me+.05,ce=U.createBiquadFilter();ce.type="lowpass",ce.Q.value=ie.q,ce.frequency.setValueAtTime(ie.hi,g),ce.frequency.exponentialRampToValueAtTime(ie.lo,g+Me);let ue=U.createGain();ue.gain.setValueAtTime(1e-4,g),ue.gain.linearRampToValueAtTime(ie.vol*L,g+.005),ue.gain.exponentialRampToValueAtTime(1e-4,ge),ce.connect(ue),ue.connect(u);let _e=[],w=[ce,ue],O=(X,K,J)=>{let Ee=U.createOscillator();Ee.type=X,Ee.frequency.setValueAtTime(le,g),J&&Ee.detune.setValueAtTime(J,g);let We=U.createGain();We.gain.value=K,Ee.connect(We),We.connect(ce),Ee.start(g),_e.push(Ee),w.push(We)};O("sawtooth",.5,0),b===2||b===3?O("square",.24,6):O("triangle",.38,3),be(_e,w,ge+.05)}catch{}}function Ke(g,M,b,L,U){try{let ie=n,le=b===0?IM:PM[b];if(!le)return;let Me=vn(M),ge=g+le.dec+.06,ce=ie.createBiquadFilter();ce.type="lowpass",ce.Q.value=le.q,ce.frequency.setValueAtTime(le.hi,g),ce.frequency.exponentialRampToValueAtTime(le.lo,g+le.dec);let ue=ie.createGain();ue.gain.setValueAtTime(1e-4,g),ue.gain.linearRampToValueAtTime(le.vol*L,g+.004),ue.gain.exponentialRampToValueAtTime(1e-4,g+le.dec),ce.connect(ue);let _e=[],w=[ce,ue],O=ue;if(ie.createStereoPanner){let J=ie.createStereoPanner();J.pan.setValueAtTime((U%2?1:-1)*le.pan,g),ue.connect(J),O=J,w.push(J)}O.connect(d);let X=ie.createGain();X.gain.value=le.send,O.connect(X),X.connect(C),w.push(X);let K=(J,Ee,We)=>{let Ie=ie.createOscillator();Ie.type=J,Ie.frequency.setValueAtTime(Me,g),We&&Ie.detune.setValueAtTime(We,g);let Te=ie.createGain();Te.gain.value=Ee,Ie.connect(Te),Te.connect(ce),Ie.start(g),_e.push(Ie),w.push(Te)};K(le.w1,1,0),K(le.w2,.42,7),be(_e,w,ge+.05)}catch{}}function Be(g,M,b,L){try{let U=n,ie=U.createOscillator();ie.type="sine",ie.frequency.setValueAtTime(b?165:150,g),ie.frequency.exponentialRampToValueAtTime(b?40:46,g+(b?.15:.105));let le=U.createGain(),Me=(L?.5:.95)*M;le.gain.setValueAtTime(1e-4,g),le.gain.linearRampToValueAtTime(Me,g+.004),le.gain.exponentialRampToValueAtTime(1e-4,g+(L?.25:b?.42:.3)),ie.connect(le),le.connect(f),ie.start(g),be([ie],[le],g+(L?.3:b?.47:.35)),L||xe(g,{att:.001,dur:.018,vol:.12*M,dest:f,type:"highpass",freq:1800,music:!0})}catch{}}function Qe(g,M,b){try{xe(g,{att:.002,dur:b?.22:.16,vol:(b?.42:.32)*M,dest:f,type:"bandpass",freq:b?1600:1900,q:.8,music:!0}),xe(g,{att:.001,dur:.09,vol:.12*M,dest:f,type:"highpass",freq:5e3,music:!0}),re(g,{type:"triangle",f0:b?200:190,f1:b?135:150,glide:.09,dur:.11,vol:(b?.34:.24)*M,dest:f,att:.002,music:!0})}catch{}}function Fe(g,M){xe(g,{att:.001,dur:.045,vol:.2*M,dest:f,type:"highpass",freq:7500,q:.7,music:!0})}function _t(g,M){xe(g,{att:.002,dur:.24,vol:.19*M,dest:f,type:"highpass",freq:6500,q:.7,music:!0})}function at(g,M,b){re(g,{type:"sine",f0:b*1.7,f1:b*.62,glide:.2,dur:.28,vol:.55*M,dest:f,att:.003,music:!0}),xe(g,{att:.002,dur:.1,vol:.12*M,dest:f,type:"lowpass",freq:450,q:.9,music:!0})}function Dt(g,M){xe(g,{att:.001,dur:.16,vol:.22*M,dest:f,type:"bandpass",freq:340,q:5,music:!0}),re(g,{type:"square",f0:82,f1:60,dur:.1,vol:.16*M,dest:f,filter:{type:"lowpass",freq:500,q:1},music:!0})}function kt(g,M){xe(g,{att:.004,dur:1.15,vol:.26*M,dest:f,type:"highpass",freq:4200,q:.6,music:!0}),xe(g,{att:.002,dur:.5,vol:.12*M,dest:f,type:"bandpass",freq:8200,q:.8,music:!0})}function Xt(g,M,b){try{let L=n,U=L.createGain();U.gain.value=1,U.connect(f);let ie=L.createGain();ie.gain.value=.6,U.connect(ie),ie.connect(x);let le=xe(g,{att:M*.92,dur:.06,vol:b,dest:U,type:"bandpass",freq:260,freqTo:7e3,q:1.4,attackExp:!0,music:!0}),Me=xe(g,{att:M*.92,dur:.06,vol:b*.45,dest:U,type:"highpass",freq:4500,q:.7,attackExp:!0,music:!0}),ge=Math.max(le,Me);setTimeout(function(){try{U.disconnect()}catch{}try{ie.disconnect()}catch{}},Math.max(60,(ge-L.currentTime+.4)*1e3))}catch{}}function j(g,M,b,L,U,ie){let le=g+.1;try{let Me=n;if(!Me)return le;let ge=vn(M),ce=Math.max(.08,L.dec||.3);le=g+ce+.08;let ue=U||d,_e=[],w=[],O=Me.createOscillator();O.type="triangle",O.frequency.setValueAtTime(ge,g);let X=Me.createOscillator();X.type="sine",X.frequency.setValueAtTime(ge*(L.ratio||2),g);let K=Me.createGain();K.gain.setValueAtTime(Math.max(1,ge*(L.index||2)*.5),g),K.gain.exponentialRampToValueAtTime(Math.max(.5,ge*.04),g+(L.bright||.05)),X.connect(K),K.connect(O.frequency);let J=Me.createBiquadFilter();J.type="lowpass",J.Q.value=L.q||1.2,J.frequency.setValueAtTime(Math.max(80,L.hi||3e3),g),J.frequency.exponentialRampToValueAtTime(Math.max(60,L.lo||800),g+ce);let Ee=Me.createGain();Ee.gain.setValueAtTime(1e-4,g),Ee.gain.linearRampToValueAtTime(Math.max(3e-4,b),g+.004),Ee.gain.exponentialRampToValueAtTime(Math.max(2e-4,b*.3),g+ce*.34),Ee.gain.exponentialRampToValueAtTime(1e-4,le),O.connect(J),J.connect(Ee),w.push(K,J,Ee);let We=Ee;if(Me.createStereoPanner&&L.pan){let Ie=Me.createStereoPanner();Ie.pan.setValueAtTime(Bs(L.pan,-1,1),g),Ee.connect(Ie),We=Ie,w.push(Ie)}if(We.connect(ue),L.send>0&&C){let Ie=Me.createGain();Ie.gain.value=L.send,We.connect(Ie),Ie.connect(C),w.push(Ie)}xe(g,{att:.001,dur:.016,vol:Math.min(.16,b*1.1),dest:ue,type:"bandpass",freq:Math.min(7e3,2400+ge*1.6),q:1.8,music:!!ie}),O.start(g),X.start(g),ie?be([O,X],w,le+.05):Z([O,X],w,le+.05)}catch{}return le}function _n(g,M,b){try{let L=lr,U=.7,ie=b===3?760:b===4?1600:b===0?820:1050,le=M.pad,Me=b===0?Math.min(4,le.length):le.length,ge=b===0?.7:.32,ce=b===0?.036:.032;for(let ue=0;ue<Me;ue++){let _e=vn(le[ue]),w=ce*(ue===0?1.35:ue===1?.9:.72),O={type:"triangle",f0:_e,dur:U,hold:Math.max(.1,L-ge),att:ge,vol:w,dest:h,filter:{type:"lowpass",freq:ie,to:ie*.7,q:.5},music:!0};ue<2&&(O.trem={rate:4.6+ue*.5,depth:w*.26}),re(g,O),re(g,{type:"sine",f0:_e,detune:5,dur:U,hold:Math.max(.1,L-ge),att:ge+.1,vol:w*.6,dest:h,filter:{type:"lowpass",freq:ie*1.3,q:.5},music:!0})}if(xe(g,{att:Math.max(.25,ge*.8),hold:Math.max(.1,L-ge-.3),dur:.9,vol:b===0?.014:.009,dest:h,type:"bandpass",freq:1e3+ie*.35,freqTo:700,q:1.1,music:!0}),b!==0&&b!==4&&re(g,{type:"sawtooth",f0:vn(M.root+12),dur:U,hold:Math.max(.1,L-ge-.1),att:ge+.12,vol:.015*(b===3?1.5:1),dest:h,filter:{type:"lowpass",freq:420,q:.7},music:!0}),b===3){let ue=[63,68];for(let _e=0;_e<ue.length;_e++)re(g,{type:"sawtooth",f0:vn(ue[_e]),detune:_e?7:-7,dur:U,hold:Math.max(.1,L-.5),att:.5,vol:.02,dest:h,filter:{type:"lowpass",freq:780,q:1.4},trem:{rate:2.4,depth:.004},music:!0})}}catch{}}function Tt(g,M,b,L,U,ie){let le=g+.1;try{let Me=n;if(!Me)return le;let ge=U||a,ce=ie!==!1,ue=Me.createGain();ue.gain.value=1,ue.connect(ge);let _e=null;ce&&U==null&&(_e=Me.createGain(),_e.gain.value=.65,ue.connect(_e),_e.connect(x));let w=vn(M),O=[1,2,2.76,4.1,5.4],X=[.2,.1,.07,.045,.03],K=L?2.8:1.3;for(let J=0;J<O.length;J++){let Ee=re(g,{type:"sine",f0:w*O[J],dur:K*(1-J*.12),vol:X[J]*b,att:.004,dest:ue,music:ce});Ee>le&&(le=Ee)}xe(g,{att:.001,dur:.03,vol:.08*b,dest:ue,type:"bandpass",freq:2600,q:1.4,music:ce}),setTimeout(function(){try{ue.disconnect()}catch{}if(_e)try{_e.disconnect()}catch{}},Math.max(200,(le-Me.currentTime+.7)*1e3))}catch{}return le}function on(g,M,b,L,U){let ie=g+.2;try{let le=n;if(!le)return ie;let Me=vn(M),ge=.075,ce=Math.max(.04,b-ge);ie=g+ge+ce+.24;let ue=U===3?1e3:U===4?1900:1500,_e=le.createBiquadFilter();_e.type="lowpass",_e.Q.value=1.1,_e.frequency.setValueAtTime(ue,g),_e.frequency.linearRampToValueAtTime(ue*.7,ie);let w=le.createGain();w.gain.setValueAtTime(1e-4,g),w.gain.linearRampToValueAtTime(L,g+ge),w.gain.setValueAtTime(L,g+ge+ce),w.gain.exponentialRampToValueAtTime(1e-4,ie),_e.connect(w);let O=[],X=[_e,w],K=w;if(le.createStereoPanner){let He=le.createStereoPanner();He.pan.setValueAtTime(-.12,g),w.connect(He),K=He,X.push(He)}K.connect(d);let J=le.createGain();J.gain.value=.55,K.connect(J),J.connect(x),X.push(J);let Ee=function(He,ut,Ze){let je=le.createOscillator();je.type=He,je.frequency.setValueAtTime(Me,g),Ze&&je.detune.setValueAtTime(Ze,g);let tn=le.createGain();return tn.gain.value=ut,je.connect(tn),tn.connect(_e),je.start(g),O.push(je),je},We=Ee("sawtooth",.42,0),Ie=Ee("triangle",.5,4),Te=le.createOscillator();Te.type="sine",Te.frequency.value=U===3?6.1:5.3;let De=le.createGain();De.gain.value=U===3?12:9,Te.connect(De),De.connect(We.detune),De.connect(Ie.detune),Te.start(g),O.push(Te),X.push(De),be(O,X,ie+.05)}catch{}return ie}function $e(g,M,b){try{re(g,{type:"sine",f0:b?118:105,f1:b?36:44,glide:b?.22:.14,dur:b?.5:.32,vol:(b?.95:.72)*M,att:.004,dest:f,music:!0}),re(g,{type:"triangle",f0:b?62:70,f1:b?45:52,glide:.18,dur:.2,vol:.16*M,att:.004,dest:f,filter:{type:"lowpass",freq:240,q:.7},music:!0}),xe(g,{att:.002,dur:b?.2:.11,vol:.15*M,dest:f,type:"lowpass",freq:300,freqTo:90,q:.8,music:!0})}catch{}}function ln(g,M,b){try{let L=b||800;re(g,{type:"triangle",f0:L,f1:L*.92,glide:.02,dur:.05,vol:.15*M,att:.001,dest:f,filter:{type:"bandpass",freq:900,q:3.5},music:!0}),xe(g,{att:.001,dur:.018,vol:.075*M,dest:f,type:"bandpass",freq:1700,q:2.2,music:!0})}catch{}}function gt(g,M,b,L){try{let U=L||(b?140:185);re(g,{type:"triangle",f0:U*1.55,f1:U*.6,glide:.14,dur:b?.26:.17,vol:.3*M,att:.003,dest:f,music:!0}),re(g,{type:"sine",f0:U*.9,f1:U*.5,glide:.12,dur:b?.24:.16,vol:.24*M,att:.003,dest:f,music:!0}),xe(g,{att:.002,dur:.07,vol:.1*M,dest:f,type:"bandpass",freq:750,freqTo:380,q:1.1,music:!0})}catch{}}function bt(g,M,b,L,U){let ie=g+.1;try{let le=n;if(!le)return ie;let Me=L||f,ge=U!==!1,ce=b?118:190,ue=b?2.4:1.1,_e=[1,1.48,2.02,2.71,3.56,4.9],w=[.22,.12,.1,.07,.045,.03],O=le.createGain();O.gain.value=1,O.connect(Me);let X=null;ge&&L==null&&(X=le.createGain(),X.gain.value=.55,O.connect(X),X.connect(x));for(let K=0;K<_e.length;K++){let J={type:"sine",f0:ce*_e[K]*1.02,f1:ce*_e[K]*.97,glide:ue*.7,dur:ue*(1-K*.1),vol:w[K]*M,att:.008,dest:O,music:ge};K<2&&(J.trem={rate:5.5,depth:w[K]*M*.25});let Ee=re(g,J);Ee>ie&&(ie=Ee)}xe(g,{att:.006,dur:ue*.8,vol:.14*M,dest:O,type:"bandpass",freq:b?1400:2200,freqTo:b?420:900,q:1.2,music:ge}),xe(g,{att:.004,dur:.4,vol:.06*M,dest:O,type:"highpass",freq:5e3,q:.7,music:ge}),setTimeout(function(){try{O.disconnect()}catch{}if(X)try{X.disconnect()}catch{}},Math.max(200,(ie-le.currentTime+.7)*1e3))}catch{}return ie}function B(g,M,b){try{let L=b||.24;xe(g,{att:.002,dur:L,vol:.15*M,dest:f,type:"highpass",freq:5200,q:.7,music:!0}),xe(g,{att:.002,dur:L*.6,vol:.08*M,dest:f,type:"bandpass",freq:3400,q:1.2,music:!0})}catch{}}function I(g,M,b,L,U){let ie=M;try{let le=Bs(isFinite(L)?L:1,.3,3),Me=12*Math.log(le)/Math.LN2,ge=U?null:b,ce=!0;if(g==="waveStart")ie=Math.max(ie,Tt(M,74+Me,.42,!0,ge,ce)),ie=Math.max(ie,pe(M+.18,.9,820*le,b)),ie=Math.max(ie,pe(M+.3,.7,820*le,b));else if(g==="waveClear"){ie=Math.max(ie,Tt(M,81+Me,.36,!0,ge,ce));let ue=[74,77,81,86];for(let _e=0;_e<ue.length;_e++)ie=Math.max(ie,j(M+.02+_e*.07,ue[_e]+Me,.11,fs[2],ge||d,ce))}else if(g==="boss")ie=Math.max(ie,bt(M,.75,!0,ge,ce)),ie=Math.max(ie,Tt(M+.05,63+Me,.25,!0,ge,ce));else if(g==="victory"){ie=Math.max(ie,Tt(M,74+Me,.4,!0,ge,ce)),ie=Math.max(ie,Tt(M+.22,81+Me,.34,!0,ge,ce));let ue=[74,77,81,86,89,93];for(let _e=0;_e<ue.length;_e++)ie=Math.max(ie,j(M+.05+_e*.085,ue[_e]+Me,.12,fs[4],ge||d,ce))}else if(g==="defeat")ie=Math.max(ie,Tt(M,62+Me,.36,!0,ge,ce)),ie=Math.max(ie,j(M+.35,57+Me,.1,fs[0],ge||d,ce)),ie=Math.max(ie,j(M+.75,50+Me,.12,fs[0],ge||d,ce));else if(g==="upgrade"){ie=Math.max(ie,Tt(M,81+Me,.32,!1,ge,ce));let ue=[74,77,81,86];for(let _e=0;_e<ue.length;_e++)ie=Math.max(ie,j(M+_e*.07,ue[_e]+Me,.1,fs[2],ge||d,ce))}}catch{}return ie}function pe(g,M,b,L){let U=re(g,{type:"triangle",f0:b,f1:b*.92,glide:.02,dur:.05,vol:.5*M,att:.001,dest:L,filter:{type:"bandpass",freq:b*1.1,q:3.5}}),ie=xe(g,{att:.001,dur:.018,vol:.25*M,dest:L,type:"bandpass",freq:1700,q:2.2});return Math.max(U,ie)}function Ae(g,M,b,L){let U=M;try{let ie=Bs(isFinite(L)?L:1,.3,3),le=12*Math.log(ie)/Math.LN2;g==="pickup"?(U=Math.max(U,j(M,81+le,.1,fs[2],b,!1)),U=Math.max(U,j(M+.05,86+le,.07,fs[2],b,!1))):g==="upgrade_pick"?U=Math.max(U,Tt(M,81+le,.3,!1,b,!1)):g==="combo_up"&&(U=Math.max(U,j(M,74+le,.05,fs[2],b,!1)))}catch{}return U}function Re(g,M){try{let b=Math.floor(g/16),L=g%16,U=he,ie=qp[U]||qp[0],le=ie[b%ie.length];if(L===0&&(_n(M,le,U),U===0?b%2===0&&Tt(M,b%4===0?74:69,.5,!0,null,!0):U===4?(Tt(M,b%4===0?77:72,.42,!1,null,!0),b>0&&b%4===0&&bt(M,.55,!1)):b>0&&b%4===0&&bt(M,U===3?1:.75,U===3),U===2||U===3?b%4===3&&Xt(M,lr*.95,U===3?.2:.15):U===4&&b%4===3&&Xt(M,lr*.95,.09)),U===0)L===0&&(Mt(M,le.root,lr*.86,.8),j(M+.03,le.pad[0],.085,fs[0],d,!0));else{let ue=OM[U],_e=ue?ue[L]:null;if(_e!=null){let w=L%4===0?1:L%2===0?.84:.72;we(M,le.root+_e,U,w)}}let Me=zM[U],ge=Me?Me[L]:null;if(ge!=null){let ue=le.arp,_e=ue[(ge%ue.length+ue.length)%ue.length],w=fs[U],O=L%4===0?1:L%2===0?.8:.64;j(M,_e,w.vol*O,w,d,!0)}let ce=kM[U];if(ce&&ce.length)for(let ue=0;ue<ce.length;ue++){let _e=ce[ue];if(_e[0]===L){let w=le.arp,O=w[(_e[1]%w.length+w.length)%w.length],X=Math.max(.12,_e[2]*yl*.92);on(M,O,X,U===3?.08:U===4?.07:U===1?.04:.055,U)}}if(U===0)L===8&&ln(M,.4,760);else{let ue=HM[U];ue&&ue.indexOf(L)>=0&&$e(M,U===3?1:U===1?.66:U===4?.6:.86,U===3);let _e=GM[U];_e&&_e.indexOf(L)>=0&&gt(M,U===3?1:U===1?.42:U===4?.55:.82,U===3),U===1?L%4===2&&ln(M,.55,820):U===2||U===3?(L%2===0&&L!==14&&ln(M,(L%4===2?.8:.52)*(U===3?1.15:1),L%4===2?840:760),L===14&&B(M,U===3?1:.8,U===3?.34:.24),U===3&&((L===10||L===15)&&gt(M,.9,!0,L===10?130:100),(L===3||L===11)&&ln(M,.85,680))):U===4&&(L%4===2&&ln(M,.55,820),L%4===0&&L!==0&&ln(M,.32,760),L===14&&B(M,.45,.22))}}catch{}}function Ye(g,M){try{if(N===0){Re(g,M);return}let b=Math.floor(g/16),L=g%16,U=he,ie=Wp[U]||Wp[0],le=ie[b%ie.length];if(L===0&&(yt(M,le,U),U>=2&&b>0&&b%4===0&&kt(M,U===3?1:.8),U>=2&&b%4===3&&Xt(M,lr*.95,U===3?.2:.15)),U===0)L===0?Mt(M,le.root,lr*.47,1):L===8&&Mt(M,le.root+7,lr*.45,.78);else{let ce=AM[U],ue=ce?ce[L]:null;if(ue!=null){let _e=L%4===0?1:L%2===0?.84:.72;we(M,le.root+ue,U,_e)}}let Me=CM[U],ge=Me?Me[L]:null;if(ge!=null){let ce=le.arp,ue=ce[(ge%ce.length+ce.length)%ce.length],_e=L%4===0?1:L%2===0?.82:.68;Ke(M,ue,U,_e,L)}if(U===0)L===0&&Be(M,.32,!1,!0);else{let ce=LM[U];ce&&ce.indexOf(L)>=0&&Be(M,U===3?1:U===1?.7:.88,U===3,!1);let ue=DM[U];ue&&ue.indexOf(L)>=0&&Qe(M,U===1?.5:U===3?1:U===4?.7:.9,U===3),U===1?L%4===2&&Fe(M,.55):U===2||U===3?L!==14&&Fe(M,(L%2===0?.8:.5)*(U===3?1.1:1)):U===4&&L%2===0&&L!==14&&Fe(M,.62),L===14&&_t(M,U===3?1:U===1?.5:.85),U===3&&((L===10||L===15)&&at(M,.95,L===10?118:92),(L===3||L===11)&&Dt(M,.8))}}catch{}}function Xe(){try{if(!n||!Q||W||n.state!=="running")return;let g=n.currentTime;se<g-.05&&(se=g+.06);let M=0;for(;se<g+bM&&M<24;)Ye(me,se),me++,se+=yl,M++}catch{}}function fe(){try{for(let g of Array.from(ye))try{g.stop(0)}catch{}if(ye.clear(),n&&o){let g=n.currentTime;o.gain.cancelScheduledValues(g),o.gain.setValueAtTime(1,g)}if(n&&A){let g=n.currentTime;A.gain.cancelScheduledValues(g),A.gain.setValueAtTime(Od,g)}if(n&&v){let g=n.currentTime;v.gain.cancelScheduledValues(g),v.gain.setValueAtTime(.34,g)}}catch{}}function Se(g,M,b){try{let L=n,U=[],ie=[],le=L.createBiquadFilter();le.type="lowpass",le.Q.value=2,le.frequency.setValueAtTime(520,g),le.frequency.exponentialRampToValueAtTime(160,g+1.25);let Me=L.createWaveShaper();Me.curve=y,Me.oversample="2x";let ge=L.createGain();ge.gain.value=.5;let ce=L.createGain();ce.gain.setValueAtTime(1e-4,g),ce.gain.linearRampToValueAtTime(.6,g+.08),ce.gain.setValueAtTime(.6,g+.95),ce.gain.exponentialRampToValueAtTime(1e-4,g+1.62),le.connect(Me),Me.connect(ge),ge.connect(ce),ce.connect(M),ie.push(le,Me,ge,ce);let ue=[[58,-14],[58,17],[41,5]];for(let O=0;O<ue.length;O++){let X=ue[O][0]*b,K=L.createOscillator();K.type="sawtooth",K.frequency.setValueAtTime(X,g),K.frequency.exponentialRampToValueAtTime(X*.84,g+1.2),K.detune.setValueAtTime(ue[O][1],g);let J=L.createGain();J.gain.value=.5,K.connect(J),J.connect(le),K.start(g),U.push(K),ie.push(J)}let _e=L.createOscillator();_e.type="sine",_e.frequency.value=24;let w=L.createGain();w.gain.value=.3,_e.connect(w),w.connect(ge.gain),_e.start(g),U.push(_e),ie.push(w),Z(U,ie,g+1.72)}catch{}return re(g,{type:"sine",f0:44*b,f1:30*b,glide:.3,dur:1.1,vol:.4,att:.06,hold:.6,dest:M}),xe(g,{att:.05,dur:.8,vol:.2,dest:M,type:"bandpass",freq:700*b,freqTo:260*b,q:1}),re(g+.12,{type:"square",f0:320*b,f1:300*b,glide:.7,dur:.8,vol:.09,att:.02,dest:M,filter:{type:"bandpass",freq:950*b,to:700*b,q:7}}),re(g+.12,{type:"triangle",f0:467*b,f1:440*b,glide:.8,dur:.7,vol:.07,att:.03,dest:M,filter:{type:"bandpass",freq:1300*b,q:9}}),g+1.75}function Je(g,M,b){try{let L=n,U=[],ie=[],le=L.createBiquadFilter();le.type="bandpass",le.frequency.setValueAtTime(1900*b,g),le.frequency.exponentialRampToValueAtTime(1200*b,g+.9),le.Q.value=1.3;let Me=L.createWaveShaper();Me.curve=y,Me.oversample="2x";let ge=L.createGain();ge.gain.value=.5;let ce=L.createGain();ce.gain.setValueAtTime(1e-4,g),ce.gain.linearRampToValueAtTime(.55,g+.02),ce.gain.setValueAtTime(.55,g+.62),ce.gain.exponentialRampToValueAtTime(1e-4,g+.92),le.connect(Me),Me.connect(ge),ge.connect(ce),ce.connect(M),ie.push(le,Me,ge,ce);let ue=[[210,-8,"sawtooth"],[213,9,"square"],[420,0,"sawtooth"]];for(let O=0;O<ue.length;O++){let X=ue[O][0]*b,K=L.createOscillator();K.type=ue[O][2],K.frequency.setValueAtTime(X,g),K.frequency.exponentialRampToValueAtTime(X*.93,g+.6),K.detune.setValueAtTime(ue[O][1],g);let J=L.createGain();J.gain.value=.45,K.connect(J),J.connect(le),K.start(g),U.push(K),ie.push(J)}let _e=L.createOscillator();_e.type="square",_e.frequency.value=46;let w=L.createGain();w.gain.value=.32,_e.connect(w),w.connect(ge.gain),_e.start(g),U.push(_e),ie.push(w),Z(U,ie,g+.98)}catch{}return xe(g,{att:.01,dur:.7,vol:.14,dest:M,type:"highpass",freq:2400*b,freqTo:5200*b,q:.7}),re(g,{type:"sine",f0:74*b,f1:58*b,glide:.6,dur:.7,vol:.3,att:.01,hold:.2,dest:M}),g+1}function Y(g,M,b,L,U){let ie=M+.4,le=(ge,ce)=>{ce.dest=b,U&&(ce.music=!0);let ue=re(ge,ce);return ue>ie&&(ie=ue),ue},Me=(ge,ce)=>{ce.dest=b,U&&(ce.music=!0);let ue=xe(ge,ce);return ue>ie&&(ie=ue),ue};try{if(g==="waveStart"){let ge=[62,69,74,77,81,86];for(let ce=0;ce<ge.length;ce++){let ue=ge[ce];le(M+ce*.065,{type:ce<2?"triangle":"sawtooth",f0:vn(ue)*L,dur:.34,vol:.11,att:.004,filter:{type:"lowpass",freq:3600,to:1400,q:2}}),le(M+ce*.065,{type:"sine",f0:vn(ue+12)*L,dur:.2,vol:.03,att:.004})}le(M,{type:"sine",f0:84*L,f1:45*L,glide:.12,dur:.38,vol:.32,att:.004}),Me(M,{att:.28,dur:.14,vol:.07,type:"bandpass",freq:1200*L,freqTo:6e3*L,q:1.4,attackExp:!0})}else if(g==="waveClear"){let ge=[72,77,81,84,89,93];for(let ce=0;ce<ge.length;ce++){let ue=ge[ce];le(M+ce*.06,{type:ce%2?"sine":"triangle",f0:vn(ue)*L,dur:.42,vol:.1,att:.004}),le(M+ce*.06,{type:"sine",f0:vn(ue+12)*L,dur:.25,vol:.028,att:.004})}le(M,{type:"triangle",f0:vn(41)*L,dur:.5,vol:.2,att:.02,hold:.35})}else if(g==="boss"){let ge=[38,45,51];for(let ce=0;ce<ge.length;ce++)le(M+ce*.02,{type:"sawtooth",f0:vn(ge[ce])*L,detune:ce%2?8:-8,dur:.6,vol:.14,att:.14,hold:.45,filter:{type:"lowpass",freq:620,to:280,q:1.6},drive:!0});le(M,{type:"sine",f0:55*L,f1:34*L,glide:.6,dur:.7,vol:.5,att:.05,hold:.5}),le(M+.1,{type:"square",f0:328*L,f1:300*L,glide:.7,dur:.8,vol:.08,att:.05,filter:{type:"bandpass",freq:900,q:8}}),Me(M,{att:.3,dur:.5,vol:.14,type:"bandpass",freq:300,freqTo:2200,q:1.5,attackExp:!0})}else if(g==="victory"){let ge=[53,60,65,69,72,76];for(let ue=0;ue<ge.length;ue++)le(M,{type:"sawtooth",f0:vn(ge[ue])*L,detune:(ue%3-1)*6,dur:.8,vol:.055,att:.1,hold:.9,filter:{type:"lowpass",freq:1500,to:800,q:.8}});let ce=[65,69,72,77,81,84,89];for(let ue=0;ue<ce.length;ue++)le(M+.05+ue*.085,{type:ue%2?"sine":"triangle",f0:vn(ce[ue])*L,dur:.55,vol:.1,att:.004}),le(M+.05+ue*.085,{type:"sine",f0:vn(ce[ue]+12)*L,dur:.3,vol:.03,att:.004});le(M,{type:"sine",f0:vn(41)*L,dur:.9,vol:.28,att:.03,hold:.8}),Me(M+.25,{att:.25,dur:.6,vol:.06,type:"highpass",freq:6e3,q:.7})}else if(g==="defeat"){let ge=[69,65,62,57];for(let ue=0;ue<ge.length;ue++)le(M+ue*.24,{type:"triangle",f0:vn(ge[ue])*L,dur:.55,vol:.13,att:.004,filter:{type:"lowpass",freq:1600,to:700,q:1.5}}),le(M+ue*.24,{type:"sawtooth",f0:vn(ge[ue]-12)*L,dur:.6,vol:.06,att:.004,filter:{type:"lowpass",freq:700,q:1}});let ce=[38,45,50,53];for(let ue=0;ue<ce.length;ue++)le(M+.9,{type:"sawtooth",f0:vn(ce[ue])*L,detune:ue%2?7:-7,dur:.9,vol:.05,att:.35,hold:.8,filter:{type:"lowpass",freq:700,to:350,q:.8}});le(M+.9,{type:"sine",f0:73.4*L,f1:46*L,glide:1.2,dur:1,vol:.25,att:.1,hold:.7})}else if(g==="upgrade"){let ge=N===0?[74,77,81,86,89]:[74,78,81,86,90];for(let ce=0;ce<ge.length;ce++)le(M+ce*.055,{type:ce%2?"sine":"triangle",f0:vn(ge[ce])*L,dur:.32,vol:.1,att:.004}),le(M+ce*.055,{type:"sine",f0:vn(ge[ce]+12)*L,dur:.2,vol:.03,att:.004});Me(M+.05,{att:.16,dur:.25,vol:.05,type:"highpass",freq:6500*L,q:.7})}}catch{}if(N===0)try{let ge=I(g,M,b,L,U);ge>ie&&(ie=ge)}catch{}return ie}let ve={shoot_pulse(g,M,b){return re(g,{type:"sawtooth",f0:1500*b,f1:240*b,glide:.055,dur:.06,vol:.14,att:.001,dest:M,filter:{type:"lowpass",freq:3200*b,to:900*b,q:3}}),re(g,{type:"square",f0:300*b,f1:90*b,glide:.04,dur:.05,vol:.09,att:.001,dest:M,filter:{type:"lowpass",freq:900*b,q:1}}),re(g,{type:"sine",f0:165*b,f1:52*b,glide:.08,dur:.13,vol:.5,att:.002,dest:M}),xe(g,{att:.001,dur:.03,vol:.13,dest:M,type:"highpass",freq:3500*b,q:.7}),xe(g,{att:.001,dur:.05,vol:.1,dest:M,type:"bandpass",freq:1800*b,freqTo:700*b,q:2}),g+.2},shoot_corona(g,M,b){xe(g,{att:.002,dur:.24,vol:.42,dest:M,type:"bandpass",freq:1400*b,freqTo:260*b,q:.8}),xe(g,{att:.002,dur:.1,vol:.2,dest:M,type:"highpass",freq:1200*b,q:.7}),re(g,{type:"sine",f0:130*b,f1:42*b,glide:.12,dur:.32,vol:.62,att:.003,dest:M}),re(g,{type:"triangle",f0:230*b,f1:70*b,glide:.18,dur:.2,vol:.22,att:.002,dest:M,filter:{type:"lowpass",freq:800*b,q:1}});let L=[.02,.055,.095,.14];for(let U=0;U<L.length;U++)xe(g+L[U],{att:.001,dur:.035,vol:.12-U*.02,dest:M,type:"bandpass",freq:(2400-U*350)*b,q:3});return g+.42},shoot_rail(g,M,b){return re(g,{type:"sawtooth",f0:1900*b,f1:140*b,glide:.12,dur:.22,vol:.24,att:.001,dest:M,filter:{type:"lowpass",freq:5200*b,to:1200*b,q:2}}),xe(g,{att:.001,dur:.16,vol:.38,dest:M,type:"bandpass",freq:3200*b,freqTo:700*b,q:2}),xe(g+.02,{att:.01,dur:.5,vol:.3,dest:M,type:"bandpass",freq:3600*b,freqTo:280*b,q:1.2}),xe(g+.02,{att:.03,dur:.35,vol:.12,dest:M,type:"highpass",freq:5e3*b,freqTo:1200*b,q:.7}),re(g,{type:"sine",f0:95*b,f1:32*b,glide:.22,dur:.6,vol:.85,att:.003,dest:M}),re(g,{type:"triangle",f0:190*b,f1:58*b,glide:.2,dur:.28,vol:.3,att:.002,dest:M,filter:{type:"lowpass",freq:700*b,q:1}}),re(g+.015,{type:"square",f0:2600*b,f1:420*b,glide:.3,dur:.3,vol:.06,att:.005,dest:M,filter:{type:"lowpass",freq:4e3*b,to:900*b,q:4}}),g+.8},hit(g,M,b){return re(g,{type:"triangle",f0:1500*b,f1:1250*b,glide:.04,dur:.055,vol:.22,att:.001,dest:M}),re(g,{type:"square",f0:2900*b,dur:.02,vol:.06,att:.001,dest:M,filter:{type:"lowpass",freq:5e3*b,q:1}}),xe(g,{att:.001,dur:.015,vol:.1,dest:M,type:"highpass",freq:5e3*b,q:.7}),g+.1},kill(g,M,b){let L=[880,1109,1397,1760];for(let U=0;U<L.length;U++)re(g+U*.045,{type:U%2?"sine":"triangle",f0:L[U]*b,f1:L[U]*1.05*b,dur:.1,vol:.15-U*.02,att:.002,dest:M});return xe(g,{att:.02,dur:.2,vol:.07,dest:M,type:"highpass",freq:5e3*b,freqTo:9e3*b,q:.7}),g+.3},explosion(g,M,b){return xe(g,{att:.004,dur:.65,vol:.62,dest:M,type:"lowpass",freq:2200*b,freqTo:110*b,q:1}),xe(g,{att:.002,dur:.45,vol:.26,dest:M,type:"bandpass",freq:650*b,freqTo:180*b,q:.7}),re(g,{type:"sine",f0:115*b,f1:30*b,glide:.16,dur:.62,vol:.8,att:.004,dest:M}),re(g,{type:"sawtooth",f0:72*b,f1:36*b,glide:.3,dur:.5,vol:.25,att:.006,dest:M,filter:{type:"lowpass",freq:320,q:1.2}}),g+.85},player_hurt(g,M,b){return re(g,{type:"sine",f0:155*b,f1:54*b,glide:.1,dur:.22,vol:.55,att:.003,dest:M}),re(g,{type:"sawtooth",f0:115*b,f1:70*b,glide:.15,dur:.16,vol:.2,att:.002,dest:M,drive:!0,filter:{type:"lowpass",freq:650,q:1.2}}),xe(g,{att:.002,dur:.12,vol:.2,dest:M,type:"lowpass",freq:500,q:.8}),re(g,{type:"square",f0:260*b,f1:170*b,glide:.06,dur:.05,vol:.08,att:.001,dest:M,drive:!0,filter:{type:"lowpass",freq:900,q:2}}),g+.4},shield_break(g,M,b){let L=[2637,3136,2093,2794,1568,3520];for(let U=0;U<L.length;U++)re(g+U*.018,{type:U%2?"triangle":"sine",f0:L[U]*b,f1:L[U]*.55*b,glide:.3,dur:Math.max(.12,.34-U*.02),vol:.085,att:.002,dest:M});return xe(g,{att:.002,dur:.28,vol:.2,dest:M,type:"highpass",freq:4200*b,freqTo:2500*b,q:.7}),re(g,{type:"sine",f0:130*b,f1:48*b,glide:.15,dur:.24,vol:.3,att:.003,dest:M}),g+.6},shield_recharge(g,M,b){return re(g,{type:"sine",f0:392*b,f1:784*b,glide:.5,dur:.2,vol:.1,att:.12,hold:.35,dest:M}),re(g+.15,{type:"sine",f0:587*b,f1:1175*b,glide:.45,dur:.2,vol:.08,att:.1,hold:.3,dest:M}),re(g+.28,{type:"triangle",f0:880*b,f1:1760*b,glide:.35,dur:.18,vol:.06,att:.08,hold:.2,dest:M}),xe(g,{att:.34,dur:.14,vol:.05,dest:M,type:"bandpass",freq:2500*b,freqTo:6500*b,q:2,attackExp:!0}),g+.95},dash(g,M,b){return xe(g,{att:.05,dur:.12,vol:.26,dest:M,type:"bandpass",freq:350*b,freqTo:1900*b,q:1.4}),xe(g+.06,{att:.02,dur:.24,vol:.24,dest:M,type:"bandpass",freq:1900*b,freqTo:320*b,q:1.6}),xe(g,{att:.03,dur:.2,vol:.08,dest:M,type:"highpass",freq:3500*b,q:.7}),re(g,{type:"sine",f0:280*b,f1:420*b,glide:.1,dur:.1,vol:.06,att:.03,dest:M}),g+.4},jump(g,M,b){return xe(g,{att:.025,dur:.12,vol:.14,dest:M,type:"bandpass",freq:480*b,freqTo:1500*b,q:1.2}),re(g,{type:"sine",f0:250*b,f1:430*b,glide:.12,dur:.1,vol:.1,att:.015,dest:M}),g+.22},land(g,M,b){return re(g,{type:"sine",f0:140*b,f1:44*b,glide:.09,dur:.17,vol:.42,att:.003,dest:M}),xe(g,{att:.002,dur:.11,vol:.2,dest:M,type:"lowpass",freq:320,q:.9}),re(g,{type:"triangle",f0:90*b,dur:.08,vol:.12,att:.002,dest:M}),g+.26},dry_fire(g,M,b){return xe(g,{att:.001,dur:.025,vol:.16,dest:M,type:"highpass",freq:2200*b,q:1}),re(g,{type:"triangle",f0:340*b,f1:220*b,glide:.02,dur:.035,vol:.12,att:.001,dest:M}),g+.07},swap(g,M,b){return xe(g,{att:.02,dur:.11,vol:.15,dest:M,type:"bandpass",freq:2600*b,freqTo:1100*b,q:1}),re(g+.03,{type:"triangle",f0:1500*b,f1:1100*b,glide:.03,dur:.05,vol:.06,att:.002,dest:M}),xe(g+.05,{att:.001,dur:.02,vol:.09,dest:M,type:"highpass",freq:4200*b,q:.9}),g+.2},reload_start(g,M,b){return xe(g,{att:.001,dur:.05,vol:.22,dest:M,type:"bandpass",freq:1900*b,q:3}),re(g,{type:"square",f0:190*b,f1:130*b,glide:.03,dur:.04,vol:.12,att:.001,dest:M,filter:{type:"lowpass",freq:800,q:1}}),xe(g+.1,{att:.07,dur:.14,vol:.08,dest:M,type:"bandpass",freq:1100*b,freqTo:2400*b,q:4}),re(g+.1,{type:"sawtooth",f0:230*b,f1:420*b,glide:.3,dur:.12,vol:.06,att:.06,hold:.16,dest:M,filter:{type:"lowpass",freq:1500,q:2},trem:{rate:34,depth:.03}}),xe(g+.3,{att:.001,dur:.03,vol:.14,dest:M,type:"bandpass",freq:1500*b,q:3}),g+.6},reload_done(g,M,b){return re(g,{type:"sine",f0:150*b,f1:66*b,glide:.05,dur:.09,vol:.3,att:.002,dest:M}),xe(g,{att:.001,dur:.04,vol:.12,dest:M,type:"bandpass",freq:800*b,q:2}),re(g+.05,{type:"triangle",f0:880*b,dur:.22,vol:.1,att:.003,dest:M}),re(g+.11,{type:"triangle",f0:1320*b,dur:.22,vol:.1,att:.003,dest:M}),g+.45},enemy_shoot_bulwark(g,M,b){return re(g,{type:"sine",f0:270*b,f1:68*b,glide:.2,dur:.32,vol:.5,att:.004,dest:M}),re(g,{type:"sawtooth",f0:180*b,f1:58*b,glide:.22,dur:.26,vol:.15,att:.003,dest:M,filter:{type:"lowpass",freq:700,to:300,q:2}}),xe(g,{att:.003,dur:.16,vol:.2,dest:M,type:"lowpass",freq:900*b,freqTo:300,q:1}),g+.42},enemy_shoot_boss(g,M,b){return re(g,{type:"sawtooth",f0:330*b,f1:88*b,glide:.26,dur:.3,vol:.24,att:.004,dest:M,drive:!0,filter:{type:"lowpass",freq:1100,to:400,q:4}}),re(g,{type:"square",f0:333*b,f1:90*b,glide:.26,dur:.28,vol:.1,att:.004,dest:M,filter:{type:"lowpass",freq:900,to:300,q:3}}),re(g,{type:"sine",f0:72*b,f1:40*b,glide:.2,dur:.34,vol:.45,att:.004,dest:M}),xe(g,{att:.01,dur:.2,vol:.12,dest:M,type:"bandpass",freq:1600*b,freqTo:320*b,q:1.5}),g+.45},enemy_spawn(g,M,b){return re(g,{type:"sine",f0:185*b,f1:540*b,glide:.55,dur:.2,vol:.12,att:.14,hold:.3,dest:M}),re(g,{type:"triangle",f0:192*b,f1:562*b,glide:.55,dur:.2,vol:.1,att:.16,hold:.28,dest:M}),re(g+.1,{type:"sawtooth",f0:370*b,f1:1080*b,glide:.5,dur:.2,vol:.05,att:.2,hold:.2,dest:M,filter:{type:"lowpass",freq:1500,q:2}}),xe(g,{att:.3,dur:.2,vol:.12,dest:M,type:"bandpass",freq:420*b,freqTo:2600*b,q:1.8,attackExp:!0}),g+.8},boss_roar(g,M,b){return Se(g,M,b)},boss_laser_warn(g,M,b){re(g,{type:"triangle",f0:520*b,f1:1320*b,glide:.75,dur:.18,vol:.17,att:.06,hold:.42,dest:M,trem:{rate:18,depth:.025}}),re(g,{type:"square",f0:1040*b,f1:2640*b,glide:.75,dur:.18,vol:.05,att:.08,hold:.38,dest:M,filter:{type:"lowpass",freq:3e3,q:1}});for(let L=0;L<4;L++)re(g+L*.18,{type:"sine",f0:880*Math.pow(1.12,L)*b,dur:.07,vol:.1,att:.005,dest:M});return g+1},boss_laser(g,M,b){return Je(g,M,b)},chrono_on(g,M,b){re(g,{type:"sine",f0:190*b,f1:42*b,glide:.7,dur:.5,vol:.34,att:.06,hold:.15,dest:M}),re(g,{type:"triangle",f0:380*b,f1:84*b,glide:.7,dur:.45,vol:.12,att:.1,hold:.1,dest:M}),xe(g,{att:.25,hold:.15,dur:.4,vol:.16,dest:M,type:"bandpass",freq:180*b,freqTo:3200*b,q:2,attackExp:!0});let L=[[.3,1175],[.42,1480],[.54,1760],[.66,2349],[.8,2960]];for(let U=0;U<L.length;U++)re(g+L[U][0],{type:"sine",f0:L[U][1]*b,dur:.5,vol:.045,att:.05,dest:M});return g+1.35},chrono_off(g,M,b){return xe(g,{att:.22,dur:.02,vol:.2,dest:M,type:"bandpass",freq:2500*b,freqTo:5200*b,q:2,attackExp:!0}),re(g+.22,{type:"sine",f0:140*b,f1:46*b,glide:.08,dur:.22,vol:.45,att:.003,dest:M}),re(g+.22,{type:"square",f0:1300*b,f1:200*b,glide:.05,dur:.06,vol:.14,att:.001,dest:M,filter:{type:"lowpass",freq:3e3,q:2}}),xe(g+.22,{att:.001,dur:.035,vol:.16,dest:M,type:"highpass",freq:3200*b,q:.8}),g+.55},pickup(g,M,b){let L=[[0,1175],[.055,1480],[.11,1760]];for(let U=0;U<L.length;U++)re(g+L[U][0],{type:"triangle",f0:L[U][1]*b,dur:.3,vol:.12,att:.003,dest:M}),re(g+L[U][0],{type:"sine",f0:L[U][1]*2*b,dur:.2,vol:.04,att:.003,dest:M});return xe(g,{att:.02,dur:.25,vol:.05,dest:M,type:"highpass",freq:6e3*b,q:.7}),g+.5},ui_hover(g,M,b){return re(g,{type:"sine",f0:1250*b,f1:1500*b,glide:.03,dur:.035,vol:.055,att:.002,dest:M}),xe(g,{att:.001,dur:.015,vol:.025,dest:M,type:"highpass",freq:5200*b,q:.8}),g+.07},ui_click(g,M,b){return re(g,{type:"triangle",f0:950*b,f1:680*b,glide:.03,dur:.055,vol:.15,att:.001,dest:M}),re(g,{type:"square",f0:1900*b,dur:.02,vol:.035,att:.001,dest:M,filter:{type:"lowpass",freq:4e3,q:1}}),xe(g,{att:.001,dur:.02,vol:.06,dest:M,type:"highpass",freq:3200*b,q:.8}),g+.09},wave_clear(g,M,b){return Y("waveClear",g,M,b,!1)},upgrade_pick(g,M,b){let L=N===0?[74,77,81,86]:[74,78,81,86];for(let U=0;U<L.length;U++)re(g+U*.06,{type:"triangle",f0:vn(L[U])*b,dur:.3,vol:.11,att:.003,dest:M}),re(g+U*.06,{type:"sine",f0:vn(L[U]+12)*b,dur:.22,vol:.035,att:.003,dest:M});return xe(g+.1,{att:.15,dur:.22,vol:.05,dest:M,type:"highpass",freq:6e3*b,q:.7}),g+.65},defeat(g,M,b){return Y("defeat",g,M,b,!1)},victory(g,M,b){return Y("victory",g,M,b,!1)},combo_up(g,M,b){return re(g,{type:"triangle",f0:1400*b,dur:.045,vol:.075,att:.002,dest:M}),re(g+.05,{type:"triangle",f0:1865*b,dur:.055,vol:.075,att:.002,dest:M}),g+.14},headshot(g,M,b){return re(g,{type:"triangle",f0:2100*b,f1:1800*b,glide:.05,dur:.09,vol:.2,att:.001,dest:M}),re(g,{type:"sine",f0:3136*b,dur:.16,vol:.1,att:.002,dest:M}),re(g,{type:"sine",f0:180*b,f1:70*b,glide:.05,dur:.1,vol:.3,att:.002,dest:M}),xe(g,{att:.001,dur:.03,vol:.14,dest:M,type:"highpass",freq:4500*b,q:.8}),xe(g,{att:.001,dur:.06,vol:.1,dest:M,type:"bandpass",freq:2300*b,freqTo:1500*b,q:2}),g+.22},shield_hit(g,M,b){return re(g,{type:"triangle",f0:1900*b,f1:1500*b,glide:.08,dur:.14,vol:.14,att:.001,dest:M}),re(g,{type:"square",f0:760*b,dur:.06,vol:.06,att:.001,dest:M,filter:{type:"bandpass",freq:1400*b,q:4}}),xe(g,{att:.001,dur:.08,vol:.14,dest:M,type:"bandpass",freq:3e3*b,freqTo:1200*b,q:2.5}),re(g,{type:"sine",f0:120*b,f1:70*b,glide:.05,dur:.08,vol:.16,att:.002,dest:M}),g+.2},enemy_shoot(g,M,b){return re(g,{type:"sawtooth",f0:420*b,f1:110*b,glide:.16,dur:.2,vol:.16,att:.003,dest:M,filter:{type:"lowpass",freq:1400,to:500,q:3}}),re(g,{type:"square",f0:210*b,f1:80*b,glide:.14,dur:.16,vol:.1,att:.003,dest:M,filter:{type:"lowpass",freq:900,q:2}}),re(g,{type:"sine",f0:110*b,f1:48*b,glide:.12,dur:.2,vol:.3,att:.003,dest:M}),xe(g,{att:.003,dur:.12,vol:.12,dest:M,type:"bandpass",freq:1200*b,freqTo:380*b,q:1.6}),g+.3},boss_phase(g,M,b){re(g,{type:"sawtooth",f0:260*b,f1:1300*b,glide:.5,dur:.15,vol:.1,att:.15,hold:.1,dest:M,filter:{type:"lowpass",freq:2600,q:2},trem:{rate:22,depth:.03}});let L=g+.5;re(L,{type:"sine",f0:120*b,f1:28*b,glide:.25,dur:.95,vol:.7,att:.004,dest:M}),xe(L,{att:.003,dur:.9,vol:.3,dest:M,type:"lowpass",freq:2400*b,freqTo:140,q:1.2});let U=[38,45,51];for(let ie=0;ie<U.length;ie++)re(L,{type:"sawtooth",f0:vn(U[ie])*b,detune:ie%2?9:-9,dur:.9,vol:.13,att:.02,hold:.5,dest:M,filter:{type:"lowpass",freq:700,to:260,q:1.8},drive:!0});return xe(L,{att:.003,dur:.5,vol:.16,dest:M,type:"bandpass",freq:900*b,freqTo:2400*b,q:4}),re(L,{type:"square",f0:320*b,f1:280*b,glide:.8,dur:.9,vol:.08,att:.02,dest:M,filter:{type:"bandpass",freq:1e3*b,q:8}}),g+1.9},boss_death(g,M,b){xe(g,{att:.004,dur:1.6,vol:.6,dest:M,type:"lowpass",freq:3e3*b,freqTo:90,q:1.1}),xe(g+.05,{att:.003,dur:.9,vol:.3,dest:M,type:"bandpass",freq:900*b,freqTo:150,q:.8}),re(g,{type:"sine",f0:130*b,f1:26*b,glide:.3,dur:1.5,vol:.8,att:.005,dest:M}),re(g,{type:"sawtooth",f0:180*b,f1:34*b,glide:1,dur:1.2,vol:.2,att:.01,dest:M,drive:!0,filter:{type:"lowpass",freq:800,to:200,q:2}});let L=[[.7,1175],[.85,1480],[1,1760],[1.15,2349],[1.3,2960],[1.45,3520]];for(let U=0;U<L.length;U++)re(g+L[U][0],{type:"sine",f0:L[U][1]*b,dur:.7,vol:.055,att:.04,dest:M});return xe(g+.6,{att:.5,dur:1,vol:.08,dest:M,type:"highpass",freq:6e3,q:.7}),g+2.3},nova(g,M,b){xe(g,{att:.3,dur:.08,vol:.22,dest:M,type:"bandpass",freq:400*b,freqTo:4200*b,q:1.6,attackExp:!0});let L=g+.3;xe(L,{att:.004,dur:1.2,vol:.55,dest:M,type:"lowpass",freq:3600*b,freqTo:120,q:1}),xe(L,{att:.003,dur:.7,vol:.25,dest:M,type:"bandpass",freq:2200*b,freqTo:300,q:1}),re(L,{type:"sine",f0:150*b,f1:28*b,glide:.35,dur:1.2,vol:.85,att:.005,dest:M}),re(L,{type:"triangle",f0:300*b,f1:70*b,glide:.4,dur:.8,vol:.25,att:.004,dest:M,filter:{type:"lowpass",freq:1200,to:300,q:1.5}});let U=[[.45,1175],[.55,1480],[.65,1760],[.78,2349],[.9,2960],[1.05,3520]];for(let ie=0;ie<U.length;ie++)re(g+U[ie][0],{type:"sine",f0:U[ie][1]*b,dur:.6,vol:.05,att:.03,dest:M});return g+2},wave_start(g,M,b){return Y("waveStart",g,M,b,!1)}};ve.reload=function(g,M,b){return ve.reload_start(g,M,b)},ve.weapon_switch=function(g,M,b){return ve.swap(g,M,b)},ve.hurt=function(g,M,b){return ve.player_hurt(g,M,b)};function ae(){n&&e&&ne(e.gain,G?0:R,.02)}function Ue(g){n&&c&&ne(c.gain,SM*z*($?TM:1),g??.03)}function Oe(g){!n||!h||(ne(h.gain,NM[he],g),ne(u.gain,UM[he],g),ne(d.gain,FM[he],g),ne(f.gain,BM[he],g))}function qe(g){if(!(!n||!l))try{let M=n.currentTime,b=g??.08;l.frequency.cancelScheduledValues(M),l.frequency.setTargetAtTime($?Vp:18e3,M,b),l.Q.setTargetAtTime($?1.8:.6,M,.12),p&&(p.delayTime.cancelScheduledValues(M),p.delayTime.setTargetAtTime(Gp*($?wM:1),M,Math.max(.12,b)))}catch{}}function ht(){if(n)try{ne(e.gain,G?0:R,.02),ne(t.gain,W?1e-4:1,.02),Ue(.03),Oe(.02),qe(.05);try{A.gain.setTargetAtTime(Od,n.currentTime,.05)}catch{}try{o.gain.setTargetAtTime(1,n.currentTime,.05)}catch{}}catch{}}function Rt(g){try{let M=Math.round(Number(g));isFinite(M)||(M=0),he=Bs(M,0,4),Oe(.3)}catch{}}function ze(g){$=!!g;try{if(!n)return;qe($?.07:.22),Ue(.05)}catch{}}let mt=2;function Nt(g){try{g?(he!==3&&(mt=he),Rt(3)):he===3&&Rt(mt)}catch{}}function Le(g){try{let M=Math.round(Number(g));N=M===1||M===2?M:0}catch{}}function cn(g){G=!!g,ae()}function Dn(g){let M=Number(g);R=Bs(isFinite(M)?M:0,0,1),ae()}function Ri(g){let M=Number(g);z=Bs(isFinite(M)?M:0,0,1),Ue(.03)}function pr(g){q=!0;try{if(g==="menu"?Rt(0):g==="combat"&&he<2&&Rt(2),!n||(te&&(clearTimeout(te),te=null,fe()),Q||n.state==="closed"))return;Q=!0,me=0,se=n.currentTime+.08,ee&&clearInterval(ee),ee=setInterval(Xe,MM),Xe()}catch{}}function mr(){q=!1;try{if(ee&&(clearInterval(ee),ee=null),Q=!1,!n||!o)return;let g=n.currentTime;try{let M=o.gain;M.cancelScheduledValues(g),M.setValueAtTime(Math.max(1e-4,M.value),g),M.linearRampToValueAtTime(1e-4,g+.05)}catch{}try{let M=A.gain;M.cancelScheduledValues(g),M.setValueAtTime(Math.max(1e-4,M.value),g),M.linearRampToValueAtTime(1e-4,g+.05)}catch{}te&&clearTimeout(te),te=setTimeout(function(){te=null,fe()},110)}catch{}}function Za(){try{if(W||(W=!0,!n||!t))return;let g=n.currentTime;try{let M=t.gain;M.cancelScheduledValues(g),M.setValueAtTime(Math.max(1e-4,M.value),g),M.linearRampToValueAtTime(1e-4,g+.07)}catch{}oe&&clearTimeout(oe),oe=setTimeout(function(){oe=null;try{if(W&&n&&n.state==="running"&&n.suspend){let M=n.suspend();M&&M.catch&&M.catch(function(){})}}catch{}},130)}catch{}}function gr(){try{if(!W||(W=!1,oe&&(clearTimeout(oe),oe=null),!n))return;try{let g=n.resume();g&&g.catch&&g.catch(function(){})}catch{}if(t){let g=n.currentTime;try{let M=t.gain;M.cancelScheduledValues(g),M.setValueAtTime(Math.max(1e-4,M.value),g),M.linearRampToValueAtTime(1,g+.06)}catch{}}}catch{}}function de(){try{if(n&&n.state==="closed"&&(n=null),n){let U=n,ie=function(){try{return F(),U.state==="running"}catch{return!1}};if(U.state==="suspended"&&!W){let le=null;try{le=U.resume()}catch{le=null}return Promise.resolve(le).then(ie,ie)}try{U.state==="running"&&F()}catch{}return Promise.resolve(U.state==="running")}let g=typeof globalThis<"u"&&(globalThis.AudioContext||globalThis.webkitAudioContext)||null;if(!g)return Promise.resolve(!1);let M=null;try{M=new g({latencyHint:"interactive"})}catch{try{M=new g}catch{return Promise.resolve(!1)}}n=M;try{lt(),ht()}catch{try{M.close&&M.close()}catch{}return n=null,Promise.resolve(!1)}let b=null;try{b=M.resume()}catch{b=null}let L=function(){try{return F(),n===M&&M.state==="running"}catch{return!1}};return Promise.resolve(b).then(L,L)}catch{return Promise.resolve(!1)}}function F(){q&&!Q&&pr()}function ct(g,M){try{if(!n||!r||!n.state||n.state==="closed"||W)return;let b=ve[g];if(typeof b!="function")return;let L=M||{},U=n.currentTime+.008,ie=n.createGain(),le=Number(L.volume);ie.gain.value=Bs(isFinite(le)?le:1,0,3);let Me=null,ge=Number(L.pan),ce=isFinite(ge)?Bs(ge,-1,1):0;ce!==0&&n.createStereoPanner?(Me=n.createStereoPanner(),Me.pan.value=ce,ie.connect(Me),Me.connect(r)):ie.connect(r);let ue=Number(L.pitch),_e=Bs(isFinite(ue)?ue:1,.3,3),w=b(U,ie,_e),O=typeof w=="number"&&w>U?w:U+.5;if(N===0)try{let X=Ae(g,U,ie,_e);X>O&&(O=X)}catch{}setTimeout(function(){try{ie.disconnect()}catch{}try{Me&&Me.disconnect()}catch{}},Math.max(150,(O-n.currentTime+.4)*1e3))}catch{}}function xt(g){try{if(!n||!a||W||!n.state||n.state==="closed")return;let b={waveStart:"waveStart",waveClear:"waveClear",boss:"boss",victory:"victory",defeat:"defeat",upgrade:"upgrade",wave_start:"waveStart",wave_clear:"waveClear",boss_phase:"boss",upgrade_pick:"upgrade"}[g];if(!b)return;let L=n.currentTime+.02,U=n.createGain();U.gain.value=.9,U.connect(a);let ie=n.createGain();ie.gain.value=.4,U.connect(ie),ie.connect(x);let le=Y(b,L,U,1,!0);setTimeout(function(){try{U.disconnect()}catch{}try{ie.disconnect()}catch{}},Math.max(200,(le-n.currentTime+.6)*1e3))}catch{}}return{unlock:de,startMusic:pr,stopMusic:mr,pause:Za,resume:gr,setIntensity:Rt,setSlowmo:ze,bossMode:Nt,setStage:Le,setMuted:cn,setMasterVolume:Dn,setMusicVolume:Ri,sfx:ct,sting:xt}}var pi=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),Bn=Math.PI*2,Os=ls.clamp,zi=ls.lerp,qh=document.createElement("canvas");qh.width=qh.height=128;{let n=qh.getContext("2d"),e=n.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.55)"),e.addColorStop(.6,"rgba(255,255,255,0.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}var Zp=new Di(qh);Zp.colorSpace=Nn;function qt(n,e,t,i=1){return new Cn({color:new Ne(n,e,t),transparent:i<1,opacity:i,blending:un,depthWrite:!1,fog:!1,toneMapped:!1})}function hr(n,e,t,i=1,s=.8){let r=new Mi({map:Zp,color:new Ne(n,e,t),transparent:!0,opacity:s,blending:un,depthWrite:!1,fog:!1,toneMapped:!1}),a=new Li(r);return a.scale.setScalar(i),a}function zn(n,e,t,i=.75,s=.35,r=!0){return new rn({color:n,emissive:e,emissiveIntensity:t,metalness:i,roughness:s,flatShading:r})}function H(n,e,t=0,i=0,s=0,r=1,a=1,o=1,l=0,c=0,h=0){let u=new nt(n,e);return u.position.set(t,i,s),u.scale.set(r,a,o),u.rotation.set(l,c,h),u}function cr(n,e){let t=Math.sin(n*13.7+e*7.1)*Math.sin(n*5.3+e*2.3),i=Math.pow(Math.max(0,Math.sin(n*2.3+e*3.7)),30);return t*.55+Math.sign(Math.sin(n*29.3+e*11.7))*i*.9}function Yp(n,e,t,i,s){let a=[],o=[];for(let c=0;c<3;c++){let h=c/2,u=n+(e-n)*h*h,d=-t*h;for(let f=0;f<=i;f++){let x=f/i*Bn,E=f===i?0:f,m=h===1?(.42+.52*Math.abs(Math.sin(E*2.7+.6)))*s*t*(E%2?1:.5):0,p=u*(h===1?.9+.12*Math.sin(E*1.9+.4):1);a.push(Math.cos(x)*p,d-m,Math.sin(x)*p)}}for(let c=0;c<2;c++)for(let h=0;h<i;h++){let u=c*(i+1)+h,d=u+1,f=u+i+1,x=f+1;o.push(u,f,d,d,f,x)}let l=new mn;return l.setAttribute("position",new Ut(a,3)),l.setIndex(o),l.computeVertexNormals(),l}function zd(n,e,t=5,i=14){let s=new Rs(n.map(r=>new D(r[0],r[1],r[2])));return new Qs(s,i,e,t,!1)}var Wd=new Si;Wd.absarc(0,0,.5,0,Bn,!1);{let n=new Tr;n.moveTo(-.17,-.17),n.lineTo(.17,-.17),n.lineTo(.17,.17),n.lineTo(-.17,.17),n.closePath(),Wd.holes.push(n)}var k={ico:new Ui(.5,0),icoHi:new Ui(.5,1),octa:new Xi(.5,0),sphere:new Fi(.5,10,8),spike:new mi(.5,1,4),limb:new mi(.5,1,5),bone:new gn(.3,.5,1,5),cyl:new gn(.5,.5,1,6),box:new Fn(1,1,1),torus:new En(1,.04,6,48),ring:new En(1,.018,4,48),planeDisc:new Ni(1,6),disc:new Ni(1,20),shieldRing:new Is(.94,1,6),arc:new En(.5,.055,4,12,Math.PI*1.08),blade:new En(.5,.032,4,14,Math.PI*1.3),tatter:Yp(.32,1,1,16,.42),tatterWide:Yp(.22,1,1,18,.55),tentacle:zd([[0,0,0],[.22,-.3,.06],[-.16,-.62,.12],[.14,-.92,.02],[.02,-1.18,-.08]],.09,5,14),tentacleCurl:zd([[0,0,0],[.2,-.18,.22],[.42,-.36,.38],[.36,-.62,.58],[.12,-.78,.7]],.11,5,16),tentacleUp:zd([[0,0,0],[.12,.28,-.05],[-.08,.58,.04],[.1,.86,.02],[.02,1.06,-.04]],.09,5,14),coin:new Ho(Wd,12)},Jp=["\u9752\u51A5\u53E4\u89C2","\u8840\u6708\u5893\u56ED","\u6DF1\u6E0A\u8089\u5DE2"],Ji=[{wraith:{skin:15129796,skinEm:4865066,skinEi:.32,bone:11569746,boneEm:3811856,boneEi:.28,cloth:1709074,clothEm:2759186,clothEi:.3,iron:7215634,ironEm:3803654,ironEi:.35,core:[2.8,1,.3],eye:[3,1.5,.5],eye2:[2.8,.4,.25],fx:[2.6,.7,.25]},stalker:{skin:14998210,skinEm:4865066,skinEi:.3,bone:11569746,boneEm:3811856,boneEi:.28,cloth:8001554,clothEm:4851718,clothEi:.4,iron:7215634,ironEm:3803654,ironEi:.35,core:[2.8,1,.3],eye:[3,1.4,.5],eye2:[2.9,.35,.2],fx:[2.6,.35,.22]},bulwark:{skin:3812384,skinEm:3808268,skinEi:.3,bone:13214282,boneEm:5913104,boneEi:.4,cloth:8001554,clothEm:3803142,clothEi:.4,iron:2761244,ironEm:3810322,ironEi:.3,core:[2.8,1.2,.35],eye:[3,1.8,.5],eye2:[2.9,.5,.25],fx:[2.6,.8,.3],shieldFace:[2.2,1.6,.5],shieldEdge:[3,1.8,.5]},boss:{skin:1314830,skinEm:3804168,skinEi:.4,bone:13214282,boneEm:5913104,boneEi:.4,cloth:5901322,clothEm:4851718,clothEi:.5,iron:1709074,ironEm:3807756,ironEi:.35,core:[3,.45,.2],eye:[3.2,1.8,.5],eye2:[3,.4,.25],fx:[3,.4,.22]}},{wraith:{skin:1705996,skinEm:7999512,skinEi:.55,bone:13812900,boneEm:5913130,boneEi:.3,cloth:2755088,clothEm:5903384,clothEi:.45,iron:1708560,ironEm:4857872,ironEi:.35,core:[2.6,.35,.3],eye:[3.2,2.2,1.2],eye2:[2.6,.9,.4],fx:[2.4,.35,.3]},stalker:{skin:1313290,skinEm:9051154,skinEi:.5,bone:13352348,boneEm:4860440,boneEi:.3,cloth:2363408,clothEm:6953490,clothEi:.4,iron:1576974,ironEm:4857360,ironEi:.35,core:[2.7,.8,.25],eye:[3.2,1.8,.7],eye2:[2.8,.5,.3],fx:[2.4,.6,.2]},bulwark:{skin:1445900,skinEm:8006164,skinEi:.5,bone:14076068,boneEm:5913114,boneEi:.3,cloth:2755084,clothEm:5903376,clothEi:.45,iron:1708560,ironEm:5907474,ironEi:.35,core:[2.7,.6,.25],eye:[3.2,1.9,.6],eye2:[2.8,.8,.3],fx:[2.6,.6,.25],shieldFace:[2.2,.6,.25],shieldEdge:[3,1,.4]},boss:{skin:1837068,skinEm:5901328,skinEi:.45,bone:14207140,boneEm:5913114,boneEi:.3,cloth:3803662,clothEm:6951444,clothEi:.5,iron:1708560,ironEm:5907474,ironEi:.35,core:[2.9,.3,.25],eye:[3.2,1.9,.9],eye2:[2.8,.7,.3],fx:[2.8,.3,.25]}},{wraith:{skin:2754578,skinEm:9050160,skinEi:.55,bone:14731432,boneEm:6957594,boneEi:.35,cloth:3543064,clothEm:8002090,clothEi:.45,iron:1839120,ironEm:4856340,ironEi:.35,core:[1.4,2.6,.7],eye:[2.8,3,1],eye2:[2.2,.8,1.4],fx:[1.2,2.2,.6]},stalker:{skin:2755088,skinEm:10103338,skinEi:.55,bone:14467232,boneEm:6957594,boneEi:.35,cloth:3805204,clothEm:9050656,clothEi:.45,iron:1839120,ironEm:4856340,ironEi:.35,core:[3,.5,.7],eye:[2.6,2.8,.8],eye2:[3,1.2,.5],fx:[2.8,.35,.55]},bulwark:{skin:2756624,skinEm:8006170,skinEi:.5,bone:14205088,boneEm:6957594,boneEi:.35,cloth:3806228,clothEm:8002074,clothEi:.45,iron:1839120,ironEm:5904914,ironEi:.35,core:[2.8,1.2,.5],eye:[3,2.6,.8],eye2:[2.8,.6,.5],fx:[2.8,.9,.5],shieldFace:[2.6,1,.5],shieldEdge:[3,1.8,.7]},boss:{skin:2755598,skinEm:5903376,skinEi:.5,bone:14467232,boneEm:6957594,boneEi:.35,cloth:3805200,clothEm:6953492,clothEi:.45,iron:1839120,ironEm:5904914,ironEi:.35,core:[2.8,1,.35],eye:[2.8,2.6,.8],eye2:[2.8,.6,.6],fx:[2.8,.9,.3]}}],$p=new rn({color:197128,emissive:656656,emissiveIntensity:.2,metalness:.1,roughness:.95}),kd={};function _l(n,e){let t=n+":"+e;if(kd[t])return kd[t];let i=Ji[n][e],s=zn(i.cloth,i.clothEm,i.clothEi,.08,.95,!1);s.side=Mn;let r={skin:zn(i.skin,i.skinEm,i.skinEi,.35,.75),bone:zn(i.bone,i.boneEm,i.boneEi,.25,.55),cloth:s,iron:zn(i.iron,i.ironEm,i.ironEi,.85,.4),void:$p};return kd[t]=r,r}var Hd={};function Xh(){if(Hd.ready)return Hd;let n=Hd,e=(t,i,s,r,a)=>{let o=zn(t,i,s,r,a);return o.side=Mn,o};return n.paper=zn(15129796,4865066,.32,0,.95),n.paperWarm=zn(13482904,3812378,.26,0,.95),n.paperDark=zn(4864554,1313798,.2,0,.95),n.paperCloth=e(14866108,4865066,.3,0,.95),n.paperClothDim=e(12101768,3812378,.25,0,.95),n.paperClothBurnt=e(4864554,1313798,.2,0,.95),n.red=zn(11740702,6950408,.55,.15,.6),n.redCloth=e(9313302,4851718,.5,.05,.85),n.redClothDim=e(5902092,2753540,.4,.05,.9),n.black=zn(986123,1706504,.25,.3,.8),n.blackCloth=e(1183245,1706504,.25,.1,.9),n.wood=zn(7215634,3803654,.35,.2,.6),n.gold=zn(13214282,5913104,.5,.85,.35),n.goldDim=zn(9071152,3810312,.4,.8,.45),n.bronze=zn(4863264,2758666,.3,.85,.45),n.iron=zn(1709588,2757648,.25,.85,.5),n.bamboo=zn(11569746,3811856,.28,.15,.7),n.bambooDim=zn(8018998,2760204,.25,.15,.75),n.hair=zn(394501,919046,.2,.1,.8),n.talisman=e(14200896,6965776,.55,.1,.9),n.coin=e(14267484,6965778,.55,.35,.6),n.void=$p,n.ready=!0,n}function VM(n){if(n===0)return XM();let e=Ji[n].wraith,t=_l(n,"wraith"),i=new ke,s=new ke;i.add(s),s.add(H(k.ico,t.skin,0,1.36,0,.9,1.08,.68,.12,.25,.06)),s.add(H(k.sphere,t.void,0,1.16,.14,.52,.8,.42));for(let v=0;v<2;v++)s.add(H(k.arc,t.bone,0,1.56-v*.24,.02,1.08,.78+v*.04,1,Math.PI/2,0,0));for(let v=0;v<1;v++)s.add(H(k.spike,t.bone,0,1.52-v*.3,-.34-v*.03,.12,.26,.12,-1-v*.1,0,0));let r=H(k.tatter,t.cloth,0,1.72,-.02,.58,1.05,.58,0,.3,.04);s.add(r),s.add(H(k.tatter,t.cloth,0,1.66,.02,.48,.86,.48,0,2.1,-.03));let a=H(k.ico,t.cloth,0,1.88,-.12,.66,.7,.62,.1,0,0);s.add(a);let o=new ke;o.position.set(0,1.82,.05),s.add(o),o.add(H(k.icoHi,t.bone,0,.02,.1,.5,.54,.46,.08,.15,.04)),o.add(H(k.sphere,t.void,-.11,.07,.3,.15,.17,.1)),o.add(H(k.sphere,t.void,.11,.07,.3,.15,.17,.1));let l=qt(e.eye[0],e.eye[1],e.eye[2],1);o.add(H(k.sphere,l,-.11,.07,.345,.045,.05,.03)),o.add(H(k.sphere,l,.11,.07,.345,.045,.05,.03));let c=new ke;c.position.set(-.06,-.06,.3),o.add(c);let h=new ke;h.position.set(.06,-.06,.3),o.add(h),c.add(H(k.bone,t.bone,-.03,-.2,0,.12,.46,.1,.12,0,.04)),h.add(H(k.bone,t.bone,.03,-.2,0,.12,.46,.1,.12,0,-.04)),c.add(H(k.spike,t.bone,.025,-.13,.02,.055,.13,.055,0,0,-Math.PI/2+.1)),c.add(H(k.spike,t.bone,.02,-.28,.02,.05,.12,.05,0,0,-Math.PI/2+.16)),h.add(H(k.spike,t.bone,-.025,-.13,.02,.055,.13,.055,0,0,Math.PI/2-.1)),h.add(H(k.spike,t.bone,-.02,-.28,.02,.05,.12,.05,0,0,Math.PI/2-.16));let u=[],d=null;if(n===0)for(let v=0;v<2;v++){let C=H(k.octa,qt(e.eye[0],e.eye[1],e.eye[2],1),0,2.06,.04,.12,.2,.12);s.add(C),u.push(C)}else n===1?(u.push(H(k.torus,t.iron,0,2.08,0,.36,.36,.36,.18,0,.12)),s.add(u[0]),u.push(H(k.spike,t.bone,.17,2.3,.02,.07,.36,.07,-.1,0,-.32)),s.add(u[1])):(u.push(H(k.ico,t.skin,0,2.1,0,.38,.32,.38,.3,.5,0)),s.add(u[0]),d=qt(e.eye2[0],e.eye2[1],e.eye2[2],1),u.push(H(k.sphere,d,-.13,2.07,.26,.1,.08,.06)),s.add(u[1]));let f=[];for(let v of[-1,1]){let C=new ke;C.position.set(v*.42,1.58,.06),s.add(C),C.add(H(k.bone,t.skin,v*.09,-.28,.06,.15,.72,.15,.2,0,v*.32)),C.add(H(k.bone,t.skin,v*.24,-.7,.24,.1,.72,.1,.42,0,v*.14));for(let P=0;P<3;P++){let y=(P-1)*.085;C.add(H(k.spike,t.bone,v*(.33+y*.6),-1.14,.5+y,.07,.52,.07,Math.PI-.38,0,v*.06+y*.6))}f.push(C)}let x=[];for(let v=0;v<2;v++){let C=v/2*Bn+.5,P=H(k.tentacle,t.cloth,Math.cos(C)*.22,.72,Math.sin(C)*.2,.34,.5,.34,Math.cos(C)*.2,C,Math.sin(C)*.2);s.add(P),x.push(P)}let E=qt(e.core[0],e.core[1],e.core[2],1),m=H(k.octa,E,0,1.32,.26,.34,.46,.24,0,0,.5);s.add(m);let p=hr(e.core[0],e.core[1],e.core[2],1.05,.72);p.position.set(0,1.32,.3),s.add(p);let S=qt(e.core[0]*.45,e.core[1]*.45,e.core[2]*.45,.75),A=H(k.ring,S,0,.09,0,.8,.8,.8,Math.PI/2,0,0);return s.add(A),{group:i,root:s,stage:n,arms:f,tendrils:x,ring:A,coreMat:E,core:m,coreBase:e.core.slice(),sprite:p,eyeMat:l,eyeMat2:d,eyeBase:e.eye.slice(),eye2Base:e.eye2.slice(),ringMat:S,headG:o,mawL:c,mawR:h,shroud:r,hood:a,decor:u}}var Gd={wraith:[.72,.45,2.2],wraithFx:[.8,.5,2.2],stalker:[2.4,.4,.75],stalkerFx:[2.2,.35,.6],bulwark:[2.4,1.2,.35],bulwarkFx:[2.4,1.15,.35],boss:[2.8,.35,1.7],bossFx:[2.6,.35,1.8]};function WM(n){if(n===0)return YM();let e=Ji[n].stalker,t=_l(n,"stalker"),i=new ke,s=new ke;i.add(s),s.add(H(k.ico,t.skin,0,1.2,-.12,.94,.68,1.72,.06,0,0)),s.add(H(k.arc,t.bone,0,1.22,-.16,1.5,.9,1.5,Math.PI/2,0,0));for(let v=0;v<2;v++)s.add(H(k.spike,t.bone,0,1.56-v*.03,-.28-v*.42,.14,.42,.14,-.5-v*.1,0,0));let r=new ke;r.position.set(0,1.58,.6),s.add(r),r.add(H(k.ico,t.skin,0,.04,.1,.8,.58,.86,.18,0,0)),r.add(H(k.ico,t.void,0,.1,.22,.62,.4,.46,.1,0,0));let a=qt(e.eye[0],e.eye[1],e.eye[2],1),o=qt(e.eye2[0],e.eye2[1],e.eye2[2],1);r.add(H(k.sphere,a,-.16,.12,.4,.2,.17,.12)),r.add(H(k.sphere,a,.16,.12,.4,.2,.17,.12)),r.add(H(k.sphere,o,-.3,.04,.36,.13,.11,.09)),r.add(H(k.sphere,o,.3,.04,.36,.13,.11,.09)),r.add(H(k.sphere,a,-.1,.27,.33,.08,.07,.06)),r.add(H(k.sphere,o,.13,.29,.3,.07,.06,.05));let l=new ke;l.position.set(-.17,-.1,.32),r.add(l);let c=new ke;c.position.set(.17,-.1,.32),r.add(c),l.add(H(k.spike,t.bone,.03,-.03,.18,.13,.5,.13,Math.PI/2-.15,0,.1)),c.add(H(k.spike,t.bone,-.03,-.03,.18,.13,.5,.13,Math.PI/2-.15,0,-.1));let h=[];for(let v of[-1,1]){let C=new ke;C.position.set(v*.38,1.38,.22),s.add(C),C.add(H(k.bone,t.skin,v*.14,.26,.26,.17,.78,.17,.7,0,-v*.45)),C.add(H(k.blade,t.bone,v*.52,.3,.72,1.45,1.75,1.1,.55,v*.55,v*.55));let P=qt(e.core[0]*.9,e.core[1]*.9,e.core[2]*.9,1);C.add(H(k.blade,P,v*.52,.3,.8,1.34,1.66,1.05,.55,v*.55,v*.55)),h.push(C)}let u=[],d=[{z:.34,side:-1,ph:0,front:1},{z:.34,side:1,ph:Math.PI,front:1},{z:-.62,side:-1,ph:Math.PI,front:-1},{z:-.62,side:1,ph:0,front:-1}];for(let v of d){let C=new ke;C.position.set(v.side*.34,.98,v.z),s.add(C),C.add(H(k.bone,t.skin,v.side*.26,.14,0,.15,.72,.15,0,0,-v.side*1.02)),C.add(H(k.bone,t.bone,v.side*.76,-.325,0,.085,1.36,.085,0,0,-v.side*(Math.PI-.28))),u.push({pivot:C,side:v.side,ph:v.ph,front:v.front})}let f=new ke;f.position.set(0,1.25,-.9),s.add(f),f.add(H(k.bone,t.skin,0,.12,-.45,.16,1.2,.16,-1.05,0,0)),f.add(H(k.spike,t.bone,0,.46,-.98,.12,.5,.12,-2.35,0,0));let x=[];if(n===0)for(let v=0;v<2;v++){let C=H(k.octa,qt(e.eye[0],e.eye[1],e.eye[2],1),0,0,0,.12,.22,.12);s.add(C),x.push(C)}else if(n===1)for(let v=0;v<2;v++){let C=v===0?-1:1,P=H(k.spike,t.bone,C*.24,1.66,-.42-v*.26,.13,.56,.13,-.42,0,C*.2);s.add(P),x.push(P)}else for(let v=0;v<2;v++){let C=v===0?-1:1,P=H(k.ico,t.skin,C*.24,1.5,-.5-v*.28,.34,.32,.4,.2,C*.4,0);s.add(P),x.push(P)}let E=qt(e.core[0],e.core[1],e.core[2],1),m=H(k.octa,E,0,1.3,.74,.26,.3,.18);s.add(m);let p=hr(e.core[0],e.core[1],e.core[2],.9,.6);p.position.set(0,1.3,.8),s.add(p);let S=qt(e.core[0]*.4,e.core[1]*.4,e.core[2]*.4,.6),A=H(k.ring,S,0,.09,0,.72,.72,.72,Math.PI/2,0,0);return s.add(A),{group:i,root:s,stage:n,arms:h,legs:u,tailG:f,ring:A,coreMat:E,core:m,coreBase:e.core.slice(),sprite:p,eyeMat:a,eyeMat2:o,eyeBase:e.eye.slice(),eye2Base:e.eye2.slice(),ringMat:S,headG:r,jawL:l,jawR:c,decor:x}}function qM(n){if(n===0)return KM();let e=Ji[n].bulwark,t=_l(n,"bulwark"),i=new ke,s=new ke;i.add(s);for(let v of[-1,1])s.add(H(k.box,t.iron,v*.5,.46,.02,.64,.96,.82,0,0,v*.05));let r=H(k.ico,t.skin,0,1.72,0,1.78,1.5,1.36,.08,.22,.04);s.add(r);for(let v=0;v<2;v++)s.add(H(k.arc,t.bone,0,1.5-v*.26,.2,1.72,1.1+v*.04,1.5,Math.PI/2,0,0));for(let v of[-1,1])s.add(H(k.box,t.iron,v*1.12,2.22,0,.88,.62,.96,.12,.1,v*.22));s.add(H(k.spike,t.bone,1.3,2.82,0,.3,.95,.3,0,0,-.35));let a=new ke;a.position.set(0,2.66,.14),s.add(a),a.add(H(k.ico,t.bone,0,0,0,.44,.54,.44,.05,.2,.03));let o=qt(e.eye[0],e.eye[1],e.eye[2],1);a.add(H(k.sphere,o,-.11,.03,.2,.09,.07,.06)),a.add(H(k.sphere,o,.11,.03,.2,.09,.07,.06));for(let v=-1;v<=1;v++)a.add(H(k.box,t.iron,v*.22,0,.29,.055,.82,.06,.04,0,0));a.add(H(k.box,t.iron,0,.42,.2,.86,.1,.4,.2,0,0));let l=qt(e.core[0],e.core[1],e.core[2],1),c=H(k.octa,l,0,1.78,-.88,.72,.86,.5,0,.5,.4);s.add(c);let h=hr(e.core[0],e.core[1],e.core[2],1.35,.65);h.position.set(0,1.78,-.98),s.add(h);for(let v=0;v<2;v++)s.add(H(k.arc,t.bone,0,1.78,-.84,.8,1.8-v*.35,1.6-v*.3,0,Math.PI/2,0));s.add(H(k.spike,t.bone,0,2.5,-.45,.22,.6,.22,-.5,0,0));let u=new ke;u.position.set(1.05,2.02,.12),s.add(u),u.add(H(k.bone,t.skin,.18,-.34,.1,.36,1.15,.36,.16,0,.18)),u.add(H(k.box,t.iron,.28,-.98,.24,.55,.45,.6,.1,0,0));let d=new ke;d.position.set(.3,-1.2,.42),u.add(d),d.add(H(k.cyl,t.iron,0,.1,.3,.09,1.2,.09,Math.PI/2-.2,0,0)),d.add(H(k.box,t.bone,0,.06,1.08,.12,.88,.95,.1,0,0));let f=new ke;f.position.set(-1.05,2,.12),s.add(f),f.add(H(k.bone,t.skin,-.15,-.38,.16,.36,1.15,.36,.28,0,-.16)),f.add(H(k.box,t.iron,-.22,-1,.35,.56,.5,.62,.1,0,0));let x=new ke;x.position.set(-.12,1.58,1.12),s.add(x);let E=qt(e.shieldFace[0],e.shieldFace[1],e.shieldFace[2],.2);E.side=Mn;let m=qt(e.shieldEdge[0],e.shieldEdge[1],e.shieldEdge[2],.9);m.side=Mn,x.add(H(k.box,t.iron,0,0,0,1.9,2.5,.16)),x.add(H(k.box,t.bone,0,.72,.085,1.96,.14,.06)),x.add(H(k.box,t.bone,0,-.72,.085,1.96,.14,.06)),x.add(H(k.box,m,0,.05,.1,.1,1.5,.04)),x.add(H(k.box,m,0,.42,.1,.9,.1,.04)),x.add(H(k.octa,m,0,.05,.13,.35,.42,.1));let p=H(k.planeDisc,E,0,0,.115,1.3,1.62,1);x.add(p);let S=H(k.shieldRing,m,0,0,.125,1.32,1.64,1);x.add(S);let A=[];if(n===0)for(let v=0;v<2;v++){let C=H(k.octa,qt(e.eye[0],e.eye[1],e.eye[2],1),0,0,0,.2,.34,.2);s.add(C),A.push(C)}else if(n===1){let v=H(k.tatter,t.cloth,-.68,.95,.7,.4,1.15,.4,0,0,.06);s.add(v),A.push(v);let C=H(k.cyl,t.bone,.92,.9,.6,.06,.9,.06,.1,0,.08);s.add(C),A.push(C)}else for(let v=0;v<2;v++){let C=v===0?-1:1,P=H(k.ico,t.skin,C*.68,2.42,-.5,.42,.38,.44,.2,C*.5,.1);s.add(P),A.push(P)}return{group:i,root:s,stage:n,torso:r,headG:a,coreMat:l,core:c,coreBase:e.core.slice(),shieldGroup:x,shieldMat:E,shieldEdgeMat:m,shieldEdge:S,shieldFace:p,shieldFlash:0,sprite:h,eyeMat:o,eyeMat2:null,eyeBase:e.eye.slice(),eye2Base:e.eye2.slice(),ringMat:null,execArm:u,shieldArm:f,cleave:d,decor:A,whip:0,lastRaise:0}}function XM(){let n=Ji[0].wraith,e=Xh(),t=new ke,i=new ke;t.add(i),i.add(H(k.ico,e.paper,0,1.36,0,.86,1.02,.64,.1,.22,.05)),i.add(H(k.sphere,e.void,0,1.3,.17,.4,.64,.34)),i.add(H(k.spike,e.bamboo,0,1.45,-.3,.1,1.7,.1,.06,0,0));let s=H(k.tatter,e.paperCloth,0,1.72,-.02,.62,1.12,.62,0,.3,.04);i.add(s),i.add(H(k.tatter,e.paperClothBurnt,0,1.66,.02,.5,.88,.5,0,2.1,-.03));let r=H(k.ico,e.blackCloth,0,1.88,-.12,.7,.74,.62,.1,0,0);i.add(r);let a=new ke;a.position.set(0,1.82,.05),i.add(a),a.add(H(k.icoHi,e.paper,0,.02,.12,.5,.56,.46,.06,.14,.04)),a.add(H(k.sphere,e.red,-.17,-.05,.32,.1,.1,.03)),a.add(H(k.sphere,e.red,.17,-.05,.32,.1,.1,.03));let o=qt(n.eye[0],n.eye[1],n.eye[2],1);a.add(H(k.box,e.black,-.11,.08,.335,.15,.032,.03,0,0,.12)),a.add(H(k.box,e.black,.11,.08,.335,.15,.032,.03,0,0,-.12)),a.add(H(k.sphere,o,-.1,.08,.352,.034,.026,.02)),a.add(H(k.sphere,o,.1,.08,.352,.034,.026,.02));let l=new ke;l.position.set(-.05,-.07,.32),a.add(l);let c=new ke;c.position.set(.05,-.07,.32),a.add(c),a.add(H(k.box,e.black,0,-.22,.3,.09,.5,.06)),l.add(H(k.box,e.red,-.028,-.2,.02,.075,.5,.055,.06,0,.03)),c.add(H(k.box,e.red,.028,-.2,.02,.075,.5,.055,.06,0,-.03)),l.add(H(k.spike,e.paper,.028,-.2,.07,.05,.17,.05,0,0,-Math.PI/2+.12)),c.add(H(k.spike,e.paper,-.028,-.2,.07,.05,.17,.05,0,0,Math.PI/2-.12)),a.add(H(k.box,e.black,0,.36,-.02,.46,.2,.38)),a.add(H(k.box,e.black,-.37,.33,-.04,.36,.05,.16,0,0,.12)),a.add(H(k.box,e.black,.37,.33,-.04,.36,.05,.16,0,0,-.12));let h=[];for(let S of[-1,1]){let A=new ke;A.position.set(S*.42,1.58,.06),i.add(A),A.add(H(k.tatter,e.paperCloth,S*.1,-.62,.08,.26,.86,.26,.1,S*.3,S*.16)),A.add(H(k.ico,e.paper,S*.3,-.86,.3,.15,.19,.15,.2,0,S*.2)),A.add(H(k.spike,e.paperWarm,S*.26,-1.26,.4,.06,.62,.06,Math.PI-.35,0,S*.08)),A.add(H(k.spike,e.paperWarm,S*.38,-1.22,.46,.055,.56,.055,Math.PI-.3,0,S*.28)),h.push(A)}let u=[];for(let S=0;S<2;S++){let A=S/2*Bn+.5,v=new ke;v.position.set(Math.cos(A)*.22,.82,Math.sin(A)*.2),i.add(v),v.add(H(k.box,e.talisman,0,-.32,0,.17,.66,.025,.06,0,.08)),u.push(v)}let d=qt(n.core[0],n.core[1],n.core[2],1),f=H(k.octa,d,0,1.32,.26,.34,.46,.24,0,0,.5);i.add(f);let x=hr(n.core[0],n.core[1],n.core[2],1.05,.72);x.position.set(0,1.32,.3),i.add(x);let E=qt(n.core[0]*.45,n.core[1]*.45,n.core[2]*.45,.75),m=H(k.ring,E,0,.09,0,.8,.8,.8,Math.PI/2,0,0);i.add(m);let p=[];for(let S=0;S<2;S++){let A=H(k.coin,e.coin,0,2.06,.04,.3,.3,.3);i.add(A),p.push(A)}return{group:t,root:i,stage:0,arms:h,tendrils:u,ring:m,coreMat:d,core:f,coreBase:n.core.slice(),sprite:x,eyeMat:o,eyeMat2:null,eyeBase:n.eye.slice(),eye2Base:n.eye2.slice(),ringMat:E,headG:a,mawL:l,mawR:c,shroud:s,hood:r,decor:p}}function YM(){let n=Ji[0].stalker,e=Xh(),t=new ke,i=new ke;t.add(i),i.add(H(k.ico,e.paper,0,1.2,-.12,.94,.68,1.72,.06,0,0)),i.add(H(k.arc,e.bamboo,0,1.22,-.16,1.5,.9,1.5,Math.PI/2,0,0)),i.add(H(k.spike,e.bamboo,0,1.6,-.3,.13,.46,.13,-.52,0,0));let s=new ke;s.position.set(0,1.58,.6),i.add(s),s.add(H(k.ico,e.paper,0,.04,.1,.78,.56,.86,.16,0,0));let r=qt(n.eye[0],n.eye[1],n.eye[2],1),a=qt(n.eye2[0],n.eye2[1],n.eye2[2],1);s.add(H(k.sphere,e.void,-.17,.12,.41,.25,.21,.1)),s.add(H(k.sphere,e.void,.17,.12,.41,.25,.21,.1)),s.add(H(k.sphere,r,-.17,.12,.455,.06,.05,.03)),s.add(H(k.sphere,r,.17,.12,.455,.06,.05,.03)),s.add(H(k.sphere,a,-.33,.03,.34,.13,.11,.08)),s.add(H(k.sphere,a,.33,.03,.34,.13,.11,.08)),s.add(H(k.sphere,r,-.1,.27,.31,.075,.065,.05)),s.add(H(k.sphere,r,.13,.29,.28,.07,.06,.05)),s.add(H(k.box,e.talisman,0,.34,.34,.15,.36,.025,-.25,0,.05));let o=new ke;o.position.set(-.17,-.1,.34),s.add(o);let l=new ke;l.position.set(.17,-.1,.34),s.add(l),o.add(H(k.spike,e.bamboo,.03,-.03,.18,.13,.5,.13,Math.PI/2-.15,0,.1)),l.add(H(k.spike,e.bamboo,-.03,-.03,.18,.13,.5,.13,Math.PI/2-.15,0,-.1));let c=[];for(let A of[-1,1]){let v=new ke;v.position.set(A*.38,1.38,.22),i.add(v),v.add(H(k.bone,e.bamboo,A*.14,.26,.26,.16,.78,.16,.7,0,-A*.45)),v.add(H(k.blade,e.paper,A*.52,.3,.72,1.45,1.75,1.1,.55,A*.55,A*.55)),v.add(H(k.tatter,e.redCloth,A*.36,.42,.52,.24,.92,.24,.2,A*.4,A*.12)),c.push(v)}let h=[],u=[{z:.34,side:-1,ph:0,front:1},{z:.34,side:1,ph:Math.PI,front:1},{z:-.62,side:-1,ph:Math.PI,front:-1},{z:-.62,side:1,ph:0,front:-1}];for(let A of u){let v=new ke;v.position.set(A.side*.34,.98,A.z),i.add(v),v.add(H(k.bone,e.bamboo,A.side*.26,.14,0,.14,.72,.14,0,0,-A.side*1.02)),v.add(H(k.cyl,e.red,A.side*.76,-.325,0,.055,1.36,.055,0,0,-A.side*(Math.PI-.28))),h.push({pivot:v,side:A.side,ph:A.ph,front:A.front})}let d=new ke;d.position.set(0,1.25,-.9),i.add(d),d.add(H(k.bone,e.bamboo,0,.12,-.45,.14,1.2,.14,-1.05,0,0)),d.add(H(k.spike,e.bambooDim,0,.46,-.98,.11,.5,.11,-2.35,0,0));let f=[];for(let A=0;A<2;A++){let v=H(k.box,e.talisman,0,0,0,.2,.6,.025);i.add(v),f.push(v)}let x=qt(n.core[0],n.core[1],n.core[2],1),E=H(k.octa,x,0,1.3,.74,.26,.3,.18);i.add(E);let m=hr(n.core[0],n.core[1],n.core[2],.9,.6);m.position.set(0,1.3,.8),i.add(m);let p=qt(n.core[0]*.4,n.core[1]*.4,n.core[2]*.4,.6),S=H(k.ring,p,0,.09,0,.72,.72,.72,Math.PI/2,0,0);return i.add(S),{group:t,root:i,stage:0,arms:c,legs:h,tailG:d,ring:S,coreMat:x,core:E,coreBase:n.core.slice(),sprite:m,eyeMat:r,eyeMat2:a,eyeBase:n.eye.slice(),eye2Base:n.eye2.slice(),ringMat:p,headG:s,jawL:o,jawR:l,decor:f}}function KM(){let n=Ji[0].bulwark,e=Xh(),t=new ke,i=new ke;t.add(i);for(let v of[-1,1])i.add(H(k.box,e.bronze,v*.5,.46,.02,.68,.98,.86,0,0,v*.05));let s=H(k.ico,e.iron,0,1.72,0,1.78,1.5,1.36,.08,.22,.04);i.add(s),i.add(H(k.arc,e.gold,0,1.5,.2,1.72,1.1,1.5,Math.PI/2,0,0)),i.add(H(k.arc,e.bronze,0,1.22,.2,1.72,1.14,1.5,Math.PI/2,0,0));for(let v of[-1,1])i.add(H(k.box,e.bronze,v*1.14,2.24,0,.9,.62,.98,.12,.1,v*.24));let r=new ke;r.position.set(0,2.66,.14),i.add(r),r.add(H(k.icoHi,e.red,0,0,.04,.5,.6,.42,.05,.2,.03));let a=qt(n.eye[0],n.eye[1],n.eye[2],1);r.add(H(k.sphere,a,-.11,.04,.22,.085,.06,.05)),r.add(H(k.sphere,a,.11,.04,.22,.085,.06,.05)),r.add(H(k.tatter,e.blackCloth,0,-.22,.12,.24,.62,.24,.18,.4,0)),r.add(H(k.box,e.black,0,.42,0,.56,.32,.5,.06,0,0)),r.add(H(k.box,e.gold,0,.29,.06,.6,.07,.52,.06,0,0)),r.add(H(k.limb,e.red,-.2,.95,-.35,.07,1.2,.07,-.75,0,-.2)),r.add(H(k.limb,e.red,.2,.95,-.35,.07,1.2,.07,-.75,0,.2));let o=qt(n.core[0],n.core[1],n.core[2],1),l=H(k.octa,o,0,1.78,-.88,.72,.86,.5,0,.5,.4);i.add(l);let c=hr(n.core[0],n.core[1],n.core[2],1.35,.65);c.position.set(0,1.78,-.98),i.add(c);for(let v=0;v<2;v++)i.add(H(k.arc,e.goldDim,0,1.78,-.84,.8,1.8-v*.35,1.6-v*.3,0,Math.PI/2,0));let h=H(k.box,e.redCloth,.92,2.72,-.62,.44,1,.035,.2,.5,.16);i.add(h);let u=new ke;u.position.set(1.05,2.02,.12),i.add(u),u.add(H(k.bone,e.bronze,.18,-.34,.1,.36,1.15,.36,.16,0,.18)),u.add(H(k.box,e.bronze,.28,-.98,.24,.55,.45,.6,.1,0,0));let d=new ke;d.position.set(.3,-1.2,.42),u.add(d),d.add(H(k.cyl,e.black,0,.1,.3,.09,1.2,.09,Math.PI/2-.2,0,0)),d.add(H(k.box,e.gold,0,.06,1.08,.12,.88,.95,.1,0,0));let f=new ke;f.position.set(-1.05,2,.12),i.add(f),f.add(H(k.bone,e.bronze,-.15,-.38,.16,.36,1.15,.36,.28,0,-.16)),f.add(H(k.box,e.bronze,-.22,-1,.35,.56,.5,.62,.1,0,0));let x=new ke;x.position.set(-.12,1.58,1.12),i.add(x);let E=qt(n.shieldFace[0],n.shieldFace[1],n.shieldFace[2],.2);E.side=Mn;let m=qt(n.shieldEdge[0],n.shieldEdge[1],n.shieldEdge[2],.9);m.side=Mn,x.add(H(k.box,e.wood,0,0,0,1.9,2.5,.16)),x.add(H(k.box,e.gold,0,.72,.09,1.96,.15,.07)),x.add(H(k.box,e.gold,0,-.72,.09,1.96,.15,.07));let p=H(k.planeDisc,E,0,.05,.095,1.3,1.62,1);x.add(p);let S=H(k.shieldRing,m,0,.05,.11,1.32,1.64,1);x.add(S),x.add(H(k.box,e.gold,0,.05,.12,.66,.7,.05)),x.add(H(k.box,e.black,0,.05,.15,.1,.44,.03)),x.add(H(k.box,e.black,0,.16,.15,.36,.1,.03));let A=[];for(let v=0;v<2;v++){let C=H(k.coin,e.coin,0,0,0,.32,.32,.32);i.add(C),A.push(C)}return{group:t,root:i,stage:0,torso:s,headG:r,coreMat:o,core:l,coreBase:n.core.slice(),shieldGroup:x,shieldMat:E,shieldEdgeMat:m,shieldEdge:S,shieldFace:p,shieldFlash:0,sprite:c,eyeMat:a,eyeMat2:null,eyeBase:n.eye.slice(),eye2Base:n.eye2.slice(),ringMat:null,execArm:u,shieldArm:f,cleave:d,decor:A,banner:h,whip:0,lastRaise:0}}var Qp={wraith:{hp:44,speed:4.5,radius:.62,score:100,melee:9,meleeRange:1.9,meleeCd:.95,color:Gd.wraithFx,name:"\u8680\u5F71"},stalker:{hp:64,speed:6.7,radius:.58,score:170,melee:12,meleeRange:1.9,meleeCd:.8,color:Gd.stalkerFx,name:"\u88C2\u722A"},bulwark:{hp:230,speed:2.25,radius:1.08,score:350,melee:24,meleeRange:3,meleeCd:1.9,color:Gd.bulwarkFx,name:"\u58C1\u5792"}};function jp(n,e,t={}){let i=Qp[n],s=(t.stage|0)===1?1:(t.stage|0)===2?2:0,r=s,a=n==="wraith"?VM(r):n==="stalker"?WM(r):qM(r);a.group.position.copy(e);let o={type:n,...i,stage:s,stageName:Jp[r],hpMax:i.hp*(t.hpScale??1),hp:i.hp*(t.hpScale??1),group:a.group,root:a.root,parts:a,pos:new D(e.x,0,e.z),vel:new D,yaw:t.yaw??Math.atan2(-e.x,-e.z),desiredYaw:0,state:"normal",stateT:0,attackCd:pi(.2,.8),pounceCd:pi(1.2,2.6),shootCd:pi(1.2,2.6),slamCd:0,spawnT:.45,spawnDur:.45,age:pi(0,10),phase:pi(0,Bn),flash:0,flashDur:.09,dead:!1,dying:!1,removeT:0,remove:!1,shield:n==="bulwark",critMult:1.5,scoreValue:i.score,color:Ji[r][n].fx,isAdd:!!t.isAdd,avoidT:0,avoidSign:1,spheres:n==="wraith"?[{oy:1.3,r:.68},{oy:1.74,r:.27,crit:!0}]:n==="stalker"?[{oy:1.26,r:.6,oz:0},{oy:1.66,r:.3,crit:!0,oz:.35}]:[{oy:1.6,r:1.02},{oy:1.78,r:.44,oz:-.9,crit:!0}]};return o.group.rotation.y=o.yaw,o.group.scale.setScalar(.01),o.group.userData.enemy=o,o}var Vh=new D;function ZM(n,e,t){let i=e.ox??0,s=e.oz??0,r=e.oy??0;if(i===0&&s===0)return t.set(n.group.position.x,n.group.position.y+r,n.group.position.z),t;let a=Math.cos(n.yaw),o=Math.sin(n.yaw);return t.set(n.group.position.x+i*a+s*o,n.group.position.y+r,n.group.position.z-i*o+s*a),t}function em(n,e,t,i){if(n.dead||n.spawnT>0)return null;let s=null;for(let r of n.spheres){ZM(n,r,Vh);let a=e.x-Vh.x,o=e.y-Vh.y,l=e.z-Vh.z,c=a*t.x+o*t.y+l*t.z,h=a*a+o*o+l*l-r.r*r.r,u=c*c-h;if(u<0)continue;let d=Math.sqrt(u),f=-c-d;f<0&&(f=-c+d),!(f<0||f>i)&&(!s||f<s.t)&&(s={t:f,crit:!!r.crit,sphere:r,point:null})}return s&&(s.point=new D().copy(e).addScaledVector(t,s.t)),s}function tm(n,e,t){if(!n.shield||n.type!=="bulwark")return!1;let i=Math.sin(n.yaw),s=Math.cos(n.yaw),r=t.x-n.pos.x,a=t.z-n.pos.z,o=Math.hypot(r,a)||1,l=(r*i+a*s)/o,c=e.x-n.pos.x,h=e.z-n.pos.z,u=Math.hypot(c,h)||1,d=(c*i+h*s)/u;return l>.1&&d>-.15}function nm(n,e=1){n.flash=Math.max(n.flash,n.flashDur*Math.min(1.4,.7+e*.15))}function qd(n,e,t=!1){if(n.dying||n.dead)return;if(n.dying=!0,n.dead=!0,n.type==="boss"){n.removeT=4.2,n.invuln=999,t||e.onBossDeath?.(n);return}n.removeT=.34;let i=new D(n.group.position.x,n.type==="wraith"?1.25:1.2,n.group.position.z);e.fx&&(e.fx.explosion(i,n.color,{scale:n.type==="bulwark"?1.35:n.type==="stalker"?.9:.72}),e.fx.burst(new D(i.x,.8,i.z),{count:16,color:n.color,speedMin:1,speedMax:6,life:.9,size:.075,gravity:-1.4,drag:1.2,radius:.5,up:1.2}),e.fx.ring(new D(i.x,.05,i.z),n.color,{floor:!0,from:.3,to:3.2,life:.45,intensity:1.1}))}var ww=new D,Aw=new D,Rw=new D;function vl(n,e,t,i,s=8){let a=Math.atan2(e-n.pos.x,t-n.pos.z)-n.yaw;for(;a>Math.PI;)a-=Bn;for(;a<-Math.PI;)a+=Bn;n.yaw+=a*Math.min(1,i*s)}function JM(n,e,t){let i=Qp[n.type],s=t.playerPos,r=s.x-n.pos.x,a=s.z-n.pos.z,o=Math.hypot(r,a)||.001,l=r/o,c=a/o,h=0;if(n.spawnT>0){n.spawnT-=e;let m=Os(1-n.spawnT/n.spawnDur,0,1),p=1-Math.pow(1-m,3);n.group.scale.setScalar(.05+p*.95),n.group.position.y=0,vl(n,s.x,s.z,e,4),n.group.rotation.y=n.yaw,n.yaw,n.parts.root.position.y=(1-m)*-.8,Kp(n,e,m);return}n.spawnT<0&&(n.spawnT=0,n.parts.root.position.y=0),n.attackCd-=e,n.age+=e,n.avoidT>0&&(n.avoidT-=e);let u=0,d=0,f=s.x,x=s.z;if(n.type==="wraith"){let m=l,p=c;if(n.avoidT>0){let v=Math.atan2(m,p)+n.avoidSign*1.05;m=Math.sin(v),p=Math.cos(v)}let S=n.speed+(t.wave??1)*.12,A=o>n.radius+1.1?S:0;u=m*A,d=p*A,h=A,o<n.radius+1.25&&n.attackCd<=0&&(n.attackCd=n.meleeCd+pi(0,.24),n.stateT=.25,t.damagePlayer(i.melee,n.pos,"wraith"),t.sfx?.("enemy_melee",{type:"wraith"}))}else if(n.type==="stalker")if(f=s.x,x=s.z,n.state==="windup")n.stateT-=e,vl(n,s.x,s.z,e,14),n.stateT<=0&&(n.state="pounce",n.stateT=.42,n.pounceHit=!1,n.vel.set(Math.sin(n.yaw)*19.5,0,Math.cos(n.yaw)*19.5),t.sfx?.("stalker_pounce"));else if(n.state==="pounce")n.stateT-=e,u=n.vel.x,d=n.vel.z,n.vel.multiplyScalar(Math.max(0,1-e*1.4)),!n.pounceHit&&o<1.85&&(n.pounceHit=!0,t.damagePlayer(17,n.pos,"stalker")),n.stateT<=0&&(n.state="recover",n.stateT=.5);else if(n.state==="recover")n.stateT-=e,vl(n,s.x,s.z,e,6),n.stateT<=0&&(n.state="normal");else if(vl(n,s.x,s.z,e,10),n.pounceCd-=e,n.pounceCd<=0&&o>4.6&&o<12.5)n.pounceCd=3+pi(0,1.2),n.state="windup",n.stateT=.42,t.sfx?.("stalker_windup");else{let m=(n.phase>Math.PI?1:-1)*.8,p=l*.75-c*m,S=c*.75+l*m;if(o<3&&(p=l*.25,S=c*.25),n.avoidT>0&&o>3.5){let C=Math.atan2(p,S)+n.avoidSign*1.1;p=Math.sin(C),S=Math.cos(C)}let A=Math.hypot(p,S)||1,v=o>n.radius+1.05?n.speed:0;u=p/A*v,d=S/A*v,h=v,o<n.radius+1.3&&n.attackCd<=0&&(n.attackCd=n.meleeCd+pi(0,.2),t.damagePlayer(i.melee,n.pos,"stalker"),t.sfx?.("enemy_melee",{type:"stalker"}))}else if(n.type==="bulwark")if(vl(n,s.x,s.z,e,2.2),n.shootCd-=e,n.slamCd-=e,n.state==="slamWind")n.stateT-=e,n.stateT<=0&&(n.state="normal",o<3.5&&(t.damagePlayer(i.melee,n.pos,"bulwark"),t.sfx?.("enemy_slam")),t.fx?.ring(new D(n.pos.x,.06,n.pos.z),n.color,{floor:!0,from:.6,to:4,life:.45,intensity:1.4}),t.fx?.burst(new D(n.pos.x,.4,n.pos.z),{count:22,color:n.color,speedMin:2,speedMax:8,life:.5,size:.1,gravity:4,drag:2,radius:.6}),t.shake?.(.35));else{if(o<n.radius+1.75&&n.slamCd<=0)n.state="slamWind",n.stateT=.55,n.slamCd=i.meleeCd+.5,t.sfx?.("bulwark_windup");else{let m=o>n.radius+1.3?n.speed:0,p=l,S=c;if(n.avoidT>0){let A=Math.atan2(p,S)+n.avoidSign*.9;p=Math.sin(A),S=Math.cos(A)}u=p*m,d=S*m,h=m,n.shootCd<=0&&o<24&&o>4&&(n.shootCd=3.1+pi(0,.8),n.state="shoot",n.stateT=.35,n.shootFired=!1)}if(n.state==="shoot"){if(n.stateT-=e,u*=.2,d*=.2,!n.shootFired&&n.stateT<=.12){n.shootFired=!0;let m=new D(n.group.position.x,1.75,n.group.position.z),p=new D(s.x,1.25,s.z).sub(m).normalize();t.fireBolt(m.clone().addScaledVector(p,1.2),p,{speed:9.5,damage:11,color:[2.4,1.1,.35],radius:.3,kind:"bulwark"}),t.sfx?.("enemy_shoot",{type:"bulwark"})}n.stateT<=0&&(n.state="normal")}}if(h>.01&&n.state!=="pounce"||n.state==="pounce"){let m=n.type==="bulwark"?6:11;n.vel.x+=(u-n.vel.x)*Math.min(1,e*m),n.vel.z+=(d-n.vel.z)*Math.min(1,e*m),n.state==="pounce"&&(n.vel.x=u,n.vel.z=d);let p=n.pos.x,S=n.pos.z;n.pos.x+=n.vel.x*e,n.pos.z+=n.vel.z*e,xl(n.pos,n.radius,t.colliders,us+2.4)&&(n.avoidT<=0&&n.state!=="pounce"&&Math.hypot(n.pos.x-p,n.pos.z-S)<Math.hypot(n.vel.x,n.vel.z)*e*.45&&(n.avoidT=.7,n.avoidSign=Math.random()<.5?1:-1),n.state==="pounce"&&(n.state="recover",n.stateT=.45,n.vel.multiplyScalar(.1))),n.state!=="pounce"&&Math.hypot(n.pos.x-p,n.pos.z-S)<.002&&(h=0),n.state==="pounce"&&n.vel.set(u,0,d)}else n.vel.x*=Math.max(0,1-e*8),n.vel.z*=Math.max(0,1-e*8);let E=n.radius+.62;if(o<E){let m=(E-o)/o;n.pos.x-=r*m,n.pos.z-=a*m}if(n.type!=="bulwark")if(n.state==="pounce"||n.state==="windup"||n.state==="recover")n.yaw=(n.state==="windup"||n.state==="pounce",n.yaw);else{let p=Math.atan2(h>.3?n.vel.x:l,h>.3?n.vel.z:c)-n.yaw;for(;p>Math.PI;)p-=Bn;for(;p<-Math.PI;)p+=Bn;n.yaw+=p*Math.min(1,e*9)}n.group.position.x=n.pos.x,n.group.position.z=n.pos.z,n.group.position.y=0,n.group.rotation.y=n.yaw,$M(n,e,t,h),Kp(n,e,1)}function $M(n,e,t,i){let s=n.parts,r=n.age,a=s.stage,o=n.flash>0?Os(n.flash/n.flashDur,0,1):0;if(n.type==="wraith"){let l=n.stateT>0?Os(n.stateT/.25,0,1):0;s.root.position.y=Math.sin(r*3.2+n.phase)*.1+.07,s.root.rotation.x=Math.sin(r*2.2)*.06-l*.28,s.root.rotation.z=Math.sin(r*1.7+n.phase)*.03,s.shroud.rotation.x=-.06-l*.18+Math.sin(r*2.6)*.03;let c=cr(r,n.phase+1.7);s.headG.rotation.z=Math.sin(r*.9+n.phase)*.08+c*.1,s.headG.rotation.x=Math.sin(r*1.4)*.05-l*.2,s.headG.rotation.y=Math.sin(r*.7+n.phase)*.16+c*.08;let h=.1+Math.sin(r*2.4)*.05+l*.62+o*.35;s.mawL.rotation.z=-h,s.mawR.rotation.z=h;for(let u=0;u<2;u++){let d=u===0?-1:1,f=s.arms[u];f.rotation.x=Math.sin(r*2.4-.9+u*1.9)*.18-l*1.1-.12,f.rotation.z=d*(.16+Math.sin(r*1.9+u*2.2)*.08+l*.3)}for(let u=0;u<s.tendrils.length;u++){let d=s.tendrils[u];d.rotation.z=Math.sin(r*2.6+u*1.9)*.22+l*.2,d.rotation.x=Math.cos(r*2+u*1.3)*.16-l*.3}if(a===0)for(let u=0;u<s.decor.length;u++){let d=s.decor[u],f=r*1.5+u*Math.PI+n.phase;d.position.set(Math.cos(f)*.42,2.06+Math.sin(r*2.3+u*1.6)*.09,Math.sin(f)*.34+.04),d.rotation.y=f*1.6,d.rotation.x=Math.sin(r*3+u)*.5}else a===1?(s.decor[0].rotation.z=Math.sin(r*1.5)*.06,s.decor[0].rotation.y=Math.sin(r*.8)*.12,s.decor[1].rotation.z=-.32+Math.sin(r*2.1)*.04):(s.decor[0].rotation.z=Math.sin(r*3.1)*.08,s.decor[0].scale.setScalar(.36+Math.sin(r*4.2)*.025));s.ring.rotation.z=r*.8,s.ring.scale.setScalar(.86+Math.sin(r*2.6)*.05),s.eyeBoost=.25+l*.8+o*.6,n.stateT>0&&(n.stateT-=e)}else if(n.type==="stalker"){let l=n.state==="windup"?1:0,c=n.state==="pounce"?1:0,h=n.state==="recover"?1:0;s.root.position.y=Math.sin(r*8+n.phase)*.045*(i>.5?1:.35)+c*.12;let u=l?-.32:c?.42:h?.25:.06;s.root.rotation.x+=(u-s.root.rotation.x)*Math.min(1,e*8),s.root.rotation.z=Math.sin(r*3.2+n.phase)*.02+cr(r,n.phase+3.1)*.012;let d=i>.5?1:.18;for(let E=0;E<s.legs.length;E++){let m=s.legs[E],p=r*11+m.ph+(m.front>0?0:.6);m.pivot.rotation.x=Math.sin(p)*.42*d+l*(m.front>0?-.25:.15)-c*.5,m.pivot.rotation.z=m.side*(Math.max(0,Math.sin(p+1.2))*.16*d+c*.22)}for(let E=0;E<2;E++){let m=E===0?-1:1,p=s.arms[E];p.rotation.x=-.25+Math.sin(r*5+E*1.5)*.16-l*.55+c*.85+h*.25,p.rotation.z=m*(.1+l*.35-c*.15)}let f=cr(r,n.phase+5.2);s.headG.rotation.z=Math.sin(r*1.1+n.phase)*.06+f*.07,s.headG.rotation.x=Math.sin(r*1.7)*.05+l*.12-c*.2,s.headG.rotation.y=Math.sin(r*2.3+n.phase)*.08+f*.05;let x=.12+Math.sin(r*4.5)*.05+l*.35+c*.45;if(s.jawL.rotation.y=-(.05+x),s.jawR.rotation.y=.05+x,s.tailG.rotation.y=Math.sin(r*3.6+n.phase)*.22,s.tailG.rotation.x=Math.sin(r*2.8)*.1-l*.2+c*.3,a===0)for(let E=0;E<s.decor.length;E++){let m=s.decor[E],p=r*1.3+E*Math.PI+n.phase;m.position.set(Math.cos(p)*.55,1.9+Math.sin(r*2.2+E)*.1,-.3+Math.sin(p)*.45),m.rotation.y=p*2}else if(a===1)for(let E=0;E<s.decor.length;E++)s.decor[E].rotation.z=(E===0?1:-1)*.2+Math.sin(r*2.2+E*1.6)*.05;else for(let E=0;E<s.decor.length;E++)s.decor[E].rotation.z=Math.sin(r*3.6+E*1.7)*.12,s.decor[E].rotation.x=Math.cos(r*3.1+E)*.1;s.ring.rotation.z=-r,s.eyeBoost=l?1.2:c?.8:h?.2:0}else if(n.type==="bulwark"){let l=n.state==="slamWind",c=n.state==="shoot"?1:0,h=l?Os(1-n.stateT/.55,0,1):0;l?s.lastRaise=h:s.lastRaise>.3&&(s.whip=1,s.lastRaise=0);let u=s.whip||0;s.root.position.y=Math.abs(Math.sin(r*4.2))*.07*(i>.2?1:.2),s.root.rotation.z=Math.sin(r*2.1)*.035,s.torso.rotation.x=.08+h*.22+u*.16,s.execArm.rotation.x=-.1-h*2+u*.9+Math.sin(r*1.6)*.05,s.execArm.rotation.z=-.18-h*.25,s.cleave.rotation.x=-h*.5+u*.45+Math.sin(r*1.9)*.06;let d=cr(r,n.phase+7.3);s.headG.rotation.z=Math.sin(r*1.1)*.04+d*.05,s.headG.rotation.x=Math.sin(r*1.4)*.04-h*.15+u*.25,s.headG.rotation.y=Math.sin(r*.8+n.phase)*.1+d*.06;let f=.2+Math.sin(r*2.8)*.04+(s.shieldFlash??0)*.5+h*.2;if(s.shieldMat.opacity=Math.min(.85,f),s.shieldEdgeMat.opacity=Math.min(1,.75+(s.shieldFlash??0)*.4+h*.2),s.shieldGroup.rotation.y=Math.sin(r*1.3)*.12-h*.1,s.shieldGroup.position.y=1.58+Math.sin(r*3.1)*.04+h*.12-u*.15,s.shieldGroup.rotation.z=Math.sin(r*1.7+.5)*.05,s.shieldGroup.rotation.x=-h*.1+u*.18,s.shieldFlash&&(s.shieldFlash=Math.max(0,s.shieldFlash-e*3.2)),s.shieldEdge.rotation.z+=e*.4,s.core.rotation.y+=e*1.6,s.core.position.y=1.78+Math.sin(r*2.7)*.04,s.sprite.material.opacity=.55+Math.sin(r*3.4)*.15,s.whip=Math.max(0,u-e*3.5),a===0)for(let x=0;x<s.decor.length;x++){let E=s.decor[x],m=r*1.1+x*Math.PI+n.phase;E.position.set(Math.cos(m)*.95,2.78+Math.sin(r*2.4+x)*.14,Math.sin(m)*.75),E.rotation.y=m*1.8,E.rotation.x=Math.sin(r*2.9+x)*.4}else if(a===1)s.decor[0].rotation.z=.06+Math.sin(r*1.4+n.phase)*.08+h*.12,s.decor[1].rotation.z=.08+Math.sin(r*1.7)*.12;else for(let x=0;x<s.decor.length;x++)s.decor[x].rotation.z=Math.sin(r*3.2+x*1.5)*.1,s.decor[x].rotation.x=Math.cos(r*2.7+x)*.08;s.banner&&(s.banner.rotation.z=.16+Math.sin(r*2.2)*.07+h*.12),s.eyeBoost=.15+(l?.7:0)+c*.9+o*.3}}function Kp(n,e,t){let i=n.parts,s=n.age;i.ringMat&&(i.ringMat.opacity=(.5+Math.sin(s*2.4+n.phase)*.16)*t),i.sprite&&n.type!=="bulwark"&&(i.sprite.material.opacity=(.55+Math.sin(s*3.1+n.phase)*.14)*t);let r=n.flash>0?Os(n.flash/n.flashDur,0,1):0;if(n.type==="bulwark"&&r>0&&(i.shieldFlash=Math.max(i.shieldFlash||0,r)),i.eyeMat){let a=.85+Math.sin(s*11.3+n.phase)*.12+(Math.sin(s*2.1+n.phase)>.93?.35:0)+(i.eyeBoost||0),o=i.eyeBase;i.eyeMat.color.setRGB(zi(o[0]*a,3.2,r),zi(o[1]*a,3.2,r),zi(o[2]*a,3.2,r))}if(i.eyeMat2){let a=.7+Math.sin(s*7.9+n.phase+2)*.14+(i.eyeBoost||0)*.5,o=i.eye2Base;i.eyeMat2.color.setRGB(zi(o[0]*a,3.2,r),zi(o[1]*a,3.2,r),zi(o[2]*a,3.2,r))}if(n.flash>0&&i.coreMat){n.flash=Math.max(0,n.flash-e);let a=n.flash/n.flashDur,o=i.coreBase;i.coreMat.color.setRGB(zi(o[0],3.2,a),zi(o[1],3.2,a),zi(o[2],3.2,a))}else if(n.flash<=0){if(i.coreMat){let a=i.coreBase;i.coreMat.color.setRGB(a[0],a[1],a[2])}n.flash=0}}var Vd=[[null,{core:[3,.45,.2],light:16726554,body:5901322,fx:[3,.4,.22]},{core:[3.2,2.2,.6],light:16756794,body:6961674,fx:[3,2,.5]},{core:[3,2.9,3.2],light:14674175,body:3816026,fx:[2.8,2.6,3]}],[null,{core:[2.9,.3,.25],light:16722474,body:5901328,fx:[2.8,.3,.25]},{core:[3.2,1.1,.3],light:16742948,body:6955528,fx:[3,.9,.25]},{core:[3.5,2.7,2.2],light:16769216,body:8002068,fx:[3.2,1.9,2]}],[null,{core:[2.8,1,.35],light:16742954,body:5903376,fx:[2.8,.9,.3]},{core:[1,2.8,.65],light:7012202,body:1985048,fx:[1,2.6,.6]},{core:[3.3,2.7,.9],light:16770666,body:6961680,fx:[3,2.2,.8]}]];function im(n){return Vd[n.stage]||Vd[0]}var QM=["\u50A9\u9762\u591C\u5195","\u7EEF\u6708 CRIMSON MOON","\u4E07\u76EE MYRIAD"];function sm(n,e,t,i,s,r){let a=[];for(let o=0;o<8;o++){let l=e[o%e.length],c=H(t,qt(l[0],l[1],l[2],1),0,0,0,i,s,r,.3,.4,.2);n.add(c),a.push({mesh:c,angle:o/8*Bn,radius:3.4+o%3*.35,speed:.55+o%2*.35,y:(o%3-1)*1.1,spin:.7+o*.11})}return a}function Xd(n,e){let t=qt(e.core[0]*.65,e.core[1]*.65,e.core[2]*.65,.55),i=H(k.ring,t,0,-5.35,0,3.3,3.3,3.3,Math.PI/2,0,0);return n.add(i),{floorRing:i,ringMat:t}}function Yd(n,e,t,i,s){let r=qt(e[0],e[1],e[2],1),a=H(k.icoHi,r,0,.15,1.55,1.25,1.35,.95,0,0,.4);n.add(a);let o=qt(t[0],t[1],t[2],1),l=H(k.octa,o,0,.15,1.95,.55,.7,.45,0,0,.2);n.add(l);let c=hr(e[0],e[1],e[2],s,.78);c.position.set(0,.15,1.8),n.add(c);let h=new Bi(i,210,46,2);return h.position.set(0,.4,2.6),n.add(h),{core:a,coreMat:r,coreInner:l,coreInnerMat:o,sprite:c,light:h}}function jM(){let n=Ji[0].boss,e=Xh(),t=new ke,i=new ke;t.add(i);let s=zn(1314830,3804168,.4,.25,.55),r=H(k.icoHi,s,0,-.35,-.15,3.3,3.6,2.9,.22,.35,.1);i.add(r);let a=H(k.icoHi,e.void,0,.2,1.15,1.9,2.1,1,.4,.2,.2);i.add(a);for(let q of[-1,1])i.add(H(k.arc,e.gold,q*1.1,.25,.95,2.2,2.6,1.6,.1,q*.55,q*1.9));let o=Yd(i,n.core,[3.4,2,.7],16726554,4.6),l=o.core,c=o.coreMat,h=o.coreInner,u=o.coreInnerMat,d=o.sprite,f=o.light,x=H(k.tatterWide,e.redCloth,0,1.25,0,1.95,3.4,1.95,0,.4,0);i.add(x),i.add(H(k.tatterWide,e.blackCloth,0,1.75,-.05,1.5,3,1.5,0,1.1,0)),i.add(H(k.torus,e.gold,0,-1.5,0,1.65,1.6,1.65,Math.PI/2,0,0)),i.add(H(k.tatter,e.redClothDim,0,.3,1.05,.55,2.4,.2,.1,0,0));let E=new ke;i.add(E);let m=qt(2.3,1.5,.45,.95),p=qt(2.6,.5,.2,.8);E.add(H(k.box,e.black,0,2.3,1.4,.92,.5,.92,.04,0,0)),E.add(H(k.box,e.black,0,2.7,1.35,2.95,.14,1.95,.07,0,0)),E.add(H(k.box,e.gold,0,2.4,1.4,1.02,.1,1.02,.04,0,0)),E.add(H(k.box,p,0,2.69,2.34,2.95,.06,.05,.07,0,0));let S=[];for(let q=0;q<12;q++){let Q=q<8,ee=Q?-1.05+q*.3:-.66+(q-8)*.44,me=Q?2.22:.48,se=Q?.78:.5,te=new ke;te.position.set(ee,2.66,me),E.add(te),te.add(H(k.cyl,e.black,0,-se*.5,0,.022,se,.022)),te.add(H(k.octa,m,0,-se-.08,0,.11,.17,.11)),S.push({pivot:te,ph:q*.7})}let A=qt(2.2,1.4,.45,.55),v=H(k.torus,A,0,.6,-1.7,4.3,4.3,4.3,.12,.15,.3);i.add(v);let C=new ke;C.position.set(0,1.42,1.72),i.add(C),C.add(H(k.icoHi,e.black,0,0,0,1.5,1.85,.82,.06,.1,0));let P=qt(n.eye[0],n.eye[1],n.eye[2],1);C.add(H(k.sphere,e.void,-.36,.22,.3,.48,.32,.24)),C.add(H(k.sphere,e.void,.36,.22,.3,.48,.32,.24)),C.add(H(k.sphere,P,-.36,.21,.42,.2,.14,.09)),C.add(H(k.sphere,P,.36,.21,.42,.2,.14,.09)),C.add(H(k.sphere,e.void,0,.64,.3,.24,.3,.16)),C.add(H(k.sphere,P,0,.64,.39,.1,.16,.07)),C.add(H(k.box,e.red,-.38,.42,.34,.56,.1,.07,0,0,.3)),C.add(H(k.box,e.red,.38,.42,.34,.56,.1,.07,0,0,-.3)),C.add(H(k.sphere,e.red,-.46,-.32,.3,.28,.32,.06)),C.add(H(k.sphere,e.red,.46,-.32,.3,.28,.32,.06)),C.add(H(k.box,e.gold,0,-.04,.43,.16,.36,.18)),C.add(H(k.spike,e.gold,-.72,.5,.1,.24,1,.24,0,0,.6)),C.add(H(k.spike,e.gold,.72,.5,.1,.24,1,.24,0,0,-.6)),C.add(H(k.tatter,e.blackCloth,0,-.92,.18,.36,.72,.3,.2,.3,0));let y=new ke;y.position.set(-.09,-.45,.34),C.add(y);let R=new ke;R.position.set(.09,-.45,.34),C.add(R),y.add(H(k.box,e.red,-.08,-.16,0,.5,.42,.24,.1,0,.06)),R.add(H(k.box,e.red,.08,-.16,0,.5,.42,.24,.1,0,-.06)),y.add(H(k.spike,e.gold,.16,.08,.08,.12,.42,.12,0,0,-.15)),R.add(H(k.spike,e.gold,-.16,.08,.08,.12,.42,.12,0,0,.15));let z=[];for(let q of[-1,1]){let Q=new ke;Q.position.set(q*1.25,1,-1),i.add(Q),Q.add(H(k.tatterWide,e.blackCloth,q*.2,.1,-.05,1.55,4.3,.18,0,0,q*1.05)),Q.add(H(k.tatterWide,e.redCloth,q*.18,.25,.04,1.05,3.5,.16,0,0,q*1.05)),Q.add(H(k.bone,e.gold,q*1.35,-.3,.12,.13,3.2,.13,.05,0,-q*1.8)),z.push({pivot:Q,side:q})}let G=[];for(let q of[-1,1]){let Q=new ke;Q.position.set(q*1.72,.45,.5),i.add(Q),Q.add(H(k.tatterWide,e.redCloth,q*.3,-.55,.18,.75,2.2,.75,.08,q*.3,q*.22)),Q.add(H(k.ico,e.paperWarm,q*.6,-2.25,.55,.32,.4,.28,.2,0,q*.2)),q===1&&(Q.add(H(k.cyl,e.black,q*.62,-2.65,.62,.07,1.7,.07,.2,0,.08)),Q.add(H(k.spike,e.black,q*.68,-3.62,.8,.16,.5,.16,Math.PI-.12,0,.06))),G.push(Q)}let W=[];for(let q=0;q<4;q++){let Q=q/4*Bn+.3,ee=H(k.tatterWide,q%2?e.redCloth:e.blackCloth,Math.cos(Q)*1.15,-1.6,Math.sin(Q)*1,.42,2.8,.42,Math.cos(Q)*.3,Q,Math.sin(Q)*.3);i.add(ee),W.push(ee)}let $=[];for(let q of[-1,1]){let Q=new ke;Q.position.set(q*2.45,2.15,.55),i.add(Q),Q.add(H(k.octa,e.red,0,-1.35,0,.54,.78,.54)),Q.add(H(k.box,e.gold,0,-.94,0,.44,.1,.44)),Q.add(H(k.octa,c,0,-1.35,0,.34,.5,.34)),$.push({pivot:Q,ph:q*1.3})}let he=[];for(let q=0;q<8;q++){let Q=q<4?H(k.box,e.talisman,0,0,0,.34,1.05,.05,.3,.4,.2):H(k.coin,e.coin,0,0,0,.6,.6,.6,.3,.4,.2);i.add(Q),he.push({mesh:Q,angle:q/8*Bn,radius:3.4+q%3*.35,speed:.55+q%2*.35,y:(q%3-1)*1.1,spin:.7+q*.11})}let N=Xd(i,n);return{group:t,root:i,stage:0,body:r,bodyMat:s,inner:a,core:l,coreMat:c,coreInner:h,coreInnerMat:u,sprite:d,light:f,crownG:E,crownMat:m,crownMat2:p,halo:v,haloMat:A,spikes:[],wings:z,faceG:C,jawL:y,jawR:R,arms:G,tendrils:W,robe:x,shards:he,floorRing:N.floorRing,ringMat:N.ringMat,accentMats:[P],accentDimMats:[p,A],veils:S,lanterns:$}}function e2(){let n=Ji[1].boss,e=_l(1,"boss"),t=new ke,i=new ke;t.add(i);let s=zn(n.cloth,n.clothEm,n.clothEi,.12,.9),r=H(k.icoHi,s,0,-.55,-.1,2.9,3.3,2.5,.15,.3,.05);i.add(r);let a=H(k.ico,e.void,0,.15,1.25,1.7,1.9,.8,.2,.1,.2);i.add(a);for(let me=0;me<6;me++){let se=me/6*Bn+.26;i.add(H(k.spike,e.bone,Math.cos(se)*1.35,.15+Math.sin(se)*1.35,1.4,.17,.62,.17,0,0,se-Math.PI/2))}let o=Yd(i,n.core,[3.4,1.6,1],16722474,4.2),l=o.core,c=o.coreMat,h=o.coreInner,u=o.coreInnerMat,d=o.sprite,f=o.light,x=H(k.tatterWide,e.cloth,0,1.35,0,2.05,3.2,2.05,0,.3,0);i.add(x);let E=H(k.tatterWide,e.cloth,0,1.65,-.35,2.5,3,1.25,-.12,1.1,0);i.add(E);let m=H(k.tatterWide,e.cloth,0,1.05,.86,.5,2.4,.28,.06,0,.03);i.add(m),i.add(H(k.torus,e.bone,0,-.7,0,1.1,.9,1.1,Math.PI/2,0,0)),i.add(H(k.spike,e.cloth,0,2.35,.15,1.15,1.9,1.15,-.1,0,0));let p=new ke;p.position.set(0,1.62,1.15),i.add(p),p.add(H(k.icoHi,e.bone,0,0,0,1.15,1.45,.78,.04,.1,0)),p.add(H(k.sphere,e.void,-.3,.2,.3,.38,.44,.26)),p.add(H(k.sphere,e.void,.3,.2,.3,.38,.44,.26));let S=qt(n.eye[0],n.eye[1],n.eye[2],1);p.add(H(k.sphere,S,-.3,.19,.4,.13,.15,.08)),p.add(H(k.sphere,S,.3,.19,.4,.13,.15,.08));let A=new ke;A.position.set(-.07,-.22,.36),p.add(A);let v=new ke;v.position.set(.07,-.22,.36),p.add(v),A.add(H(k.bone,e.bone,-.035,-.3,0,.14,.68,.11,.1,0,.05)),v.add(H(k.bone,e.bone,.035,-.3,0,.14,.68,.11,.1,0,-.05));for(let me=0;me<2;me++){let se=-.22-me*.22;A.add(H(k.spike,e.bone,.06,se,.02,.065,.2,.065,0,0,-Math.PI/2+.12)),v.add(H(k.spike,e.bone,-.06,se,.02,.065,.2,.065,0,0,Math.PI/2-.12))}let C=[];for(let me of[-1,1]){let se=new ke;se.position.set(me*.55,2.02,.3),i.add(se),se.add(H(k.bone,e.bone,me*.55,.7,-.05,.2,1.9,.2,.1,0,-me*.55)),se.add(H(k.bone,e.bone,me*.95,1.3,0,.14,1.1,.14,.1,0,-me*.95)),se.add(H(k.bone,e.bone,me*.2,1.1,.08,.13,1,.13,.1,0,me*.25)),se.add(H(k.bone,e.bone,me*1.35,1.95,.05,.11,.85,.11,.1,0,-me*.3)),C.push({pivot:se,side:me})}let P=new ke;P.position.set(0,.5,-1.9),i.add(P);let y=qt(n.core[0]*.7,n.core[1]*.7,n.core[2]*.7,.75);P.add(H(k.torus,y,0,0,0,3.7,3.7,3.7,0,0,0));let R=zn(1311750,8000528,.55,.1,.9,!1);P.add(H(k.disc,R,0,0,-.06,3.25,3.25,1)),P.rotation.z=.2;let z=[];for(let me of[-1,1]){let se=new ke;se.position.set(me*1.35,.45,.55),i.add(se),se.add(H(k.limb,e.cloth,me*.45,-.35,.25,.65,1.5,.65,.3,0,me*.35)),se.add(H(k.bone,e.bone,me*1.1,-1.15,.55,.14,1.3,.14,.5,0,me*.75)),se.add(H(k.spike,e.bone,me*1.35,-1.85,.72,.09,.85,.09,Math.PI-.3,0,me*.35)),se.add(H(k.spike,e.bone,me*1.12,-1.85,.9,.08,.75,.08,Math.PI-.15,0,me*.6)),z.push(se)}let G=qt(n.core[0]*.9,n.core[1]*.9,n.core[2]*.9,1),W=new ke;W.position.set(-1.95,-.75,.9),i.add(W),W.add(H(k.cyl,e.iron,0,-.55,0,.035,1.1,.035)),W.add(H(k.octa,e.iron,0,-1.25,0,.42,.55,.42)),W.add(H(k.octa,G,0,-1.25,0,.24,.3,.24));let $=hr(n.core[0],n.core[1],n.core[2],1.1,.6);$.position.set(0,-1.25,0),W.add($);let he=[{pivot:W,ph:.4}],N=[];for(let me=0;me<2;me++){let se=me===0?-1:1,te=new ke;te.position.set(se*.9,-.55,.95-me*.1),i.add(te),te.add(H(k.cyl,e.bone,0,-.7,0,.05,1.4,.05)),te.add(H(k.octa,e.iron,0,-1.5,0,.2,.28,.2)),N.push(te)}let q=[];for(let me=0;me<4;me++){let se=me/4*Bn+.4,te=H(k.tentacle,e.cloth,Math.cos(se)*.7,-2.4,Math.sin(se)*.65,1.3,1.5,1.3,Math.cos(se)*.25,se,Math.sin(se)*.25);i.add(te),q.push(te)}let Q=sm(i,[[2.8,.35,.25],[3,1.8,.5],[2.4,.2,.15],[3,2.6,1.6]],k.octa,.4,1.1,.4),ee=Xd(i,n);return{group:t,root:i,stage:1,body:r,bodyMat:s,inner:a,core:l,coreMat:c,coreInner:h,coreInnerMat:u,sprite:d,light:f,robe:x,cape:E,stole:m,faceG:p,jawL:A,jawR:v,antlers:C,moonG:P,moonMat:y,arms:z,censers:he,chains:N,tendrils:q,shards:Q,floorRing:ee.floorRing,ringMat:ee.ringMat,accentMats:[S,G],accentDimMats:[y],crownMat:null,crownMat2:null}}function t2(){let n=Ji[2].boss,e=_l(2,"boss"),t=new ke,i=new ke;t.add(i);let s=zn(n.skin,n.skinEm,n.skinEi,.3,.55),r=H(k.icoHi,s,0,-.25,-.1,3.9,4,3.3,.2,.3,.1);i.add(r);let a=[],o=H(k.ico,s,-1.5,1.35,-.1,1.6,1.5,1.5,.4,.2,.3);i.add(o),a.push({mesh:o,base:1.6});let l=H(k.ico,s,1.45,1.2,.1,1.5,1.6,1.4,.2,.7,.2);i.add(l),a.push({mesh:l,base:1.5});let c=H(k.ico,e.void,0,.15,1.2,2.1,2.3,1,0,0,.1);i.add(c);let h=new ke;h.position.set(0,.15,1.78),i.add(h);let u=new ke;u.position.set(0,.15,1.78),i.add(u),h.add(H(k.arc,e.skin,0,0,0,2.9,2.6,2.4,0,0,0)),u.add(H(k.arc,e.skin,0,0,0,2.9,2.6,2.4,0,0,Math.PI));for(let N=0;N<8;N++){let q=N/8*Bn+.2;i.add(H(k.spike,e.bone,Math.cos(q)*1.3,.15+Math.sin(q)*1.3,1.95,.2,.62,.2,0,0,q+Math.PI/2))}let d=Yd(i,n.core,[3.4,2.6,.8],16742954,4.8),f=d.core,x=d.coreMat,E=d.coreInner,m=d.coreInnerMat,p=d.sprite,S=d.light,A=qt(n.eye[0],n.eye[1],n.eye[2],1),v=qt(n.eye2[0],n.eye2[1],n.eye2[2],1),C=[],P=[{x:-1.22,y:.86,z:.62,s:.62,m:A},{x:1.22,y:.86,z:.62,s:.62,m:A},{x:-.58,y:1.32,z:.6,s:.46,m:v},{x:.58,y:1.32,z:.6,s:.46,m:v}];for(let N of P){let q=H(k.sphere,N.m,N.x,N.y,N.z,N.s,N.s*.82,N.s*.55);i.add(q);let Q=H(k.box,e.void,N.x,N.y,N.z+N.s*.27,N.s*.15,N.s*.6,.05);i.add(Q),C.push({eye:q,pupil:Q,base:N.s})}for(let N=0;N<8;N++){let q=N/8*Bn+.39,Q=Math.cos(q)*1.24,ee=.15+Math.sin(q)*1.12,me=H(k.sphere,N%2?A:v,Q,ee,1.5,.32,.27,.18);i.add(me);let se=H(k.box,e.void,Q,ee,1.585,.075,.2,.04);i.add(se),C.push({eye:me,pupil:se,base:.32})}let y=H(k.sphere,A,0,1.55,1.72,.9,.72,.5);i.add(y);let R=H(k.box,e.void,0,1.55,1.99,.14,.56,.06);i.add(R);let z=[];for(let N=0;N<5;N++){let q=N/5*Bn+.4,Q=new ke;Q.position.set(Math.cos(q)*.9,1.5,Math.sin(q)*.8-.15),i.add(Q);let ee=Math.sin(q)*.55,me=-Math.cos(q)*.55;Q.rotation.set(ee,0,me),Q.add(H(k.tentacleUp,e.skin,0,0,0,1.5,1.5,1.5));let se=H(k.sphere,N%2?v:A,0,1.66,0,.62,.56,.56);Q.add(se),z.push({pivot:Q,eye:se,eyeBase:.62,ph:N*1.3,rx:ee,rz:me})}let G=[];for(let N of[-1,1]){let q=new ke;q.position.set(N*1.7,.55,.4),i.add(q),q.add(H(k.tentacleCurl,e.skin,N*.15,.1,0,2.2,2.4,2.2,.15,N*.9,N*.35)),q.add(H(k.tentacleCurl,e.skin,N*1.15,-.95,.55,1.7,2,1.7,-.3,N*1.3,N*.8)),q.add(H(k.spike,e.bone,N*1.35,-1.25,1.2,.16,.62,.16,-.4,0,N*.2)),q.add(H(k.spike,e.bone,N*1.67,-1.45,1.38,.16,.62,.16,-.2,0,N*.5)),G.push(q)}let W=[];for(let N=0;N<6;N++){let q=N/6*Bn+.35,Q=H(k.tentacle,e.skin,Math.cos(q)*1,-1.4,Math.sin(q)*.9,2.4,2.2,2.4,Math.cos(q)*.35,q,Math.sin(q)*.35);i.add(Q),W.push(Q)}for(let N=0;N<3;N++)i.add(H(k.spike,e.bone,0,1.5-N*.45,-1.55-N*.08,.28,.9-N*.15,.28,-.9-N*.15,0,0));let $=sm(i,[[2.6,2.8,.7],[1,2.6,.6],[3,.6,.7],[2.8,1.8,.4]],k.sphere,.55,.42,.42),he=Xd(i,n);return{group:t,root:i,stage:2,body:r,bodyMat:s,inner:c,core:f,coreMat:x,coreInner:E,coreInnerMat:m,sprite:p,light:S,mawUpper:h,mawLower:u,bodyEyes:C,crownEye:y,crownPupil:R,eyeStalks:z,arms:G,tentacles:W,tumors:a,shards:$,floorRing:he.floorRing,ringMat:he.ringMat,accentMats:[A,v],accentDimMats:[],crownMat:null,crownMat2:null}}function n2(n){return n===1?e2():n===2?t2():jM()}function rm(n,e={}){let t=(e.stage|0)===1?1:(e.stage|0)===2?2:0,i=t,s=n2(i);s.group.position.copy(n);let r=e.hp??4200,a={type:"boss",name:QM[i],stage:t,stageName:Jp[i],hpMax:r,hp:r,group:s.group,root:s.root,parts:s,pos:n.clone(),yaw:0,spawnT:1.4,spawnDur:1.4,age:0,phase:1,flash:0,flashDur:.1,dead:!1,dying:!1,removeT:0,remove:!1,invuln:2.2,shield:!1,critMult:1.35,radius:2.1,color:Vd[i][1].fx,scoreValue:5e3,orbitAngle:Math.atan2(n.z,n.x),orbitDir:Math.random()<.5?-1:1,orbitR:15.5,orbitSpeed:.15,volleyT:1.6,radialT:4.5,summonT:7,hazardT:5,beamT:6.5,teleportT:pi(8,11),anim:0,isBoss:!0,spheres:[{oy:0,r:2.15},{oy:.15,r:.88,oz:1.55,crit:!0}]};return a.group.scale.setScalar(.01),a}function i2(n,e,t){let i=t.playerPos,s=n.parts;if(n.age+=e,n.anim+=e,n.spawnT>0){n.spawnT-=e;let m=Os(1-n.spawnT/n.spawnDur,0,1),p=1-Math.pow(1-m,3);n.group.scale.setScalar(.12+p*.88),n.group.rotation.y=Math.atan2(i.x-n.pos.x,i.z-n.pos.z),n.yaw=n.group.rotation.y,Wh(n,e,1);return}n.invuln=Math.max(0,n.invuln-e);let r=im(n),a=n.hp/n.hpMax,o=a<=.33?3:a<=.66?2:1;if(o>n.phase){n.phase=o,n.invuln=1.9,n.volleyT=1.5,n.radialT=2.2,n.summonT=1.2,n.hazardT=1.8,n.beamT=2.4,n.teleportT=3.5;let m=r[n.phase];t.fx?.explosion(n.group.position.clone(),m.fx,{scale:2.4}),t.fx?.ring(n.group.position.clone(),m.fx,{billboard:!0,from:1,to:16,life:.9,intensity:1.6}),t.shake?.(1.1),t.sfx?.("boss_phase",{phase:n.phase}),t.onBossPhase?.(n.phase,n),t.summon?.("wraith",n.phase>=3?3:2)}if(n.orbitSpeed=n.phase===3?.3:n.phase===2?.22:.14,n.orbitR=n.phase===3?12.4:n.phase===2?13.8:15.5,n.orbitAngle+=n.orbitDir*n.orbitSpeed*e,n.teleportT-=e,n.teleportT<=0){n.teleportT=n.phase===3?4.5:6.5,n.orbitDir*=-1,n.orbitAngle+=pi(.9,1.7)*n.orbitDir;let m=n.group.position.clone();t.fx?.explosion(m,r[n.phase].fx,{scale:1.5}),t.sfx?.("boss_blink")}let l=5.3+Math.sin(n.age*1.1)*.45,c=Math.cos(n.orbitAngle)*n.orbitR,h=Math.sin(n.orbitAngle)*n.orbitR,u=1-Math.exp(-e*1.8);n.pos.x+=(c-n.pos.x)*u,n.pos.z+=(h-n.pos.z)*u,n.pos.y+=(l-n.pos.y)*u,n.group.position.copy(n.pos);let f=Math.atan2(i.x-n.pos.x,i.z-n.pos.z)-n.yaw;for(;f>Math.PI;)f-=Bn;for(;f<-Math.PI;)f+=Bn;if(n.yaw+=f*Math.min(1,e*3.2),n.group.rotation.y=n.yaw,n.dead){Wh(n,e,0);return}let x=new D(n.pos.x,n.pos.y+.15,n.pos.z).addScaledVector(new D(Math.sin(n.yaw),0,Math.cos(n.yaw)),2),E=new D(i.x,1.35,i.z);if(n.volleyT-=e,n.volleyT<=0){n.volleyT=n.phase===3?.95:n.phase===2?1.3:1.65;let m=n.phase===3?5:n.phase===2?4:3,p=E.clone().sub(x).normalize();for(let S=0;S<m;S++){let A=(S-(m-1)/2)*.13,v=p.clone().applyAxisAngle(new D(0,1,0),A);t.fireBolt(x.clone(),v,{speed:n.phase===3?15:n.phase===2?13.5:12,damage:n.phase===3?14:n.phase===2?12:10,color:r[n.phase].fx,radius:.34,kind:"boss"})}t.sfx?.("boss_volley",{phase:n.phase}),n.armKick=1}if(n.armKick=Math.max(0,(n.armKick??0)-e*2.5),n.phase>=2&&(n.radialT-=e,n.radialT<=0)){n.radialT=n.phase===3?3.8:5.2;let m=n.phase===3?20:14,p=pi(0,Bn),S=r[n.phase].fx;for(let A=0;A<m;A++){let v=p+A/m*Bn,C=new D(n.pos.x+Math.cos(v)*2.2,1.35+pi(-.1,.25),n.pos.z+Math.sin(v)*2.2),P=new D(Math.cos(v),0,Math.sin(v));t.fireBolt(C,P,{speed:n.phase===3?7.5:6.2,damage:n.phase===3?11:9,color:S,radius:.3,kind:"boss"})}t.fx?.ring(new D(n.pos.x,1.3,n.pos.z),S,{billboard:!0,from:1,to:9,life:.45,intensity:1.3}),t.sfx?.("boss_ring")}if(n.summonT-=e,n.summonT<=0&&(n.summonT=n.phase===3?8.5:n.phase===2?10.5:13,n.phase===1?t.summon?.("wraith",2):n.phase===2?(t.summon?.("wraith",2),t.summon?.("stalker",1)):(t.summon?.("wraith",2),t.summon?.("stalker",2),t.summon?.("bulwark",1)),t.sfx?.("boss_summon")),n.phase>=2&&(n.hazardT-=e,n.hazardT<=0)){n.hazardT=n.phase===3?3.6:5;let m=n.phase===3?5:3,p=r[n.phase].fx;for(let S=0;S<m;S++){let A=i.x,v=i.z;if(S>0){let C=pi(0,Bn),P=pi(2.5,7.5);A=Os(i.x+Math.cos(C)*P,-us+2,us-2),v=Os(i.z+Math.sin(C)*P,-us+2,us-2)}t.hazard?.(A,v,{radius:2.5,delay:1.05-S*.07,damage:n.phase===3?24:20,color:p})}t.sfx?.("boss_fissure")}if(n.phase>=2&&(n.beamT-=e,n.beamT<=0)){n.beamT=n.phase===3?4.8:7;let m=E.clone().sub(x).normalize(),p=n.phase===3?3:2;for(let S=0;S<p;S++){let A=(S-(p-1)/2)*.24,v=m.clone().applyAxisAngle(new D(0,1,0),A);t.bossBeam?.(x.clone(),v,{damage:n.phase===3?26:22,charge:.72,life:.34,radius:.5,color:r[n.phase].fx,phase:n.phase})}t.sfx?.("boss_beam_charge")}Wh(n,e,1)}function Wh(n,e,t){let i=n.parts,s=n.age,r=n.phase,a=n.armKick??0;i.root.position.y=Math.sin(s*1.25)*.18,i.root.rotation.y=Math.sin(s*.5)*.07,i.core.rotation.y+=e*1.2,i.core.rotation.z+=e*.5,i.coreInner.rotation.y-=e*2,i.coreInner.scale.setScalar(.5+Math.sin(s*5.2)*.07);let o=.86+Math.sin(s*3.2)*.14;if(i.stage===0){i.crownG.rotation.y+=e*(.35+(r-1)*.22),i.crownG.rotation.z=Math.sin(s*.8)*.05,i.halo.rotation.z+=e*.16;for(let c=0;c<i.veils.length;c++){let h=i.veils[c];h.pivot.rotation.x=Math.sin(s*1.7+h.ph)*.1+a*.06,h.pivot.rotation.z=Math.cos(s*1.3+h.ph)*.08}for(let c=0;c<i.lanterns.length;c++){let h=i.lanterns[c];h.pivot.rotation.z=Math.sin(s*1+h.ph)*.16,h.pivot.rotation.x=Math.cos(s*.8+h.ph)*.1}for(let c=0;c<i.wings.length;c++){let h=i.wings[c],u=.25+Math.sin(s*.9+c*.8)*.07-a*.14;h.pivot.rotation.z=h.side*(u+.15),h.pivot.rotation.y=h.side*(.18+Math.sin(s*.7+c)*.05),h.pivot.rotation.x=Math.sin(s*1.1+c*.5)*.06}i.faceG.rotation.z=Math.sin(s*17)*.018+Math.sin(s*2.1)*.02,i.faceG.rotation.y=Math.sin(s*.9)*.08+cr(s*.5)*.09,i.faceG.position.y=1.42+Math.sin(s*1.6)*.03;let l=.06+Math.max(0,Math.sin(s*1.3+.6))*.18+a*.3;i.jawL.rotation.z=l,i.jawR.rotation.z=-l,i.jawL.rotation.x=Math.sin(s*3.1)*.03,i.jawR.rotation.x=-Math.sin(s*2.7)*.03;for(let c=0;c<i.tendrils.length;c++){let h=i.tendrils[c];h.rotation.x=Math.sin(s*1.2+c*1.1)*.14,h.rotation.z=Math.cos(s*.9+c*.7)*.14}i.robe.rotation.z=Math.sin(s*.8+.5)*.04,i.robe.rotation.x=Math.sin(s*.6)*.03,i.body.rotation.y=Math.sin(s*.45)*.04,i.body.scale.set(3.3,3.6+Math.sin(s*1.25)*.06,2.9)}else if(i.stage===1){i.moonG.rotation.z+=e*.05,i.moonG.scale.setScalar(1+Math.sin(s*1.7)*.03),i.faceG.rotation.z=Math.sin(s*15)*.02+Math.sin(s*2.3)*.02,i.faceG.rotation.y=Math.sin(s*.75)*.1+cr(s*.45)*.1;let l=.08+Math.max(0,Math.sin(s*1.25+.5))*.22+a*.34;i.jawL.rotation.z=l,i.jawR.rotation.z=-l,i.jawL.rotation.x=Math.sin(s*2.9)*.03,i.jawR.rotation.x=-Math.sin(s*2.5)*.03;for(let c=0;c<i.antlers.length;c++){let h=i.antlers[c];h.pivot.rotation.z=Math.sin(s*.7+c*1.6)*.04,h.pivot.rotation.x=Math.sin(s*.9+c)*.03}for(let c=0;c<i.chains.length;c++)i.chains[c].rotation.z=Math.sin(s*1.5+c*1.4)*.22,i.chains[c].rotation.x=Math.sin(s*1.1+c*.6)*.12;for(let c=0;c<i.censers.length;c++){let h=i.censers[c];h.pivot.rotation.z=Math.sin(s*1.3+h.ph)*.3,h.pivot.rotation.x=Math.cos(s*1+h.ph)*.14}for(let c=0;c<i.tendrils.length;c++){let h=i.tendrils[c];h.rotation.x=Math.sin(s*1+c*1.2)*.12,h.rotation.z=Math.cos(s*.85+c*.8)*.12}i.robe.rotation.z=Math.sin(s*.7+.6)*.035,i.robe.rotation.x=Math.sin(s*.55)*.025,i.cape.rotation.z=Math.sin(s*.65+1.2)*.06,i.cape.rotation.x=Math.sin(s*.5+.4)*.04,i.stole.rotation.z=Math.sin(s*.9)*.05,i.body.rotation.y=Math.sin(s*.4)*.04,i.body.scale.set(2.9,3.3+Math.sin(s*1.15)*.06,2.5)}else if(i.stage===2){for(let c=0;c<i.eyeStalks.length;c++){let h=i.eyeStalks[c],u=cr(s*.9+h.ph);h.pivot.rotation.x=h.rx+Math.sin(s*1.2+h.ph)*.12+u*.16,h.pivot.rotation.z=h.rz+Math.cos(s*.9+h.ph)*.1,h.eye.scale.setScalar(h.eyeBase*(1+Math.sin(s*2.6+h.ph)*.06))}for(let c=0;c<i.bodyEyes.length;c++){let h=i.bodyEyes[c],u=cr(s*1.1+c*1.7);h.eye.scale.set(h.base*(1+u*.12),h.base*.82*(1-u*.1),h.base*.55),h.pupil.position.x=h.eye.position.x+Math.sin(s*.9+c)*.05}i.crownEye.scale.set(.9+Math.sin(s*2.2)*.06,.72+Math.cos(s*1.8)*.05,.5),i.crownPupil.position.x=Math.sin(s*1.3)*.08;let l=.16+Math.max(0,Math.sin(s*1.5))*.12+a*.3;i.mawUpper.rotation.x=-l,i.mawLower.rotation.x=l;for(let c=0;c<i.tumors.length;c++){let h=i.tumors[c];h.mesh.scale.setScalar(h.base*(1+Math.sin(s*1.7+c*2.1)*.06))}for(let c=0;c<i.tentacles.length;c++){let h=i.tentacles[c];h.rotation.x=Math.sin(s*.9+c*.9)*.16,h.rotation.z=Math.cos(s*.8+c*.7)*.16}i.body.rotation.y=Math.sin(s*.4)*.04,i.body.scale.set(3.9,4+Math.sin(s*1.1)*.07,3.3)}if(t){let l=im(n)[r],c=n.flash>0?n.flash/n.flashDur:0;i.coreMat.color.setRGB(zi(l.core[0],3.4,c),zi(l.core[1],3.4,c),zi(l.core[2],3.4,c)),i.sprite.material.color.setRGB(l.core[0],l.core[1],l.core[2]),i.sprite.material.opacity=.66+Math.sin(s*3.2)*.12,i.light.color.setHex(l.light),i.light.intensity=190*o+a*160,i.bodyMat.emissive.setHex(l.body),i.bodyMat.emissiveIntensity=.45+r*.22+c*1.2,i.crownMat&&i.crownMat.color.setRGB(l.core[0],l.core[1],l.core[2]),i.crownMat2&&i.crownMat2.color.setRGB(l.core[0]*.6,l.core[1]*.6,l.core[2]*.6),i.haloMat&&i.haloMat.color.setRGB(l.core[0]*.5,l.core[1]*.5+.15,l.core[2]*.85),i.moonMat&&i.moonMat.color.setRGB(l.core[0]*.7,l.core[1]*.7,l.core[2]*.7),i.ringMat.color.setRGB(l.core[0]*.65,l.core[1]*.65,l.core[2]*.65),i.ringMat.opacity=.45+Math.sin(s*2.5)*.12;for(let h=0;h<i.accentMats.length;h++){let u=i.accentMats[h];u.userData.baseRGB||(u.userData.baseRGB=[u.color.r,u.color.g,u.color.b]);let d=u.userData.baseRGB,f=(.8+Math.sin(s*3.4+h*1.7)*.2)*(1+c*.5);u.color.setRGB(d[0]*f,d[1]*f,d[2]*f)}for(let h=0;h<i.accentDimMats.length;h++){let u=i.accentDimMats[h];u.userData.baseRGB||(u.userData.baseRGB=[u.color.r,u.color.g,u.color.b]);let d=u.userData.baseRGB,f=(.85+Math.sin(s*1.9+h)*.15)*(1+c*.4);u.color.setRGB(d[0]*f,d[1]*f,d[2]*f)}n.flash>0&&(n.flash=Math.max(0,n.flash-e))}else i.coreMat.color.setRGB(3.4,2.4,2.8),i.coreMat.color.multiplyScalar(.65+Math.random()*.6),i.sprite.material.opacity=.5+Math.random()*.4,i.light.intensity=Math.random()*520,i.root.rotation.z+=e*.25,i.arms[0].rotation.z-=e*.6,i.arms[1].rotation.z+=e*.6,n.group.position.y-=e*.35,n.group.scale.setScalar(Math.max(.25,n.group.scale.x-e*.035));i.arms[0].rotation.z=-.35-Math.sin(s*1.5)*.15-a*.5,i.arms[1].rotation.z=.35+Math.sin(s*1.5)*.15+a*.5,i.arms[0].rotation.x=Math.sin(s*1.1)*.1,i.arms[1].rotation.x=-Math.sin(s*1.1)*.1,i.arms[0].rotation.y=Math.sin(s*.8+.6)*.12,i.arms[1].rotation.y=-Math.sin(s*.8+.6)*.12;for(let l of i.shards)l.angle+=e*l.speed,l.mesh.position.set(Math.cos(l.angle)*l.radius,l.y+Math.sin(s*1.4+l.angle)*.45,Math.sin(l.angle)*l.radius),l.mesh.rotation.x+=e*l.spin,l.mesh.rotation.y+=e*l.spin*.7}var Cw=new D;function am(n,e,t){for(let i of n){if(i.type==="boss"){i.dead?(i.age+=e,i.removeT-=e,Wh(i,e,0),i.removeT<=0&&!i.keepDying&&(i.remove=!0)):i2(i,e,t),i.flash>0&&(i.flash=Math.max(0,i.flash-e));continue}if(i.dead){i.removeT-=e;let s=Os(i.removeT/.34,0,1);i.group.scale.setScalar(Math.max(.001,s)),i.root.rotation.y+=e*9,i.root.rotation.z+=e*(i.type==="bulwark"?.7:2.4),i.root.rotation.x-=e*.9,i.group.position.y-=e*.6,i.removeT<=0&&(i.remove=!0);continue}JM(i,e,t)}for(let i=0;i<n.length;i++){let s=n[i];if(!(s.dead||s.spawnT>0||s.type==="boss"))for(let r=i+1;r<n.length;r++){let a=n[r];if(a.dead||a.spawnT>0||a.type==="boss")continue;let o=a.pos.x-s.pos.x,l=a.pos.z-s.pos.z,c=s.radius+a.radius,h=o*o+l*l;if(h<c*c&&h>1e-6){let u=Math.sqrt(h),d=(c-u)*.5,f=o/u*d,x=l/u*d,E=a.type==="bulwark"?.2:1,m=s.type==="bulwark"?.2:1;s.pos.x-=f*E,s.pos.z-=x*E,a.pos.x+=f*m,a.pos.z+=x*m,s.group.position.x=s.pos.x,s.group.position.z=s.pos.z,a.group.position.x=a.pos.x,a.group.position.z=a.pos.z}}}}var Ge=n=>document.getElementById(n),Lt=(n,e,t)=>Math.min(t,Math.max(e,n)),zr=(n,e,t)=>n+(e-n)*t,Ln=(n,e,t,i)=>zr(n,e,1-Math.exp(-t*i)),$n=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),Mm=n=>n[Math.random()*n.length|0],On=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),e0=n=>(n=Math.max(0,Math.floor(n)),String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0")),s2=n=>String(Math.max(0,Math.floor(n))).padStart(6,"0"),Gr=n=>String(Math.max(0,Math.floor(n))).padStart(2,"0"),om=`
`,bm="dawnbreak.settings.v1",Gt={sens:1.2,master:.8,music:.7,quality:"2k",muted:!1,adsMode:"hold"};try{let n=JSON.parse(localStorage.getItem(bm)||"null");n&&typeof n=="object"&&(Number.isFinite(+n.sens)&&(Gt.sens=Lt(+n.sens,.3,2.5)),Number.isFinite(+n.master)&&(Gt.master=Lt(+n.master,0,1)),Number.isFinite(+n.music)&&(Gt.music=Lt(+n.music,0,1)),(n.quality==="2k"||n.quality==="1080"||n.quality==="auto")&&(Gt.quality=n.quality),(n.adsMode==="toggle"||n.adsMode==="hold")&&(Gt.adsMode=n.adsMode),Gt.muted=!!n.muted)}catch{}function Na(){try{localStorage.setItem(bm,JSON.stringify(Gt))}catch{}}var Sl=["2k","1080","auto"],Sm={"2k":Pe.pause.qualityOptions[0],1080:Pe.pause.qualityOptions[1],auto:Pe.pause.qualityOptions[2]},r2=["hold","toggle"],a2={hold:Pe.pause.adsOptions[0],toggle:Pe.pause.adsOptions[1]},V={loading:Ge("screenLoading"),menu:Ge("screenMenu"),pause:Ge("screenPause"),upgrade:Ge("screenUpgrade"),victory:Ge("screenVictory"),defeat:Ge("screenDefeat"),hud:Ge("hud"),bossCine:Ge("bossCine"),waveEn:Ge("hudWaveEn"),waveTotal:Ge("hudWaveTotal"),waveName:Ge("hudWaveName"),waveSub:Ge("hudWaveSub"),coreLabel:Ge("hudCoreLabel"),corePct:Ge("hudCorePct"),coreFill:Ge("coreFill"),bossBar:Ge("bossBar"),bossCn:Ge("bossCn"),bossEn:Ge("bossEn"),bossPhaseLabel:Ge("bossPhaseLabel"),bossFill:Ge("bossFill"),objective:Ge("hudObjective"),remain:Ge("hudRemain"),score:Ge("hudScore"),time:Ge("hudTime"),chainWrap:Ge("hudChainWrap"),chain:Ge("hudChain"),crosshair:Ge("crosshair"),hitmarker:Ge("hitmarker"),reloadWrap:Ge("reloadWrap"),reloadText:Ge("reloadText"),reloadFill:Ge("reloadFill"),indicators:Ge("indicators"),floaters:Ge("floaters"),banner:Ge("banner"),radar:Ge("radar"),shield:Ge("hudShield"),shieldFill:Ge("shieldFill"),health:Ge("hudHealth"),healthFill:Ge("healthFill"),abilityChrono:Ge("abilityChrono"),chronoTxt:Ge("chronoTxt"),abilityDash:Ge("abilityDash"),dashTxt:Ge("dashTxt"),weaponEn:Ge("weaponEn"),weaponName:Ge("weaponName"),weaponLevel:Ge("weaponLevel"),ammoMag:Ge("ammoMag"),ammoHint:Ge("ammoHint"),wslots:Array.from(document.querySelectorAll(".wslot")),vignette:Ge("vignette"),chronoFx:Ge("chronoFx"),flash:Ge("flash"),speedlines:Ge("speedlines"),toast:Ge("toast"),upgradeCards:Ge("upgradeCards"),qualitySeg:Ge("qualitySeg"),adsModeSeg:Ge("adsModeSeg"),renderInfo:Ge("renderInfo"),rngSens:Ge("rngSens"),rngMaster:Ge("rngMaster"),rngMusic:Ge("rngMusic"),rngSensVal:Ge("rngSensVal"),rngMasterVal:Ge("rngMasterVal"),rngMusicVal:Ge("rngMusicVal"),btnSoundMenu:Ge("btnSoundMenu"),btnSoundPause:Ge("btnSoundPause"),btnQualityMenu:Ge("btnQualityMenu"),soundMenuLabel:Ge("soundMenuLabel"),soundPauseLabel:Ge("soundPauseLabel"),qualityMenuLabel:Ge("qualityMenuLabel"),cineWarning:Ge("cineWarning"),cineCn:Ge("cineCn"),cineEn:Ge("cineEn"),cineTitle:Ge("cineTitle"),cineDesc:Ge("cineDesc"),vicKicker:Ge("vicKicker"),vicTitle:Ge("vicTitle"),vicEn:Ge("vicEn"),vicSubtitle:Ge("vicSubtitle"),vicQuote:Ge("vicQuote"),vicCta:Ge("vicCta"),vicCtaSub:Ge("vicCtaSub"),vicStats:Ge("vicStats"),vicRank:Ge("vicRank"),vicRankLabel:Ge("vicRankLabel"),vicRankDesc:Ge("vicRankDesc"),defStats:Ge("defStats")};V.coreBlock=V.coreFill?V.coreFill.closest(".hud-core"):null;V.healthBlock=V.healthFill?V.healthFill.closest(".health-block"):null;V.chronoRing=V.abilityChrono?V.abilityChrono.querySelector(".ab-ring"):null;V.dashRing=V.abilityDash?V.abilityDash.querySelector(".ab-ring"):null;V.radarCtx=V.radar?V.radar.getContext("2d"):null;var ks=Ge("game"),Ai=new Uh({canvas:ks,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"});Ai.outputColorSpace=Nn;Ai.toneMapping=Lr;Ai.toneMappingExposure=1.05;Ai.setClearColor(329743,1);var Qn=new Sr,pt=new ti(84,Math.max(.01,window.innerWidth/Math.max(1,window.innerHeight)),.05,640);pt.rotation.order="YXZ";Qn.add(pt);var zt=Op(Qn,Ai),an=zp(Qn,pt),Gs=Hp(Ai),Ba=Xp();function o2(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.28,"rgba(255,255,255,0.62)"),t.addColorStop(.62,"rgba(255,255,255,0.16)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=new Di(n);return i.colorSpace=Nn,i}var Em=o2(),l2=new Hn(2,2,{type:Kn,samples:4}),kr=new zh(Ai,l2);kr.addPass(new kh(Qn,pt));var c2=new Pa(new Ce(2,2),.5,.55,.8);kr.addPass(c2);kr.addPass(new Hh);var Ua=new Ia({uniforms:{tDiffuse:{value:null},uTime:{value:0},uHurt:{value:0},uChrono:{value:0},uSpeed:{value:0},uRes:{value:new Ce(1,1)}},vertexShader:["varying vec2 vUv;","void main() {","  vUv = uv;","  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);","}"].join(om),fragmentShader:["uniform sampler2D tDiffuse;","uniform float uTime;","uniform float uHurt;","uniform float uChrono;","uniform float uSpeed;","uniform vec2 uRes;","varying vec2 vUv;","void main() {","  vec2 uv = vUv;","  vec2 c = uv - 0.5;","  float r2 = dot(c, c);","  float aberr = (0.0016 + uSpeed * 0.0045 + uChrono * 0.0015) * (1.0 + r2 * 3.0);","  vec3 col;","  col.r = texture2D(tDiffuse, uv + c * aberr).r;","  col.g = texture2D(tDiffuse, uv).g;","  col.b = texture2D(tDiffuse, uv - c * aberr).b;","  float n = fract(sin(dot(uv * uRes + vec2(uTime * 61.7, uTime * 37.3), vec2(12.9898, 78.233))) * 43758.5453);","  col += (n - 0.5) * 0.022;","  float vig = smoothstep(0.34, 0.95, length(c) * 1.28);","  col *= 1.0 - vig * 0.32;","  float hurtMask = uHurt * smoothstep(0.16, 0.74, length(c) * 1.2);","  col.r = mix(col.r, col.r + 0.45, hurtMask);","  col.gb *= 1.0 - hurtMask * 0.42;","  col = mix(col, col * vec3(0.82, 1.0, 1.16) + vec3(0.0, 0.012, 0.035), uChrono * 0.55);","  gl_FragColor = vec4(col, 1.0);","}"].join(om)});kr.addPass(Ua);var nu=1.68,Tm=.42,h2=26,u2=8.2,iu=84,lm=1e3,bn={cyan:[.42,1.8,2.8],amber:[2.8,1.7,.55],orange:[2.8,1.15,.38],violet:[1.7,.6,3.1],wraith:[.75,.45,2.3],stalker:[2.6,.4,.75],bulwark:[2.6,1.25,.4],boss:[2.8,.4,1.9],white:[2.4,2.4,2.6],red:[2.8,.5,.45]};var ci={pulse:{auto:!0,magSize:36,fireRate:.092,damage:16,pellets:1,spread:.0032,adsSpread:.001,moveSpread:.011,bloomPerShot:.0024,bloomMax:.028,bloomRecover:.075,reload:1.45,range:120,pierceBase:0,recoil:.0058,recoilYaw:.0024,kick:.9,fovAds:64,falloffStart:999,falloffEnd:1e3,minFalloff:1,sfx:"shoot_pulse",color:bn.cyan,swap:.26},corona:{auto:!1,magSize:6,fireRate:.68,damage:11,pellets:9,spread:.055,adsSpread:.04,moveSpread:.02,bloomPerShot:.012,bloomMax:.06,bloomRecover:.13,reload:1.9,range:38,pierceBase:0,recoil:.042,recoilYaw:.013,kick:1.4,fovAds:72,falloffStart:8,falloffEnd:22,minFalloff:.28,sfx:"shoot_corona",color:bn.orange,swap:.38},rail:{auto:!1,magSize:5,fireRate:.82,damage:150,pellets:1,spread:0,adsSpread:0,moveSpread:.006,bloomPerShot:.006,bloomMax:.02,bloomRecover:.1,reload:2.15,range:200,pierceBase:3,recoil:.058,recoilYaw:.014,kick:1.5,fovAds:36,falloffStart:999,falloffEnd:1e3,minFalloff:1,sfx:"shoot_rail",color:bn.violet,swap:.42}},Qd=["overcharge","overspeed","aegis","siphon","chrono","dash","pierce","nova","renewal"],d2={overcharge:34,overspeed:26,aegis:34,siphon:22,chrono:14,dash:14,pierce:12,nova:22,renewal:12},ii=60,Vr=3,t0=ii*Vr,f2=[5200,11e3,26e3],Va=["I","II","III"];function su(n){return d2[n]||0}function cm(n,e){let t=[1,5,11][n]||1,i=[.06,.09,.12][n]||.06;return t+i*(e-1)}function p2(n,e){if(e>=ii)return{boss:!0,bossHp:f2[n]||5200,interval:2,maxAlive:0,hpScale:cm(n,ii-1),types:{},stage:n,round:e};let t=Lt((e-1)/(ii-2),0,1),i=1+n*.4,s=Math.max(6,Math.round((11+29*t)*i)),r=s*(.2+.06*t),a=s*(.08+.09*t);n===0?(e<4&&(r=0),e<8&&(a=0)):n===1&&e<3&&(a=0),r=Math.round(r),a=Math.round(a);let o=Math.max(3,s-r-a),l={wraith:o};r>0&&(l.stalker=r),a>0&&(l.bulwark=a);let c=zr(1.05-n*.05,.52-n*.03,t),h=Math.min(26,Math.round(zr(8+n*2,16+n*4,t)));return{types:l,interval:c,maxAlive:Math.max(4,h),hpScale:cm(n,e),stage:n,round:e,total:o+r+a}}var n0=[];for(let n=0;n<Vr;n++)for(let e=1;e<=ii;e++)n0.push(p2(n,e));var m2={wraith:bn.wraith,stalker:bn.stalker,bulwark:bn.bulwark,boss:bn.boss},g2={wraith:4,stalker:5.5,bulwark:8};function wm(){let n={};for(let e of Qd)n[e]=0;return n}function ru(n){return{dmgMul:1+.2*n.overcharge,rateMul:1+.08*n.overspeed,reloadMul:1/(1+.06*n.overspeed),maxShield:75+15*n.aegis,shieldRegenMul:1+.15*n.aegis,siphon:2*n.siphon,chronoCd:12*Math.pow(.92,n.chrono),chronoDur:3+.5*n.chrono,dashCd:Math.max(.9,2.6*Math.pow(.9,n.dash)),dashInvuln:Math.min(.6,.28+.03*n.dash),pierce:n.pierce,nova:n.nova,novaRadius:4+.1*n.nova,novaDamage:30*n.nova,renewal:8*n.renewal}}var _={mode:"loading",ready:!1,time:0,worldTime:0,menuT:0,menuFloorPos:new D(0,0,20),waveIndex:-1,waveActive:!1,waveCfg:null,queue:[],spawnT:0,nextWaveT:0,clearPending:!1,clearDelay:0,stageIndex:0,stageClearPending:!1,stageStartScore:0,stageStartKills:0,stageStartElapsed:0,boss:null,bossPhase:1,bossSpawned:!1,bossSpawnT:0,bossCineT:0,enemies:[],upgrades:wm(),stats:null,offered:[],coreHp:lm,coreMax:lm,coreFxT:0,score:0,kills:0,shots:0,hits:0,combo:0,comboT:0,maxCombo:0,stageMaxCombo:0,elapsed:0,victoryT:0,deathT:0,deathCause:"",god:!1,shake:0,hurtK:0,chronoK:0,speedK:0,hitSfxT:0,vmVisible:!1,radarAcc:0,_hoverAt:0};_.stats=ru(_.upgrades);var T={pos:new D(0,0,gl),yaw:0,pitch:-.02,y:0,vy:0,onGround:!0,vel:new D,hp:100,maxHp:100,shield:75,maxShield:75,regenDelay:0,wasRecharging:!1,adsK:0,speed:0,bobPhase:0,bobAmp:0,landKick:0,strafeK:0,fovKick:0,swayX:0,swayY:0,current:"pulse",ammo:{pulse:36,corona:6,rail:5},fireCd:0,swapLock:0,reloading:!1,reloadT:0,reloadDur:1,reloadSnd2:!1,recoilPitch:0,recoilYaw:0,bloom:0,spread:.004,dashCd:0,dashCdMax:2.6,dashT:0,dashInvuln:0,dashDir:new D(0,0,-1),chronoCd:0,chronoCdMax:12,chronoT:0,chronoDur:4,hurt:0,dead:!1,wantAds:!1},et={keys:new Set,fireHeld:!1,firePressed:!1,adsHeld:!1,adsToggle:!1,jumpQueued:!1},ur=[],Fr=[],Br=[],Vs=[],x2=new Is(.82,1,48),y2=new Ni(1,36),v2=new gn(1,1,1,8,1,!0),_2=new Ui(.16,0),M2=new Cn({color:new Ne(2.6,1.5,.5),toneMapped:!1}),Gw=new D,b2=new D,Vw=new D,Ww=new D,S2=new D(0,1,0),qw=new D,hm=1,zs=1,za=0,Jh=0,$h=0,Or=0,Kd=0,Zd=0,Jd=0,$i=0,Qi=0,ms=4,um="",El=!1,Da=!1,ps=!1,$d=!1;function E2(n){n=Lt(n|0,1,3999);let e=[[1e3,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],t="";for(let i of e)for(;n>=i[0];)t+=i[1],n-=i[0];return t}function Zt(n,e){try{Ba.sfx(n,e||{})}catch{}}function ka(n){try{Ba.sting(n)}catch{}}function At(n){try{typeof Ba[n]=="function"&&Ba[n].apply(Ba,Array.prototype.slice.call(arguments,1))}catch{}}function Qh(){At("setMuted",Gt.muted),At("setMasterVolume",Gt.master),At("setMusicVolume",Gt.music)}function au(n){return Lt(Math.floor(n/ii),0,Vr-1)}function Wa(n){return n%ii+1}function ou(n){return Pe.stages[Lt(n,0,Vr-1)]}function i0(n,e){let t=ou(n).chapters;return t[Math.max(0,Math.min(t.length-1,Math.floor((e-1)/10)))]}function dr(n){return ou(n).boss}function s0(){if(_.waveIndex<0)return 1;let n=Wa(_.waveIndex);return _.waveCfg&&_.waveCfg.boss?3:n>=45||_.stageIndex>=2||_.stageIndex>=1&&n>=20?2:1}function dm(){_.mode==="menu"?(At("startMusic","menu"),At("setIntensity",0)):_.mode==="playing"||_.mode==="victoryPending"?(At("startMusic","combat"),At("setIntensity",s0())):_.mode==="victory"&&At("setIntensity",4)}function Hs(){if(!(El||Da)){Da=!0;try{let n=Ba.unlock();n&&typeof n.then=="function"?n.then(e=>{Da=!1,El=!!e,e&&(Qh(),At("setStage",_.stageIndex),dm())}).catch(()=>{Da=!1}):(Da=!1,El=!0,Qh(),At("setStage",_.stageIndex),dm())}catch{Da=!1}}}var T2={stalker_windup:["enemy_shoot",.55,.3],stalker_pounce:["dash",1.35,.45],enemy_slam:["explosion",.6,.3],bulwark_windup:["enemy_shoot_bulwark",.8,.35],boss_blink:["enemy_spawn",.6,.4],boss_volley:["enemy_shoot_boss",1,.6],boss_ring:["enemy_shoot_boss",.7,.5],boss_summon:["enemy_spawn",.8,.55],boss_fissure:["explosion",.55,.45],boss_beam_charge:["boss_laser_warn",1,.85]};function w2(n,e){if(e=e||{},n==="enemy_melee")return;if(n==="enemy_shoot"){Zt(e.type==="bulwark"?"enemy_shoot_bulwark":"enemy_shoot",{volume:.5,pitch:$n(.9,1.1)});return}let t=T2[n];if(t){Zt(t[0],{volume:t[2],pitch:t[1]});return}Zt(n,{volume:.55,pitch:e.pitch!=null?e.pitch:1})}function Et(n,e){n&&n.textContent!==e&&(n.textContent=e)}function Ml(n,e){let t=Lt(e,0,100).toFixed(1)+"%";n&&n._w!==t&&(n._w=t,n.style.width=t)}function fm(n,e,t){if(!n)return;let i=e+t;n._v!==i&&(n._v=i,n.style.setProperty(e,t))}function pm(n,e,t,i,s){if(!n)return;let r=(e?1:0)+":"+(t?1:0);n._st!==r&&(n._st=r,n.classList.toggle("active",!!e),n.classList.toggle("cooling",!!t)),Et(s,i)}function A2(){return Pe.controls.map(n=>'<div class="ctrl"><span class="ctrl-keys">'+On(n.keys)+'</span><span class="ctrl-label">'+On(n.label)+"</span></div>").join("")}function R2(){let n=(l,c)=>{let h=Ge(l);h&&(h.textContent=c)};document.title=Pe.brand.title+" \xB7 "+Pe.brand.cn+" \u2014 "+Pe.brand.edition,n("brandTitleInline",Pe.brand.title),n("menuKicker",Pe.menu.kicker),n("menuTitle",Pe.brand.title),n("menuEdition",Pe.brand.edition),n("menuCn",Pe.brand.cn),n("menuLatin",Pe.brand.latin),n("menuTaglineZh",Pe.menu.taglineZh),n("menuTaglineEn",Pe.menu.taglineEn),n("menuIntro",Pe.menu.intro),n("menuCta",Pe.menu.cta),n("menuCtaSub",Pe.menu.ctaSub),n("menuHint",Pe.menu.hint),n("menuBriefTitle",Pe.menu.briefTitle),n("menuQuote",Pe.menu.taglineZh),n("menuCredit",Pe.brand.credit),n("controlsTitle",Pe.pause.controlsTitle);let e=Ge("menuMeta");e&&(e.innerHTML=Pe.menu.meta.map(l=>"<span>"+On(l)+"</span>").join(""));let t=Ge("menuBrief");t&&(t.innerHTML=Pe.menu.brief.map(l=>'<div class="brief-item"><span class="b-label">'+On(l.label)+'</span><span class="b-text">'+On(l.text)+"</span></div>").join(""));let i=A2(),s=Ge("menuControls");s&&(s.innerHTML=i);let r=Ge("pauseControls");r&&(r.innerHTML=i),n("pauseKicker",Pe.pause.kicker),n("pauseTitle",Pe.pause.title),n("pauseSubtitle",Pe.pause.subtitle),n("pauseSettingsTitle",Pe.pause.settingsTitle),n("sensLabel",Pe.pause.sensitivity),n("masterLabel",Pe.pause.masterVolume),n("musicLabel",Pe.pause.musicVolume),n("qualityLabel",Pe.pause.quality),n("pauseResume",Pe.pause.resume),n("pauseControlsTitle",Pe.pause.controlsTitle),n("adsModeLabel",Pe.pause.adsMode);let a=Ge("btnRestartPause");a&&(a.textContent=Pe.pause.restart),n("btnQuit",Pe.pause.quit),n("upgKicker",Pe.upgradeScreen.kicker),n("upgTitle",Pe.upgradeScreen.title),n("upgSubtitle",Pe.upgradeScreen.subtitle),n("upgHint",Pe.upgradeScreen.hint),n("upgPickHint",Pe.upgradeScreen.pickHint),n("cineWarning",Pe.boss?Pe.boss.warning:""),n("cineCn",Pe.enemies.boss.name),n("cineEn",Pe.enemies.boss.en),n("cineTitle",Pe.enemies.boss.title),n("cineDesc",""),n("vicKicker",Pe.victory.kicker),n("vicTitle",Pe.victory.title),n("vicEn",Pe.victory.en),n("vicSubtitle",Pe.victory.subtitle),n("vicQuote",Pe.victory.quote),n("vicCta",Pe.victory.cta),n("vicCtaSub",Pe.victory.ctaSub),n("vicRankLabel",Pe.victory.stats.rank),n("defKicker",Pe.defeat.kicker),n("defTitle",Pe.defeat.title),n("defEn",Pe.defeat.en),n("defSubtitle",Pe.defeat.subtitle),n("defQuote",Pe.defeat.quote),n("defCta",Pe.defeat.cta),n("defCtaSub",Pe.defeat.ctaSub),n("bossCn",Pe.enemies.boss.name),n("bossEn",Pe.enemies.boss.en),n("hudWaveTotal","/ "+Gr(ii)),n("reloadText",Pe.hud.reloading);let o=Ge("pauseTip");o&&(o.textContent=Mm(Pe.tips));for(let l of V.wslots){let c=l.dataset.weapon,h=l.querySelector("span"),u=Pe.weapons[c];h&&u&&(h.textContent=u.name)}}function r0(){if(Et(V.qualityMenuLabel,Sm[Gt.quality]),!V.qualitySeg)return;let n=V.qualitySeg.querySelectorAll("button");for(let e=0;e<n.length;e++)n[e].classList.toggle("active",n[e].dataset.quality===Gt.quality)}function mm(){if(!V.adsModeSeg)return;let n=V.adsModeSeg.querySelectorAll("button");for(let e=0;e<n.length;e++)n[e].classList.toggle("active",n[e].dataset.ads===Gt.adsMode)}function a0(){let n=Gt.muted?Pe.menu.soundOff:Pe.menu.soundOn;Et(V.soundMenuLabel,n),Et(V.soundPauseLabel,n);for(let e of[V.btnSoundMenu,V.btnSoundPause]){if(!e)continue;let t=e.querySelector(".dot");t&&t.classList.toggle("muted",Gt.muted)}}function jh(){let n=Math.round(Jh*za)+" \xD7 "+Math.round($h*za)+" \xB7 "+(Or>0?Math.round(Or):"--")+" FPS";n!==um&&(um=n,Et(V.renderInfo,n))}function C2(){Gt.muted=!Gt.muted,At("setMuted",Gt.muted),a0(),Na()}function I2(){V.rngSens&&(V.rngSens.value=Gt.sens.toFixed(2),V.rngSensVal.textContent=Gt.sens.toFixed(2),V.rngSens.addEventListener("input",()=>{Gt.sens=Lt(+V.rngSens.value,.3,2.5),V.rngSensVal.textContent=Gt.sens.toFixed(2),Na()})),V.rngMaster&&(V.rngMaster.value=String(Gt.master),V.rngMasterVal.textContent=String(Math.round(Gt.master*100)),V.rngMaster.addEventListener("input",()=>{Gt.master=Lt(+V.rngMaster.value,0,1),V.rngMasterVal.textContent=String(Math.round(Gt.master*100)),At("setMasterVolume",Gt.master),Na()})),V.rngMusic&&(V.rngMusic.value=String(Gt.music),V.rngMusicVal.textContent=String(Math.round(Gt.music*100)),V.rngMusic.addEventListener("input",()=>{Gt.music=Lt(+V.rngMusic.value,0,1),V.rngMusicVal.textContent=String(Math.round(Gt.music*100)),At("setMusicVolume",Gt.music),Na()})),V.qualitySeg&&(V.qualitySeg.innerHTML=Sl.map(n=>'<button type="button" data-quality="'+n+'">'+On(Sm[n])+"</button>").join(""),V.qualitySeg.addEventListener("click",n=>{let e=n.target.closest?n.target.closest("button[data-quality]"):null;e&&gm(e.dataset.quality)})),V.btnQualityMenu&&V.btnQualityMenu.addEventListener("click",()=>{let n=Sl[(Sl.indexOf(Gt.quality)+1)%Sl.length];gm(n)}),V.adsModeSeg&&(V.adsModeSeg.innerHTML=r2.map(n=>'<button type="button" data-ads="'+n+'">'+On(a2[n])+"</button>").join(""),V.adsModeSeg.addEventListener("click",n=>{let e=n.target.closest?n.target.closest("button[data-ads]"):null;e&&(Gt.adsMode=e.dataset.ads==="toggle"?"toggle":"hold",Gt.adsMode!=="toggle"&&(et.adsToggle=!1),Na(),mm())}));for(let n of[V.btnSoundMenu,V.btnSoundPause])n&&n.addEventListener("click",C2);a0(),r0(),mm()}function P2(){let n=Math.max(1,window.innerWidth);return Gt.quality==="1080"?1920/n:Gt.quality==="auto"?Math.min(window.devicePixelRatio||1,1.6):2560/n}function Oa(n){let e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);hm=P2();let i=Lt(hm*zs,.45,3);if(!n&&Math.abs(i-za)<.004&&e===Jh&&t===$h){jh();return}za=i,Jh=e,$h=t,Ai.setPixelRatio(i),Ai.setSize(e,t,!1),kr.setPixelRatio(i),kr.setSize(e,t),pt.aspect=e/t,pt.updateProjectionMatrix(),Gs.resize(e/t),an.setViewport(t,i),Ua.uniforms.uRes.value.set(e*i,t*i),jh()}function gm(n){Sl.indexOf(n)<0||(Gt.quality=n,zs=1,ms=4,Oa(!0),r0(),Na())}function L2(){if(document.hidden)return;jh();let n=_.mode;if(n==="paused"||n==="upgrade"||n==="loading"||n==="victory"||n==="defeat"||!_.ready){$i=0,Qi=0;return}if(ms>0){ms--;return}Or>0&&Or<40?($i++,Qi=0):Or>55?(Qi++,$i=0):($i=0,Qi=0),$i>=2&&zs>.5?(zs=Math.max(.5,zs*.88),Oa(),ms=3,$i=0):Qi>=8&&zs<1&&(zs=Math.min(1,zs*1.05),Oa(),ms=4,Qi=0)}function fr(n){V.hud.classList.toggle("hidden",!n),V.hud.setAttribute("aria-hidden",n?"false":"true")}function gs(n){_.vmVisible=!!n,Gs.setVisible(!!n)}function qa(){for(let n of[V.menu,V.pause,V.upgrade,V.victory,V.defeat])n&&n.classList.add("hidden")}function Ha(n,e,t,i,s,r){let a='<div class="b-kicker">'+On(n)+'</div><div class="b-title">'+On(e)+'</div><div class="b-en">'+On(t)+"</div>";i&&(a+='<div class="b-sub">'+On(i)+"</div>"),V.banner.className="banner"+(s?" "+s:""),V.banner.innerHTML=a,V.banner.style.animationDuration=(r||2.8)+"s",V.banner.offsetWidth,V.banner.classList.add("show")}function yi(n,e,t,i){if(_.mode!=="playing"&&_.mode!=="victoryPending")return;let s=document.createElement("div");s.className="floater"+(e?" "+e:""),s.textContent=n;let r=t===void 0?$n(-48,48):t,a=i===void 0?$n(-12,12):i;s.style.marginLeft=r.toFixed(0)+"px",s.style.marginTop=a.toFixed(0)+"px",V.floaters.appendChild(s),setTimeout(()=>{s.parentNode&&s.parentNode.removeChild(s)},1150)}function Am(n,e){let t=V.hitmarker;t.className="hitmarker"+(n?" crit":"")+(e?" kill":""),t.offsetWidth,t.classList.add("show")}function ki(n){_.shake=Math.min(1.8,_.shake+n)}function Hr(n){V.flash.style.transition="none",V.flash.style.opacity=String(n===void 0?.35:n),requestAnimationFrame(()=>{V.flash.style.transition="opacity 0.38s ease-out",V.flash.style.opacity="0"})}function D2(n){if(!n)return;let e=n.x-T.pos.x,t=n.z-T.pos.z,s=Math.atan2(e,t)-(T.yaw+Math.PI);for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;let r=document.createElement("div");r.className="dmg-ind",r.style.transform="rotate("+s.toFixed(3)+"rad)",r.innerHTML="<i></i>",V.indicators.appendChild(r),setTimeout(()=>{r.parentNode&&r.parentNode.removeChild(r)},900)}var xm=0;function Zh(n,e){Et(V.toast,n),V.toast.classList.add("show"),clearTimeout(xm),xm=setTimeout(()=>{V.toast.classList.remove("show")},e||2200)}function N2(){let n=Qd.filter(t=>_.upgrades[t]<su(t));for(let t=n.length-1;t>0;t--){let i=Math.random()*(t+1)|0,s=n[t];n[t]=n[i],n[i]=s}let e=n.slice(0,3);if(e.length<3){let t=Qd.filter(i=>e.indexOf(i)<0);for(;e.length<3&&t.length;)e.push(t.shift())}_.offered=e,U2()}function U2(){let n="";for(let e=0;e<_.offered.length;e++){let t=_.offered[e],i=Pe.upgrades[t],s=_.upgrades[t],r=su(t),a=Math.min(r,10),o=Math.min(a,Math.ceil((s+1)/r*a)),l="";for(let c=0;c<a;c++)l+='<span class="pip'+(c<o?" on":"")+'"></span>';n+='<button type="button" class="upg-card" data-key="'+t+'" style="--i:'+e+'">',n+='<span class="upg-index">'+Gr(e+1)+"</span>",n+='<span class="upg-glyph">'+On(i.glyph)+"</span>",n+='<span class="upg-en">'+On(i.en)+"</span>",n+='<span class="upg-name">'+On(i.name)+"</span>",n+='<span class="upg-desc">'+On(i.desc)+"</span>",n+='<span class="upg-level"><span>'+On(Pe.upgradeScreen.level)+'</span><span class="pips">'+l+"</span><span>LV "+(s+1)+" / "+r+"</span></span>",n+='<span class="upg-flavor">\u201C'+On(i.flavor)+"\u201D</span>",n+="</button>"}V.upgradeCards.innerHTML=n}var ym={stage:{S:17e4,A:1e5,B:45e3},final:{S:75e4,A:45e4,B:18e4}};function Rm(n,e){let t=ym[e]||ym.final;return n>=t.S?"S":n>=t.A?"A":n>=t.B?"B":"C"}function F2(){let n=_.shots>0?Math.round(_.hits/_.shots*100):0,e=Rm(_.score,"final"),t={score:Math.round(_.score).toLocaleString("en-US"),kills:String(_.kills),accuracy:n+"%",time:e0(_.elapsed),combo:"\xD7"+_.maxCombo},i=["score","kills","accuracy","time","combo"],s="";for(let r of i)s+='<div class="stat"><b>'+On(t[r])+"</b><span>"+On(Pe.victory.stats[r])+"</span></div>";V.vicStats.innerHTML=s,Et(V.vicKicker,Pe.victory.kicker),Et(V.vicTitle,Pe.victory.title),Et(V.vicEn,Pe.victory.en),Et(V.vicSubtitle,Pe.victory.subtitle),Et(V.vicQuote,Pe.victory.quote),Et(V.vicCta,Pe.victory.cta),Et(V.vicCtaSub,Pe.victory.ctaSub),Et(V.vicRank,e),Et(V.vicRankLabel,Pe.victory.stats.rank),Et(V.vicRankDesc,Pe.rank[e])}function B2(){let n=_.shots>0?Math.round(_.hits/_.shots*100):0,e=_.stageIndex,t=ou(e),i=_.score-_.stageStartScore,s=_.kills-_.stageStartKills,r=_.elapsed-_.stageStartElapsed,a=Rm(i,"stage"),o=Pe.stageClear.stats||Pe.victory.stats,l={score:Math.round(i).toLocaleString("en-US"),kills:String(s),accuracy:n+"%",time:e0(r),combo:"\xD7"+_.stageMaxCombo},c=["score","kills","accuracy","time","combo"],h="";for(let u of c)h+='<div class="stat"><b>'+On(l[u])+"</b><span>"+On(o[u])+"</span></div>";V.vicStats.innerHTML=h,Et(V.vicKicker,"STAGE "+t.roman+" \xB7 "+Pe.stageClear.kicker),Et(V.vicTitle,Pe.stageClear.title),Et(V.vicEn,Pe.stageClear.en),Et(V.vicSubtitle,Pe.stageClear.subtitle+" "+(t.clearQuote||"")),Et(V.vicQuote,Pe.rank[a]),Et(V.vicCta,Pe.stageClear.cta),Et(V.vicCtaSub,Pe.stageClear.ctaSub),Et(V.vicRank,a),Et(V.vicRankLabel,Pe.victory.stats.rank),Et(V.vicRankDesc,Pe.rank[a])}function O2(){let n=_.shots>0?Math.round(_.hits/_.shots*100):0,e=_.stageIndex,t=Math.max(1,Wa(_.waveIndex>=0?_.waveIndex:0)),i={wave:Va[e]+" \xB7 "+Gr(t)+" / "+ii,kills:String(_.kills),accuracy:n+"%",score:Math.round(_.score).toLocaleString("en-US")},s="";for(let r of["wave","kills","accuracy","score"])s+='<div class="stat"><b>'+On(i[r])+"</b><span>"+On(Pe.defeat.stats[r])+"</span></div>";V.defStats.innerHTML=s}function z2(n){if(Vs.length>=16)return;let e=new ke;e.add(new nt(_2,M2));let t=new Mi({map:Em,color:new Ne(2.6,1.5,.5),transparent:!0,opacity:.8,blending:un,depthWrite:!1,toneMapped:!1}),i=new Li(t);i.scale.setScalar(1.25),e.add(i),e.position.set(n.x,1,n.z),Qn.add(e),Vs.push({group:e,mat:t,x:n.x,z:n.z,age:0,phase:$n(6.28),life:18})}function jd(n){let e=Vs[n];Qn.remove(e.group),e.mat.dispose(),Vs.splice(n,1)}function k2(n){for(let e=Vs.length-1;e>=0;e--){let t=Vs[e];if(t.age+=n,t.age>t.life){jd(e);continue}let i=T.pos.x-t.x,s=T.pos.z-t.z,r=Math.hypot(i,s)||.001;if(r<3.4){let a=1-r/3.4;t.x+=i/r*(3.2+8*a)*n,t.z+=s/r*(3.2+8*a)*n}if(Math.hypot(T.pos.x-t.x,T.pos.z-t.z)<1.05){h0(12,16),an.pickupBurst(new D(t.x,1,t.z),bn.amber),Zt("pickup",{volume:.75,pitch:1.05}),yi("\u4F59\u6E29 \xB7 \u751F\u547D +12 \xB7 \u62A4\u76FE +16","info"),jd(e);continue}t.group.position.set(t.x,.95+Math.sin(t.age*4+t.phase)*.12,t.z),t.group.rotation.y+=n*2.2,t.mat.opacity=.65+.25*Math.sin(t.age*6+t.phase)}}function H2(n,e,t){if(t=t||{},ur.length>140)return;let i=t.color||[2.4,1.1,.4],s=new Mi({map:Em,color:new Ne().setRGB(i[0],i[1],i[2]),transparent:!0,opacity:1,blending:un,depthWrite:!1,toneMapped:!1}),r=new Li(s),a=t.radius||.3;r.scale.setScalar(a*4.6),r.position.copy(n),Qn.add(r),ur.push({group:r,mat:s,pos:n.clone(),dir:e.clone().normalize(),speed:t.speed||10,damage:t.damage||10,radius:a,kind:t.kind||"bolt",origin:n.clone(),life:7,age:0})}function G2(){for(let n of ur)Qn.remove(n.group),n.mat.dispose();ur.length=0}function V2(){for(let n of Fr)Qn.remove(n.group),n.ringMat.dispose(),n.discMat.dispose();Fr.length=0}function W2(){for(let n of Br)Qn.remove(n.mesh),n.mat.dispose();Br.length=0}function Al(){G2(),V2(),W2()}function q2(n){if(n.y<=.05||n.x*n.x+n.z*n.z>(Tn+2)*(Tn+2))return!0;let e=zt.colliders;for(let t=0;t<e.length;t++){let i=e[t];if(!(n.y>i.h))if(i.kind==="circle"){let s=n.x-i.x,r=n.z-i.z;if(s*s+r*r<i.r*i.r)return!0}else{let s=n.x-i.x,r=n.z-i.z,a=Math.cos(i.rot),o=Math.sin(i.rot),l=s*a-r*o,c=s*o+r*a;if(Math.abs(l)<i.hx&&Math.abs(c)<i.hz)return!0}}return!1}function X2(n,e){for(let t=ur.length-1;t>=0;t--){let i=ur[t];i.life-=n,i.age+=n,i.pos.addScaledVector(i.dir,i.speed*n);let s=i.pos.x-T.pos.x,r=i.pos.z-T.pos.z,a=e&&s*s+r*r<Math.pow(.56+i.radius*.6,2)&&i.pos.y>T.y+.05&&i.pos.y<T.y+1.95,o=i.life<=0,l=i.kind==="boss"?bn.boss:bn.orange;if(a?(Xa(i.damage,i.origin,"bolt"),an.hitSpark(i.pos.clone(),i.dir.clone().multiplyScalar(-1),l,1.1),o=!0):q2(i.pos)&&(an.hitSpark(i.pos.clone(),b2.set(-i.dir.x,.3,-i.dir.z).normalize(),l,.7),o=!0),o){Qn.remove(i.group),i.mat.dispose(),ur.splice(t,1);continue}i.group.position.copy(i.pos),i.group.scale.setScalar(i.radius*(4.4+Math.sin(i.age*24)*.5))}}function Y2(n,e,t){t=t||{};let i=t.radius||2.5,s=t.delay||1,r=t.color||bn.violet,a=new ke,o=new Ne().setRGB(r[0],r[1],r[2]),l=new Cn({color:o,transparent:!0,opacity:.6,side:Mn,blending:un,depthWrite:!1,toneMapped:!1}),c=new Cn({color:o,transparent:!0,opacity:.12,side:Mn,blending:un,depthWrite:!1,toneMapped:!1}),h=new nt(x2,l);h.rotation.x=-Math.PI/2,h.scale.setScalar(i);let u=new nt(y2,c);u.rotation.x=-Math.PI/2,u.scale.setScalar(i),a.add(u),a.add(h),a.position.set(n,.06,e),Qn.add(a),Fr.push({group:a,ringMat:l,discMat:c,x:n,z:e,radius:i,delay:s,damage:t.damage||20,color:r,t:0})}function K2(n,e){for(let t=Fr.length-1;t>=0;t--){let i=Fr[t];i.t+=n;let s=Lt(i.t/i.delay,0,1),r=.5+.5*Math.sin(i.t*26);if(i.ringMat.opacity=.32+s*.5+r*.14,i.discMat.opacity=.05+s*.2,i.group.scale.setScalar(1+(1-s)*.12),i.t>=i.delay){if(an.explosion(new D(i.x,.9,i.z),i.color,{scale:1.3}),an.ring(new D(i.x,.06,i.z),i.color,{floor:!0,from:.4,to:i.radius*2.1,life:.5,intensity:1.5}),ki(.32),Zt("explosion",{volume:.5,pitch:.75,pan:Lt((i.x-T.pos.x)/20,-1,1)}),e){let a=T.pos.x-i.x,o=T.pos.z-i.z;a*a+o*o<(i.radius+.25)*(i.radius+.25)&&Xa(i.damage,new D(i.x,0,i.z),"hazard")}Qn.remove(i.group),i.ringMat.dispose(),i.discMat.dispose(),Fr.splice(t,1)}}}function Z2(n,e,t){t=t||{};let i=t.radius||.5,s=t.charge||.7,r=t.life||.34,a=t.color||bn.boss,o=48,l=new Cn({color:new Ne().setRGB(a[0],a[1],a[2]),transparent:!0,opacity:0,blending:un,depthWrite:!1,side:Mn,toneMapped:!1}),c=new nt(v2,l),h=e.clone().normalize();c.quaternion.setFromUnitVectors(S2,h),c.position.copy(n).addScaledVector(h,o*.5),c.scale.set(i*.2,o,i*.2),Qn.add(c),Br.push({mesh:c,mat:l,origin:n.clone(),dir:h,radius:i,charge:s,life:r,damage:t.damage||22,color:a,t:0,fired:!1,len:o})}function J2(n,e){for(let t=Br.length-1;t>=0;t--){let i=Br[t];i.t+=n;let s=!1;if(i.fired){let r=Lt(1-i.t/i.life,0,1),a=i.radius*(.55+.45*r)*(1+Math.sin(i.t*60+i.origin.x)*.08);i.mesh.scale.set(a,i.len,a),i.mat.opacity=Math.pow(r,.6),i.t>=i.life&&(s=!0)}else{let r=Lt(i.t/i.charge,0,1),a=i.radius*(.16+.12*r)*(1+.22*Math.sin(i.t*42));if(i.mesh.scale.set(a,i.len,a),i.mat.opacity=.12+r*.4,i.t>=i.charge&&(i.fired=!0,i.t=0,i.mesh.scale.set(i.radius,i.len,i.radius),i.mat.opacity=1,an.beam(i.origin.clone(),i.origin.clone().addScaledVector(i.dir,i.len),i.color,{radius:i.radius*.42,life:i.life,intensity:2.2}),an.explosion(i.origin.clone(),i.color,{scale:1.6}),ki(.7),Zt("boss_laser",{volume:.85}),Zt("explosion",{volume:.4,pitch:1.2}),e)){let o=new D(T.pos.x,T.y+1.15,T.pos.z),l=new D().subVectors(o,i.origin),c=l.dot(i.dir);c>0&&c<i.len&&l.clone().addScaledVector(i.dir,-c).length()<i.radius+.58&&Xa(i.damage,i.origin,"beam")}}s&&(Qn.remove(i.mesh),i.mat.dispose(),Br.splice(t,1))}}function o0(n,e){X2(n,e),K2(n,e),J2(n,e)}var Ga=null;function Cm(){for(let n of _.enemies)Qn.remove(n.group);_.enemies.length=0,_.boss=null,_.bossSpawned=!1,V.bossBar.classList.add("hidden")}function $2(){let n=zt.spawnPoints,e=0,t=-1;for(let i=0;i<4;i++){let s=Math.random()*n.length|0,r=n[s],a=Math.hypot(r.x-T.pos.x,r.z-T.pos.z);if(a>9)return{p:r,idx:s};a>t&&(t=a,e=s)}return{p:n[e],idx:e}}function l0(n,e,t){t=t||{};let i=zt.spawnPoints,s,r;if(t.near)r=Math.random()*i.length|0,s=i[r];else{let c=$2();s=c.p,r=c.idx}let a=new D(s.x,0,s.z),o=Math.atan2(-a.x,-a.z),l=jp(n,a,{hpScale:e,yaw:o,isAdd:!!t.isAdd,stage:_.stageIndex});return Qn.add(l.group),_.enemies.push(l),an.spawnBurst(new D(a.x,0,a.z),m2[n]||bn.wraith,n==="bulwark"?1.3:1),typeof zt.flashPortal=="function"&&zt.flashPortal(r),Zt("enemy_spawn",{volume:.38,pitch:n==="bulwark"?.7:$n(.9,1.15)}),l}function Q2(n,e){let t=_.waveCfg?_.waveCfg.hpScale:1;for(let i=0;i<(e|0);i++){let s=0;for(let r of _.enemies)r.dead||s++;if(s>=22)break;l0(n,t,{near:!0,isAdd:!0})}}function c0(){if(_.boss&&!_.boss.dead)return;let n=_.waveCfg&&_.waveCfg.boss?_.waveCfg:n0[_.stageIndex*ii+(ii-1)],e=rm(new D(0,5.3,18),{hp:n.bossHp,stage:_.stageIndex});e.keepDying=!1,Qn.add(e.group),_.enemies.push(e),_.boss=e,_.bossPhase=1,_.bossSpawned=!0,V.bossBar.classList.remove("hidden");let t=dr(_.stageIndex);Et(V.bossCn,t.name),Et(V.bossEn,t.en),Zt("boss_roar",{volume:.9}),ki(.9),an.explosion(new D(0,5.3,18),bn.boss,{scale:2.2}),an.ring(new D(0,.06,18),bn.boss,{floor:!0,from:1,to:12,life:.9,intensity:1.5}),Hr(.2)}function h0(n,e){n>0&&(T.hp=Math.min(T.maxHp,T.hp+n)),e>0&&(T.shield=Math.min(T.maxShield,T.shield+e))}function Xa(n,e,t){if(_.mode!=="playing"||T.dead||_.god)return;if(T.dashInvuln>0){yi("\u76F8\u4F4D\u95EA\u907F","info");return}let i=Math.max(0,n),s=T.shield>0;if(T.shield>0){let r=Math.min(T.shield,i);T.shield-=r,i-=r}i>0&&(T.hp=Math.max(0,T.hp-i)),T.regenDelay=3.2,T.wasRecharging=!1,T.hurt=Math.min(1.25,T.hurt+(i>0?.62+Math.min(.35,i*.012):.36)),ki(.28+Math.min(.55,i*.018)),e&&D2(e),i>0&&Zt("player_hurt",{volume:.85,pitch:$n(.94,1.06)}),s&&T.shield<=0?(Zt("shield_break",{volume:.85}),yi(Pe.floaters.shieldBreak,"danger")):s&&i<=0&&Zt("shield_hit",{volume:.5,pitch:$n(.92,1.08)}),T.hp<=0&&Nm("player")}function j2(n,e){if(e>4||_.mode!=="playing")return;let t=_.stats.novaRadius,i=_.stats.novaDamage;an.explosion(new D(n.x,.9,n.z),bn.amber,{scale:1.35}),an.ring(new D(n.x,.06,n.z),bn.amber,{floor:!0,from:.4,to:t+1.2,life:.45,intensity:1.3}),Zt("nova",{volume:.42,pitch:$n(.94,1.08)});let s=_.enemies.slice();for(let r of s){if(_.mode!=="playing")break;if(r.dead||r.dying)continue;let a=t+(r.radius||0),o=r.pos.x-n.x,l=r.pos.z-n.z;o*o+l*l<=a*a&&lu(r,i,!1,null,{fromNova:!0,depth:e+1,ignoreInvuln:!0})}}function eb(n,e,t){t=t||0,_.kills+=1,_.combo+=1,_.comboT=4,_.combo>_.maxCombo&&(_.maxCombo=_.combo),_.combo>_.stageMaxCombo&&(_.stageMaxCombo=_.combo);let i=1+Math.min(_.combo,40)*.05,s=Math.max(1,Math.round((n.scoreValue||100)*i*(e?1.25:1)));_.score+=s,yi("+"+s,e?"crit":"kill"),Am(e,!0),Zt("kill",{volume:.7,pitch:e?1.12:$n(.95,1.05)}),e&&Zt("headshot",{volume:.55}),_.combo>0&&_.combo%5===0&&Zt("combo_up",{volume:.6}),_.stats.siphon>0&&h0(_.stats.siphon,_.stats.siphon),(T.hp<T.maxHp-5||T.shield<T.maxShield-5)&&Math.random()<.12&&z2(n.pos),_.stats.nova>0&&j2(n.pos,t)}function lu(n,e,t,i,s){if(s=s||{},!n||n.dead||n.dying)return{hit:!1,killed:!1,crit:!1};if(!s.ignoreInvuln&&n.type==="boss"&&n.invuln>0)return i&&!s.quiet&&(an.hitSpark(i.point,i.normal,bn.boss,.8),yi("\u514D\u75AB","info")),{hit:!0,killed:!1,crit:!1,immune:!0};let r=e,a=!1;return s.fromNova||(t&&(r*=n.critMult||1.5),tm(n,i?i.point:n.pos,T.pos)&&(a=!0,t=!1,r*=.16)),n.hp-=r,nm(n,r),i&&!s.quiet&&!s.fromNova&&(an.hitSpark(i.point,i.normal,a?bn.orange:t?bn.amber:n.color||bn.cyan,t?1.35:1),_.hitSfxT<=0&&(Zt("hit",{volume:a?.28:.45,pitch:a?.7:t?1.25:$n(.95,1.05)}),_.hitSfxT=.045),a?yi("\u62A4\u76FE\u683C\u6321","info"):t&&yi("\u66B4\u51FB "+Math.round(r),"crit")),n.hp<=0?(qd(n,Ga,!1),n.type!=="boss"&&eb(n,!!t&&!a,s.depth||0),{hit:!0,killed:!0,crit:!!t&&!a,blocked:a}):(i&&!s.quiet&&!s.fromNova&&Am(t&&!a,!1),{hit:!0,killed:!1,crit:!!t,blocked:a})}function Im(n){let e=T.adsK,t=zr(n.spread,n.adsSpread,e),i=Lt(T.speed/6.2,0,1.7),s=n.moveSpread*i*(1-e*.55)+(T.onGround?0:.012);return t+s+T.bloom}function eu(){let n=T.current,e=ci[n];T.reloading||T.ammo[n]>=e.magSize||_.mode!=="playing"||(T.reloading=!0,T.reloadT=0,T.reloadSnd2=!1,T.reloadDur=e.reload*_.stats.reloadMul,Zt("reload_start",{volume:.65}))}function u0(){T.reloading=!1,T.reloadT=0}function tb(){let n=T.current;T.reloading=!1,T.reloadT=0,T.ammo[n]=ci[n].magSize,Zt("reload_done",{volume:.7})}function Tl(n){_.mode!=="playing"||!ci[n]||n===T.current||T.dead||T.swapLock>.12||(u0(),T.current=n,T.swapLock=ci[n].swap,T.bloom=0,Gs.switchTo(n),Zt("swap",{volume:.55,pitch:$n(.95,1.05)}),et.firePressed=!1,xi(0))}function Pm(){if(_.mode!=="playing"||T.dead)return;let n=T.current,e=ci[n];if(T.reloading||T.swapLock>0||T.fireCd>0)return;if(T.ammo[n]<=0){Zt("dry_fire",{volume:.5}),T.fireCd=.22,eu();return}T.ammo[n]-=1,_.shots+=e.pellets,T.fireCd=e.fireRate/_.stats.rateMul;let t=Im(e),i=pt.getWorldDirection(new D),s=new D().crossVectors(i,pt.up).normalize(),r=new D().crossVectors(s,i).normalize(),a=pt.position.clone(),o=a.clone().addScaledVector(s,.19).addScaledVector(r,-.16).addScaledVector(i,.62);an.muzzle(o,i,e.color,e.pellets>1?1.25:1),Gs.fire(e.kick,1),Zt(e.sfx,{volume:.8,pitch:$n(.97,1.03)}),ki(n==="pulse"?.025:n==="corona"?.28:.34);for(let c=0;c<e.pellets&&_.mode==="playing";c++){let h=i.clone();if(t>1e-4){let p=Math.random()*Math.PI*2,S=Math.sqrt(Math.random())*t;h.addScaledVector(s,Math.cos(p)*S).addScaledVector(r,Math.sin(p)*S).normalize()}let u=Bp(a,h,e.range,zt.colliders,!0),d=u?u.t:e.range,f=[];for(let p=0;p<_.enemies.length;p++){let S=_.enemies[p];if(S.dead||S.dying||S.spawnT>0)continue;let A=em(S,a,h,d);A&&A.t>.01&&f.push({e:S,h:A})}f.sort((p,S)=>p.h.t-S.h.t);let x=1+e.pierceBase+(n==="corona"?0:_.stats.pierce),E=u?u.point.clone():a.clone().addScaledVector(h,e.range),m=!1;for(let p=0;p<f.length&&x>0;p++){let S=f[p],A=S.e,v=S.h;if(v.t>d)break;let C=1;v.t>e.falloffStart&&(C=zr(1,e.minFalloff,Lt((v.t-e.falloffStart)/Math.max(.01,e.falloffEnd-e.falloffStart),0,1)));let P={point:v.point.clone(),normal:h.clone().multiplyScalar(-1)},y=lu(A,e.damage*_.stats.dmgMul*C,!!v.crit,P,{});if(m=!0,x--,E=P.point.clone(),_.mode!=="playing")break}m?_.hits+=1:u&&(an.hitSpark(u.point,u.normal,e.color,n==="rail"?2:.85),n==="rail"&&an.explosion(u.point,e.color,{scale:.8})),an.tracer(o,E,e.color,{life:n==="rail"?.18:.06,intensity:n==="rail"?2.6:1.7}),n==="rail"&&(an.beam(o,E,e.color,{radius:.07,life:.3,intensity:2.3,fade:1}),m&&an.ring(E,e.color,{billboard:!0,from:.2,to:2.4,life:.3,intensity:1.6}))}let l=1-T.adsK*.28;T.recoilPitch=Lt(T.recoilPitch+e.recoil*l,-.02,.2),T.recoilYaw+=$n(-e.recoilYaw,e.recoilYaw)*l,T.bloom=Math.min(e.bloomMax,T.bloom+e.bloomPerShot),T.ammo[n]<=0&&eu(),n==="rail"&&(T.fovKick=5,Hr(.1))}Ga={playerPos:T.pos,colliders:zt.colliders,fx:an,sfx:w2,damagePlayer:Xa,fireBolt:H2,summon:Q2,hazard:Y2,bossBeam:Z2,shake:ki,onBossPhase:sb,onBossDeath:rb,wave:1};function nb(n){let e=[];for(let i in n)for(let s=0;s<n[i];s++)e.push(i);for(let i=e.length-1;i>0;i--){let s=Math.random()*(i+1)|0,r=e[i];e[i]=e[s],e[s]=r}let t=Math.floor(e.length*.38);for(let i=0;i<t;i++)if(e[i]==="bulwark"){for(let s=e.length-1;s>t;s--)if(e[s]!=="bulwark"){let r=e[i];e[i]=e[s],e[s]=r;break}}return e}function d0(){let n=Math.max(0,Math.min(t0-1,_.waveIndex)),e=au(n),t=Wa(n),i=i0(e,t);Et(V.waveEn,"STAGE "+Va[e]+" \xB7 WAVE "+Gr(t)),Et(V.waveTotal,"/ "+ii),Et(V.waveName,i.name),Et(V.waveSub,i.en)}function bl(n,e){let t=Ge(n);t&&(t.textContent=e)}function ib(){let n=dr(_.stageIndex);bl("cineWarning",n.warning),bl("cineCn",n.name),bl("cineEn",n.en),bl("cineTitle",n.title),bl("cineDesc",n.intro),V.bossCine.classList.remove("hidden"),V.bossCine.classList.remove("show"),V.bossCine.offsetWidth,V.bossCine.classList.add("show"),_.bossCineT=2.9}function Ya(){V.bossCine.classList.remove("show"),V.bossCine.classList.add("hidden"),_.bossCineT=0}function Lm(n){n=Lt(n|0,0,t0-1);let e=au(n),t=Wa(n),i=n0[n];_.stageIndex!==e&&(_.stageIndex=e,typeof zt.setStage=="function"&&zt.setStage(e),At("setStage",e)),_.waveIndex=n,_.waveCfg=i,_.waveActive=!0,_.clearPending=!1,_.clearDelay=0,_.nextWaveT=0,_.queue=i.boss?[]:nb(i.types),_.spawnT=.3,_.bossSpawned=!1,_.bossSpawnT=1.75,_.bossPhase=1,Ga.wave=n+1,zt.setVictory(!1),V.bossBar.classList.add("hidden"),Et(V.bossPhaseLabel,dr(e).phases[0].split("\uFF1A")[0]),d0();let s=ou(e);if(i.boss)_.boss=null,zt.setBossMode(!0),At("bossMode",!0),At("setIntensity",3),ka("boss"),Zt("boss_roar",{volume:.45,pitch:.8}),ib();else if(zt.setBossMode(!1),ka("waveStart"),Zt("wave_start",{volume:.65}),At("setIntensity",s0()),t===1)Ha("STAGE "+s.roman+" \xB7 WAVE 01 / "+ii,s.name,s.en,s.intro,"",3.6);else{let r=i0(e,t),a=t%10===1?r.subtitle:"";Ha("STAGE "+Va[e]+" \xB7 WAVE "+Gr(t)+" / "+ii,r.name,r.en,a,"",2.6)}}function sb(n,e){_.bossPhase=n;let t=dr(_.stageIndex),s=(t.phases[Math.max(0,Math.min(2,n-1))]||"").split("\uFF1A");Et(V.bossPhaseLabel,s[0]),Ha("PHASE "+n+" \xB7 "+t.name,s[0],t.en,s[1]||"","boss",2.6),yi(Pe.floaters.bossPhase,"info"),Hr(.28),ki(.9),Al()}function rb(n){if(_.mode!=="playing")return;n.keepDying=!0,_.mode="victoryPending",_.victoryT=3.7,_.clearPending=!1,_.kills+=1,_.combo+=1,_.comboT=4,_.combo>_.maxCombo&&(_.maxCombo=_.combo),_.combo>_.stageMaxCombo&&(_.stageMaxCombo=_.combo);let e=1+Math.min(_.combo,40)*.05,t=Math.round((n.scoreValue||5e3)*e);if(_.score+=t,et.keys.clear(),et.fireHeld=!1,et.adsHeld=!1,et.adsToggle=!1,et.firePressed=!1,et.jumpQueued=!1,ps)try{document.exitPointerLock()}catch{}V.bossBar.classList.add("hidden"),V.crosshair.style.display="none",V.reloadWrap.classList.add("hidden"),_.queue.length=0;let i=_.enemies.slice();for(let r of i)r!==n&&!r.dead&&qd(r,Ga,!0);Al(),zt.setBossMode(!1),zt.setVictory(!0),At("bossMode",!1),At("setSlowmo",!0),At("setIntensity",4),ka("victory"),Zt("boss_death",{volume:1}),Zt("victory",{volume:.5});let s=dr(_.stageIndex);Ha("BOSS DOWN \xB7 STAGE "+Va[_.stageIndex],s.bannerCn,s.bannerEn,s.death,"boss",3.8),Hr(.5),ki(1.6),yi("+"+t,"crit",0,-30),gs(!1)}function ab(){if(_.mode!=="playing"||!_.waveActive)return;_.waveActive=!1,_.waveCfg=null;let n=_.coreHp;_.god||(_.coreHp=Math.min(_.coreMax,_.coreHp+60));let e="\u6838\u5FC3\u5171\u9E23 +"+Math.round(_.coreHp-n);_.stats.renewal>0&&(h0(_.stats.renewal,0),e+=" \xB7 \u65B0\u751F +"+_.stats.renewal),_.clearPending=!0,_.clearDelay=2,Al(),ka("waveClear"),Zt("wave_clear",{volume:.75}),an.ring(new D(0,.07,0),bn.cyan,{floor:!0,from:1.2,to:12,life:.9,intensity:1.3}),an.pickupBurst(new D(0,3.2,0),bn.amber),Ha("STAGE "+Va[au(_.waveIndex)]+" \xB7 WAVE "+Gr(Wa(_.waveIndex))+" / "+ii+" CLEAR",Pe.floaters.waveClear,"THE NIGHT RETREATS",e,"",2.7),yi(Pe.floaters.coreResonance,"info"),typeof zt.flashPortal=="function"&&zt.flashPortal(0)}function ob(){if(!(!_.waveActive||!_.waveCfg||_.waveCfg.boss)&&!(_.queue.length>0)){for(let n of _.enemies)if(!n.dead)return;ab()}}function Dm(){if(_.mode==="playing"){if(_.mode="upgrade",_.clearPending=!1,et.keys.clear(),et.fireHeld=!1,et.adsHeld=!1,et.adsToggle=!1,et.firePressed=!1,et.jumpQueued=!1,ps)try{document.exitPointerLock()}catch{}N2(),fr(!1),gs(!1),V.pause.classList.add("hidden"),V.victory.classList.add("hidden"),V.defeat.classList.add("hidden"),V.upgrade.classList.remove("hidden")}}function f0(n){if(_.mode!=="upgrade"||_.offered.indexOf(n)<0)return;let e=Pe.upgrades[n];_.upgrades[n]=Math.min(su(n),_.upgrades[n]+1),_.stats=ru(_.upgrades),T.maxShield=_.stats.maxShield,n==="aegis"?T.shield=Math.min(T.maxShield,T.shield+15):T.shield=Math.min(T.maxShield,T.shield),T.chronoCdMax=_.stats.chronoCd,T.chronoDur=_.stats.chronoDur,T.chronoCd=Math.min(T.chronoCd,T.chronoCdMax),T.dashCdMax=_.stats.dashCd,T.dashCd=Math.min(T.dashCd,T.dashCdMax),Zt("upgrade_pick",{volume:.8}),ka("upgrade"),V.upgrade.classList.add("hidden"),_.mode="playing",_.offered=[],fr(!0),gs(!0),V.crosshair.style.display="",xi(0),yi(e.name+" \xB7 LV "+_.upgrades[n],"info",0,-30),_.nextWaveT=1.25,_.waveActive=!1,ms=2,Rl()}function p0(){if(ps)try{document.exitPointerLock()}catch{}}function Nm(n){_.mode==="playing"&&(_.mode="dying",_.deathCause=n||"player",_.deathT=1.7,T.dead=!0,et.keys.clear(),et.fireHeld=!1,et.adsHeld=!1,et.adsToggle=!1,et.firePressed=!1,et.jumpQueued=!1,p0(),At("setSlowmo",!0),ki(1.1),V.crosshair.style.display="none",V.reloadWrap.classList.add("hidden"),V.vignette.classList.remove("low"),gs(!1),n==="core"?(V.coreBlock.classList.remove("danger"),Ha("CORE OFFLINE","\u6838\u5FC3\u7184\u706D","THE LIGHT GOES OUT","\u957F\u591C\u541E\u6CA1\u4E86\u6700\u540E\u4E00\u628A\u706B\u3002","boss",2.8),Zt("explosion",{volume:.8,pitch:.6}),Hr(.25)):Hr(.32))}function lb(){_.mode="defeat",O2(),qa(),V.defeat.classList.remove("hidden"),fr(!1),gs(!1),V.crosshair.style.display="",Ya(),Ka(),zt.setBossMode(!1),At("setSlowmo",!1),At("bossMode",!1),At("setIntensity",0),At("stopMusic"),ka("defeat"),V.bossBar.classList.add("hidden"),_.hurtK=.8}function cb(){_.mode="victory",_.stageClearPending=!1,F2(),qa(),V.victory.classList.remove("hidden"),fr(!1),gs(!1),Ya(),Ka(),At("setSlowmo",!1),At("bossMode",!1),At("setIntensity",4),_.hurtK=0}function hb(){_.mode="victory",_.stageClearPending=!0,B2(),qa(),V.victory.classList.remove("hidden"),fr(!1),gs(!1),Ya(),Ka(),At("setSlowmo",!1),At("bossMode",!1),At("setIntensity",4),_.hurtK=0}function m0(){if(_.mode!=="victory"||!_.stageClearPending)return;let n=Math.min(Vr-1,_.stageIndex+1);qa(),At("resume"),_.stageIndex=n,_.stageClearPending=!1,typeof zt.setStage=="function"&&zt.setStage(n),At("setStage",n),Ka(),_.waveIndex=n*ii-1,_.waveActive=!1,_.waveCfg=null,_.queue=[],_.spawnT=0,_.nextWaveT=2.2,_.boss=null,_.bossPhase=1,_.bossSpawned=!1,_.bossSpawnT=0,_.clearPending=!1,_.clearDelay=0,_.offered=[],_.victoryT=0,_.deathT=0,_.hurtK=0,_.stageStartScore=_.score,_.stageStartKills=_.kills,_.stageStartElapsed=_.elapsed,_.stageMaxCombo=0,_.coreHp=_.coreMax,_.coreFxT=0,T.hp=T.maxHp,T.shield=T.maxShield,T.regenDelay=0,T.wasRecharging=!1,T.ammo={pulse:ci.pulse.magSize,corona:ci.corona.magSize,rail:ci.rail.magSize},T.pos.set(0,0,gl),T.yaw=0,T.pitch=-.02,T.y=0,T.vy=0,T.onGround=!0,T.vel.set(0,0,0),T.dashCd=0,T.dashCdMax=_.stats.dashCd,T.dashT=0,T.dashInvuln=0,T.dashDir.set(0,0,-1),T.chronoCd=0,T.chronoCdMax=_.stats.chronoCd,T.chronoDur=_.stats.chronoDur,T.chronoT=0,T.reloading=!1,T.reloadT=0,T.reloadDur=1,T.reloadSnd2=!1,T.fireCd=0,T.swapLock=0,T.recoilPitch=0,T.recoilYaw=0,T.bloom=0,T.spread=.004,T.hurt=0,T.dead=!1,T.wantAds=!1,T.adsK=0,T.fovKick=0,T.speed=0,et.keys.clear(),et.fireHeld=!1,et.adsHeld=!1,et.adsToggle=!1,et.firePressed=!1,et.jumpQueued=!1,pt.fov=iu,pt.rotation.order="YXZ",pt.rotation.set(0,0,0,"YXZ"),pt.updateProjectionMatrix(),zt.setBossMode(!1),zt.setVictory(!1),V.bossBar.classList.add("hidden"),Ya(),V.crosshair.style.display="",V.crosshair.className="crosshair",V.banner.className="banner",V.hitmarker.className="hitmarker",V.reloadWrap.classList.add("hidden"),V.vignette.classList.remove("low"),V.vignette.style.setProperty("--hurt","0"),V.flash.style.opacity="0",V.healthBlock.classList.remove("low"),V.coreBlock.classList.remove("danger"),V.chronoFx.classList.remove("on"),V.speedlines.classList.remove("on"),_.mode="playing",fr(!0),gs(!0),At("setSlowmo",!1),At("bossMode",!1),At("startMusic","combat"),At("setIntensity",s0()),El&&Qh(),Hs(),Rl(),d0(),xi(0),ms=4,$i=0,Qi=0}function Um(){for(let n=Vs.length-1;n>=0;n--)jd(n)}function Ka(){Cm(),Al(),Um(),V.indicators&&(V.indicators.innerHTML=""),V.floaters&&(V.floaters.innerHTML="")}function ub(){Ka(),zt.state.victory=0,zt.state.victoryTarget=0,zt.state.boss=0,zt.state.bossTarget=0,zt.state.power=1,zt.state.powerTarget=1,zt.setBossMode(!1),zt.setVictory(!1),_.stageIndex=0,_.stageClearPending=!1,_.stageStartScore=0,_.stageStartKills=0,_.stageStartElapsed=0,typeof zt.setStage=="function"&&zt.setStage(0),At("setStage",0),_.waveIndex=-1,_.waveActive=!1,_.waveCfg=null,_.queue=[],_.spawnT=0,_.nextWaveT=1.7,_.boss=null,_.bossPhase=1,_.bossSpawned=!1,_.bossSpawnT=0,_.clearPending=!1,_.clearDelay=0,_.offered=[],_.coreHp=_.coreMax,_.coreFxT=0,_.score=0,_.kills=0,_.shots=0,_.hits=0,_.combo=0,_.comboT=0,_.maxCombo=0,_.stageMaxCombo=0,_.elapsed=0,_.victoryT=0,_.deathT=0,_.deathCause="",_.god=!1,_.shake=0,_.hurtK=0,_.chronoK=0,_.speedK=0,_.hitSfxT=0,_.radarAcc=0,_.upgrades=wm(),_.stats=ru(_.upgrades),T.maxHp=100,T.maxShield=_.stats.maxShield,T.pos.set(0,0,gl),T.yaw=0,T.pitch=-.02,T.y=0,T.vy=0,T.onGround=!0,T.vel.set(0,0,0),T.hp=100,T.shield=T.maxShield,T.regenDelay=0,T.wasRecharging=!1,T.adsK=0,T.speed=0,T.bobPhase=0,T.bobAmp=0,T.landKick=0,T.strafeK=0,T.fovKick=0,T.swayX=0,T.swayY=0,T.current="pulse",T.ammo={pulse:ci.pulse.magSize,corona:ci.corona.magSize,rail:ci.rail.magSize},T.fireCd=0,T.swapLock=0,T.reloading=!1,T.reloadT=0,T.reloadDur=1,T.reloadSnd2=!1,T.recoilPitch=0,T.recoilYaw=0,T.bloom=0,T.spread=.004,T.dashCd=0,T.dashCdMax=_.stats.dashCd,T.dashT=0,T.dashInvuln=0,T.dashDir.set(0,0,-1),T.chronoCd=0,T.chronoCdMax=_.stats.chronoCd,T.chronoDur=_.stats.chronoDur,T.chronoT=0,T.hurt=0,T.dead=!1,T.wantAds=!1,et.keys.clear(),et.fireHeld=!1,et.adsHeld=!1,et.adsToggle=!1,et.firePressed=!1,et.jumpQueued=!1,pt.fov=iu,pt.rotation.order="YXZ",pt.rotation.set(0,0,0,"YXZ"),pt.updateProjectionMatrix(),Gs.switchTo("pulse"),V.bossBar.classList.add("hidden"),Ya(),V.crosshair.style.display="",V.crosshair.className="crosshair",V.banner.className="banner",V.hitmarker.className="hitmarker",V.reloadWrap.classList.add("hidden"),V.vignette.classList.remove("low"),V.vignette.style.setProperty("--hurt","0"),V.flash.style.opacity="0",V.chronoFx.classList.remove("on"),V.speedlines.classList.remove("on"),V.healthBlock.classList.remove("low"),V.coreBlock.classList.remove("danger"),V._weaponKey=null,V._hurt=0,V._gap=void 0,Et(V.reloadText,Pe.hud.reloading),Et(V.bossPhaseLabel,dr(0).phases[0].split("\uFF1A")[0]),d0(),xi(0)}function Rl(){if(typeof ks.requestPointerLock!="function"){Zh("\u70B9\u51FB\u753B\u9762\u5373\u53EF\u5F00\u59CB");return}try{let n=ks.requestPointerLock();n&&typeof n.catch=="function"&&n.catch(()=>{Zh("\u70B9\u51FB\u753B\u9762\u9501\u5B9A\u9F20\u6807",1800)})}catch{Zh("\u70B9\u51FB\u753B\u9762\u9501\u5B9A\u9F20\u6807",1800)}}function Fa(n){n=n!==!1,qa(),At("resume"),ub(),_.mode="playing",fr(!0),gs(!0),Gs.resize(window.innerWidth/Math.max(1,window.innerHeight)),At("setSlowmo",!1),At("bossMode",!1),At("startMusic","combat"),At("setIntensity",1),El&&Qh(),Hs(),n&&Rl(),ms=4,$i=0,Qi=0,xi(0)}function tu(){if(_.mode!=="playing")return;_.mode="paused",et.keys.clear(),et.fireHeld=!1,et.adsHeld=!1,et.adsToggle=!1,et.firePressed=!1,et.jumpQueued=!1,At("pause"),p0();let n=Ge("pauseTip");n&&(n.textContent=Mm(Pe.tips)),V.pause.classList.remove("hidden"),$i=0,Qi=0,jh()}function g0(n){_.mode==="paused"&&(n=n!==!1,V.pause.classList.add("hidden"),_.mode="playing",At("resume"),et.keys.clear(),et.fireHeld=!1,et.adsHeld=!1,et.adsToggle=!1,et.firePressed=!1,et.jumpQueued=!1,ms=2,$i=0,Qi=0,n&&Rl())}function Fm(){Ka(),_.queue=[],_.waveActive=!1,_.waveCfg=null,_.clearPending=!1,_.nextWaveT=0,_.mode="menu",zt.state.victory=0,zt.state.victoryTarget=0,zt.state.boss=0,zt.state.bossTarget=0,zt.state.power=1,zt.state.powerTarget=1,zt.setBossMode(!1),zt.setVictory(!1),qa(),V.menu.classList.remove("hidden"),fr(!1),gs(!1),V.bossBar.classList.add("hidden"),Ya(),V.crosshair.style.display="",V.banner.className="banner",V.indicators.innerHTML="",V.floaters.innerHTML="",V.flash.style.opacity="0",V.chronoFx.classList.remove("on"),V.speedlines.classList.remove("on"),et.keys.clear(),et.fireHeld=!1,et.adsHeld=!1,et.adsToggle=!1,et.firePressed=!1,et.jumpQueued=!1,T.hurt=0,T.dead=!1,_.hurtK=0,_.chronoK=0,_.speedK=0,pt.fov=58,pt.updateProjectionMatrix(),a0(),r0(),_.menuT=0,ms=3,$i=0,Qi=0}function wl(){p0(),At("resume"),At("setSlowmo",!1),At("bossMode",!1),At("setIntensity",0),At("startMusic","menu"),Fm()}function db(n){if(T.fireCd=Math.max(0,T.fireCd-n),T.swapLock=Math.max(0,T.swapLock-n),T.dashInvuln=Math.max(0,T.dashInvuln-n),T.reloading&&(T.reloadT+=n,!T.reloadSnd2&&T.reloadT>=T.reloadDur*.55&&(T.reloadSnd2=!0,Zt("reload",{volume:.6})),T.reloadT>=T.reloadDur&&tb()),T.regenDelay>0&&(T.regenDelay=Math.max(0,T.regenDelay-n)),T.regenDelay<=0&&T.shield<T.maxShield&&(T.wasRecharging||(T.wasRecharging=!0,Zt("shield_recharge",{volume:.32})),T.shield=Math.min(T.maxShield,T.shield+16*_.stats.shieldRegenMul*n),T.shield>=T.maxShield&&(T.shield=T.maxShield,T.wasRecharging=!1)),T.dashCd>0){let R=T.dashCd;T.dashCd=Math.max(0,T.dashCd-n),R>0&&T.dashCd===0&&yi(Pe.floaters.dashReady,"info")}T.chronoCd>0&&(T.chronoCd=Math.max(0,T.chronoCd-n)),T.chronoT>0&&(T.chronoT-=n,T.chronoT<=0&&(T.chronoT=0,At("setSlowmo",!1),Zt("chrono_off",{volume:.6}))),T.recoilPitch=Ln(T.recoilPitch,0,6.5,n),T.recoilYaw=Ln(T.recoilYaw,0,8,n),T.bloom=Math.max(0,T.bloom-ci[T.current].bloomRecover*n);let e=et.keys,t=0,i=0;(e.has("KeyW")||e.has("ArrowUp"))&&(t+=1),(e.has("KeyS")||e.has("ArrowDown"))&&(t-=1),(e.has("KeyD")||e.has("ArrowRight"))&&(i+=1),(e.has("KeyA")||e.has("ArrowLeft"))&&(i-=1);let s=Math.hypot(t,i);s>0&&(t/=s,i/=s);let a=(Gt.adsMode==="toggle"?et.adsToggle:et.adsHeld)&&!T.reloading&&T.dashT<=.02,l=(e.has("ShiftLeft")||e.has("ShiftRight"))&&t>.1&&!a&&T.onGround&&T.dashT<=0;T.adsK=Ln(T.adsK,a?1:0,15,n),T.wantAds=a;let c=Math.sin(T.yaw),h=Math.cos(T.yaw),u=-c*t+h*i,d=-h*t-c*i,f=Math.hypot(u,d);if(f>1e-4&&(u/=f,d/=f),T.dashT>0)T.dashT=Math.max(0,T.dashT-n),T.vel.x=T.dashDir.x*30,T.vel.z=T.dashDir.z*30,T.dashT===0&&(T.vel.x=T.dashDir.x*7.5,T.vel.z=T.dashDir.z*7.5);else{let R=6.3;l?R=9.2:a&&(R=4.3);let z=T.onGround?12:f>.001?3.2:.6;T.vel.x=Ln(T.vel.x,u*R,z,n),T.vel.z=Ln(T.vel.z,d*R,z,n)}if(T.pos.x+=T.vel.x*n,T.pos.z+=T.vel.z*n,xl(T.pos,Tm,zt.colliders,us),T.pos.y=0,T.speed=Math.hypot(T.vel.x,T.vel.z),T.strafeK=Ln(T.strafeK,i,8,n),et.jumpQueued&&T.onGround&&T.dashT<=0&&(T.vy=u2,T.onGround=!1,Zt("jump",{volume:.45,pitch:$n(.95,1.05)})),et.jumpQueued=!1,(!T.onGround||T.y>0)&&(T.vy-=h2*n,T.y+=T.vy*n,T.y<=0)){let R=Math.abs(T.vy);T.y=0,T.vy=0,T.onGround=!0,T.landKick=Math.min(.13,R*.011),Zt("land",{volume:Lt(R/18,.25,.7),pitch:$n(.9,1.05)})}T.landKick=Math.max(0,T.landKick-n*.55);let x=T.onGround?Lt(T.speed/6.2,0,1.5):0;T.bobAmp=Ln(T.bobAmp,x*(1-T.adsK*.72),8,n),T.bobPhase+=n*(6.5+T.speed*.85);let E=Math.abs(Math.sin(T.bobPhase))*.028*T.bobAmp,m=Math.cos(T.bobPhase)*.022*T.bobAmp;_.shake=Math.max(0,_.shake-n*(1.6+_.shake*3.5));let p=_.shake,S=(Math.random()*2-1)*p*.028,A=(Math.random()*2-1)*p*.028,v=(Math.random()*2-1)*p*.04;pt.position.set(T.pos.x+m*.35,T.y+nu+E-T.landKick,T.pos.z),pt.rotation.order="YXZ";let C=-T.strafeK*.016*Lt(T.speed/6,0,1.2)*(1-T.adsK*.6);pt.rotation.set(Lt(T.pitch+T.recoilPitch+S,-1.5,1.5),T.yaw+T.recoilYaw+A,C+v,"YXZ"),T.fovKick=Ln(T.fovKick,0,8,n);let P=ci[T.current],y=iu+(l?4.5:0);y=zr(y,P.fovAds,T.adsK)+T.fovKick,Math.abs(y-pt.fov)>.02&&(pt.fov=Ln(pt.fov,y,11,n),pt.updateProjectionMatrix()),pt.updateMatrixWorld(),T.spread=Im(P),(et.firePressed||et.fireHeld)&&(P.auto?et.fireHeld:et.firePressed)&&T.swapLock<=0&&!T.reloading&&T.fireCd<=0&&(T.ammo[T.current]>0?Pm():(Zt("dry_fire",{volume:.4}),T.fireCd=.22,eu())),et.firePressed=!1,T.swayX=Ln(T.swayX,0,11,n),T.swayY=Ln(T.swayY,0,11,n),_.speedK=Ln(_.speedK,T.dashT>0?1:0,12,n),_.chronoK=Ln(_.chronoK,T.chronoT>0?1:0,8,n)}function fb(n,e){let t=Lt(ci[T.current].fovAds/iu*.92,.3,1),i=.0019*Gt.sens*zr(1,t,T.adsK);n=Lt(n,-160,160),e=Lt(e,-160,160),T.yaw-=n*i,T.pitch-=e*i,T.pitch=Lt(T.pitch,-1.45,1.45),T.swayX=Lt(T.swayX+n*.012,-1.5,1.5),T.swayY=Lt(T.swayY+e*.012,-1.5,1.5)}function pb(){if(_.mode!=="playing"||T.dead||T.dashCd>0||T.dashT>0)return;let n=et.keys,e=0,t=0;(n.has("KeyW")||n.has("ArrowUp"))&&(e+=1),(n.has("KeyS")||n.has("ArrowDown"))&&(e-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(t+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(t-=1);let i=Math.sin(T.yaw),s=Math.cos(T.yaw),r=-i*e+s*t,a=-s*e-i*t,o=Math.hypot(r,a);o<.01?(r=-i,a=-s):(r/=o,a/=o),T.dashDir.set(r,0,a).normalize(),T.dashT=.17,T.dashCd=T.dashCdMax,T.dashInvuln=_.stats.dashInvuln,T.adsK=0,u0(),Zt("dash",{volume:.75,pitch:$n(.95,1.05)}),an.ring(new D(T.pos.x,T.y+1.05,T.pos.z),bn.amber,{billboard:!0,from:.3,to:2.4,life:.3,intensity:1.2}),an.burst(new D(T.pos.x,T.y+.9,T.pos.z),{count:14,color:bn.amber,speedMin:1,speedMax:5,life:.4,size:.08,gravity:.2,drag:2.5,radius:.35}),ki(.15),yi(Pe.hud.dash,"info",20,20)}function mb(){_.mode!=="playing"||T.dead||T.chronoCd>0||T.chronoT>0||(T.chronoT=T.chronoDur,T.chronoCd=T.chronoCdMax,Zt("chrono_on",{volume:.75}),At("setSlowmo",!0),an.ring(new D(T.pos.x,T.y+1,T.pos.z),bn.cyan,{billboard:!0,from:.4,to:4.5,life:.5,intensity:1.5}),an.ring(new D(0,.07,0),bn.cyan,{floor:!0,from:1.2,to:15,life:.8,intensity:1}),yi(Pe.floaters.chrono,"info",0,-36),Hr(.1))}function gb(n){Gs.update(n,{ads:T.wantAds,swayX:Lt(T.swayX,-1.6,1.6),swayY:Lt(T.swayY,-1.6,1.6),moveSpeed:T.speed,grounded:T.onGround,strafe:T.strafeK,landing:T.landKick*3.2,reloading:T.reloading,reloadK:T.reloading?Lt(T.reloadT/Math.max(.01,T.reloadDur),0,1):0})}function xb(n){if(!_.waveActive||!_.waveCfg||_.waveCfg.boss)return;let e=_.waveCfg;if(_.queue.length===0)return;let t=0;for(let i of _.enemies)i.dead||t++;if(_.spawnT-=n,_.spawnT<=0&&t<e.maxAlive){let i=_.queue.shift();l0(i,e.hpScale),_.spawnT=e.interval*$n(.82,1.15)}_.spawnT<0&&(_.spawnT=0)}function x0(n,e){Ga.wave=_.waveIndex+1,am(_.enemies,n,Ga);for(let t=_.enemies.length-1;t>=0;t--){let i=_.enemies[t];i.remove&&(Qn.remove(i.group),_.enemies.splice(t,1),i===_.boss&&(_.boss=null))}}function yb(n){let e=0;for(let t of _.enemies)t.dead||t.spawnT>0||(t.type==="boss"?e+=5+(t.phase||1)*3:Math.hypot(t.pos.x,t.pos.z)<5.5&&(e+=g2[t.type]||4));if(!(e<=0)){if(_.god||(_.coreHp=Math.max(0,_.coreHp-e*n)),_.coreFxT-=n,_.coreFxT<=0){_.coreFxT=.3;let t=$n(Math.PI*2),i=3;an.hitSpark(new D(Math.cos(t)*i,$n(1.2,3.8),Math.sin(t)*i),new D(-Math.cos(t),.2,-Math.sin(t)),bn.red,.75)}_.coreHp<=0&&_.mode==="playing"&&Nm("core")}}function vb(n){if(_.elapsed+=n,_.hitSfxT=Math.max(0,_.hitSfxT-n),_.comboT>0&&(_.comboT-=n,_.comboT<=0&&(_.combo=0,_.comboT=0)),_.bossCineT>0&&(_.bossCineT-=n,_.bossCineT<=0&&V.bossCine.classList.remove("show")),db(n),_.mode!=="playing"){xi(n),Yh(n);return}_.waveActive&&_.waveCfg&&_.waveCfg.boss&&!_.bossSpawned&&(_.bossSpawnT-=n,_.bossSpawnT<=0&&c0()),xb(n),k2(n);let e=T.chronoT>0?.3:1;if(x0(n*e,e),_.mode!=="playing"){xi(n),Yh(n);return}if(o0(n*e,!0),_.mode==="playing"&&yb(n*e),_.mode==="playing"&&ob(),_.mode!=="playing"){xi(n),Yh(n);return}if(!_.waveActive&&_.nextWaveT>0&&(_.nextWaveT-=n,_.nextWaveT<=0&&Lm(_.waveIndex+1)),_.clearPending&&(_.clearDelay-=n,_.clearDelay<=0)){_.clearPending=!1,Dm(),xi(0);return}let t=Lt(_.coreHp/_.coreMax,0,1);_.worldTime+=n,zt.update(n,_.worldTime,pt,T.pos,{power:.55+.45*t,timeScale:1}),an.update(n),gb(n),xi(n),Yh(n)}function _b(n){_.deathT-=n;let e=.5;_.worldTime+=n*e,_.shake=Math.max(0,_.shake-n*2.2),pt.position.y=Ln(pt.position.y,.55,2.6,n),pt.rotation.z=Ln(pt.rotation.z,.42,2.4,n),pt.rotation.x=Ln(pt.rotation.x,-.22,2.2,n),zt.update(n*e,_.worldTime,pt,T.pos,{power:.2,timeScale:e}),an.update(n*e),x0(n*e,e),o0(n*e,!1),xi(n),_.deathT<=0&&lb()}function Mb(n){_.victoryT-=n;let e=.45;_.worldTime+=n*e,pt.position.y=Ln(pt.position.y,T.y+nu+.85,1.3,n),pt.rotation.z=Ln(pt.rotation.z,0,1.5,n),pt.rotation.x=Ln(pt.rotation.x,-.08,1.2,n),pt.fov=Ln(pt.fov,74,1.2,n),pt.updateProjectionMatrix(),zt.update(n*e,_.worldTime,pt,T.pos,{power:1,timeScale:e}),an.update(n*e),x0(n*e,e),o0(n*e,!1),xi(n),_.victoryT<=0&&(_.stageIndex<Vr-1?hb():cb())}function bb(n){let e=_.mode==="victory",t=.55;_.worldTime+=n*t,T.hurt=Math.max(0,T.hurt-n*1.5),_.chronoK=Ln(_.chronoK,0,4,n),_.speedK=Ln(_.speedK,0,4,n),_.hurtK=Ln(_.hurtK,Lt(T.hurt,0,1)*.9,6,n),zt.update(n*t,_.worldTime,pt,T.pos,{power:e?1:.25,timeScale:t}),an.update(n*t)}function Sb(n){_.menuT+=n,_.worldTime+=n;let e=_.menuT,t=Tn*.74+Math.sin(e*.08)*2.4,i=e*.032+.6;pt.position.set(Math.sin(i)*t,6.2+Math.sin(e*.1)*1.4,Math.cos(i)*t),pt.rotation.order="YXZ",pt.lookAt(.4,4.2,0),pt.rotateY(.3),pt.rotateZ(Math.sin(e*.05)*.02),Math.abs(pt.fov-58)>.01&&(pt.fov=58,pt.updateProjectionMatrix()),_.menuFloorPos.set(pt.position.x,0,pt.position.z),zt.update(n,_.worldTime,pt,_.menuFloorPos,{power:1,timeScale:1}),an.update(n)}function xi(n){if(_.waveIndex>=0){let $=au(_.waveIndex),he=Wa(_.waveIndex),N=i0($,he);Et(V.waveEn,"STAGE "+Va[$]+" \xB7 WAVE "+Gr(he)),Et(V.waveTotal,"/ "+ii),Et(V.waveName,N.name),Et(V.waveSub,N.en)}let e=Lt(_.coreHp/_.coreMax*100,0,100);Ml(V.coreFill,e),Et(V.corePct,String(Math.round(e)));let t=e<30;V.coreBlock&&V.coreBlock._danger!==t&&(V.coreBlock._danger=t,V.coreBlock.classList.toggle("danger",t));let i=_.stageIndex===0?"\u957F\u660E\u706F":"\u9ECE\u660E\u6838\u5FC3";Et(V.coreLabel,t?i+" \xB7 \u544A\u6025":_.stageIndex===0?"\u957F\u660E\u706F \xB7 \u5728\u7EBF":Pe.hud.coreOnline);let s=!!(_.waveCfg&&_.waveCfg.boss),r=V.objective?V.objective.firstChild:null;for(;r&&r.nodeType!==3;)r=r.nextSibling;if(r){let $=s?"\u51FB\u843D"+dr(_.stageIndex).name:"\u5269\u4F59\u654C\u4EBA ";r.nodeValue!==$&&(r.nodeValue=$)}if(V.remain){let $=_.queue.length;for(let N of _.enemies)N.dead||$++;Et(V.remain,String($));let he=s?"none":"inline";V.remain._disp!==he&&(V.remain._disp=he,V.remain.style.display=he)}Et(V.score,s2(_.score)),Et(V.time,e0(_.elapsed));let a=1+Math.min(_.combo,40)*.05;Et(V.chain,"\xD7"+a.toFixed(1));let o=a>=1.5;if(V.chainWrap._hot!==o&&(V.chainWrap._hot=o,V.chainWrap.classList.toggle("hot",o)),_.boss){let $=Lt(_.boss.hp/Math.max(1,_.boss.hpMax)*100,0,100);Ml(V.bossFill,$);let N=(dr(_.stageIndex).phases[Math.max(0,Math.min(2,(_.boss.phase||1)-1))]||"").split("\uFF1A")[0];Et(V.bossPhaseLabel,N)}let l=Lt(T.shield/Math.max(1,T.maxShield)*100,0,100),c=Lt(T.hp/Math.max(1,T.maxHp)*100,0,100);Ml(V.shieldFill,l),Et(V.shield,String(Math.ceil(T.shield))),Ml(V.healthFill,c),Et(V.health,String(Math.ceil(T.hp)));let h=T.hp<=32;V.healthBlock&&V.healthBlock._low!==h&&(V.healthBlock._low=h,V.healthBlock.classList.toggle("low",h),V.vignette.classList.toggle("low",h&&!T.dead));let u=T.current,d=ci[u],f=Pe.weapons[u];if(V._weaponKey!==u){V._weaponKey=u,Et(V.weaponEn,f.en),Et(V.weaponName,f.name);for(let $ of V.wslots)$.classList.toggle("active",$.dataset.weapon===u)}Et(V.weaponLevel,"MK "+E2(1+_.upgrades.overcharge));let x=T.ammo[u];Et(V.ammoMag,String(x));let E=x<=Math.max(1,Math.floor(d.magSize*.25));Et(V.ammoHint,T.reloading?"":E?Pe.hud.lowAmmo:"");let m="ammo-mag"+(E&&!T.reloading?" low":"");V.ammoMag._cls!==m&&(V.ammoMag._cls=m,V.ammoMag.className=m);let p=1-Lt(T.chronoCd/Math.max(.01,T.chronoCdMax),0,1),S=1-Lt(T.dashCd/Math.max(.01,T.dashCdMax),0,1);fm(V.chronoRing,"--p",p.toFixed(3)),fm(V.dashRing,"--p",S.toFixed(3));let A=T.chronoT>0;pm(V.abilityChrono,A,!A&&T.chronoCd>0,A?"\u51DD\u6EDE "+T.chronoT.toFixed(1)+"s":T.chronoCd>0?T.chronoCd.toFixed(1)+"s":Pe.hud.ready,V.chronoTxt);let v=T.dashT>0;pm(V.abilityDash,v,!v&&T.dashCd>0,v?"\u51B2\u523A":T.dashCd>0?T.dashCd.toFixed(1)+"s":Pe.hud.ready,V.dashTxt);let C=T.reloading&&_.mode==="playing";V.reloadWrap._show!==C&&(V.reloadWrap._show=C,V.reloadWrap.classList.toggle("hidden",!C)),C&&Ml(V.reloadFill,T.reloadT/Math.max(.01,T.reloadDur)*100);let P="crosshair"+(T.reloading?" ads":"")+(T.adsK>.45?" aim":"")+(u==="rail"?" rail":"");V.crosshair._cls!==P&&(V.crosshair._cls=P,V.crosshair.className=P);let y=window.innerHeight*.5/Math.tan(pt.fov*Math.PI/360),R=Lt(3.5+T.spread*y,3.5,52);T.reloading&&(R+=6),(V._gap===void 0||Math.abs(V._gap-R)>.3)&&(V._gap=R,V.crosshair.style.setProperty("--gap",R.toFixed(1)+"px"));let z=Lt(T.hurt,0,1.25)*.72;(V._hurt===void 0||Math.abs(V._hurt-z)>.01)&&(V._hurt=z,V.vignette.style.setProperty("--hurt",z.toFixed(2)));let G=T.chronoT>0;V.chronoFx._on!==G&&(V.chronoFx._on=G,V.chronoFx.classList.toggle("on",G));let W=T.dashT>0;V.speedlines._on!==W&&(V.speedlines._on=W,V.speedlines.classList.toggle("on",W)),T.hurt=Math.max(0,T.hurt-n*1.9),_.hurtK=Ln(_.hurtK,Lt(T.hurt,0,1)*.9,9,n)}function Yh(n){let e=V.radarCtx;if(!e||(_.radarAcc+=n,_.radarAcc<.033))return;_.radarAcc=0;let t=V.radar.width,i=t/2,s=t/2,r=92;e.clearRect(0,0,t,t),e.save(),e.beginPath(),e.arc(i,s,r,0,Math.PI*2),e.clip(),e.fillStyle="rgba(5,10,20,0.55)",e.fillRect(0,0,t,t),e.strokeStyle="rgba(111,227,255,0.16)",e.lineWidth=1;for(let f of[.33,.66,1])e.beginPath(),e.arc(i,s,r*f,0,Math.PI*2),e.stroke();e.beginPath(),e.moveTo(i-r,s),e.lineTo(i+r,s),e.moveTo(i,s-r),e.lineTo(i,s+r),e.stroke();let a=T.yaw,o=Math.sin(a),l=Math.cos(a),c=r/(Tn+2),h=(f,x)=>{let E=f-T.pos.x,m=x-T.pos.z,p=E*l-m*o,S=-(E*o+m*l);return[i+p*c,s-S*c]},u=h(0,0);e.fillStyle=_.coreHp/_.coreMax<.3?"rgba(255,90,80,0.9)":"rgba(111,227,255,0.9)",e.beginPath(),e.arc(u[0],u[1],4.2,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(111,227,255,0.5)",e.lineWidth=1.2,e.beginPath(),e.arc(u[0],u[1],7,0,Math.PI*2),e.stroke();let d=_.time*1.8%(Math.PI*2);e.strokeStyle="rgba(111,227,255,0.35)",e.lineWidth=1.4,e.beginPath(),e.moveTo(i,s),e.lineTo(i+Math.sin(d)*r,s-Math.cos(d)*r),e.stroke();for(let f of _.enemies){if(f.dead)continue;let x=h(f.pos.x,f.pos.z);if(f.type==="boss")e.fillStyle="rgba(255,90,180,0.95)",e.beginPath(),e.arc(x[0],x[1],6,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255,120,200,0.7)",e.lineWidth=1.5,e.beginPath(),e.arc(x[0],x[1],10,0,Math.PI*2),e.stroke();else{let E=f.type==="wraith"?"rgba(190,140,255,0.95)":f.type==="stalker"?"rgba(255,95,125,0.95)":"rgba(255,160,70,0.95)";e.fillStyle=E,e.beginPath(),e.arc(x[0],x[1],f.type==="bulwark"?3.6:2.6,0,Math.PI*2),e.fill(),f.spawnT>0&&(e.strokeStyle=E,e.lineWidth=1,e.beginPath(),e.arc(x[0],x[1],5.5,0,Math.PI*2),e.stroke())}}for(let f of Vs){let x=h(f.x,f.z);e.fillStyle="rgba(255,200,90,0.9)",e.fillRect(x[0]-1.5,x[1]-1.5,3,3)}e.restore(),e.save(),e.translate(i,s),e.fillStyle="#ffd166",e.beginPath(),e.moveTo(0,-8),e.lineTo(5.5,6),e.lineTo(0,3),e.lineTo(-5.5,6),e.closePath(),e.fill(),e.restore(),e.strokeStyle="rgba(111,227,255,0.35)",e.lineWidth=2,e.beginPath(),e.arc(i,s,r,0,Math.PI*2),e.stroke()}function vm(){et.keys.clear(),et.fireHeld=!1,et.firePressed=!1,et.adsHeld=!1,et.adsToggle=!1,et.jumpQueued=!1}function _m(){let n=document.activeElement;n&&n!==ks&&typeof n.blur=="function"&&n.blur()}function Eb(n){let e=n.code;if(_.mode==="playing"){if((e==="Space"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Tab"||e==="Enter"||e==="NumpadEnter")&&n.preventDefault(),e==="Escape"){tu();return}if(n.repeat)return;if(e==="Space"){et.jumpQueued=!0;return}if(e==="KeyR"){eu();return}if(e==="KeyQ"){mb();return}if(e==="KeyC"){pb();return}if(e==="Digit1"||e==="Numpad1"){Tl("pulse");return}if(e==="Digit2"||e==="Numpad2"){Tl("corona");return}if(e==="Digit3"||e==="Numpad3"){Tl("rail");return}e&&et.keys.add(e);return}if(_.mode==="upgrade"){if(n.repeat)return;let t={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2};if(t[e]!==void 0){n.preventDefault();let i=_.offered[t[e]];i&&f0(i)}return}if(_.mode==="paused"){e==="Escape"&&(n.preventDefault(),g0(!0));return}if(_.mode==="victory"||_.mode==="defeat"){if(n.repeat)return;e==="Enter"||e==="NumpadEnter"?(n.preventDefault(),Hs(),_.mode==="victory"&&_.stageClearPending?m0():Fa(!0)):e==="Escape"&&(n.preventDefault(),wl());return}}function Tb(n){n.code&&et.keys.delete(n.code)}function wb(n){let e=n.target;if(!e||typeof e.closest!="function"||!e.closest("button"))return;let t=performance.now();t-(_._hoverAt||0)<45||(_._hoverAt=t,Zt("ui_hover",{volume:.22}))}function Ab(n){let e=n.target;!e||typeof e.closest!="function"||e.closest("button")&&Zt("ui_click",{volume:.4})}function Rb(){window.addEventListener("pointerdown",()=>Hs(),!0),window.addEventListener("blur",()=>vm()),document.addEventListener("visibilitychange",()=>{document.hidden&&_.mode==="playing"&&tu()}),document.addEventListener("mousemove",n=>{ps&&_.mode==="playing"&&fb(n.movementX||0,n.movementY||0)}),ks.addEventListener("mousedown",n=>{if(_.mode==="playing"){if((n.button===0||n.button===1||n.button===2)&&n.preventDefault(),!ps){Rl();return}n.button===0?(et.fireHeld=!0,et.firePressed=!0):n.button===2&&(Gt.adsMode==="toggle"?et.adsToggle=!et.adsToggle:et.adsHeld=!0)}}),document.addEventListener("mouseup",n=>{n.button===0?et.fireHeld=!1:n.button===2&&(et.adsHeld=!1)}),document.addEventListener("contextmenu",n=>{(n.target===ks||ps)&&n.preventDefault()}),document.addEventListener("auxclick",n=>{(n.target===ks||ps)&&n.preventDefault()}),document.addEventListener("pointerlockchange",()=>{let n=document.pointerLockElement===ks;if(ps=n,n){$d=!0;return}let e=$d;$d=!1,vm(),e&&_.mode==="playing"&&_.waveActive&&tu()}),document.addEventListener("pointerlockerror",()=>{Zh("\u70B9\u51FB\u753B\u9762\u9501\u5B9A\u9F20\u6807",1800)}),ks.addEventListener("wheel",n=>{if(_.mode!=="playing"||!ps||(n.preventDefault(),Math.abs(n.deltaY)<1))return;let e=["pulse","corona","rail"],t=e.indexOf(T.current),i=n.deltaY>0?1:e.length-1;Tl(e[(t+i)%e.length])},{passive:!1}),document.addEventListener("keydown",Eb),document.addEventListener("keyup",Tb),document.addEventListener("pointerover",wb),document.addEventListener("click",Ab)}function Cb(){let n=(e,t)=>{let i=Ge(e);i&&i.addEventListener("click",()=>{t(),_m()})};n("btnStart",()=>{Hs(),Fa(!0)}),n("btnResume",()=>{Hs(),g0(!0)}),n("btnRestartPause",()=>{Hs(),Fa(!0)}),n("btnQuit",()=>{wl()}),n("btnVictoryAgain",()=>{Hs(),_.mode==="victory"&&_.stageClearPending?m0():Fa(!0)}),n("btnVictoryMenu",()=>{wl()}),n("btnDefeatAgain",()=>{Hs(),Fa(!0)}),n("btnDefeatMenu",()=>{wl()}),V.upgradeCards&&V.upgradeCards.addEventListener("click",e=>{let t=e.target&&typeof e.target.closest=="function"?e.target.closest(".upg-card"):null;t&&t.dataset&&t.dataset.key&&(f0(t.dataset.key),_m())});for(let e of V.wslots)e.addEventListener("click",()=>{_.mode==="playing"&&e.dataset.weapon&&Tl(e.dataset.weapon)})}function Ib(){return Fa(!1),_.mode}function Pb(){return wl(),_.mode}function Lb(){return tu(),_.mode}function Db(){return g0(!1),_.mode}function Nb(n){return _.god=n!==!1,_.god}function Ub(){let n=0;for(let e of _.enemies)e.dead||n++;return{mode:_.mode,wave:_.waveIndex+1,stage:_.stageIndex,stageClearPending:_.stageClearPending,waveActive:_.waveActive,hp:+T.hp.toFixed(2),shield:+T.shield.toFixed(2),maxShield:T.maxShield,core:+_.coreHp.toFixed(2),score:Math.round(_.score),kills:_.kills,shots:_.shots,hits:_.hits,combo:_.combo,maxCombo:_.maxCombo,elapsed:+_.elapsed.toFixed(2),enemies:_.enemies.length,alive:n,bossHp:_.boss?Math.max(0,+_.boss.hp.toFixed(2)):0,bossAlive:!!(_.boss&&!_.boss.dead),bossPhase:_.bossPhase,upgrades:Object.assign({},_.upgrades),offered:_.offered.slice(),nextWaveT:+_.nextWaveT.toFixed(2),clearPending:_.clearPending,queue:_.queue.length,quality:Gt.quality,renderW:Math.round(Jh*za),renderH:Math.round($h*za),fps:Math.round(Or),resMul:+zs.toFixed(2),pointerLocked:ps,player:[T.pos.x,+T.pos.y.toFixed(2),T.pos.z],yaw:T.yaw,pitch:T.pitch,cameraFov:+pt.fov.toFixed(2),vmVisible:_.vmVisible,weapon:T.current,ammo:Object.assign({},T.ammo),adsK:+T.adsK.toFixed(2),adsMode:Gt.adsMode,adsToggle:et.adsToggle,chronoT:+T.chronoT.toFixed(2),chronoCd:+T.chronoCd.toFixed(2),dashCd:+T.dashCd.toFixed(2),dashT:+T.dashT.toFixed(2),reloading:T.reloading,god:_.god,bossCine:_.bossCineT,victoryT:+_.victoryT.toFixed(2),deathT:+_.deathT.toFixed(2)}}function Bm(n){return _.mode!=="playing"?!1:(n=Lt(n|0,1,t0),Cm(),Al(),Um(),_.queue.length=0,_.waveActive=!1,_.clearPending=!1,_.nextWaveT=0,_.waveIndex=n-1,Lm(n-1),!0)}function Fb(n,e){if(_.mode!=="playing"||n!=="wraith"&&n!=="stalker"&&n!=="bulwark"&&n!=="boss")return 0;e=Lt(e===void 0?1:e|0,1,24);let t=0;for(let i=0;i<e;i++)if(n==="boss"){if(_.boss&&!_.boss.dead)break;c0(),t++}else l0(n,_.waveCfg?_.waveCfg.hpScale:1),t++;return t}function Om(){let n=0,e=_.enemies.slice();for(let t of e)t.dead||t.dying||(lu(t,1e9,!1,null,{ignoreInvuln:!0,quiet:!0}),n++);return n}function Bb(){return _.mode!=="playing"?0:(_.queue.length=0,Om())}function Ob(n){return Xa(Math.max(0,+n||0),null,"debug"),+T.hp.toFixed(2)}function zb(){return _.god=!1,T.dashInvuln=0,Xa(9999,null,"debug"),_.mode}function kb(){return _.mode!=="playing"||((!_.boss||_.boss.dead)&&c0(),!_.boss)?!1:(_.boss.invuln=0,lu(_.boss,1e9,!1,null,{ignoreInvuln:!0,quiet:!0}),!0)}function Hb(n,e){if(!(n in _.upgrades))return!1;let t=su(n);return e=Math.max(0,Math.min(t,e===void 0?1:e|0)),_.upgrades[n]=Math.min(t,_.upgrades[n]+e),_.stats=ru(_.upgrades),T.maxShield=_.stats.maxShield,T.shield=Math.min(T.shield,T.maxShield),T.chronoCdMax=_.stats.chronoCd,T.chronoDur=_.stats.chronoDur,T.chronoCd=Math.min(T.chronoCd,T.chronoCdMax),T.dashCdMax=_.stats.dashCd,T.dashCd=Math.min(T.dashCd,T.dashCdMax),xi(0),_.upgrades[n]}function zm(n,e,t){let i=T.pos.x,s=T.y+nu,r=T.pos.z,a=n-i,o=e-s,l=t-r,c=Math.hypot(a,l);return T.yaw=Math.atan2(-a,-l),T.pitch=Lt(Math.atan2(o,Math.max(1e-4,c)),-1.45,1.45),T.recoilPitch=0,T.recoilYaw=0,pt.position.set(i,s,r),pt.rotation.set(T.pitch,T.yaw,0,"YXZ"),pt.updateMatrixWorld(),{yaw:T.yaw,pitch:T.pitch,dist:Math.hypot(c,o)}}function Gb(){let n=null,e=1e9;for(let s of _.enemies){if(s.dead||s.dying)continue;let r=Math.hypot(s.pos.x-T.pos.x,s.pos.z-T.pos.z);r<e&&(e=r,n=s)}if(!n)return null;let t=n.type==="boss"?n.pos.y:n.pos.y+(n.type==="bulwark"?1.6:1.3),i=zm(n.pos.x,t,n.pos.z);return{type:n.type,x:n.pos.x,y:t,z:n.pos.z,yaw:i.yaw,pitch:i.pitch,dist:i.dist}}function Vb(n,e,t){return zm(+n||0,+e||0,+t||0)}function Wb(){if(_.mode!=="playing")return!1;T.fireCd=0,T.swapLock=0,T.reloading&&u0();let n=T.current;return T.ammo[n]<=0&&(T.ammo[n]=ci[n].magSize),Pm(),{ammo:T.ammo[n],current:n,bloom:+T.bloom.toFixed(4),spread:+T.spread.toFixed(4)}}function qb(n){return _.coreHp=Lt(+n||0,0,_.coreMax),xi(0),_.coreHp}function Xb(n,e){return T.pos.x=+n||0,T.pos.z=+e||0,xl(T.pos,Tm,zt.colliders,us),pt.position.set(T.pos.x,T.y+nu,T.pos.z),[T.pos.x,T.pos.z]}function Yb(){return _.mode!=="playing"?!1:(_.clearPending=!1,Dm(),_.mode==="upgrade")}function Kb(n){let e=n||_.offered[0];return e?(f0(e),_.mode==="playing"):!1}function Zb(){return{bolts:ur.length,hazards:Fr.length,beams:Br.length,pickups:Vs.length}}function Jb(n){return _.mode!=="playing"?!1:(n=Lt(n|0,0,Vr-1),Bm(n*ii+1)?n:!1)}function $b(){return _.mode!=="victory"||!_.stageClearPending?!1:(m0(),_.stageIndex)}var km={ready:!1,startRun:Ib,menu:Pb,pause:Lb,resume:Db,god:Nb,state:Ub,setWave:Bm,spawn:Fb,skipWave:Bb,killAll:Om,damagePlayer:Ob,lose:zb,win:kb,grant:Hb,aim:Gb,fire:Wb,face:Vb,setCore:qb,teleport:Xb,openUpgrade:Yb,pick:Kb,threatCounts:Zb,setStage:Jb,nextStage:$b},Kh=0;function Qb(){Ua.uniforms.uTime.value=_.time,Ua.uniforms.uHurt.value=_.hurtK,Ua.uniforms.uChrono.value=_.chronoK,Ua.uniforms.uSpeed.value=_.speedK,kr.render(0),_.vmVisible&&(Ai.autoClear=!1,Ai.clearDepth(),Ai.render(Gs.scene,Gs.camera),Ai.autoClear=!0)}function Hm(n){requestAnimationFrame(Hm),Kh||(Kh=n);let e=(n-Kh)/1e3;Kh=n;let t=e>0&&e<5?e:.016,i=Math.min(.05,t);switch(_.time+=t,Kd+=t,Zd++,Jd+=t,Jd>=.5&&(Or=Zd/Math.max(.001,Kd),Kd=0,Zd=0,Jd=0,L2()),_.mode){case"playing":vb(i);break;case"dying":_b(i);break;case"victoryPending":Mb(i);break;case"paused":case"upgrade":break;case"victory":case"defeat":bb(i);break;default:Sb(i);break}Qb()}function jb(){R2(),I2(),Rb(),Cb(),Oa(!0),Fm(),window.addEventListener("resize",()=>Oa(!0)),window.addEventListener("orientationchange",()=>Oa(!0)),_.ready=!0,km.ready=!0,requestAnimationFrame(Hm),requestAnimationFrame(()=>{requestAnimationFrame(()=>{setTimeout(()=>{V.loading&&V.loading.classList.add("out"),setTimeout(()=>{V.loading&&V.loading.classList.add("hidden")},800)},380)})})}window.__DAWNBREAK__={ready:!1,version:"deepseek-v4.1-flash-1214",debug:km};jb();})();
